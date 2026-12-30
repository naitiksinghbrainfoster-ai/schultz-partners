"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { formatEbookPriceInput } from "@/lib/ebook-price.mjs";
import type { Ebook } from "@/lib/ebooks";
import { slugify } from "@/lib/slugify";
import { deleteEbook, saveEbook, type EbookActionState } from "./ebook-actions";
import MediaPicker from "./MediaPicker";

const initialState: EbookActionState = { message: "", success: false };

function EbookEditor({ ebook }: { ebook?: Ebook }) {
  const [saveState, saveAction, savePending] = useActionState(
    saveEbook,
    initialState,
  );
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteEbook,
    initialState,
  );
  const [title, setTitle] = useState(ebook?.title ?? "");
  const [slug, setSlug] = useState(ebook?.slug ?? "");
  const [coverImage, setCoverImage] = useState(ebook?.cover_image ?? "");

  return (
    <article className="space-y-5 border border-brand-border bg-white p-5 shadow-sm sm:p-6">
      <header className="border-b border-brand-border pb-5">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold">
          {ebook ? "E-Book bearbeiten" : "Neues E-Book"}
        </p>
        <h3 className="mt-1 font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
          {ebook ? ebook.title : "E-Book anlegen"}
        </h3>
      </header>

      <form action={saveAction} className="grid gap-4 md:grid-cols-2">
        <input name="id" type="hidden" value={ebook?.id ?? ""} />
        <input name="slug" type="hidden" value={slug} />
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor={`ebook-title-${ebook?.id ?? "new"}`}
          >
            Titel
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`ebook-title-${ebook?.id ?? "new"}`}
            maxLength={200}
            name="title"
            onChange={(event) => {
              const nextTitle = event.target.value;
              setTitle(nextTitle);
              if (!ebook) setSlug(slugify(nextTitle));
            }}
            required
            value={title}
          />
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor={`ebook-price-${ebook?.id ?? "new"}`}
          >
            Preis (EUR)
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`ebook-price-${ebook?.id ?? "new"}`}
            inputMode="decimal"
            maxLength={13}
            name="price_eur"
            placeholder="19,99"
            required
            type="text"
            defaultValue={formatEbookPriceInput(ebook?.price_cents ?? 0)}
          />
          <p className="mt-1 text-[11px] leading-5 text-brand-muted">
            Preis in Euro, z. B. 19,99.
          </p>
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor={`ebook-short-${ebook?.id ?? "new"}`}
          >
            Kurzbeschreibung
          </label>
          <textarea
            className="min-h-20 w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`ebook-short-${ebook?.id ?? "new"}`}
            maxLength={500}
            name="short_description"
            required
            defaultValue={ebook?.short_description ?? ""}
          />
        </div>
        <div className="md:col-span-2">
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor={`ebook-description-${ebook?.id ?? "new"}`}
          >
            Vollständige Beschreibung (optional)
          </label>
          <textarea
            className="min-h-32 w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm leading-6 outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`ebook-description-${ebook?.id ?? "new"}`}
            maxLength={100000}
            name="full_description"
            defaultValue={ebook?.full_description ?? ""}
          />
        </div>
        <div className="md:col-span-2">
          <input name="cover_image" type="hidden" value={coverImage} />
          <MediaPicker
            label="Cover-Bild aus der Mediengalerie"
            onChange={({ url }) => setCoverImage(url)}
            value={coverImage}
          />
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor={`ebook-button-text-${ebook?.id ?? "new"}`}
          >
            Kaufbutton-Text
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`ebook-button-text-${ebook?.id ?? "new"}`}
            maxLength={100}
            name="button_text"
            defaultValue={ebook?.button_text ?? "Jetzt kaufen"}
            required
          />
        </div>
        <div className="md:col-span-2">
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor={`ebook-checkout-url-${ebook?.id ?? "new"}`}
          >
            Digistore24-Produkt- oder Checkout-URL
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`ebook-checkout-url-${ebook?.id ?? "new"}`}
            maxLength={2048}
            name="checkout_url"
            placeholder="https://www.checkout-ds24.com/product/795116"
            type="url"
            defaultValue={ebook?.checkout_url ?? ""}
          />
          <p className="mt-1 text-[11px] leading-5 text-brand-muted">
            Zum Veröffentlichen erforderlich. Käufe werden direkt bei Digistore24 abgewickelt.
          </p>
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-brand-slate"
            htmlFor={`ebook-order-${ebook?.id ?? "new"}`}
          >
            Anzeigereihenfolge
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`ebook-order-${ebook?.id ?? "new"}`}
            max={100000}
            min={0}
            name="sort_order"
            type="number"
            defaultValue={ebook?.sort_order ?? 0}
          />
        </div>
        <label className="flex items-center gap-2 text-sm font-medium text-brand-slate">
          <input
            className="h-4 w-4 accent-[#0a192f]"
            defaultChecked={ebook?.is_published ?? false}
            name="is_published"
            type="checkbox"
          />
          Veröffentlicht
        </label>

        {saveState.message && (
          <p
            aria-live="polite"
            className={`rounded-sm border px-3 py-2 text-sm md:col-span-2 ${
              saveState.success
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
            role={saveState.success ? "status" : "alert"}
          >
            {saveState.message}
          </p>
        )}

        <div className="flex flex-wrap gap-3 md:col-span-2">
          <button
            className="min-h-11 rounded-sm bg-brand-navy px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-brand-slate disabled:opacity-60"
            disabled={savePending}
            type="submit"
          >
            {savePending ? "Speichern ..." : "E-Book speichern"}
          </button>
        </div>
      </form>

      {ebook && (
        <form
          action={deleteAction}
          className="flex flex-wrap items-center gap-3"
          onSubmit={(event) => {
            if (!window.confirm("Dieses E-Book wirklich löschen?")) {
              event.preventDefault();
            }
          }}
        >
          <input name="id" type="hidden" value={ebook.id} />
          <button
            className="min-h-11 rounded-sm border border-red-300 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-red-800 hover:bg-red-50 disabled:opacity-60"
            disabled={deletePending}
            type="submit"
          >
            {deletePending ? "Löschen ..." : "E-Book löschen"}
          </button>
          {deleteState.message && (
            <p
              aria-live="polite"
              className={`text-sm ${
                deleteState.success ? "text-emerald-800" : "text-red-800"
              }`}
              role={deleteState.success ? "status" : "alert"}
            >
              {deleteState.message}
            </p>
          )}
        </form>
      )}
    </article>
  );
}

export default function EbookManagement({
  ebooks,
  error,
  ebookPage,
  ebookPageCount,
}: {
  ebooks: Ebook[];
  error: string | null;
  ebookPage: number;
  ebookPageCount: number;
}) {
  return (
    <section className="space-y-4">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-brand-navy">
          E-Books
        </h2>
        <p className="mt-1 text-sm leading-6 text-brand-muted">
          Verwalten Sie E-Book-Karten und deren Digistore24-Kauflinks.
        </p>
      </div>
      {error ? (
        <p
          className="rounded-sm border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
          role="alert"
        >
          E-Books konnten nicht geladen werden: {error}
        </p>
      ) : (
        <>
          <EbookEditor />
          {ebooks.map((ebook) => (
            <details
              className="group overflow-hidden border border-brand-border bg-white shadow-sm"
              key={ebook.id}
            >
              <summary className="grid cursor-pointer list-none grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 p-4 marker:hidden sm:p-5">
                <div className="relative h-20 w-16 overflow-hidden rounded-sm bg-brand-offwhite">
                  <Image
                    alt=""
                    className="object-contain"
                    fill
                    src={ebook.cover_image}
                    unoptimized
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-semibold text-brand-navy">
                    {ebook.title}
                  </p>
                  <p className="mt-1 line-clamp-1 text-xs text-brand-muted">
                    {ebook.short_description}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                    ebook.is_published
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {ebook.is_published ? "Veröffentlicht" : "Entwurf"}
                </span>
              </summary>
              <div className="border-t border-brand-border p-4 sm:p-5">
                <EbookEditor ebook={ebook} />
              </div>
            </details>
          ))}
          {!ebooks.length && (
            <p className="text-sm text-brand-muted">
              Es gibt noch keine E-Books. Legen Sie oben den ersten Eintrag an.
            </p>
          )}
          {ebookPageCount > 1 && (
            <nav
              aria-label="E-Book-Verwaltungsseiten"
              className="flex items-center justify-center gap-4 text-sm"
            >
              {ebookPage > 1 && (
                <a
                  className="text-brand-navy underline underline-offset-4"
                  href={`/admin/ebooks?page=${ebookPage - 1}`}
                >
                  Zurück
                </a>
              )}
              <span className="text-brand-muted">
                Seite {ebookPage} von {ebookPageCount}
              </span>
              {ebookPage < ebookPageCount && (
                <a
                  className="text-brand-navy underline underline-offset-4"
                  href={`/admin/ebooks?page=${ebookPage + 1}`}
                >
                  Weiter
                </a>
              )}
            </nav>
          )}
        </>
      )}
    </section>
  );
}
