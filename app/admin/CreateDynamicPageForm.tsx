"use client";

import { useActionState, useState } from "react";
import {
  createDynamicPage,
  type DynamicPageActionResult,
} from "./dynamic-page-actions";
import {
  footerMenuItems,
  getDefaultHeaderMenuParent,
  headerMenuGroups,
} from "@/lib/site-navigation";
import { slugify } from "@/lib/slugify";

const initialState: DynamicPageActionResult = { success: false, message: "" };

export default function CreateDynamicPageForm({
  parents,
}: {
  parents: { path: string; title: string }[];
}) {
  const [state, action, pending] = useActionState(createDynamicPage, initialState);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [parentPath, setParentPath] = useState("/personalberatung/karriereberatung");
  const [placement, setPlacement] = useState("none");
  const [headerParent, setHeaderParent] = useState(
    getDefaultHeaderMenuParent("/personalberatung/karriereberatung"),
  );
  const [headerParentManuallyEdited, setHeaderParentManuallyEdited] = useState(false);
  const [footerParent, setFooterParent] = useState<string>(footerMenuItems[0].id);
  const normalizedParentPath = parentPath.replace(/\/+$/, "");
  const urlPreview = `${normalizedParentPath}/${slug}/`;

  return (
    <form action={action} className="space-y-5 rounded-sm border border-brand-border bg-white p-5 shadow-sm sm:p-7">
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-brand-slate" htmlFor="dynamic-page-title">
          Page title
        </label>
        <input
          className="w-full rounded-sm border border-brand-border px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none"
          id="dynamic-page-title"
          maxLength={120}
          name="title"
          onChange={(event) => {
            const nextTitle = event.target.value;
            setTitle(nextTitle);
            if (!slugManuallyEdited) {
              setSlug(slugify(nextTitle));
            }
          }}
          placeholder="e.g. Coaching for executives"
          required
          value={title}
        />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-brand-slate" htmlFor="dynamic-page-parent">
            Parent page
          </label>
          <select
            className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none"
            id="dynamic-page-parent"
            name="parent_path"
            onChange={(event) => {
              const nextParentPath = event.target.value;
              setParentPath(nextParentPath);
              if (!headerParentManuallyEdited) {
                setHeaderParent(getDefaultHeaderMenuParent(nextParentPath));
              }
            }}
            value={parentPath}
          >
            {parents.map((parent) => (
              <option key={parent.path} value={parent.path}>
                {parent.title} — {parent.path}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold text-brand-slate" htmlFor="dynamic-page-slug">
            URL slug
          </label>
          <input
            className="w-full rounded-sm border border-brand-border px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none"
            id="dynamic-page-slug"
            name="slug"
            onChange={(event) => {
              setSlug(event.target.value);
              setSlugManuallyEdited(true);
            }}
            placeholder="new-page-name"
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            required
            value={slug}
          />
          <p className="mt-1 text-[11px] text-brand-muted">
            Lowercase letters, numbers and hyphens only.
          </p>
          <button
            className="mt-2 text-[11px] font-semibold text-brand-navy underline underline-offset-2 hover:text-brand-gold"
            onClick={() => {
              setSlug(slugify(title));
              setSlugManuallyEdited(false);
            }}
            type="button"
          >
            Reset to auto-generated
          </button>
          {slug && (
            <p className="mt-2 break-all text-xs text-brand-muted">
              URL preview: <span className="font-mono text-brand-navy">{urlPreview}</span>
            </p>
          )}
        </div>
      </div>
      <div className="border-t border-brand-border pt-5">
        <h2 className="mb-1 text-sm font-semibold text-brand-navy">Page Placement</h2>
        <p className="mb-4 text-xs leading-5 text-brand-muted">
          This controls navigation only. It does not change the page URL hierarchy selected above.
        </p>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Navigation location</span>
          <select
            className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none sm:max-w-md"
            name="navigation_placement"
            onChange={(event) => setPlacement(event.target.value)}
            value={placement}
          >
            <option value="header">Header Menu</option>
            <option value="footer">Footer Menu</option>
            <option value="none">None (Don&apos;t show in navigation)</option>
          </select>
        </label>
        {placement === "header" && (
          <label className="mt-4 block sm:max-w-md">
            <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Header parent menu item</span>
            <select
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none"
              name="navigation_parent"
              onChange={(event) => {
                setHeaderParent(event.target.value);
                setHeaderParentManuallyEdited(true);
              }}
              value={headerParent}
            >
              {headerMenuGroups.map((menu) => (
                <option key={menu.id} value={menu.id}>{menu.label}</option>
              ))}
            </select>
          </label>
        )}
        {placement === "footer" && (
          <label className="mt-4 block sm:max-w-md">
            <span className="mb-1.5 block text-xs font-semibold text-brand-slate">Footer parent menu item</span>
            <select
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm focus:border-brand-gold focus:outline-none"
              name="navigation_parent"
              onChange={(event) => setFooterParent(event.target.value)}
              value={footerParent}
            >
              {footerMenuItems.map((menu) => (
                <option key={menu.id} value={menu.id}>{menu.label}</option>
              ))}
            </select>
          </label>
        )}
        {placement === "none" && (
          <input name="navigation_parent" type="hidden" value="" />
        )}
      </div>
      <p className="rounded-sm bg-[#fffdf8] px-3 py-2 text-xs leading-5 text-brand-muted">
        The new page starts unpublished. You can edit its four content sections and preview it before publishing.
      </p>
      {state.message && (
        <p
          aria-live="polite"
          className={`rounded-sm px-3 py-2 text-sm ${state.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}
          role={state.success ? "status" : "alert"}
        >
          {state.message}
        </p>
      )}
      <button
        className="rounded-sm bg-brand-navy px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-brand-slate disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Creating page..." : "Create page"}
      </button>
    </form>
  );
}
