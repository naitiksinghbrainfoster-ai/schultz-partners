import Link from "next/link";
import { redirect } from "next/navigation";
import {
  adminPageGroups,
  homeAdminPageItem,
} from "@/lib/admin-pages";
import { getJobPostsErrorMessage } from "@/lib/job-listings";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdminPage } from "@/lib/admin-auth";
import {
  translateAdminText,
} from "@/lib/admin-language";
import { getAdminLanguage } from "@/lib/admin-language-server";
import AdminShell from "./AdminShell";

export const dynamic = "force-dynamic";

function SetupMessage({ language }: { language: "de" | "en" }) {
  return (
    <main className="min-h-screen bg-[#f7f7f5] px-5 py-12 sm:px-8">
      <section className="mx-auto max-w-3xl overflow-hidden rounded-sm border border-brand-border bg-white shadow-sm">
        <div className="h-1.5 bg-brand-gold" />
        <div className="p-8 sm:p-10">
          <Link className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold" href="/">
            Schultz &amp; Partner
          </Link>
          <h1 className="mt-7 font-serif text-3xl font-semibold text-brand-navy">
            {translateAdminText(language, "Admin setup required")}
          </h1>
          <p className="mt-3 text-sm leading-6 text-brand-muted">
            {language === "de" ? (
              <>
                Setzen Sie <code>NEXT_PUBLIC_SUPABASE_URL</code> und{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> und wenden Sie{" "}
                <code>supabase/schema.sql</code> im Supabase SQL Editor an.
              </>
            ) : (
              <>
                Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
                <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, then apply{" "}
                <code>supabase/schema.sql</code> in the Supabase SQL Editor.
              </>
            )}
          </p>
        </div>
      </section>
    </main>
  );
}

function ErrorNotice({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
      {children}
    </p>
  );
}

export default async function AdminPage() {
  const language = await getAdminLanguage();

  if (!isSupabaseConfigured()) {
    return <SetupMessage language={language} />;
  }

  const { supabase, user } = await requireAdminPage();
  const { data: content, error: contentError } = await supabase
    .from("site_content")
    .select("page_path, is_published");
  const { data: posts, error: postsError } = await supabase
    .from("blog_posts")
    .select("id, is_published, published_at");
  const { data: jobPosts, error: jobPostsError } = await supabase
    .from("job_posts")
    .select("id, is_published");
  const { data: sitePages, error: sitePagesError } = await supabase
    .from("site_pages")
    .select("page_id, is_published");

  if (contentError) {
    return (
      <AdminShell section="Overview" userEmail={user.email}>
        <ErrorNotice>
          {translateAdminText(language, "Could not load content summary:")} {contentError.message}
        </ErrorNotice>
      </AdminShell>
    );
  }

  const draftPageCount =
    sitePages?.filter((page) => !page.is_published).length ?? 0;
  const publishedPageCount =
    sitePages?.filter((page) => page.is_published).length ?? 0;
  const publishedCount =
    posts?.filter(
      (post) => post.is_published && new Date(post.published_at).getTime() <= Date.now(),
    ).length ?? 0;
  const scheduledCount =
    posts?.filter(
      (post) => post.is_published && new Date(post.published_at).getTime() > Date.now(),
    ).length ?? 0;
  const draftCount =
    posts?.filter((post) => !post.is_published).length ?? 0;

  return (
    <AdminShell section="Overview" userEmail={user.email}>
      <div className="space-y-9">
        <section>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Content management")}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            {translateAdminText(language, "Welcome to your workspace")}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-muted">
            {translateAdminText(language, "Choose a page from the menu to manage its website content, or open the separate blog workspace to manage articles.")}
          </p>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Managed website pages", value: sitePagesError ? "—" : String(sitePages?.length ?? 0), detail: language === "de" ? `${publishedPageCount} veröffentlicht · ${draftPageCount} Entwürfe` : `${publishedPageCount} published · ${draftPageCount} drafts`, icon: "web" },
            { label: "Published blog articles", value: postsError ? "—" : String(publishedCount), detail: postsError ? translateAdminText(language, "Unable to load articles") : language === "de" ? `${scheduledCount} geplant · ${draftCount} Entwürfe` : `${scheduledCount} scheduled · ${draftCount} drafts`, icon: "article" },
            { label: "Job postings", value: jobPostsError ? "—" : String(jobPosts?.length ?? 0), detail: language === "de" ? `${jobPosts?.filter((job) => job.is_published).length ?? 0} veröffentlicht` : `${jobPosts?.filter((job) => job.is_published).length ?? 0} published`, icon: "work" },
            { label: "Admin account", value: translateAdminText(language, "Active"), detail: user.email ?? translateAdminText(language, "Signed in"), icon: "verified_user" },
          ].map((stat) => (
            <article className="flex items-start justify-between rounded-sm border border-brand-border bg-white p-5 shadow-[0_2px_8px_rgba(10,25,47,0.03)]" key={stat.label}>
              <div>
                <p className="text-xs font-medium text-brand-muted">{translateAdminText(language, stat.label)}</p>
                <p className="mt-3 font-serif text-3xl font-semibold text-brand-navy">{stat.value}</p>
                <p className="mt-1 truncate text-xs text-brand-muted">{stat.detail}</p>
              </div>
              <span aria-hidden="true" className="material-symbols-outlined text-2xl text-brand-gold">{stat.icon}</span>
            </article>
          ))}
        </section>

        {postsError && (
          <ErrorNotice>
            {translateAdminText(language, "Could not load blog summary:")} {postsError.message}
          </ErrorNotice>
        )}
        {jobPostsError && (
          <ErrorNotice>
            {translateAdminText(language, "Could not load job posting summary:")}{" "}
            {getJobPostsErrorMessage(jobPostsError)}
          </ErrorNotice>
        )}
        {sitePagesError && (
          <ErrorNotice>
            {translateAdminText(language, "Could not load page status summary:")}{" "}
            {sitePagesError.message}
          </ErrorNotice>
        )}

        <section>
          <Link
            className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-brand-gold/40 bg-white p-5 shadow-[0_2px_8px_rgba(10,25,47,0.03)] transition-colors hover:border-brand-gold"
            href="/admin/pages"
          >
            <span>
              <span className="block font-serif text-lg font-semibold text-brand-navy">
                {translateAdminText(language, "Manage all website pages")}
              </span>
              <span className="mt-1 block text-sm text-brand-muted">
                {translateAdminText(language, "Browse website pages and manage their status.")}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="material-symbols-outlined text-xl text-brand-gold"
            >
              arrow_forward
            </span>
          </Link>
        </section>

        <section>
          <div className="mb-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
              {translateAdminText(language, "Home")}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy">
              {homeAdminPageItem.label}
            </h2>
          </div>
          <Link
            className="flex items-center justify-between gap-3 rounded-sm border border-brand-border bg-white p-5 text-sm text-brand-slate shadow-[0_2px_8px_rgba(10,25,47,0.03)] transition-colors hover:border-brand-gold hover:text-brand-gold"
            href={`/admin/pages/${homeAdminPageItem.id}`}
          >
            <span>
              <span className="block font-semibold text-brand-navy">
                {translateAdminText(language, "Edit homepage content")}
              </span>
              <span className="mt-1 block text-xs text-brand-muted">/</span>
            </span>
            <span className="flex items-center gap-2 text-xs text-brand-muted">
              {content?.filter((entry) => entry.page_path === homeAdminPageItem.path).length ?? 0} {translateAdminText(language, "fields")}
              <span aria-hidden="true" className="material-symbols-outlined text-base text-brand-gold">
                arrow_forward
              </span>
            </span>
          </Link>
        </section>

        <section>
          <div className="mb-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
              {translateAdminText(language, "Website pages")}
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy">
              {translateAdminText(language, "Select a page to edit")}
            </h2>
          </div>
          <div className="grid gap-5 xl:grid-cols-2">
            {adminPageGroups.map((group) => (
              <article className="rounded-sm border border-brand-border bg-white p-5 shadow-[0_2px_8px_rgba(10,25,47,0.03)]" key={group.id}>
                <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-brand-navy">
                  <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">{group.icon}</span>
                  {translateAdminText(language, group.label)}
                </h3>
                <div className="mt-3 divide-y divide-brand-border">
                  {group.pages.map((page) => {
                    const count = content?.filter((entry) => entry.page_path === page.path).length ?? 0;
                    return (
                      <Link className="flex items-center justify-between gap-3 py-3 text-sm text-brand-slate transition-colors hover:text-brand-gold" href={`/admin/pages/${page.id}`} key={page.id}>
                        <span>{translateAdminText(language, page.label)}</span>
                        <span className="flex items-center gap-2 text-xs text-brand-muted">
                          {count} {translateAdminText(language, count === 1 ? "field" : "fields")}
                          <span aria-hidden="true" className="material-symbols-outlined text-base text-brand-gold">arrow_forward</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <article className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-brand-border bg-white p-5">
            <div>
              <h2 className="font-serif text-lg font-semibold text-brand-navy">{translateAdminText(language, "Editorial workspace")}</h2>
              <p className="mt-1 text-sm text-brand-muted">{translateAdminText(language, "Create, edit and publish blog articles separately.")}</p>
            </div>
            <Link className="inline-flex items-center gap-2 rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate" href="/admin/blog">
              {translateAdminText(language, "Manage blog")}
              <span aria-hidden="true" className="material-symbols-outlined text-base text-brand-goldlight">arrow_forward</span>
            </Link>
          </article>
          <article className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-brand-border bg-white p-5">
            <div>
              <h2 className="font-serif text-lg font-semibold text-brand-navy">{translateAdminText(language, "Careers workspace")}</h2>
              <p className="mt-1 text-sm text-brand-muted">{translateAdminText(language, "Manage multiple published and draft vacancies.")}</p>
            </div>
            <Link className="inline-flex items-center gap-2 rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate" href="/admin/jobs">
              {translateAdminText(language, "Manage jobs")}
              <span aria-hidden="true" className="material-symbols-outlined text-base text-brand-goldlight">arrow_forward</span>
            </Link>
          </article>
        </section>
      </div>
    </AdminShell>
  );
}
