import Link from "next/link";
import { notFound } from "next/navigation";
import { allWebsitePageItems } from "@/lib/admin-pages";
import {
  getSiteContentErrorMessage,
  type SiteContentEntry,
} from "@/lib/cms";
import { requireAdminPage } from "@/lib/admin-auth";
import { translateAdminText } from "@/lib/admin-language";
import { getAdminLanguage } from "@/lib/admin-language-server";
import AdminShell from "./AdminShell";
import ContentForm from "./ContentForm";
import PageStatusForm from "./PageStatusForm";
import { deleteContent } from "./actions";
import DynamicPageEditor from "./DynamicPageEditor";
import {
  isSafeDynamicPageId,
  validateDynamicPageSections,
  type DynamicPageSections,
} from "@/lib/dynamic-pages";

export const dynamic = "force-dynamic";

export default async function AdminPageEditor({
  pageId,
}: {
  pageId: string;
}) {
  const page = allWebsitePageItems.find((item) => item.id === pageId);

  if (!page) {
    if (!isSafeDynamicPageId(pageId)) notFound();
    const language = await getAdminLanguage();
    const { supabase, user } = await requireAdminPage();
    const [{ data: dynamicPage, error }, { data: draft, error: draftError }] =
      await Promise.all([
        supabase
          .from("dynamic_pages")
          .select(
            "page_id, page_path, parent_path, title, is_published, navigation_placement, navigation_parent",
          )
          .eq("page_id", pageId)
          .maybeSingle(),
        supabase
          .from("dynamic_page_drafts")
          .select("sections")
          .eq("page_id", pageId)
          .maybeSingle(),
      ]);

    if (error) {
      return (
        <AdminShell pagesActive section="Dynamic page editor" userEmail={user.email}>
          <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            Could not load the dynamic page. Apply{" "}
            <code>supabase/migrations/20261230_add_dynamic_page_builder.sql</code>
            : {error.message}
          </p>
        </AdminShell>
      );
    }
    if (!dynamicPage) notFound();
    if (draftError) {
      throw new Error(`Could not load dynamic page draft: ${draftError.message}`);
    }
    if (!draft || !validateDynamicPageSections(draft.sections)) {
      throw new Error(`Dynamic page draft is invalid for ${dynamicPage.page_path}.`);
    }
    const { data: dynamicParentPages, error: parentPagesError } = await supabase
      .from("dynamic_pages")
      .select("page_id, page_path, title")
      .neq("page_id", pageId)
      .order("title", { ascending: true });
    if (parentPagesError) {
      throw new Error(`Could not load parent pages: ${parentPagesError.message}`);
    }
    const parentOptions = [
      ...allWebsitePageItems
        .filter((item) => item.path !== "/" && item.path !== "/ueber-uns/blog")
        .map((item) => ({ path: item.path, title: item.label })),
      ...(dynamicParentPages ?? [])
        .filter(
          (item) => !item.page_path.startsWith(`${dynamicPage.page_path}/`),
        )
        .map((item) => ({ path: item.page_path, title: item.title })),
    ];

    return (
      <AdminShell activePageId={pageId} section={dynamicPage.title} userEmail={user.email}>
        <DynamicPageEditor
          initialSections={draft.sections as DynamicPageSections}
          initialParentPath={dynamicPage.parent_path}
          isPublished={dynamicPage.is_published}
          pageId={dynamicPage.page_id}
          pagePath={dynamicPage.page_path}
          parentOptions={parentOptions}
          title={dynamicPage.title}
          initialPlacement={dynamicPage.navigation_placement}
          initialNavigationParent={dynamicPage.navigation_parent}
        />
      </AdminShell>
    );
  }

  const language = await getAdminLanguage();
  const { supabase, user } = await requireAdminPage();
  const [contentResult, statusResult] = await Promise.all([
    supabase
      .from("site_content")
      .select(
        "id, page_path, content_key, section_name, label, content_type, content_value, sort_order, is_published, updated_at",
      )
      .eq("page_path", page.path)
      .order("sort_order", { ascending: true }),
    supabase
      .from("site_pages")
      .select("is_published")
      .eq("page_id", page.id)
      .maybeSingle(),
  ]);

  const entries = (contentResult.data ?? []) as SiteContentEntry[];
  const groupedEntries = entries.reduce<Record<string, SiteContentEntry[]>>(
    (groups, entry) => {
      (groups[entry.section_name] ??= []).push(entry);
      return groups;
    },
    {},
  );
  const isPublished =
    page.id === "home" ? true : statusResult.data?.is_published;

  return (
    <AdminShell activePageId={page.id} section={page.label} userEmail={user.email}>
      <div className="space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link className="text-xs font-medium text-brand-muted hover:text-brand-navy" href="/admin">
              ← {translateAdminText(language, "Admin overview")}
            </Link>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
              {translateAdminText(language, "Website page editor")}
            </p>
            <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
              {translateAdminText(language, page.label)}
            </h1>
            <p className="mt-2 font-mono text-xs text-brand-muted">{page.path}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {typeof isPublished === "boolean" && (
              <>
                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    isPublished
                      ? "bg-emerald-50 text-emerald-800"
                      : "bg-amber-50 text-amber-800"
                  }`}
                >
                  {translateAdminText(
                    language,
                    isPublished ? "Published" : "Draft",
                  )}
                </span>
                {page.id !== "home" ? (
                  <PageStatusForm
                    isPublished={isPublished}
                    language={language}
                    pageId={page.id}
                  />
                ) : (
                  <span className="text-[10px] text-brand-muted">
                    {translateAdminText(language, "Homepage is always published")}
                  </span>
                )}
              </>
            )}
            <span className="rounded-full border border-brand-border bg-white px-3 py-1.5 text-xs text-brand-muted">
              {entries.length} {translateAdminText(language, entries.length === 1 ? "field" : "fields")}
            </span>
            <a
              className="inline-flex items-center gap-2 rounded-sm border border-brand-border bg-white px-3 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-gold"
              href={`/admin/preview/${page.id}`}
              rel="noreferrer"
              target="_blank"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-base">open_in_new</span>
              {translateAdminText(language, "Preview")}
            </a>
          </div>
        </div>

        <div className="rounded-sm border border-brand-gold/30 bg-[#fffdf8] px-4 py-3 text-xs leading-5 text-brand-muted">
          {translateAdminText(
            language,
            "Page status is an internal admin label and does not change public URLs. Page fields configured in the CMS appear below, grouped by their section heading.",
          )}
        </div>

        {statusResult.error && (
          <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-navy">
            {translateAdminText(language, "Could not load page status:")}{" "}
            {statusResult.error.message}
          </p>
        )}
        {!statusResult.error && !statusResult.data && (
          <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-navy">
            {translateAdminText(language, "Page status record is missing. Apply the site pages migration.")}
          </p>
        )}
        {page.id === "ki-beratung-kaufmaennische-bereiche" &&
          entries.length === 0 && (
            <p className="rounded-sm border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              {translateAdminText(
                language,
                "Apply the site pages migration to load this draft’s section fields.",
              )}{" "}
              <code>supabase/migrations/20261204_add_site_pages.sql</code>
            </p>
          )}

        <>
          <section className="rounded-sm border border-brand-border bg-white p-4 shadow-[0_2px_8px_rgba(10,25,47,0.03)] sm:p-6">
              <div className="mb-4">
                <h2 className="font-serif text-xl font-semibold text-brand-navy">
                  {translateAdminText(language, "Add a field to")} {translateAdminText(language, page.label)}
                </h2>
                <p className="mt-1 text-xs leading-5 text-brand-muted">
                  {translateAdminText(language, "The page path is preselected. Use a unique content key such as")}{" "}
                  <code>hero.title</code> or <code>section-1.description</code>.
                </p>
              </div>
              <ContentForm language={language} pagePath={page.path} />
          </section>

          <section>
            <div className="mb-4">
              <h2 className="font-serif text-2xl font-semibold text-brand-navy">
                {translateAdminText(language, "Existing fields")}
              </h2>
              <p className="mt-1 text-sm text-brand-muted">
                {translateAdminText(language, "Edit, publish, reorder or remove this page’s content fields.")}
              </p>
            </div>
            {contentResult.error ? (
              <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-brand-navy">
                {translateAdminText(language, "Could not load page content:")}{" "}
                {getSiteContentErrorMessage(contentResult.error)}
              </p>
            ) : entries.length ? (
              <div className="space-y-7">
                {Object.entries(groupedEntries).map(([sectionName, sectionEntries]) => (
                  <details className="group rounded-sm border border-brand-border bg-white" key={sectionName}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 marker:content-none sm:px-5">
                        <span className="flex items-center gap-2">
                          <span aria-hidden="true" className="h-px w-6 bg-brand-gold" />
                          <span className="font-serif text-lg font-semibold text-brand-navy">{sectionName}</span>
                          <span className="text-[10px] text-brand-muted">
                            {sectionEntries.length} {translateAdminText(language, sectionEntries.length === 1 ? "field" : "fields")}
                          </span>
                        </span>
                        <span aria-hidden="true" className="material-symbols-outlined text-brand-gold transition-transform group-open:rotate-180">
                          expand_more
                        </span>
                    </summary>
                    <div className="space-y-4 border-t border-brand-border bg-[#fbfbfa] p-4 sm:p-5">
                      {sectionEntries.map((entry) => (
                        <article className="rounded-sm border border-brand-border bg-white p-4 shadow-[0_2px_8px_rgba(10,25,47,0.03)] sm:p-5" key={entry.id}>
                          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="truncate text-sm font-semibold text-brand-navy">{entry.label}</h4>
                              <p className="mt-1 truncate font-mono text-[10px] text-brand-muted">{entry.content_key}</p>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${entry.is_published ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
                                {translateAdminText(language, entry.is_published ? "Published" : "Draft")}
                              </span>
                              <form action={deleteContent}>
                                <input name="id" type="hidden" value={entry.id} />
                                <button
                                  aria-label={`${translateAdminText(language, "Delete")} ${entry.label}`}
                                  className="rounded-sm p-1.5 text-brand-muted transition-colors hover:bg-red-50 hover:text-red-700"
                                  type="submit"
                                >
                                  <span aria-hidden="true" className="material-symbols-outlined text-lg">delete</span>
                                </button>
                              </form>
                            </div>
                          </div>
                          <ContentForm entry={entry} language={language} />
                        </article>
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            ) : (
              <div className="rounded-sm border border-dashed border-brand-border bg-white px-6 py-12 text-center">
                <span aria-hidden="true" className="material-symbols-outlined text-3xl text-brand-gold">edit_note</span>
                <p className="mt-3 font-serif text-lg font-semibold text-brand-navy">
                  {translateAdminText(language, "No fields configured for this page yet")}
                </p>
                <p className="mt-1 text-sm text-brand-muted">
                  {translateAdminText(language, "Add a content field above to get started.")}
                </p>
              </div>
            )}
          </section>
        </>
      </div>
    </AdminShell>
  );
}
