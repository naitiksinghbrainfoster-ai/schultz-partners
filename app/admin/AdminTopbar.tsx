import { signOut } from "./actions";
import AdminLanguageToggle from "./AdminLanguageToggle";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

export default function AdminTopbar({
  userEmail,
  section,
  language,
}: {
  userEmail?: string | null;
  section: string;
  language: AdminLanguage;
}) {
  return (
    <header className="sticky top-0 z-20 hidden border-b border-brand-border bg-white/95 backdrop-blur lg:block">
      <div className="flex min-h-[72px] items-center justify-between gap-4 px-8">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-muted">
            Schultz &amp; Partner
          </p>
          <p className="text-sm font-semibold text-brand-navy">{translateAdminText(language, section)}</p>
        </div>
        <div className="flex items-center gap-4">
          <AdminLanguageToggle language={language} />
          <a
            className="inline-flex items-center gap-2 rounded-sm border border-brand-border px-3 py-2 text-xs font-semibold text-brand-navy transition-colors hover:border-brand-gold"
            href="/"
            rel="noreferrer"
            target="_blank"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">open_in_new</span>
            {translateAdminText(language, "View website")}
          </a>
          <span className="max-w-48 truncate text-xs text-brand-muted">{userEmail}</span>
          <form action={signOut}>
            <button aria-label={translateAdminText(language, "Sign out")} className="rounded-sm border border-brand-border p-2 text-brand-navy transition-colors hover:border-brand-gold" type="submit">
              <span aria-hidden="true" className="material-symbols-outlined text-lg">logout</span>
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
