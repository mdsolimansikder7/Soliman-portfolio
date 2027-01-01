import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { Binary } from "mongodb";
import { getMongoDb, isMongoConfigured } from "./mongodb";

export const PORTFOLIO_CACHE_TAG = "portfolio-content";
import {
  defaultPortfolioContent,
  type ContactMessage,
  type MessageReply,
  type PortfolioContent,
  type Project,
} from "./data";

const LOCAL_DIR = path.join(process.cwd(), ".data");
const LOCAL_PORTFOLIO_FILE = path.join(LOCAL_DIR, "portfolio.json");
const LOCAL_MESSAGES_FILE = path.join(LOCAL_DIR, "messages.json");
const LOCAL_SETTINGS_FILE = path.join(LOCAL_DIR, "settings.json");
const LOCAL_MEDIA_DIR = path.join(LOCAL_DIR, "media");

export type MediaRecord = {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  createdAt: string;
};

export type AdminSettingsRecord = {
  adminEmail?: string;
  passwordHash?: string;
  passwordSalt?: string;
  updatedAt?: string;
};

function normalizeContent(raw?: Partial<PortfolioContent> | null): PortfolioContent {
  if (!raw) {
    return structuredClone(defaultPortfolioContent);
  }

  return {
    profile: {
      ...defaultPortfolioContent.profile,
      ...(raw.profile || {}),
    },
    hero: {
      ...defaultPortfolioContent.hero,
      ...(raw.hero || {}),
      focusItems: Array.isArray(raw.hero?.focusItems)
        ? raw.hero.focusItems
        : defaultPortfolioContent.hero.focusItems,
    },
    about: {
      ...defaultPortfolioContent.about,
      ...(raw.about || {}),
      paragraphs: Array.isArray(raw.about?.paragraphs)
        ? raw.about.paragraphs
        : defaultPortfolioContent.about.paragraphs,
      principles: Array.isArray(raw.about?.principles)
        ? raw.about.principles
        : defaultPortfolioContent.about.principles,
    },
    skillsSection: {
      ...defaultPortfolioContent.skillsSection,
      ...(raw.skillsSection || {}),
      groups: Array.isArray(raw.skillsSection?.groups)
        ? raw.skillsSection.groups
        : defaultPortfolioContent.skillsSection.groups,
    },
    journey: {
      ...defaultPortfolioContent.journey,
      ...(raw.journey || {}),
      steps: Array.isArray(raw.journey?.steps)
        ? raw.journey.steps
        : defaultPortfolioContent.journey.steps,
      notePillars: Array.isArray(raw.journey?.notePillars)
        ? raw.journey.notePillars
        : defaultPortfolioContent.journey.notePillars,
    },
    projects: Array.isArray(raw.projects)
      ? raw.projects
      : structuredClone(defaultPortfolioContent.projects),
    contact: {
      ...defaultPortfolioContent.contact,
      ...(raw.contact || {}),
    },
    updatedAt: raw.updatedAt,
  };
}

async function ensureLocalDir() {
  await fs.mkdir(LOCAL_MEDIA_DIR, { recursive: true });
}

export function getStorageMode(): "mongodb" | "local" {
  return isMongoConfigured() ? "mongodb" : "local";
}

// -------------------- PORTFOLIO CONTENT --------------------

export async function getPortfolioContent(): Promise<PortfolioContent> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      const col = db.collection<PortfolioContent & { _id: string }>(
        "portfolio_content"
      );
      const existing = await col.findOne({ _id: "main" });

      if (!existing) {
        const seeded: PortfolioContent & { _id: string } = {
          _id: "main",
          ...structuredClone(defaultPortfolioContent),
          updatedAt: new Date().toISOString(),
        };
        await col.insertOne(seeded);
        return normalizeContent(seeded);
      }

      return normalizeContent(existing);
    } catch (err) {
      console.error("Failed to load portfolio content from MongoDB:", err);
      return structuredClone(defaultPortfolioContent);
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_PORTFOLIO_FILE, "utf8");
    return normalizeContent(JSON.parse(raw) as Partial<PortfolioContent>);
  } catch {
    return structuredClone(defaultPortfolioContent);
  }
}

