"use client";

import { useRef, useState } from "react";
import {
  ExternalLink,
  FileText,
  Image as ImageIcon,
  Loader2,
  Upload,
} from "lucide-react";

type FileUploadFieldProps = {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  accept?: string;
  kind?: "image" | "pdf" | "any";
  placeholder?: string;
  helperText?: string;
  onUploaded?: () => void;
};

async function optimizeImageFile(file: File): Promise<File> {
  const compressible =
    file.type === "image/png" ||
    file.type === "image/jpeg" ||
    file.type === "image/webp";

  if (!compressible || file.size < 160 * 1024) {
    return file;
  }

  return new Promise((resolve) => {
    const img = new window.Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxWidth = 1600;
      const maxHeight = 1200;
      let { width, height } = img;

      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob || blob.size >= file.size) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "");
          resolve(
            new File([blob], `${baseName}.webp`, {
              type: "image/webp",
            })
          );
        },
        "image/webp",
        0.85
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export default function FileUploadField({
  label,
  value,
  onChange,
  accept = "image/png,image/jpeg,image/webp,image/gif,image/svg+xml,image/avif",
  kind = "image",
  placeholder = "/images/project.webp or https://...",
  helperText,
  onUploaded,
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(file?: File | null) {
    if (!file) return;
    setUploading(true);
    setError(null);

    try {
      const preparedFile = await optimizeImageFile(file);
      const formData = new FormData();
      formData.append("file", preparedFile);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Upload failed.");
      }

      onChange(data.file.url);
      onUploaded?.();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not upload file."
      );
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    }
  }

  const isPdf =
    kind === "pdf" || value.toLowerCase().endsWith(".pdf");

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium tracking-wide text-[#c3c9cd]">
          {label}
        </label>
        {value && (
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] text-[#c5f36a] hover:underline"
          >
            Open file <ExternalLink size={12} />
          </a>
        )}
      </div>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-[#30373d] bg-[#0d1013] px-3.5 py-2.5 text-xs text-[#f4f4f1] placeholder-[#5e6870] outline-none transition focus:border-[#c5f36a]"
        />

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFileSelect(e.target.files?.[0])}
        />

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#3a4332] bg-[#171d14] px-4 py-2.5 text-xs font-semibold text-[#c5f36a] transition hover:border-[#c5f36a] hover:bg-[#1e271a] disabled:opacity-60"
        >
          {uploading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Uploading...
            </>
          ) : (
            <>
              <Upload size={14} />
              Upload {kind === "pdf" ? "PDF" : "Image"}
            </>
          )}
        </button>
      </div>

      {helperText && (
        <p className="text-[11px] text-[#7f8990]">{helperText}</p>
      )}

      {error && (
        <p className="text-xs text-red-400">{error}</p>
      )}

      {value && !isPdf && kind === "image" && (
        <div className="relative mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#0d1013]">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 text-[10px] tracking-wider text-[#8e969e]">
            <span className="inline-flex items-center gap-1.5">
              <ImageIcon size={12} className="text-[#c5f36a]" />
              LIVE PREVIEW
            </span>
            <span className="truncate max-w-[240px]">{value}</span>
          </div>
          <div className="flex max-h-48 items-center justify-center bg-[#090b0e] p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt="Preview"
              className="max-h-44 w-auto rounded-lg object-contain"
            />
          </div>
        </div>
      )}

      {value && isPdf && (
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0d1013] px-3.5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-2 text-[#d4d9dc] truncate">
            <FileText size={16} className="text-[#c5f36a] shrink-0" />
            <span className="truncate">{value}</span>
          </span>
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 shrink-0 rounded-md bg-[#c5f36a]/15 px-2.5 py-1 text-[11px] font-semibold text-[#c5f36a] hover:bg-[#c5f36a]/25"
          >
            Preview PDF
          </a>
        </div>
      )}
    </div>
  );
}
