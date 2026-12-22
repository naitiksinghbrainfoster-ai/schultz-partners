import { translateAdminText } from "@/lib/admin-language";
import { getAdminLanguage } from "@/lib/admin-language-server";

export default async function AdminLoading() {
  const language = await getAdminLanguage();

  return (
    <main className="min-h-screen bg-[#f7f7f5] lg:pl-64">
      <aside
        aria-hidden="true"
        className="fixed inset-y-0 left-0 hidden w-64 bg-brand-navy lg:block"
      />
      <div className="border-b border-brand-border bg-white px-5 py-5 lg:px-8">
        <div className="h-3 w-28 animate-pulse rounded bg-brand-border" />
        <div className="mt-2 h-4 w-40 animate-pulse rounded bg-brand-border" />
      </div>
      <div
        aria-label={translateAdminText(language, "Loading admin page")}
        className="mx-auto max-w-7xl space-y-6 px-5 py-8 sm:px-8 sm:py-10"
        role="status"
      >
        <span className="sr-only">{translateAdminText(language, "Loading admin page")}</span>
        <div className="h-3 w-32 animate-pulse rounded bg-brand-border" />
        <div className="h-9 w-72 max-w-full animate-pulse rounded bg-brand-border" />
        <div className="h-4 w-96 max-w-full animate-pulse rounded bg-brand-border" />
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              className="h-28 animate-pulse rounded-sm border border-brand-border bg-white"
              key={item}
            />
          ))}
        </div>
        <div className="mt-9 space-y-3">
          {[0, 1, 2, 3].map((item) => (
            <div
              className="h-16 animate-pulse rounded-sm border border-brand-border bg-white"
              key={item}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