const getNextCachedPortfolioContent = unstable_cache(
  async () => getPortfolioContent(),
  ["portfolio-content-v1"],
  {
    tags: [PORTFOLIO_CACHE_TAG],
    revalidate: 3600,
  }
);

export const getCachedPortfolioContent = cache(async () =>
  getNextCachedPortfolioContent()
);

export async function savePortfolioContent(
  nextContent: Partial<PortfolioContent>
): Promise<PortfolioContent> {
  const current = await getPortfolioContent();
  const merged = normalizeContent({
    ...current,
    ...nextContent,
    profile: nextContent.profile
      ? { ...current.profile, ...nextContent.profile }
      : current.profile,
    hero: nextContent.hero
      ? { ...current.hero, ...nextContent.hero }
      : current.hero,
    about: nextContent.about
      ? { ...current.about, ...nextContent.about }
      : current.about,
    skillsSection: nextContent.skillsSection
      ? { ...current.skillsSection, ...nextContent.skillsSection }
      : current.skillsSection,
    journey: nextContent.journey
      ? { ...current.journey, ...nextContent.journey }
      : current.journey,
    contact: nextContent.contact
      ? { ...current.contact, ...nextContent.contact }
      : current.contact,
    projects: Array.isArray(nextContent.projects)
      ? nextContent.projects
      : current.projects,
    updatedAt: new Date().toISOString(),
  });

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<PortfolioContent & { _id: string }>(
      "portfolio_content"
    );
    await col.updateOne(
      { _id: "main" },
      { $set: { ...merged, _id: "main" } },
      { upsert: true }
    );
    return merged;
  }

  await ensureLocalDir();
  await fs.writeFile(
    LOCAL_PORTFOLIO_FILE,
    JSON.stringify(merged, null, 2),
    "utf8"
  );
  return merged;
}

export async function resetPortfolioContentToDefaults(): Promise<PortfolioContent> {
  const fresh: PortfolioContent = {
    ...structuredClone(defaultPortfolioContent),
    updatedAt: new Date().toISOString(),
  };

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<PortfolioContent & { _id: string }>(
      "portfolio_content"
    );
    await col.updateOne(
      { _id: "main" },
      { $set: { ...fresh, _id: "main" } },
      { upsert: true }
    );
    return fresh;
  }

  await ensureLocalDir();
  await fs.writeFile(
    LOCAL_PORTFOLIO_FILE,
    JSON.stringify(fresh, null, 2),
    "utf8"
  );
  return fresh;
}

export async function getVisibleProjects(): Promise<Project[]> {
  const content = await getCachedPortfolioContent();
  return content.projects.filter((p) => !p.hidden);
}

export async function getProjectBySlug(
  slug: string,
  includeHidden = false
): Promise<Project | null> {
  const content = await getCachedPortfolioContent();
  const found = content.projects.find((item) => item.slug === slug);
  if (!found) return null;
  if (!includeHidden && found.hidden) return null;
  return found;
}

// -------------------- CONTACT MESSAGES --------------------

