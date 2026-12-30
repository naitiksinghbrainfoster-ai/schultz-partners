"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type MediaPickerAsset = {
  id: string;
  url: string;
  fileName: string;
  mimeType: string;
};

type MediaPickerProps = {
  label: string;
  value: string;
  mediaId?: string;
  onChange: (image: { url: string; mediaId: string }) => void;
};

function getErrorMessage(body: unknown, fallback: string) {
  if (
    typeof body === "object" &&
    body !== null &&
    "error" in body &&
    typeof body.error === "string"
  ) {
    return body.error;
  }
  return fallback;
}

export default function MediaPicker({
  label,
  value,
  mediaId = "",
  onChange,
}: MediaPickerProps) {
  const uploadInput = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [assets, setAssets] = useState<MediaPickerAsset[]>([]);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(mediaId);
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const filteredAssets = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return assets.filter(
      (asset) =>
        !normalizedQuery ||
        asset.fileName.toLowerCase().includes(normalizedQuery),
    );
  }, [assets, query]);

  const openGallery = async () => {
    setIsOpen(true);
    setError("");
    setQuery("");
    setSelectedId(
      mediaId || assets.find((asset) => asset.url === value)?.id || "",
    );
    setIsLoading(true);

    try {
      const response = await fetch("/api/admin/media/assets", {
        cache: "no-store",
      });
      const body: unknown = await response.json();
      if (!response.ok) {
        throw new Error(getErrorMessage(body, "Could not load Media Gallery."));
      }
      if (
        typeof body !== "object" ||
        body === null ||
        !("assets" in body) ||
        !Array.isArray(body.assets)
      ) {
        throw new Error("The Media Gallery returned an invalid response.");
      }
      const loadedAssets = body.assets as MediaPickerAsset[];
      setAssets(loadedAssets);
      setSelectedId((current) =>
        loadedAssets.some((asset) => asset.id === current)
          ? current
          : loadedAssets.find((asset) => asset.url === value)?.id ?? "",
      );
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not load Media Gallery.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const uploadNewImage = async (file?: File) => {
    if (!file) return;
    setIsUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.set("file", file);
      const response = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: formData,
      });
      const body: unknown = await response.json();
      if (!response.ok) {
        throw new Error(getErrorMessage(body, "Image upload failed."));
      }
      if (
        typeof body !== "object" ||
        body === null ||
        !("id" in body) ||
        typeof body.id !== "string" ||
        !("url" in body) ||
        typeof body.url !== "string"
      ) {
        throw new Error("The Media Gallery returned an invalid upload response.");
      }

      const asset: MediaPickerAsset = {
        id: body.id,
        url: body.url,
        fileName: "fileName" in body && typeof body.fileName === "string"
          ? body.fileName
          : file.name,
        mimeType: file.type,
      };
      setAssets((current) => [
        asset,
        ...current.filter((entry) => entry.id !== asset.id),
      ]);
      onChange({ url: asset.url, mediaId: asset.id });
      setIsOpen(false);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Image upload failed.");
    } finally {
      setIsUploading(false);
      if (uploadInput.current) uploadInput.current.value = "";
    }
  };

  const selectedAsset = assets.find((asset) => asset.id === selectedId);

  return (
    <div className="space-y-2">
      <span className="block text-xs font-semibold text-brand-slate">{label}</span>
      <div className="flex flex-wrap gap-2">
        <button
          className="rounded-sm bg-brand-navy px-3 py-2 text-xs font-semibold text-white hover:bg-brand-slate disabled:opacity-60"
          disabled={isUploading}
          onClick={() => void openGallery()}
          type="button"
        >
          Choose from Media Gallery
        </button>
        {value && (
          <button
            className="rounded-sm border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
            onClick={() => onChange({ url: "", mediaId: "" })}
            type="button"
          >
            Remove image
          </button>
        )}
      </div>
      <label className="block">
        <span className="mb-1.5 block text-[11px] font-medium text-brand-muted">
          Image URL
        </span>
        <input
          className="w-full rounded-sm border border-brand-border bg-white px-3 py-2 text-xs text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          onChange={(event) =>
            onChange({ url: event.target.value, mediaId: "" })
          }
          placeholder="Paste an image URL"
          value={value}
        />
      </label>
      {value ? (
        <div className="flex min-h-28 items-center justify-center overflow-hidden rounded-sm border border-brand-border bg-white p-2">
          <img
            alt="Selected image preview"
            className="max-h-44 max-w-full object-contain"
            src={value}
          />
        </div>
      ) : (
        <p className="rounded-sm border border-dashed border-brand-border px-3 py-5 text-center text-xs text-brand-muted">
          No image selected.
        </p>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-3 sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            aria-labelledby="media-picker-title"
            aria-modal="true"
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm bg-white shadow-2xl"
            role="dialog"
          >
            <header className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border px-4 py-4 sm:px-6">
              <div>
                <h2
                  className="font-serif text-xl font-semibold text-brand-navy"
                  id="media-picker-title"
                >
                  Choose an image
                </h2>
                <p className="mt-1 text-xs text-brand-muted">
                  Browse the existing Media Gallery or upload a new image.
                </p>
              </div>
              <button
                aria-label="Close Media Gallery"
                className="rounded-sm border border-brand-border px-3 py-2 text-sm text-brand-slate hover:bg-brand-offwhite"
                onClick={() => setIsOpen(false)}
                type="button"
              >
                Close
              </button>
            </header>

            <div className="flex flex-wrap items-center gap-3 border-b border-brand-border bg-[#fbfbfa] px-4 py-3 sm:px-6">
              <input
                className="min-w-48 flex-1 rounded-sm border border-brand-border bg-white px-3 py-2 text-sm outline-none focus:border-brand-gold"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search images by filename"
                value={query}
              />
              <input
                accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                className="hidden"
                disabled={isUploading}
                onChange={(event) => {
                  void uploadNewImage(event.currentTarget.files?.[0]);
                }}
                ref={uploadInput}
                type="file"
              />
              <button
                className="rounded-sm border border-brand-navy px-3 py-2 text-xs font-semibold text-brand-navy hover:bg-white disabled:opacity-60"
                disabled={isUploading}
                onClick={() => uploadInput.current?.click()}
                type="button"
              >
                {isUploading ? "Uploading..." : "Upload New Image"}
              </button>
              <p className="w-full text-[11px] text-brand-muted">
                JPG, PNG, WebP, GIF or SVG · up to 10 MB
              </p>
            </div>

            {error && (
              <p
                aria-live="polite"
                className="mx-4 mt-3 rounded-sm bg-red-50 px-3 py-2 text-xs text-red-800 sm:mx-6"
                role="alert"
              >
                {error}
              </p>
            )}

            <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
              {isLoading ? (
                <p className="py-12 text-center text-sm text-brand-muted">
                  Loading Media Gallery...
                </p>
              ) : filteredAssets.length > 0 ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {filteredAssets.map((asset) => (
                    <button
                      aria-pressed={selectedId === asset.id}
                      className={`overflow-hidden rounded-sm border text-left transition-colors ${
                        selectedId === asset.id
                          ? "border-brand-navy ring-2 ring-brand-gold"
                          : "border-brand-border hover:border-brand-gold"
                      }`}
                      key={asset.id}
                      onClick={() => setSelectedId(asset.id)}
                      type="button"
                    >
                      <span className="flex h-28 items-center justify-center bg-[#f3f4f6] p-2">
                        <img
                          alt=""
                          className="max-h-full max-w-full object-contain"
                          loading="lazy"
                          src={asset.url}
                        />
                      </span>
                      <span className="block truncate px-2 py-2 text-[11px] font-medium text-brand-slate">
                        {asset.fileName}
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="py-12 text-center text-sm text-brand-muted">
                  {assets.length
                    ? "No images match your search."
                    : "No images are available in the Media Gallery yet."}
                </p>
              )}
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border bg-[#fbfbfa] px-4 py-3 sm:px-6">
              <p className="min-w-0 truncate text-xs text-brand-muted">
                {selectedAsset ? `Selected: ${selectedAsset.fileName}` : "Select an image to preview it."}
              </p>
              <div className="flex gap-2">
                <button
                  className="rounded-sm border border-brand-border px-4 py-2 text-xs font-semibold text-brand-slate hover:bg-white"
                  onClick={() => setIsOpen(false)}
                  type="button"
                >
                  Cancel
                </button>
                <button
                  className="rounded-sm bg-brand-navy px-4 py-2 text-xs font-semibold text-white hover:bg-brand-slate disabled:opacity-50"
                  disabled={!selectedAsset || isLoading || isUploading}
                  onClick={() => {
                    if (!selectedAsset) return;
                    onChange({
                      url: selectedAsset.url,
                      mediaId: selectedAsset.id,
                    });
                    setIsOpen(false);
                  }}
                  type="button"
                >
                  Use selected image
                </button>
              </div>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}
