import { allWebsitePageItems } from "@/lib/admin-pages";
import { requireAdminPage } from "@/lib/admin-auth";
import { blogDocumentToText, parseBlogContent } from "@/lib/blog-content";
import { getJobPostHref } from "@/lib/job-post-links";
import { findSeoMetadata } from "@/lib/seo-metadata";
import { getAdminLanguage } from "@/lib/admin-language-server";
import { translateAdminText } from "@/lib/admin-language";
import AdminShell from "../AdminShell";
import SeoMetadataForm from "../SeoMetadataForm";

export const dynamic = "force-dynamic";

type SeoMetadataRecord = {
  page_path: string;
  title: string;
  description: string;
  keywords: string[];
  robots_index: boolean;
};

type SitePageUrlRecord = {
  page_id: string;
  source_path: string;
  current_path: string;
};

function getFallbackSeo(path: string, label: string) {
  const metadata = findSeoMetadata(path);
  return {
    title:
      typeof metadata?.title === "string" ? metadata.title : label,
    description:
      typeof metadata?.description === "string" ? metadata.description : "",
    keywords: Array.isArray(metadata?.keywords)
      ? metadata.keywords.join(", ")
      : typeof metadata?.keywords === "string"
        ? metadata.keywords
        : "",
    robotsIndex:
      metadata?.robots &&
      typeof metadata.robots === "object" &&
      "index" in metadata.robots &&
      metadata.robots.index === false
        ? false
        : true,
  };
}