export async function getContactMessages(): Promise<ContactMessage[]> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      const col = db.collection<ContactMessage & { _id: string }>(
        "contact_messages"
      );
      const docs = await col.find({}).sort({ createdAt: -1 }).toArray();
      return docs.map(({ _id, ...rest }) => ({
        ...rest,
        id: rest.id || _id,
      }));
    } catch (err) {
      console.error("Failed to fetch messages from MongoDB:", err);
      return [];
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_MESSAGES_FILE, "utf8");
    const list = JSON.parse(raw) as ContactMessage[];
    return Array.isArray(list)
      ? list.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      : [];
  } catch {
    return [];
  }
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  message: string;
  emailDelivered?: boolean;
}): Promise<ContactMessage> {
  const record: ContactMessage = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    message: input.message,
    read: false,
    starred: false,
    emailDelivered: input.emailDelivered ?? false,
    createdAt: new Date().toISOString(),
  };

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<ContactMessage & { _id: string }>(
      "contact_messages"
    );
    await col.insertOne({ _id: record.id, ...record });
    return record;
  }

  await ensureLocalDir();
  const existing = await getContactMessages();
  existing.unshift(record);
  await fs.writeFile(
    LOCAL_MESSAGES_FILE,
    JSON.stringify(existing, null, 2),
    "utf8"
  );
  return record;
}

export async function updateContactMessage(
  id: string,
  patch: Partial<Pick<ContactMessage, "read" | "starred" | "emailDelivered">>
): Promise<ContactMessage | null> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<ContactMessage & { _id: string }>(
      "contact_messages"
    );
    await col.updateOne({ _id: id }, { $set: patch });
    const updated = await col.findOne({ _id: id });
    if (!updated) return null;
    const { _id, ...rest } = updated;
    return { ...rest, id: rest.id || _id };
  }

  const list = await getContactMessages();
  const idx = list.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  list[idx] = { ...list[idx], ...patch };
  await ensureLocalDir();
  await fs.writeFile(LOCAL_MESSAGES_FILE, JSON.stringify(list, null, 2), "utf8");
  return list[idx];
}

export async function getContactMessageById(
  id: string
): Promise<ContactMessage | null> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<ContactMessage & { _id: string }>(
      "contact_messages"
    );
    const doc = await col.findOne({ _id: id });
    if (!doc) return null;
    const { _id, ...rest } = doc;
    return { ...rest, id: rest.id || _id };
  }

  const list = await getContactMessages();
  return list.find((m) => m.id === id) || null;
}

export async function appendReplyToContactMessage(
  id: string,
  input: { subject: string; body: string }
): Promise<ContactMessage | null> {
  const reply: MessageReply = {
    id: crypto.randomUUID(),
    subject: input.subject,
    body: input.body,
    sentAt: new Date().toISOString(),
  };

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<ContactMessage & { _id: string }>(
      "contact_messages"
    );
    await col.updateOne(
      { _id: id },
      {
        $set: { read: true },
        $push: { replies: reply },
      }
    );
    const updated = await col.findOne({ _id: id });
    if (!updated) return null;
    const { _id, ...rest } = updated;
    return { ...rest, id: rest.id || _id };
  }

  const list = await getContactMessages();
  const idx = list.findIndex((m) => m.id === id);
  if (idx === -1) return null;

  const existingReplies = Array.isArray(list[idx].replies)
    ? list[idx].replies!
    : [];
  list[idx] = {
    ...list[idx],
    read: true,
    replies: [...existingReplies, reply],
  };

  await ensureLocalDir();
  await fs.writeFile(LOCAL_MESSAGES_FILE, JSON.stringify(list, null, 2), "utf8");
  return list[idx];
}

export async function deleteContactMessage(id: string): Promise<boolean> {
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<ContactMessage & { _id: string }>(
      "contact_messages"
    );
    const res = await col.deleteOne({ _id: id });
    return res.deletedCount > 0;
  }

  const list = await getContactMessages();
  const next = list.filter((m) => m.id !== id);
  if (next.length === list.length) return false;
  await ensureLocalDir();
  await fs.writeFile(LOCAL_MESSAGES_FILE, JSON.stringify(next, null, 2), "utf8");
  return true;
}

// -------------------- MEDIA UPLOAD STORAGE --------------------

type MongoMediaDoc = MediaRecord & {
  _id: string;
  data: Binary;
};

