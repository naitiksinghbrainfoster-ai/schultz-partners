import Link from "next/link";
import { allWebsitePageItems } from "@/lib/admin-pages";
import { requireAdminPage } from "@/lib/admin-auth";
import { translateAdminText } from "@/lib/admin-language";
import { getAdminLanguage } from "@/lib/admin-language-server";
import AdminShell from "../AdminShell";
import PageStatusForm from "../PageStatusForm";

export const dynamic = "force-dynamic";

export default async function AdminPagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const { status } = await searchParams;
  const requestedStatus = Array.isArray(status) ? status[0] : status;
  const statusFilter =
    requestedStatus === "published" || requestedStatus === "draft"
      ? requestedStatus
      : "all";
  const language = await getAdminLanguage();
  const { supabase, user } = await requireAdminPage();
  const [statusesResult, contentResult] = await Promise.all([
    supabase.from("site_pages").select("page_id, is_published"),
    supabase.from("site_content").select("page_path, section_name"),
  ]);
  const dynamicPagesResult = await supabase
    .from("dynamic_pages")
    .select("page_id, page_path, title, is_published")
    .order("updated_at", { ascending: false });

  if (statusesResult.error) {
    return (
      <AdminShell pagesActive section="Pages" userEmail={user.email}>
        <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {translateAdminText(language, "Could not load pages:")}{" "}
          {statusesResult.error.message}
          <span className="mt-1 block">
            {translateAdminText(language, "Apply the site pages migration:")}{" "}
            <code>supabase/migrations/20261204_add_site_pages.sql</code>
          </span>
        </p>
      </AdminShell>
    );
  }

  if (contentResult.error) {
    return (
      <AdminShell pagesActive section="Pages" userEmail={user.email}>
        <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {translateAdminText(language, "Could not load page sections:")}{" "}
          {contentResult.error.message}
        </p>
      </AdminShell>
    );
  }

  const statusById = new Map(
    (statusesResult.data ?? []).map((status) => [
      status.page_id,
      status.is_published,
    ]),
  );
  const sectionCounts = new Map<string, Set<string>>();

  for (const entry of contentResult.data ?? []) {
    const sections = sectionCounts.get(entry.page_path) ?? new Set<string>();
    sections.add(entry.section_name);
    sectionCounts.set(entry.page_path, sections);
  }

  const missingPage = allWebsitePageItems.find(
    (page) => !statusById.has(page.id),
  );

  if (missingPage) {
    return (
      <AdminShell pagesActive section="Pages" userEmail={user.email}>
        <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {translateAdminText(language, "A page status record is missing for:")}{" "}
          {missingPage.label}.{" "}
          {translateAdminText(language, "Apply the site pages migration:")}{" "}
          <code>supabase/migrations/20261204_add_site_pages.sql</code>
        </p>
      </AdminShell>
    );
  }

  const pages = [
    ...allWebsitePageItems.map((page) => ({
      id: page.id,
      label: page.label,
      path: page.path,
      isPublished: page.id === "home" ? true : statusById.get(page.id) ?? false,
      sectionCount: sectionCounts.get(page.path)?.size ?? 0,
    })),
    ...(dynamicPagesResult.data ?? []).map((page) => ({
      id: page.page_id,
      label: page.title,
      path: page.page_path,
      isPublished: page.is_published,
      sectionCount: 4,
    })),
  ];
  const visiblePages =
    statusFilter === "all"
      ? pages
      : pages.filter(
          (page) => page.isPublished === (statusFilter === "published"),
        );
  const publishedCount = pages.filter((page) => page.isPublished).length;
  const draftCount = pages.length - publishedCount;

  return (
    <AdminShell pagesActive section="Pages" userEmail={user.email}>
      <div className="space-y-8">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Content management")}
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-brand-navy sm:text-4xl">
            {translateAdminText(language, "Pages")}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-brand-muted">
            {translateAdminText(
              language,
              "Browse website pages, manage their admin publication status, and open each page’s grouped content sections.",
            )}
          </p>
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold text-white hover:bg-brand-slate"
            href="/admin/pages/new"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">add</span>
            Create page
          </Link>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Total website pages",
              value: pages.length,
              icon: "web",
            },
            {
              label: "Published",
              value: publishedCount,
              icon: "check_circle",
            },
            { label: "Draft", value: draftCount, icon: "edit_note" },
          ].map((stat) => (
            <article
              className="flex items-start justify-between rounded-sm border border-brand-border bg-white p-5 shadow-[0_2px_8px_rgba(10,25,47,0.03)]"
              key={stat.label}
            >
              <div>
                <p className="text-xs font-medium text-brand-muted">
                  {translateAdminText(language, stat.label)}
                </p>
                <p className="mt-3 font-serif text-3xl font-semibold text-brand-navy">
                  {stat.value}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-2xl text-brand-gold"
              >
                {stat.icon}
              </span>
            </article>
          ))}
        </div>

        <aside className="rounded-sm border border-brand-gold/30 bg-[#fffdf8] px-4 py-3 text-xs leading-5 text-brand-muted">
          {translateAdminText(
            language,
            "Page status is an internal admin label and does not change public URLs. Blog posts and job postings remain managed in their separate workspaces.",
          )}
        </aside>
        {dynamicPagesResult.error && (
          <p className="rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
            Dynamic page builder is not available yet. Apply{" "}
            <code>supabase/migrations/20261230_add_dynamic_page_builder.sql</code>
            : {dynamicPagesResult.error.message}
          </p>
        )}

        <form
          className="flex flex-wrap items-end gap-3 rounded-sm border border-brand-border bg-white p-4"
          method="get"
        >
          <div className="min-w-52">
            <label
              className="mb-1.5 block text-xs font-semibold text-brand-slate"
              htmlFor="page-status-filter"
            >
              {translateAdminText(language, "Filter by status")}
            </label>
            <select
              className="w-full rounded-sm border border-brand-border bg-white px-3 py-2 text-sm text-brand-slate focus:border-brand-navy focus:outline-none"
              defaultValue={statusFilter}
              id="page-status-filter"
              name="status"
            >
              <option value="all">
                {translateAdminText(language, "All statuses")}
              </option>
              <option value="published">
                {translateAdminText(language, "Published")}
              </option>
              <option value="draft">
                {translateAdminText(language, "Draft")}
              </option>
            </select>
          </div>
          <button
            className="rounded-sm bg-brand-navy px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-slate"
            type="submit"
          >
            {translateAdminText(language, "Apply filter")}
          </button>
        </form>

        <section className="overflow-hidden rounded-sm border border-brand-border bg-white shadow-[0_2px_8px_rgba(10,25,47,0.03)]">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-brand-border px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-muted sm:px-5">
            <span>{translateAdminText(language, "Website page")}</span>
            <span className="text-right">
              {translateAdminText(language, "Page status")}
            </span>
          </div>
          <div className="divide-y divide-brand-border">
            {visiblePages.length === 0 ? (
              <p className="px-5 py-8 text-sm text-brand-muted">
                {translateAdminText(language, "No pages match this filter.")}
              </p>
            ) : visiblePages.map((page) => (
              <article
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-4 sm:px-5"
                key={page.id}
              >
                <div className="min-w-0">
                  <Link
                    className="font-semibold text-brand-navy transition-colors hover:text-brand-gold"
                    href={`/admin/pages/${page.id}`}
                  >
                    {translateAdminText(language, page.label)}
                  </Link>
                  <p className="mt-1 truncate font-mono text-[10px] text-brand-muted">
                    {page.path}
                  </p>
                  <p className="mt-1 text-[11px] text-brand-muted">
                    {page.sectionCount}{" "}
                    {translateAdminText(
                      language,
                      page.sectionCount === 1 ? "section" : "sections",
                    )}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <a
                    className="inline-flex items-center gap-1 rounded-sm border border-brand-border bg-white px-3 py-1.5 text-[10px] font-semibold text-brand-navy transition-colors hover:border-brand-gold hover:text-brand-gold"
                    href={`/admin/preview/${page.id}`}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-sm">visibility</span>
                    {translateAdminText(language, "Preview")}
                  </a>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      page.isPublished
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-amber-50 text-amber-800"
                    }`}
                  >
                    {translateAdminText(
                      language,
                      page.isPublished ? "Published" : "Draft",
                    )}
                  </span>
                  {page.id !== "home" ? (
                    <PageStatusForm
                      isPublished={page.isPublished}
                      language={language}
                      pageId={page.id}
                    />
                  ) : (
                    <span className="text-[10px] text-brand-muted">
                      {translateAdminText(language, "Homepage is always published")}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </AdminShell>
  );
}