export default async function AdminSeoPage() {
  const language = await getAdminLanguage();
  const { supabase, user } = await requireAdminPage();
  const [seoResult, blogResult, jobsResult, routesResult] = await Promise.all([
    supabase
      .from("site_seo_metadata")
      .select("page_path, title, description, keywords, robots_index"),
    supabase
      .from("blog_posts")
      .select("slug, title, excerpt, is_published")
      .order("title", { ascending: true }),
    supabase
      .from("job_posts")
      .select("slug, title, description, is_published")
      .order("title", { ascending: true }),
    supabase
      .from("site_page_urls")
      .select("page_id, source_path, current_path"),
  ]);

  if (
    seoResult.error ||
    blogResult.error ||
    jobsResult.error ||
    routesResult.error
  ) {
    const error =
      seoResult.error ??
      blogResult.error ??
      jobsResult.error ??
      routesResult.error;
    return (
      <AdminShell seoActive section="SEO" userEmail={user.email}>
        <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <p>
            {translateAdminText(language, "Could not load SEO settings:")}{" "}
            {error?.message}
          </p>
          {seoResult.error && (
            <p className="mt-2">
              {translateAdminText(language, "Apply the SEO metadata migration:")}{" "}
              <code>supabase/migrations/20261207_add_seo_metadata.sql</code>
            </p>
          )}
          {routesResult.error && (
            <p className="mt-2">
              {translateAdminText(language, "Apply the SEO controls migration:")}{" "}
              <code>supabase/migrations/20261207_add_seo_controls.sql</code>
            </p>
          )}
        </div>
      </AdminShell>
    );
  }

  const savedByPath = new Map(
    ((seoResult.data ?? []) as SeoMetadataRecord[]).map((record) => [
      record.page_path,
      record,
    ]),
  );
  const routeByPageId = new Map(
    ((routesResult.data ?? []) as SitePageUrlRecord[]).map((route) => [
      route.page_id,
      route,
    ]),
  );
  const websitePages = allWebsitePageItems.map((page) => {
    const saved = savedByPath.get(page.path);
    const fallback = getFallbackSeo(page.path, page.label);
    const currentPath =
      routeByPageId.get(page.id)?.current_path ?? page.path;
    return {
      label: page.label,
      path: currentPath,
      pagePath: page.path,
      pageId: page.id,
      canEditUrl: page.path !== "/" && fallback.robotsIndex,
      title: saved?.title ?? fallback.title,
      description: saved?.description ?? fallback.description,
      keywords: (saved?.keywords ?? fallback.keywords.split(","))
        .map((keyword) => keyword.trim())
        .filter(Boolean)
        .join(", "),
      robotsIndex: fallback.robotsIndex && (saved?.robots_index ?? true),
    };
  });
  const blogPosts = (blogResult.data ?? []).map((post) => {
    const path = `/ueber-uns/blog/detail/${post.slug}`;
    const saved = savedByPath.get(path);
    const fallback = getFallbackSeo(path, post.title);
    return {
      label: post.title,
      path,
      pagePath: path,
      status: post.is_published ? "Published" : "Draft",
      title: saved?.title ?? fallback.title,
      description: saved?.description ?? (post.excerpt || fallback.description),
      keywords: (saved?.keywords ?? fallback.keywords.split(","))
        .map((keyword) => keyword.trim())
        .filter(Boolean)
        .join(", "),
      robotsIndex: fallback.robotsIndex && (saved?.robots_index ?? true),
      urlEditorHref: "/admin/blog",
    };
  });
  const jobPosts = (jobsResult.data ?? []).map((job) => {
    const path = getJobPostHref(job.slug).replace(/\/+$/, "");
    const saved = savedByPath.get(path);
    const fallback = getFallbackSeo(path, job.title);
    const description =
      blogDocumentToText(parseBlogContent(job.description)) || job.title;
    return {
      label: job.title,
      path,
      pagePath: path,
      status: job.is_published ? "Published" : "Draft",
      title: saved?.title ?? fallback.title,
      description:
        saved?.description ??
        description.slice(0, 500),
      keywords: (saved?.keywords ?? fallback.keywords.split(","))
        .map((keyword) => keyword.trim())
        .filter(Boolean)
        .join(", "),
      robotsIndex: fallback.robotsIndex && (saved?.robots_index ?? true),
      urlEditorHref: "/admin/jobs",
    };
  });

  function renderSeoForm(item: {
    label: string;
    path: string;
    pagePath: string;
    pageId?: string;
    canEditUrl?: boolean;
    urlEditorHref?: string;
    title: string;
    description: string;
    keywords: string;
    robotsIndex: boolean;
    status?: string;
  }) {
    return (
      <details
        className="overflow-hidden rounded-sm border border-brand-border bg-white"
        key={item.path}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 marker:hidden sm:px-5">
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-brand-navy">
              {translateAdminText(language, item.label)}
              {item.status && (
                <span className="ml-2 text-[10px] font-medium text-brand-muted">
                  {translateAdminText(language, item.status)}
                </span>
              )}
            </span>
            <span className="mt-1 block truncate font-mono text-[10px] text-brand-muted">
              {item.path}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="material-symbols-outlined text-brand-gold"
          >
            expand_more
          </span>
        </summary>
        <SeoMetadataForm
          canEditUrl={item.canEditUrl ?? false}
          currentPath={item.path}
          description={item.description}
          keywords={item.keywords}
          language={language}
          pageId={item.pageId}
          pagePath={item.pagePath}
          robotsIndex={item.robotsIndex}
          title={item.title}
          urlEditorHref={item.urlEditorHref}
        />
      </details>
    );
  }

  return (
    <AdminShell seoActive section="SEO" userEmail={user.email}>
      <div className="space-y-8">
        <header>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Search engine settings")}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            {translateAdminText(language, "SEO")}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-brand-muted">
            {translateAdminText(
              language,
              "Manage page URLs, search visibility, SEO titles, descriptions, and keywords for website pages, blog articles, and job postings.",
            )}
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-brand-navy">
            {translateAdminText(language, "Website pages")}
          </h2>
          {websitePages.map(renderSeoForm)}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-brand-navy">
            {translateAdminText(language, "Blog articles")}
          </h2>
          {blogPosts.length ? (
            blogPosts.map(renderSeoForm)
          ) : (
            <p className="rounded-sm border border-brand-border bg-white px-4 py-5 text-sm text-brand-muted">
              {translateAdminText(language, "No blog articles found.")}
            </p>
          )}
        </section>

        <section className="space-y-3">
          <h2 className="font-serif text-2xl font-semibold text-brand-navy">
            {translateAdminText(language, "Job postings")}
          </h2>
          {jobPosts.length ? (
            jobPosts.map(renderSeoForm)
          ) : (
            <p className="rounded-sm border border-brand-border bg-white px-4 py-5 text-sm text-brand-muted">
              {translateAdminText(language, "No job postings found.")}
            </p>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