async function compressRasterImageIfLarge(
  buffer: Buffer,
  mimeType: string
): Promise<{ buffer: Buffer; mimeType: string; compressed: boolean }> {
  const isCompressible =
    mimeType === "image/png" ||
    mimeType === "image/jpeg" ||
    mimeType === "image/webp";

  if (!isCompressible || buffer.byteLength < 90 * 1024) {
    return { buffer, mimeType, compressed: false };
  }

  try {
    const sharpMod = await import("sharp");
    const sharp = sharpMod.default;
    const optimized = await sharp(buffer)
      .resize({
        width: 1400,
        height: 1050,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82, effort: 4 })
      .toBuffer();

    if (optimized.byteLength < buffer.byteLength * 0.85) {
      return {
        buffer: optimized,
        mimeType: "image/webp",
        compressed: true,
      };
    }
  } catch {
    // Fallback to original buffer if sharp is unavailable
  }

  return { buffer, mimeType, compressed: false };
}

export async function saveMediaFile(input: {
  filename: string;
  mimeType: string;
  buffer: Buffer;
}): Promise<MediaRecord & { url: string }> {
  const optimized = await compressRasterImageIfLarge(
    input.buffer,
    input.mimeType || "application/octet-stream"
  );
  const finalBuffer = optimized.buffer;
  const finalMime = optimized.mimeType;

  const rawExt = optimized.compressed
    ? ".webp"
    : path.extname(input.filename || "");
  const safeExt = rawExt.replace(/[^a-zA-Z0-9.]/g, "").toLowerCase();
  const id = `${crypto.randomUUID()}${safeExt}`;
  const meta: MediaRecord = {
    id,
    filename: input.filename || id,
    mimeType: finalMime,
    size: finalBuffer.byteLength,
    createdAt: new Date().toISOString(),
  };

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<MongoMediaDoc>("media_files");
    await col.insertOne({
      _id: id,
      ...meta,
      data: new Binary(finalBuffer),
    });
    return { ...meta, url: `/api/media/${encodeURIComponent(id)}` };
  }

  await ensureLocalDir();
  const filePath = path.join(LOCAL_MEDIA_DIR, id);
  const metaPath = path.join(LOCAL_MEDIA_DIR, `${id}.json`);
  await fs.writeFile(filePath, finalBuffer);
  await fs.writeFile(metaPath, JSON.stringify(meta, null, "  "), "utf8");
  return { ...meta, url: `/api/media/${encodeURIComponent(id)}` };
}

export async function getMediaFile(
  id: string
): Promise<(MediaRecord & { buffer: Buffer }) | null> {
  const safeId = path.basename(id);

  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      const col = db.collection<MongoMediaDoc>("media_files");
      const doc = await col.findOne({ _id: safeId });
      if (!doc) return null;
      const rawBuffer = Buffer.from(doc.data.buffer);

      // Auto-upgrade legacy oversized PNG/JPEG uploads in MongoDB once in-place
      if (
        (doc.mimeType === "image/png" ||
          doc.mimeType === "image/jpeg" ||
          (doc.mimeType === "image/webp" && rawBuffer.byteLength > 180 * 1024)) &&
        rawBuffer.byteLength > 120 * 1024
      ) {
        const upgraded = await compressRasterImageIfLarge(
          rawBuffer,
          doc.mimeType
        );
        if (upgraded.compressed) {
          await col
            .updateOne(
              { _id: safeId },
              {
                $set: {
                  mimeType: upgraded.mimeType,
                  size: upgraded.buffer.byteLength,
                  data: new Binary(upgraded.buffer),
                },
              }
            )
            .catch(() => {});

          return {
            id: doc.id,
            filename: doc.filename,
            mimeType: upgraded.mimeType,
            size: upgraded.buffer.byteLength,
            createdAt: doc.createdAt,
            buffer: upgraded.buffer,
          };
        }
      }

      return {
        id: doc.id,
        filename: doc.filename,
        mimeType: doc.mimeType,
        size: doc.size,
        createdAt: doc.createdAt,
        buffer: rawBuffer,
      };
    } catch (err) {
      console.error("Failed to read media file from MongoDB:", err);
      return null;
    }
  }

  try {
    const filePath = path.join(LOCAL_MEDIA_DIR, safeId);
    const metaPath = path.join(LOCAL_MEDIA_DIR, `${safeId}.json`);
    const [buffer, metaRaw] = await Promise.all([
      fs.readFile(filePath),
      fs.readFile(metaPath, "utf8"),
    ]);
    const meta = JSON.parse(metaRaw) as MediaRecord;
    return { ...meta, buffer };
  } catch {
    return null;
  }
}

