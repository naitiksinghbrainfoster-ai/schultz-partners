"use client";

import { useActionState } from "react";
import { useState } from "react";
import { saveContent, type AdminActionState } from "./actions";
import type { SiteContentEntry } from "@/lib/cms";
import MediaReferenceField from "./MediaReferenceField";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

const initialState: AdminActionState = { message: "", success: false };

export type ContentFormPreset = {
  section_name: string;
  content_key: string;
  label: string;
  content_type: SiteContentEntry["content_type"];
  defaultValue: string;
  sort_order: number;
};

export default function ContentForm({
  entry,
  pagePath,
  preset,
  language = "de",
}: {
  entry?: SiteContentEntry;
  pagePath?: string;
  preset?: ContentFormPreset;
  language?: AdminLanguage;
}) {
  const [state, action, pending] = useActionState(saveContent, initialState);
  const type = entry?.content_type ?? preset?.content_type ?? "text";
  const [contentType, setContentType] = useState(type);
  const formId =
    entry?.id ??
    `${pagePath ?? "new"}-${preset?.content_key ?? "new"}`.replace(
      /[^a-z0-9]+/gi,
      "-",
    );

  return (
    <form action={action} className="grid gap-4 rounded-sm border border-brand-border bg-[#fbfbfa] p-4 md:grid-cols-2">
      <input name="id" type="hidden" value={entry?.id ?? ""} />
      {preset ? (
        <>
          <input name="section_name" type="hidden" value={preset.section_name} />
          <input
            name="page_path"
            type="hidden"
            value={entry?.page_path ?? pagePath ?? "/"}
          />
          <input name="label" type="hidden" value={preset.label} />
          <input name="content_key" type="hidden" value={preset.content_key} />
          <input name="content_type" type="hidden" value={preset.content_type} />
          <input name="is_published" type="hidden" value="on" />
          <input
            name="sort_order"
            type="hidden"
            value={entry?.sort_order ?? preset.sort_order}
          />
          <p className="text-sm font-semibold text-brand-navy md:col-span-2">
            {preset.label}
          </p>
        </>
      ) : (
        <>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`section-${formId}`}>
              {translateAdminText(language, "Section heading")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={entry?.section_name ?? (pagePath === "/" ? "Startseite" : "Allgemein")}
              id={`section-${formId}`}
              name="section_name"
              placeholder={translateAdminText(language, "Hero / Personalberatung / Zahlen")}
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`path-${formId}`}>
              {translateAdminText(language, "Page path")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={entry?.page_path ?? pagePath ?? "/"}
              id={`path-${formId}`}
              name="page_path"
              placeholder="/"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`label-${formId}`}>
              {translateAdminText(language, "Editor label")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={entry?.label ?? ""}
              id={`label-${formId}`}
              name="label"
              placeholder={translateAdminText(language, "Homepage headline")}
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`key-${formId}`}>
              {translateAdminText(language, "Content key")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={entry?.content_key ?? ""}
              id={`key-${formId}`}
              name="content_key"
              placeholder="hero.title"
              required
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`type-${formId}`}>
              {translateAdminText(language, "Content type")}
            </label>
            <select
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={type}
              id={`type-${formId}`}
              name="content_type"
              onChange={(event) => setContentType(event.target.value as SiteContentEntry["content_type"])}
            >
              <option value="text">{translateAdminText(language, "Text")}</option>
              <option value="image">{translateAdminText(language, "Image")}</option>
              <option value="url">URL</option>
            </select>
          </div>
        </>
      )}
      <div className="md:col-span-2">
        {contentType === "image" ? (
          <MediaReferenceField
            defaultValue={entry?.content_value ?? preset?.defaultValue ?? ""}
            id={`value-${formId}`}
            label={translateAdminText(language, preset ? "Content value" : "Value")}
            language={language}
            name="content_value"
            placeholder={translateAdminText(language, "Text, image URL, or link")}
          />
        ) : (
          <>
            <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`value-${formId}`}>
              {translateAdminText(language, preset ? "Content value" : "Value")}
            </label>
            <textarea
              className="min-h-24 w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={entry?.content_value ?? preset?.defaultValue ?? ""}
              id={`value-${formId}`}
              name="content_value"
              placeholder={translateAdminText(language, "Text, image URL, or link")}
              required={Boolean(preset)}
              rows={3}
            />
          </>
        )}
      </div>
      {(!preset || contentType === "image") && (
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`upload-${formId}`}>
            {translateAdminText(language, "Upload image (optional, max 10 MB)")}
          </label>
          <input
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            className="block w-full text-sm text-brand-muted file:mr-3 file:rounded-sm file:border-0 file:bg-brand-offwhite file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-navy"
            id={`upload-${formId}`}
            name="image_file"
            type="file"
          />
        </div>
      )}
      {!preset && (
        <div className="flex items-end gap-5">
          <label className="flex items-center gap-2 text-sm text-[#44474c]">
            <input
              defaultChecked={entry?.is_published ?? true}
              name="is_published"
              type="checkbox"
            />
            {translateAdminText(language, "Published")}
          </label>
          <label className="flex items-center gap-2 text-sm text-[#44474c]">
            {translateAdminText(language, "Order")}
            <input
              className="w-20 rounded-sm border border-brand-border px-2 py-1.5"
              defaultValue={entry?.sort_order ?? 0}
              min={0}
              name="sort_order"
              type="number"
            />
          </label>
        </div>
      )}
      {state.message && (
        <p
          aria-live="polite"
          className={`rounded px-3 py-2 text-sm md:col-span-2 ${
            state.success
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
          role={state.success ? "status" : "alert"}
        >
          {translateAdminText(language, state.message)}
        </p>
      )}
      <div className="flex flex-wrap gap-3 md:col-span-2">
        <button
          className="rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          {pending
            ? translateAdminText(language, "Saving...")
            : preset
              ? translateAdminText(language, "Save hero section")
              : entry
                ? translateAdminText(language, "Save changes")
                : translateAdminText(language, "Add content")}
        </button>
        {entry && !preset && (
          <a
            className="self-center text-xs font-medium text-brand-muted underline underline-offset-4 hover:text-brand-navy"
            href={entry.content_value}
            rel="noreferrer"
            target="_blank"
          >
            {translateAdminText(language, "Preview current value")}
          </a>
        )}
      </div>
    </form>
  );
}
