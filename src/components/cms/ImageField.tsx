"use client";

import { useRef, useState } from "react";

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  altValue?: string;
  onAltChange?: (alt: string) => void;
}

export function ImageField({
  label,
  value,
  onChange,
  altValue,
  onAltChange,
}: ImageFieldProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Upload failed");
      } else {
        onChange(data.url);
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-low p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-label text-label-md text-primary">{label}</span>
        <div className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-deep-academy-navy text-on-primary font-label text-label-sm hover:bg-secondary transition-colors cursor-pointer disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              upload
            </span>
            <span>{uploading ? "Uploading..." : "Upload New Image"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-4 rounded-md overflow-hidden border border-outline-variant bg-surface aspect-[4/3] flex items-center justify-center">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={altValue || label}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="font-body text-body-sm text-outline">No image</span>
          )}
        </div>
        <div className="sm:col-span-8 flex flex-col gap-2">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-on-surface-variant">
              Image URL (or upload above)
            </span>
            <input
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://... or /uploads/..."
              className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-mono text-body-sm text-on-surface focus:border-primary focus:outline-none"
            />
          </label>
          {typeof altValue === "string" && onAltChange && (
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-on-surface-variant">
                Image Alt Description
              </span>
              <input
                type="text"
                value={altValue}
                onChange={(e) => onAltChange(e.target.value)}
                className="w-full rounded border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
              />
            </label>
          )}
          {error && <p className="font-body text-body-sm text-error">{error}</p>}
        </div>
      </div>
    </div>
  );
}
