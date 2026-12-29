import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminSession,
  getDefaultAdminEmail,
  getSessionCookieOptions,
  updateAdminCredentials,
  verifyAdminCredentials,
} from "@/lib/auth";
import { getAdminSettings, getStorageMode } from "@/lib/store";

export async function GET() {
  const session = await getAdminSession();
  const settings = await getAdminSettings();
  const passwordConfigured = Boolean(
    (settings.passwordHash && settings.passwordSalt) ||
      process.env.ADMIN_PASSWORD
  );

  return NextResponse.json({
    authenticated: Boolean(session),
    email: session?.email || null,
    defaultEmail: settings.adminEmail || getDefaultAdminEmail(),
    storageMode: getStorageMode(),
    passwordConfigured,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body?.action === "change-password") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
      }

      const result = await updateAdminCredentials({
        currentPassword: String(body.currentPassword || ""),
        newEmail: String(body.newEmail || "").trim(),
        newPassword: String(body.newPassword || ""),
      });

      if (!result.ok) {
        return NextResponse.json(
          { error: result.error || "Could not update credentials." },
          { status: 400 }
        );
      }

      const nextEmail =
        String(body.newEmail || "").trim().toLowerCase() || session.email;
      const nextToken = createSessionToken(nextEmail);
      const response = NextResponse.json({
        success: true,
        email: nextEmail,
        message: "Admin credentials updated successfully.",
      });
      response.cookies.set(
        ADMIN_COOKIE_NAME,
        nextToken,
        getSessionCookieOptions()
      );
      return response;
    }

    const email = String(body?.email || "").trim();
    const password = String(body?.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Please enter both email and password." },
        { status: 400 }
      );
    }

    const verified = await verifyAdminCredentials(email, password);
    if (!verified.ok || !verified.email) {
      return NextResponse.json(
        { error: verified.error || "Invalid credentials." },
        { status: 401 }
      );
    }

    const token = createSessionToken(verified.email);
    const response = NextResponse.json({
      authenticated: true,
      email: verified.email,
    });
    response.cookies.set(ADMIN_COOKIE_NAME, token, getSessionCookieOptions());
    return response;
  } catch (error) {
    console.error("Admin auth error:", error);
    return NextResponse.json(
      { error: "Authentication failed. Please try again." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ authenticated: false });
  response.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
