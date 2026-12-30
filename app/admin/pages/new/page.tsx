import { allWebsitePageItems } from "@/lib/admin-pages";
import { requireAdminPage } from "@/lib/admin-auth";
import AdminShell from "../../AdminShell";
import CreateDynamicPageForm from "../../CreateDynamicPageForm";

export const dynamic = "force-dynamic";

export default async function CreateWebsitePage() {
  const { supabase, user } = await requireAdminPage();
  const { data: dynamicPages, error } = await supabase
    .from("dynamic_pages")
    .select("page_path, title")
    .order("title", { ascending: true });

  const parents = [
    ...allWebsitePageItems
      .filter((page) => page.id !== "home" && page.path !== "/ueber-uns/blog")
      .map((page) => ({ path: page.path, title: page.label })),
    ...(dynamicPages ?? []).map((page) => ({
      path: page.page_path,
      title: page.title,
    })),
  ];

  return (
    <AdminShell pagesActive section="Create page" userEmail={user.email}>
      <div className="mx-auto max-w-3xl space-y-6">
        <header>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            Page builder
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Create a website page
          </h1>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            Choose where the new URL belongs. Its editable content will use the shared Hero, Introduction, Services and Call to Action sections.
          </p>
        </header>
        {error ? (
          <p className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            Could not load dynamic pages. Apply{" "}
            <code>supabase/migrations/20261230_add_dynamic_page_builder.sql</code>
            : {error.message}
          </p>
        ) : (
          <CreateDynamicPageForm parents={parents} />
        )}
      </div>
    </AdminShell>
  );
}
