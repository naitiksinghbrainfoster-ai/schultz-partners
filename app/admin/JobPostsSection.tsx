import type { JobPost } from "@/lib/job-listings";
import { getJobPostHref } from "@/lib/job-post-links";
import JobPostForm from "./JobPostForm";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

export default function JobPostsSection({
  jobs,
  error,
  language,
}: {
  jobs: JobPost[];
  error: string | null;
  language: AdminLanguage;
}) {
  const nextSortOrder =
    Math.max(0, ...jobs.map((job) => job.sort_order)) + 10;

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Careers")}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
            {translateAdminText(language, "Job postings")}
          </h2>
          <p className="mt-1 text-sm text-brand-muted">
            {translateAdminText(language, "Published vacancies are public; unpublished posts stay saved here for later use.")}
          </p>
        </div>
        <span className="rounded-full border border-brand-border bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
          {jobs.length} {translateAdminText(language, jobs.length === 1 ? "job" : "jobs")}
        </span>
      </div>
      {error ? (
        <p className="rounded-sm border border-red-200 bg-red-50 p-5 text-sm text-red-800">
          {translateAdminText(language, "Could not load job postings:")} {error}
        </p>
      ) : (
        <div className="space-y-3">
          <details className="group rounded-sm border border-brand-border bg-white shadow-[0_2px_8px_rgba(10,25,47,0.03)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:hidden">
              <span>
                <span className="block font-serif text-lg font-semibold text-brand-navy">
                  {translateAdminText(language, "Create a new job posting")}
                </span>
                <span className="mt-0.5 block text-xs text-brand-muted">
                  {translateAdminText(language, "Add a title, description, image, and publication status")}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-xl text-brand-gold transition-transform group-open:rotate-45"
              >
                add
              </span>
            </summary>
            <div className="border-t border-brand-border p-4 sm:p-5">
              <JobPostForm language={language} nextSortOrder={nextSortOrder} />
            </div>
          </details>
          {jobs.map((job) => (
            <details
              className="group rounded-sm border border-brand-border bg-white shadow-[0_2px_8px_rgba(10,25,47,0.03)]"
              key={job.id}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:hidden">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-brand-navy">
                    {job.title}
                  </span>
                  <span className="mt-1 block truncate text-xs text-brand-muted">
                    {getJobPostHref(job.slug)}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    job.is_published
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {translateAdminText(language, job.is_published ? "Published" : "Saved for later")}
                </span>
              </summary>
              <div className="border-t border-brand-border p-4 sm:p-5">
                <JobPostForm job={job} language={language} />
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
