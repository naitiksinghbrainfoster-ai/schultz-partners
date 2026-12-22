import Link from "next/link";
import { requireAdminPage } from "@/lib/admin-auth";
import {
  getJobPostsErrorMessage,
  type JobPost,
} from "@/lib/job-listings";
import AdminShell from "../AdminShell";
import JobPostsSection from "../JobPostsSection";
import { getAdminLanguage } from "@/lib/admin-language-server";
import { translateAdminText } from "@/lib/admin-language";

export const dynamic = "force-dynamic";

export default async function AdminJobsPage() {
  const language = await getAdminLanguage();
  const { supabase, user } = await requireAdminPage();
  const { data, error } = await supabase
    .from("job_posts")
    .select(
      "id, slug, title, description, image_url, job_location, job_postal_code, job_region, job_country, date_posted, valid_through, employment_type, application_url, is_published, sort_order",
    )
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  return (
    <AdminShell jobsActive section="Job postings" userEmail={user.email}>
      <div className="space-y-7">
        <div>
          <Link
            className="text-xs font-medium text-brand-muted hover:text-brand-navy"
            href="/admin"
          >
            ← {translateAdminText(language, "Admin overview")}
          </Link>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Careers workspace")}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            {translateAdminText(language, "Manage job postings")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            {translateAdminText(language, "Published vacancies appear on the website. Unpublished roles remain saved here so they can be reactivated later.")}
          </p>
        </div>
        <JobPostsSection
          error={error ? getJobPostsErrorMessage(error) : null}
          jobs={(data ?? []) as JobPost[]}
          language={language}
        />
      </div>
    </AdminShell>
  );
}
