import Link from "next/link";
import { adminPageGroups, homeAdminPageItem } from "@/lib/admin-pages";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

export default function AdminSidebar({
  activePageId,
  blogActive = false,
  ebookActive = false,
  jobsActive = false,
  mediaActive = false,
  pagesActive = false,
  seoActive = false,
  testimonialsActive = false,
  language,
}: {
  activePageId?: string;
  blogActive?: boolean;
  ebookActive?: boolean;
  jobsActive?: boolean;
  mediaActive?: boolean;
  pagesActive?: boolean;
  seoActive?: boolean;
  testimonialsActive?: boolean;
  language: AdminLanguage;
}) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-brand-navy text-white lg:flex">
        <Link className="flex items-center gap-3 border-b border-white/10 px-6 py-6" href="/admin">
          <span className="flex h-10 w-10 items-center justify-center rounded-sm border border-brand-gold/60 font-serif text-sm font-semibold text-brand-goldlight">
            S&amp;P
          </span>
          <span>
            <span className="block font-serif text-base font-semibold">Schultz &amp; Partner</span>
            <span className="mt-0.5 block text-[10px] uppercase tracking-[0.17em] text-slate-400">
              {translateAdminText(language, "Website administration")}
            </span>
          </span>
        </Link>
        <nav aria-label={translateAdminText(language, "Admin page menu")} className="mt-3 flex-1 space-y-1 overflow-y-auto px-4 pb-5">
          <Link
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              !activePageId &&
              !blogActive &&
              !ebookActive &&
              !jobsActive &&
              !mediaActive &&
              !pagesActive &&
              !seoActive &&
              !testimonialsActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">dashboard</span>
            {translateAdminText(language, "Overview")}
          </Link>
          <Link
            aria-current={pagesActive || activePageId ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              pagesActive || activePageId
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin/pages"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">
              web
            </span>
            {translateAdminText(language, "Pages")}
          </Link>
          <p className="px-3 pb-1 pt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            {translateAdminText(language, "Home")}
          </p>
          <Link
            aria-current={activePageId === homeAdminPageItem.id ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-xs transition-colors ${
              activePageId === homeAdminPageItem.id
                ? "bg-brand-gold/15 font-semibold text-brand-goldlight"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href={`/admin/pages/${homeAdminPageItem.id}`}
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">
              home
            </span>
            {translateAdminText(language, homeAdminPageItem.label)}
          </Link>
          <p className="px-3 pb-1 pt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
            {translateAdminText(language, "Website pages")}
          </p>
          {adminPageGroups.map((group) => (
            <details className="group/menu" key={group.id} open>
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded px-3 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 marker:hidden">
                <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">
                  {group.icon}
                </span>
                <span className="flex-1">{translateAdminText(language, group.label)}</span>
                <span aria-hidden="true" className="material-symbols-outlined text-base text-slate-500 transition-transform group-open/menu:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="ml-3 border-l border-white/10 py-1 pl-3">
                {group.pages.map((page) => (
                  <Link
                    aria-current={activePageId === page.id ? "page" : undefined}
                    className={`flex items-center gap-2 rounded px-2.5 py-2 text-xs transition-colors ${
                      activePageId === page.id
                        ? "bg-brand-gold/15 font-semibold text-brand-goldlight"
                        : "text-slate-400 hover:bg-white/10 hover:text-white"
                    }`}
                    href={`/admin/pages/${page.id}`}
                    key={page.id}
                  >
                    {activePageId === page.id && (
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                    )}
                    <span className="truncate">{translateAdminText(language, page.label)}</span>
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <div className="my-3 border-t border-white/10" />
          <Link
            aria-current={seoActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              seoActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin/seo"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">
              search
            </span>
            {translateAdminText(language, "SEO")}
          </Link>
          <Link
            aria-current={blogActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              blogActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin/blog"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">article</span>
            {translateAdminText(language, "Blog articles")}
          </Link>
          <Link
            aria-current={ebookActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              ebookActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin/ebooks/"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">
              menu_book
            </span>
            E-Books
          </Link>
          <Link
            aria-current={jobsActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              jobsActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin/jobs"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">work</span>
            {translateAdminText(language, "Job postings")}
          </Link>
          <Link
            aria-current={mediaActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              mediaActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin/media"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">
              photo_library
            </span>
            {translateAdminText(language, "Media Gallery")}
          </Link>
          <Link
            aria-current={testimonialsActive ? "page" : undefined}
            className={`flex items-center gap-3 rounded px-3 py-2.5 text-sm transition-colors ${
              testimonialsActive
                ? "bg-white/10 text-white"
                : "text-slate-300 hover:bg-white/10 hover:text-white"
            }`}
            href="/admin/testimonials"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg text-brand-gold">format_quote</span>
            {translateAdminText(language, "Career testimonials")}
          </Link>
        </nav>
        <div className="border-t border-white/10 p-4">
          <a
            className="flex items-center gap-3 rounded px-3 py-2.5 text-sm text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            href="/"
            rel="noreferrer"
            target="_blank"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-lg">open_in_new</span>
            {translateAdminText(language, "View live website")}
          </a>
        </div>
      </aside>

      <details className="border-t border-brand-border px-5 py-2 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-xs font-semibold text-brand-navy marker:hidden">
          {translateAdminText(language, "Browse website pages")}
          <span aria-hidden="true" className="material-symbols-outlined text-base">expand_more</span>
        </summary>
        <nav aria-label={translateAdminText(language, "Admin page menu")} className="max-h-72 overflow-y-auto pb-2 pt-2">
          <Link className="block rounded-sm px-3 py-2 text-xs font-semibold text-brand-navy hover:bg-brand-offwhite" href="/admin">
            {translateAdminText(language, "Overview")}
          </Link>
          <Link
            aria-current={pagesActive || activePageId ? "page" : undefined}
            className={`block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${
              pagesActive || activePageId ? "text-brand-gold" : "text-brand-slate"
            }`}
            href="/admin/pages"
          >
            {translateAdminText(language, "Pages")}
          </Link>
          <Link
            aria-current={activePageId === homeAdminPageItem.id ? "page" : undefined}
            className={`block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${
              activePageId === homeAdminPageItem.id ? "text-brand-gold" : "text-brand-slate"
            }`}
            href={`/admin/pages/${homeAdminPageItem.id}`}
          >
            {translateAdminText(language, homeAdminPageItem.label)}
          </Link>
          {adminPageGroups.map((group) => (
            <details className="mt-1" key={group.id}>
              <summary className="cursor-pointer rounded-sm px-3 py-2 text-xs font-semibold text-brand-slate hover:bg-brand-offwhite">
                {translateAdminText(language, group.label)}
              </summary>
              <div className="ml-3 border-l border-brand-border pl-2">
                {group.pages.map((page) => (
                  <Link
                    aria-current={activePageId === page.id ? "page" : undefined}
                    className={`block rounded-sm px-3 py-2 text-xs hover:bg-brand-offwhite ${
                      activePageId === page.id ? "font-semibold text-brand-gold" : "text-brand-muted hover:text-brand-navy"
                    }`}
                    href={`/admin/pages/${page.id}`}
                    key={page.id}
                  >
                    {translateAdminText(language, page.label)}
                  </Link>
                ))}
              </div>
            </details>
          ))}
          <Link className={`mt-1 block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${blogActive ? "text-brand-gold" : "text-brand-slate"}`} href="/admin/blog">
            {translateAdminText(language, "Blog articles")}
          </Link>
          <Link
            aria-current={seoActive ? "page" : undefined}
            className={`mt-1 block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${
              seoActive ? "text-brand-gold" : "text-brand-slate"
            }`}
            href="/admin/seo"
          >
            {translateAdminText(language, "SEO")}
          </Link>
          <Link
            aria-current={ebookActive ? "page" : undefined}
            className={`mt-1 block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${
              ebookActive ? "text-brand-gold" : "text-brand-slate"
            }`}
            href="/admin/ebooks/"
          >
            E-Books
          </Link>
          <Link
            aria-current={jobsActive ? "page" : undefined}
            className={`mt-1 block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${
              jobsActive ? "text-brand-gold" : "text-brand-slate"
            }`}
            href="/admin/jobs"
          >
            {translateAdminText(language, "Job postings")}
          </Link>
          <Link
            aria-current={testimonialsActive ? "page" : undefined}
            className={`mt-1 block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${
              testimonialsActive ? "text-brand-gold" : "text-brand-slate"
            }`}
            href="/admin/testimonials"
          >
            {translateAdminText(language, "Career testimonials")}
          </Link>
          <Link
            aria-current={mediaActive ? "page" : undefined}
            className={`mt-1 block rounded-sm px-3 py-2 text-xs font-semibold hover:bg-brand-offwhite ${
              mediaActive ? "text-brand-gold" : "text-brand-slate"
            }`}
            href="/admin/media"
          >
            {translateAdminText(language, "Media Gallery")}
          </Link>
        </nav>
      </details>
    </>
  );
}
