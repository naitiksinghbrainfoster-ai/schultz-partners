"use client";

import { useActionState } from "react";
import {
  saveSitePageUrl,
  saveSeoMetadata,
  type AdminActionState,
} from "./actions";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

const initialState: AdminActionState = { message: "", success: false };

export default function SeoMetadataForm({
  pagePath,
  pageId,
  currentPath,
  canEditUrl,
  urlEditorHref,
  title,
  description,
  keywords,
  robotsIndex,
  language,
}: {
  pagePath: string;
  pageId?: string;
  currentPath: string;
  canEditUrl: boolean;
  urlEditorHref?: string;
  title: string;
  description: string;
  keywords: string;
  robotsIndex: boolean;
  language: AdminLanguage;
}) {
  const [state, action, pending] = useActionState(
    saveSeoMetadata,
    initialState,
  );
  const [urlState, urlAction, urlPending] = useActionState(
    saveSitePageUrl,
    initialState,
  );

  return (
    <div className="border-t border-brand-border">
      <form action={action} className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
        <input name="page_path" type="hidden" value={pagePath} />
        <label className="text-xs font-semibold text-brand-slate">
          {translateAdminText(language, "SEO title")}
          <input
            className="mt-1.5 w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm font-normal text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            defaultValue={title}
            maxLength={200}
            name="title"
            required
          />
        </label>
        <label className="text-xs font-semibold text-brand-slate">
          {translateAdminText(language, "SEO description")}
          <textarea
            className="mt-1.5 min-h-24 w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm font-normal leading-relaxed text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            defaultValue={description}
            maxLength={500}
            name="description"
            required
            rows={3}
          />
        </label>
        <label className="text-xs font-semibold text-brand-slate sm:col-span-2">
          {translateAdminText(language, "SEO keywords")}
          <textarea
            className="mt-1.5 min-h-20 w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm font-normal leading-relaxed text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            defaultValue={keywords}
            name="keywords"
            placeholder={translateAdminText(
              language,
              "Separate keywords with commas",
            )}
            rows={2}
          />
        </label>
        <label className="text-xs font-semibold text-brand-slate sm:col-span-2">
          {translateAdminText(language, "Search engine visibility")}
          <select
            className="mt-1.5 block w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm font-normal text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            defaultValue={robotsIndex ? "index" : "noindex"}
            name="robots_index"
          >
            <option value="index">
              {translateAdminText(language, "Allow search engines to index")}
            </option>
            <option value="noindex">
              {translateAdminText(language, "Do not index this page")}
            </option>
          </select>
          <span className="mt-1.5 block font-normal leading-5 text-brand-muted">
            {translateAdminText(
              language,
              "Noindex affects search results only; the page remains public.",
            )}
          </span>
        </label>
        {state.message && (
          <p
            aria-live="polite"
            className={`rounded-sm px-3 py-2 text-sm sm:col-span-2 ${
              state.success
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
            role={state.success ? "status" : "alert"}
          >
            {translateAdminText(language, state.message)}
          </p>
        )}
        <div className="sm:col-span-2">
          <button
            className="rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate disabled:opacity-60"
            disabled={pending}
            type="submit"
          >
            {pending
              ? translateAdminText(language, "Saving...")
              : translateAdminText(language, "Save SEO settings")}
          </button>
        </div>
      </form>
      {canEditUrl ? (
        <form
          action={urlAction}
          className="grid gap-3 border-t border-brand-border bg-brand-offwhite p-4 sm:grid-cols-[1fr_auto] sm:items-end sm:p-5"
        >
          <input name="page_id" type="hidden" value={pageId} />
          <label className="text-xs font-semibold text-brand-slate">
            {translateAdminText(language, "Page URL")}
            <input
              className="mt-1.5 w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 font-mono text-sm font-normal text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={currentPath}
              name="current_path"
              placeholder="/new-page-url"
              required
            />
          </label>
          <button
            className="rounded-sm border border-brand-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white disabled:opacity-60"
            disabled={urlPending}
            type="submit"
          >
            {urlPending
              ? translateAdminText(language, "Saving...")
              : translateAdminText(language, "Save URL")}
          </button>
          {urlState.message && (
            <p
              aria-live="polite"
              className={`rounded-sm px-3 py-2 text-sm sm:col-span-2 ${
                urlState.success
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-800"
              }`}
              role={urlState.success ? "status" : "alert"}
            >
              {translateAdminText(language, urlState.message)}
            </p>
          )}
          <p className="text-xs leading-5 text-brand-muted sm:col-span-2">
            {translateAdminText(
              language,
              "Old URLs will redirect permanently. The homepage URL stays fixed.",
            )}
          </p>
        </form>
      ) : urlEditorHref ? (
        <div className="border-t border-brand-border bg-brand-offwhite px-4 py-3 text-xs text-brand-muted sm:px-5">
          {translateAdminText(language, "Edit this URL in the content editor:")}{" "}
          <a
            className="font-semibold text-brand-navy underline"
            href={urlEditorHref}
          >
            {translateAdminText(language, "Open editor")}
          </a>
        </div>
      ) : null}
    </div>
  );
}
