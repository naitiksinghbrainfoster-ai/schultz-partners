"use client";

import { useActionState, useState } from "react";
import type { JobPost } from "@/lib/job-listings";
import { getJobPostHref } from "@/lib/job-post-links";
import { parseBlogContent, type BlogDocument } from "@/lib/blog-content";
import { slugify } from "@/lib/slugify";
import { deleteJobPost, saveJobPost, type AdminActionState } from "./actions";
import BlogRichTextEditor from "./BlogRichTextEditor";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

const initialState: AdminActionState = { message: "", success: false };
const fallbackImage = "/img/Focused%20Office%20Discussion.png";

export default function JobPostForm({
  job,
  nextSortOrder = 10,
  language = "de",
}: {
  job?: JobPost;
  nextSortOrder?: number;
  language?: AdminLanguage;
}) {
  const [state, action, pending] = useActionState(saveJobPost, initialState);
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteJobPost,
    initialState,
  );
  const [title, setTitle] = useState(job?.title ?? "");
  const [slug, setSlug] = useState(job?.slug ?? "");
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [initialDescription] = useState<BlogDocument>(() =>
    parseBlogContent(job?.description ?? ""),
  );

  return (
    <>
      <form
        action={action}
        className="grid gap-4 rounded-sm border border-brand-border bg-white p-5 md:grid-cols-2"
      >
        <input name="id" type="hidden" value={job?.id ?? ""} />
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-[#44474c]"
            htmlFor={`job-title-${job?.id ?? "new"}`}
          >
            {translateAdminText(language, "Job title")}
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`job-title-${job?.id ?? "new"}`}
            name="title"
            onChange={(event) => {
              const nextTitle = event.target.value;
              setTitle(nextTitle);
              if (!slugManuallyEdited) {
                setSlug(slugify(nextTitle));
              }
            }}
            required
            value={title}
          />
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-[#44474c]"
            htmlFor={`job-slug-${job?.id ?? "new"}`}
          >
            {translateAdminText(language, "URL slug")}
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            id={`job-slug-${job?.id ?? "new"}`}
            name="slug"
            onChange={(event) => {
              setSlug(event.target.value);
              setSlugManuallyEdited(true);
            }}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            placeholder={translateAdminText(language, "job-title")}
            required
            value={slug}
          />
          <p className="mt-1 text-xs text-brand-muted">
            {translateAdminText(language, "Generated from the title; you can edit it.")}
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="mb-1.5 text-xs font-semibold text-[#44474c]">
            {translateAdminText(language, "Job description")}
          </p>
          <p className="mb-2 text-xs text-brand-muted">
            {translateAdminText(language, "Paste from Word to keep headings, paragraphs, lists, and basic formatting.")}
          </p>
          <BlogRichTextEditor
            fieldName="description"
            initialContent={initialDescription}
            language={language}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:col-span-2 lg:grid-cols-3">
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-location-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "Work location (city or region)")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.job_location ?? ""}
              id={`job-location-${job?.id ?? "new"}`}
              name="job_location"
              placeholder="Hamburg"
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-postal-code-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "Postal code")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.job_postal_code ?? ""}
              id={`job-postal-code-${job?.id ?? "new"}`}
              name="job_postal_code"
              placeholder="58093"
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-region-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "State / region")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.job_region ?? ""}
              id={`job-region-${job?.id ?? "new"}`}
              name="job_region"
              placeholder="NRW"
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-country-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "Country code")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm uppercase text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.job_country ?? ""}
              id={`job-country-${job?.id ?? "new"}`}
              maxLength={2}
              name="job_country"
              placeholder="DE"
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-application-url-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "Direct application URL")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.application_url ?? ""}
              id={`job-application-url-${job?.id ?? "new"}`}
              name="application_url"
              placeholder="https://example.com/apply"
              type="url"
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-employment-type-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "Employment type")}
            </label>
            <select
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.employment_type ?? ""}
              id={`job-employment-type-${job?.id ?? "new"}`}
              name="employment_type"
            >
              <option value="">{translateAdminText(language, "Not specified")}</option>
              <option value="FULL_TIME">{translateAdminText(language, "Full-time")}</option>
              <option value="PART_TIME">{translateAdminText(language, "Part-time")}</option>
              <option value="CONTRACTOR">{translateAdminText(language, "Contractor")}</option>
              <option value="TEMPORARY">{translateAdminText(language, "Temporary")}</option>
              <option value="INTERN">{translateAdminText(language, "Intern")}</option>
              <option value="VOLUNTEER">{translateAdminText(language, "Volunteer")}</option>
              <option value="PER_DIEM">{translateAdminText(language, "Per diem")}</option>
              <option value="OTHER">{translateAdminText(language, "Other")}</option>
            </select>
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-date-posted-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "Original publication date")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.date_posted ?? ""}
              id={`job-date-posted-${job?.id ?? "new"}`}
              name="date_posted"
              type="date"
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-xs font-semibold text-[#44474c]"
              htmlFor={`job-valid-through-${job?.id ?? "new"}`}
            >
              {translateAdminText(language, "Application deadline (optional)")}
            </label>
            <input
              className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
              defaultValue={job?.valid_through ?? ""}
              id={`job-valid-through-${job?.id ?? "new"}`}
              name="valid_through"
              type="date"
            />
          </div>
          <p className="self-end text-xs leading-relaxed text-brand-muted sm:col-span-2 lg:col-span-1">
            {translateAdminText(language, "Google for Jobs markup is added only when the work location, country, and original publication date are provided.")}
          </p>
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-[#44474c]"
            htmlFor={`job-image-${job?.id ?? "new"}`}
          >
            {translateAdminText(language, "Image URL or site image path")}
          </label>
          <input
            className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
            defaultValue={job?.image_url ?? fallbackImage}
            id={`job-image-${job?.id ?? "new"}`}
            name="image_url"
            placeholder={translateAdminText(language, "/img/example.png or https://...")}
          />
        </div>
        <div>
          <label
            className="mb-1.5 block text-xs font-semibold text-[#44474c]"
            htmlFor={`job-upload-${job?.id ?? "new"}`}
          >
            {translateAdminText(language, "Upload image (optional, max 5 MB)")}
          </label>
          <input
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="block w-full text-sm text-brand-muted file:mr-3 file:rounded-sm file:border-0 file:bg-brand-offwhite file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-navy"
            id={`job-upload-${job?.id ?? "new"}`}
            name="image_file"
            type="file"
          />
        </div>
        <div>
          <label className="flex items-center gap-2 text-sm text-[#44474c]">
            <input
              defaultChecked={job?.is_published ?? true}
              name="is_published"
              type="checkbox"
            />
            {translateAdminText(language, "Published on the website")}
          </label>
          <p className="mt-1 text-xs text-brand-muted">
            {translateAdminText(language, "Uncheck to keep this role saved in admin without showing it publicly.")}
          </p>
        </div>
        <label className="flex items-center gap-2 text-sm text-[#44474c]">
          {translateAdminText(language, "Sort order")}
          <input
            className="w-24 rounded-sm border border-brand-border px-2 py-1.5"
            defaultValue={job?.sort_order ?? nextSortOrder}
            min={0}
            name="sort_order"
            type="number"
          />
        </label>
        {state.message && (
          <p
            aria-live="polite"
            className={`rounded-sm px-3 py-2 text-sm md:col-span-2 ${
              state.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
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
            {pending ? translateAdminText(language, "Saving...") : job ? translateAdminText(language, "Save job post") : translateAdminText(language, "Add job post")}
          </button>
          {job && (
            <>
              <a
                className="self-center text-xs font-medium text-brand-muted underline underline-offset-4 hover:text-brand-navy"
                href={getJobPostHref(job.slug)}
                rel="noreferrer"
                target="_blank"
              >
                {translateAdminText(language, "Preview")}
              </a>
              <button
                className="ml-auto self-center text-xs font-semibold text-red-700 underline underline-offset-4"
                disabled={deletePending}
                form={`delete-job-${job.id}`}
                formNoValidate
                type="submit"
              >
                {deletePending ? translateAdminText(language, "Deleting...") : translateAdminText(language, "Delete")}
              </button>
            </>
          )}
        </div>
      </form>
      {job && (
        <>
          <form action={deleteAction} className="hidden" id={`delete-job-${job.id}`}>
            <input name="id" type="hidden" value={job.id} />
          </form>
          {deleteState.message && (
            <p
              aria-live="polite"
              className={`mt-3 rounded-sm px-3 py-2 text-sm ${
                deleteState.success
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-800"
              }`}
              role={deleteState.success ? "status" : "alert"}
            >
              {translateAdminText(language, deleteState.message)}
            </p>
          )}
        </>
      )}
    </>
  );
}
