import crypto from "crypto";
import { cookies } from "next/headers";
import { getAdminSettings, saveAdminSettings } from "./store";
import { profile } from "./data";

export const ADMIN_COOKIE_NAME = "soliman_admin_session";
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    process.env.EMAIL_APP_PASSWORD ||
    "soliman-portfolio-local-dev-secret-2026"
  );
}

export function getDefaultAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || profile.email).trim().toLowerCase();
}

export function hashPassword(password: string, salt?: string): {
  hash: string;
  salt: string;
} {
  const actualSalt = salt || crypto.randomBytes(16).toString("hex");
  const derived = crypto
    .scryptSync(password, actualSalt, 64)
    .toString("hex");
  return { hash: derived, salt: actualSalt };
}

function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string; email?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const settings = await getAdminSettings();

  const expectedEmail = (
    settings.adminEmail || getDefaultAdminEmail()
  ).toLowerCase();

  if (!safeEqualStrings(normalizedEmail, expectedEmail)) {
    return { ok: false, error: "Invalid admin email or password." };
  }

  // 1. Check custom hashed password stored via Admin Settings if present
  if (settings.passwordHash && settings.passwordSalt) {
    const { hash } = hashPassword(password, settings.passwordSalt);
    if (safeEqualStrings(hash, settings.passwordHash)) {
      return { ok: true, email: expectedEmail };
    }
    return { ok: false, error: "Invalid admin email or password." };
  }

  // 2. Otherwise verify against ADMIN_PASSWORD environment variable
  const envPassword = process.env.ADMIN_PASSWORD;
  if (!envPassword) {
    return {
      ok: false,
      error:
        "ADMIN_PASSWORD is not configured yet. Add ADMIN_PASSWORD to .env.local (or Vercel Environment Variables).",
    };
  }

  if (safeEqualStrings(password, envPassword)) {
    return { ok: true, email: expectedEmail };
  }

  return { ok: false, error: "Invalid admin email or password." };
}

export async function updateAdminCredentials(input: {
  currentPassword: string;
  newEmail?: string;
  newPassword: string;
}): Promise<{ ok: boolean; error?: string }> {
  const settings = await getAdminSettings();
  const currentEmail = (
    settings.adminEmail || getDefaultAdminEmail()
  ).toLowerCase();

  const check = await verifyAdminCredentials(
    currentEmail,
    input.currentPassword
  );
  if (!check.ok) {
    return { ok: false, error: "Current password is incorrect." };
  }

  if (input.newPassword.length < 6) {
    return {
      ok: false,
      error: "New password must be at least 6 characters long.",
    };
  }

  const { hash, salt } = hashPassword(input.newPassword);
  await saveAdminSettings({
    adminEmail: input.newEmail?.trim().toLowerCase() || currentEmail,
    passwordHash: hash,
    passwordSalt: salt,
  });

  return { ok: true };
}

type SessionPayload = {
  email: string;
  exp: number;
};

export function createSessionToken(email: string): string {
  const payload: SessionPayload = {
    email,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token?: string | null): SessionPayload | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");

  if (!safeEqualStrings(sig, expectedSig)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as SessionPayload;
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  };
}