export async function listMediaFiles(): Promise<
  Array<MediaRecord & { url: string }>
> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      const col = db.collection<MongoMediaDoc>("media_files");
      const docs = await col
        .find({}, { projection: { data: 0 } })
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray();
      return docs.map((d) => ({
        id: d.id || d._id,
        filename: d.filename,
        mimeType: d.mimeType,
        size: d.size,
        createdAt: d.createdAt,
        url: `/api/media/${encodeURIComponent(d.id || d._id)}`,
      }));
    } catch {
      return [];
    }
  }

  try {
    await ensureLocalDir();
    const files = await fs.readdir(LOCAL_MEDIA_DIR);
    const metas: Array<MediaRecord & { url: string }> = [];
    for (const f of files) {
      if (!f.endsWith(".json")) continue;
      try {
        const raw = await fs.readFile(path.join(LOCAL_MEDIA_DIR, f), "utf8");
        const parsed = JSON.parse(raw) as MediaRecord;
        metas.push({
          ...parsed,
          url: `/api/media/${encodeURIComponent(parsed.id)}`,
        });
      } catch {
        // skip corrupted meta
      }
    }
    return metas.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  } catch {
    return [];
  }
}

export async function deleteMediaFile(id: string): Promise<boolean> {
  const safeId = path.basename(id);
  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<MongoMediaDoc>("media_files");
    const res = await col.deleteOne({ _id: safeId });
    return res.deletedCount > 0;
  }

  try {
    await fs.unlink(path.join(LOCAL_MEDIA_DIR, safeId));
    await fs.unlink(path.join(LOCAL_MEDIA_DIR, `${safeId}.json`)).catch(() => {});
    return true;
  } catch {
    return false;
  }
}

// -------------------- ADMIN SETTINGS --------------------

export async function getAdminSettings(): Promise<AdminSettingsRecord> {
  if (isMongoConfigured()) {
    try {
      const db = await getMongoDb();
      const col = db.collection<AdminSettingsRecord & { _id: string }>(
        "admin_settings"
      );
      const doc = await col.findOne({ _id: "auth" });
      if (!doc) return {};
      const { _id: _unused, ...rest } = doc;
      void _unused;
      return rest;
    } catch {
      return {};
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_SETTINGS_FILE, "utf8");
    return JSON.parse(raw) as AdminSettingsRecord;
  } catch {
    return {};
  }
}

export async function saveAdminSettings(
  nextSettings: AdminSettingsRecord
): Promise<AdminSettingsRecord> {
  const current = await getAdminSettings();
  const merged: AdminSettingsRecord = {
    ...current,
    ...nextSettings,
    updatedAt: new Date().toISOString(),
  };

  if (isMongoConfigured()) {
    const db = await getMongoDb();
    const col = db.collection<AdminSettingsRecord & { _id: string }>(
      "admin_settings"
    );
    await col.updateOne(
      { _id: "auth" },
      { $set: { ...merged, _id: "auth" } },
      { upsert: true }
    );
    return merged;
  }

  await ensureLocalDir();
  await fs.writeFile(
    LOCAL_SETTINGS_FILE,
    JSON.stringify(merged, null, 2),
    "utf8"
  );
  return merged;
}
