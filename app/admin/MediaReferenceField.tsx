"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { AdminLanguage } from "@/lib/admin-language";
import { translateAdminText } from "@/lib/admin-language";
import type { MediaAsset } from "@/lib/media-gallery";
import { loadMediaAssetsForPicker } from "./media-actions";

type Props = {
  id: string;
  label: string;
  name: string;
  defaultValue: string;
  placeholder?: string;
  language: AdminLanguage;
  required?: boolean;
};

export default function MediaReferenceField({
  id,
  label,
  name,
  defaultValue,
  placeholder,
  language,
  required = false,
}: Props) {
  const [value, setValue] = useState(defaultValue);
  const [assets, setAssets] = useState<MediaAsset[] | null>(null);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const filteredAssets = useMemo(() => {
    const query = search.trim().toLowerCase();
    return (assets ?? []).filter(
      (asset) =>
        asset.mimeType.startsWith("image/") &&
        asset.fileName.toLowerCase().includes(query),
    );
  }, [assets, search]);

  const openPicker = async () => {
    setIsOpen(true);
    setErrorMessage("");
    if (assets) return;

    setIsLoading(true);
    try {
      const gallery = await loadMediaAssetsForPicker();
      setAssets(gallery.assets);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : translateAdminText(language, "Could not load media library."),
      );
    } finally {
      setIsLoading(false);
    }
  };

  const selectAsset = (asset: MediaAsset) => {
    setValue(asset.url);
    setIsOpen(false);
  };

  return (
    <>
      <div className="space-y-2">
        <label
          className="mb-1.5 block text-xs font-semibold text-[#44474c]"
          htmlFor={id}
        >
          {label}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input
            className="min-w-0 flex-1 rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={id}
            name={name}
            onChange={(event) => setValue(event.target.value)}
            placeholder={placeholder}
            required={required}
            value={value}
          />
          <button
            className="min-h-10 shrink-0 rounded-sm border border-brand-border bg-white px-3 text-xs font-semibold text-brand-navy hover:border-brand-gold"
            onClick={() => void openPicker()}
            type="button"
          >
            {translateAdminText(language, "Select from gallery")}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            aria-labelledby={`${id}-picker-title`}
            aria-modal="true"
            className="flex max-h-[85vh] w-full max-w-4xl flex-col rounded-sm bg-white shadow-2xl"
            role="dialog"
          >
            <header className="flex items-center justify-between gap-4 border-b border-brand-border p-4">
              <h2
                className="font-serif text-xl font-semibold text-brand-navy"
                id={`${id}-picker-title`}
              >
                {translateAdminText(language, "Choose an image")}
              </h2>
              <button
                aria-label={translateAdminText(language, "Close")}
                className="rounded-sm px-3 py-2 text-sm text-brand-muted hover:bg-brand-offwhite"
                onClick={() => setIsOpen(false)}
                type="button"
              >
                ×
              </button>
            </header>
            <div className="border-b border-brand-border p-4">
              <label className="sr-only" htmlFor={`${id}-picker-search`}>
                {translateAdminText(language, "Search by filename")}
              </label>
              <input
                autoFocus
                className="w-full rounded-sm border border-brand-border px-3 py-2 text-sm"
                id={`${id}-picker-search`}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={translateAdminText(language, "Search by filename")}
                value={search}
              />
            </div>
            {isLoading ? (
              <p className="p-8 text-center text-sm text-brand-muted" role="status">
                {translateAdminText(language, "Loading media...")}
              </p>
            ) : errorMessage ? (
              <p className="m-4 rounded-sm bg-red-50 p-3 text-sm text-red-800" role="alert">
                {errorMessage}
              </p>
            ) : filteredAssets.length === 0 ? (
              <p className="p-8 text-center text-sm text-brand-muted">
                {translateAdminText(language, "No images match.")}
              </p>
            ) : (
              <div className="grid flex-1 grid-cols-2 gap-3 overflow-y-auto p-4 sm:grid-cols-3 lg:grid-cols-4">
                {filteredAssets.map((asset) => (
                  <button
                    className="overflow-hidden rounded-sm border border-brand-border text-left hover:border-brand-gold focus:outline-none focus:ring-2 focus:ring-brand-gold"
                    key={asset.id}
                    onClick={() => selectAsset(asset)}
                    type="button"
                  >
                    <span className="relative block aspect-[4/3] bg-brand-offwhite">
                      <Image
                        alt=""
                        className="object-cover"
                        fill
                        sizes="(max-width: 639px) 50vw, 25vw"
                        src={asset.url}
                        unoptimized
                      />
                    </span>
                    <span className="block truncate p-2 text-xs font-medium text-brand-navy">
                      {asset.fileName}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
