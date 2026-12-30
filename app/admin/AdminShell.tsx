import Link from "next/link";
import { signOut } from "./actions";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import AdminLanguageToggle from "./AdminLanguageToggle";
import { getAdminLanguage } from "@/lib/admin-language-server";
import { translateAdminText } from "@/lib/admin-language";

export default async function AdminShell({
  children,
  activePageId,
  blogActive,
  ebookActive,
  jobsActive,
  mediaActive,
  pagesActive,
  seoActive,
  testimonialsActive,
  userEmail,
  section,
}: {
  children: React.ReactNode;
  activePageId?: string;
  blogActive?: boolean;
  ebookActive?: boolean;
  jobsActive?: boolean;
  mediaActive?: boolean;
  pagesActive?: boolean;
  seoActive?: boolean;
  testimonialsActive?: boolean;
  userEmail?: string | null;
  section: string;
}) {
  const language = await getAdminLanguage();

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-brand-slate">
      <AdminSidebar
        activePageId={activePageId}
        blogActive={blogActive}
        ebookActive={ebookActive}
        jobsActive={jobsActive}
        mediaActive={mediaActive}
        pagesActive={pagesActive || Boolean(activePageId)}
        seoActive={seoActive}
        testimonialsActive={testimonialsActive}
        language={language}
      />
      <div className="lg:pl-64">
        <div className="sticky top-0 z-20 border-b border-brand-border bg-white/95 backdrop-blur lg:hidden">
          <div className="flex min-h-[64px] items-center justify-between gap-3 px-5">
            <Link className="flex items-center gap-2.5" href="/admin">
              <span className="flex h-9 w-9 items-center justify-center rounded-sm border border-brand-gold/50 bg-brand-navy font-serif text-xs font-semibold text-brand-goldlight">
                S&amp;P
              </span>
              <span className="font-serif text-sm font-semibold text-brand-navy">{translateAdminText(language, section)}</span>
            </Link>
            <AdminLanguageToggle language={language} />
            <form action={signOut}>
              <button aria-label={translateAdminText(language, "Sign out")} className="rounded-sm border border-brand-border p-2 text-brand-navy" type="submit">
                <span aria-hidden="true" className="material-symbols-outlined text-lg">logout</span>
              </button>
            </form>
          </div>
        </div>
        <AdminTopbar language={language} section={section} userEmail={userEmail} />
        <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
          {children}
        </div>
      </div>
    </main>
  );
}
