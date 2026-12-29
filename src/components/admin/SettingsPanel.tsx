"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  Copy,
  Database,
  Download,
  ExternalLink,
  FileText,
  KeyRound,
  Loader2,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
import type { PortfolioContent } from "@/lib/data";
import type { MediaRecord } from "@/lib/store";

export default function SettingsPanel({
  adminEmail,
  storageMode,
  content,
  media,
  onContentChange,
  onMediaChange,
  onEmailChange,
  notify,
}: {
  adminEmail: string;
  storageMode: "mongodb" | "local";
  content: PortfolioContent;
  media: Array<MediaRecord & { url: string }>;
  onContentChange: (next: PortfolioContent) => void;
  onMediaChange: (next: Array<MediaRecord & { url: string }>) => void;
  onEmailChange: (nextEmail: string) => void;
  notify: (type: "success" | "error", text: string) => void;
}) {
  const [newEmail, setNewEmail] = useState(adminEmail);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [updatingAuth, setUpdatingAuth] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [busyReset, setBusyReset] = useState(false);

  const importInputRef = useRef<HTMLInputElement | null>(null);
  const mediaInputRef = useRef<HTMLInputElement | null>(null);

  async function handlePasswordUpdate(e: FormEvent) {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      notify("error", "Please enter both current and new password.");
      return;
    }

    setUpdatingAuth(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "change-password",
          currentPassword,
          newEmail,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update password.");
      }
      setCurrentPassword("");
      setNewPassword("");
      if (data.email) onEmailChange(data.email);
      notify("success", "Admin login credentials updated!");
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Could not update password."
      );
    } finally {
      setUpdatingAuth(false);
    }
  }

  function exportBackup() {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `soliman-portfolio-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify("success", "Portfolio JSON backup downloaded!");
  }

  async function handleImportFile(file?: File | null) {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      const res = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "import", content: parsed }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Import failed.");
      }
      onContentChange(data.content);
      notify("success", "Portfolio backup imported successfully!");
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Invalid backup JSON file."
      );
    } finally {
      if (importInputRef.current) importInputRef.current.value = "";
    }
  }

  async function handleResetDefaults() {
    const ok = window.confirm(
      "Reset all portfolio content back to the initial data.ts defaults? (Download a JSON backup first if you want to keep custom edits.)"
    );
    if (!ok) return;

    setBusyReset(true);
    try {
      const res = await fetch("/api/admin/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reset failed.");
      onContentChange(data.content);
      notify("success", "Portfolio content restored to defaults.");
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Reset failed."
      );
    } finally {
      setBusyReset(false);
    }
  }

  async function uploadToLibrary(file?: File | null) {
    if (!file) return;
    setUploadingMedia(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed.");
      onMediaChange([data.file, ...media]);
      notify("success", `Uploaded "${data.file.filename}"!`);
    } catch (err) {
      notify(
        "error",
        err instanceof Error ? err.message : "Upload failed."
      );
    } finally {
      setUploadingMedia(false);
      if (mediaInputRef.current) mediaInputRef.current.value = "";
    }
  }

  async function deleteMedia(id: string) {
    if (!window.confirm("Delete this uploaded file?")) return;
    try {
      const res = await fetch(
        `/api/admin/upload?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed.");
      onMediaChange(media.filter((m) => m.id !== id));
      notify("success", "Media file deleted.");
    } catch {
      notify("error", "Could not delete media file.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#c5f36a]/15 text-[#c5f36a]">
              <Database size={18} />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#f4f4f1]">
                Database & Storage Status
              </h3>
              <p className="text-xs text-[#8e969e]">
                Active engine:{" "}
                <strong className="text-[#c5f36a]">
                  {storageMode === "mongodb"
                    ? "MongoDB Connected (Production Ready)"
                    : "Local .data/ Fallback (Development Mode)"}
                </strong>
              </p>
            </div>
          </div>

          {storageMode === "local" ? (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
              <strong>Note for Vercel Deployment:</strong> Currently running on
              local file storage because <code className="text-white">MONGODB_URI</code>{" "}
              is not set in <code className="text-white">.env.local</code>. Add{" "}
              <code className="text-white">MONGODB_URI</code>,{" "}
              <code className="text-white">ADMIN_EMAIL</code>,{" "}
              <code className="text-white">ADMIN_PASSWORD</code>, and{" "}
              <code className="text-white">ADMIN_SESSION_SECRET</code> in your
              Vercel Project Settings → Environment Variables so changes &
              uploads persist permanently on your live site!
            </div>
          ) : (
            <div className="rounded-xl border border-[#c5f36a]/30 bg-[#c5f36a]/10 p-3.5 text-xs leading-relaxed text-[#d9f7a1]">
              MongoDB is connected! All projects, content updates, uploaded
              images/PDFs, and contact messages are persisted directly in your
              MongoDB database.
            </div>
          )}

          <div className="border-t border-white/10 pt-4">
            <h4 className="text-xs font-bold text-[#f4f4f1]">
              Backup & Restore
            </h4>
            <p className="mt-0.5 text-[11px] text-[#8e969e]">
              Export all portfolio data as JSON, restore from a backup file, or
              re-seed default content.
            </p>

            <div className="mt-3 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={exportBackup}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#c5f36a] px-3.5 py-2 text-xs font-bold text-[#10140b] hover:bg-[#d5ff86]"
              >
                <Download size={14} /> Export JSON
              </button>

              <input
                ref={importInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => handleImportFile(e.target.files?.[0])}
              />
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#30373d] bg-[#161b20] px-3.5 py-2 text-xs font-semibold text-[#d4d9dc] hover:border-[#c5f36a]"
              >
                <Upload size={14} /> Import JSON
              </button>

              <button
                type="button"
                disabled={busyReset}
                onClick={handleResetDefaults}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/20 disabled:opacity-50"
              >
                <RotateCcw size={14} /> Reset Defaults
              </button>
            </div>
          </div>
        </div>

        <form
          onSubmit={handlePasswordUpdate}
          className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#c5f36a]/15 text-[#c5f36a]">
              <KeyRound size={18} />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[#f4f4f1]">
                Admin Login Security
              </h3>
              <p className="text-xs text-[#8e969e]">
                Change your admin email or set a new encrypted login password.
              </p>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-[#c3c9cd]">
              Admin Email
            </label>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                Current Password
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
                placeholder="Enter current password"
                className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-[#c3c9cd]">
                New Password (min 6 chars)
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
                placeholder="Enter new password"
                className="w-full rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] outline-none focus:border-[#c5f36a]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={updatingAuth}
            className="inline-flex items-center gap-2 rounded-xl bg-[#c5f36a] px-4 py-2.5 text-xs font-bold text-[#10140b] transition hover:bg-[#d5ff86] disabled:opacity-60"
          >
            {updatingAuth && <Loader2 size={14} className="animate-spin" />}
            Update Login Credentials
          </button>
        </form>
      </div>

      <div className="space-y-4 rounded-2xl border border-white/10 bg-[#11151a] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-[#f4f4f1]">
              Uploaded Media Library ({media.length})
            </h3>
            <p className="text-xs text-[#8e969e]">
              Upload images or PDFs and copy their permanent URLs to use
              anywhere.
            </p>
          </div>

          <div>
            <input
              ref={mediaInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/avif,application/pdf"
              className="hidden"
              onChange={(e) => uploadToLibrary(e.target.files?.[0])}
            />
            <button
              type="button"
              disabled={uploadingMedia}
              onClick={() => mediaInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#3c4632] bg-[#192015] px-4 py-2 text-xs font-semibold text-[#c5f36a] hover:border-[#c5f36a]"
            >
              {uploadingMedia ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Upload size={14} />
              )}
              Upload File
            </button>
          </div>
        </div>

        {media.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#6e7780]">
            No custom files uploaded yet.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {media.map((item) => {
              const isPdf = item.mimeType === "application/pdf";
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0d1013]"
                >
                  <div className="flex h-32 items-center justify-center bg-[#090b0e] p-2">
                    {isPdf ? (
                      <FileText size={36} className="text-[#c5f36a]" />
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.url}
                        alt={item.filename}
                        className="max-h-28 w-auto rounded object-contain"
                      />
                    )}
                  </div>

                  <div className="space-y-2 p-3">
                    <p
                      className="truncate text-xs font-semibold text-[#f4f4f1]"
                      title={item.filename}
                    >
                      {item.filename}
                    </p>
                    <p className="text-[10px] text-[#6e7780]">
                      {(item.size / 1024).toFixed(1)} KB
                    </p>

                    <div className="flex items-center justify-between gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(item.url);
                          notify("success", "Media URL copied!");
                        }}
                        className="inline-flex flex-1 items-center justify-center gap-1 rounded-md border border-[#30373d] bg-[#161b20] py-1 text-[11px] text-[#c5f36a] hover:border-[#c5f36a]"
                      >
                        <Copy size={11} /> Copy URL
                      </button>

                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="grid h-7 w-7 place-items-center rounded-md border border-[#30373d] text-[#9da5ad] hover:text-white"
                      >
                        <ExternalLink size={12} />
                      </a>

                      <button
                        type="button"
                        onClick={() => deleteMedia(item.id)}
                        className="grid h-7 w-7 place-items-center rounded-md border border-[#30373d] text-[#9da5ad] hover:border-red-500/40 hover:text-red-400"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
