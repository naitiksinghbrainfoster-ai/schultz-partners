import HeaderNavigation from "./HeaderNavigation";
import { homeCopy } from "@/lib/home-copy";
import { getPublishedDynamicNavigation } from "@/lib/dynamic-page-navigation";

export default async function Header({
  content = {},
}: {
  content?: Record<string, string>;
}) {
  const text = (key: string, fallback: string) => homeCopy(content, `home.header.${key}`, fallback);
  const hamburgPhone = text("hamburg_phone", "040 - 85 37 22 26");
  const bremenPhone = text("bremen_phone", "0421 - 24 43 039");
  const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
  const dynamicLinks = await getPublishedDynamicNavigation("header");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300">
      <div className="w-full bg-[#0A192F] backdrop-blur-md border-b border-white/10 text-slate-300 text-xs hidden sm:block py-1.5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-end gap-3 sm:gap-4 xl:gap-6">
          <a
            className="flex items-center gap-1.5 font-semibold text-brand-gold transition-colors hover:text-white"
            href="/ebooks/"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-sm">
              menu_book
            </span>
            <span>E-Book</span>
          </a>
          <a
            aria-label={`${text("hamburg_phone_label", "Hamburg")}: ${hamburgPhone}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
            href={phoneHref(hamburgPhone)}
          >
            <span className="material-symbols-outlined text-sm text-brand-gold">call</span>
            <span className="hidden md:inline">{text("hamburg_phone_label", "Hamburg")}: {hamburgPhone}</span>
          </a>
          <a
            aria-label={`${text("bremen_phone_label", "Bremen")}: ${bremenPhone}`}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
            href={phoneHref(bremenPhone)}
          >
            <span className="material-symbols-outlined text-sm text-brand-gold">call</span>
            <span className="hidden md:inline">{text("bremen_phone_label", "Bremen")}: {bremenPhone}</span>
          </a>
        </div>
      </div>
      <div className="max-w-[84rem] mx-auto px-2 sm:px-4 md:px-6 xl:px-8 pt-2 sm:pt-4">
        <div className="h-16 sm:h-20 xl:h-24 px-3 sm:px-5 xl:px-8 rounded-2xl glass-clean-white border border-brand-border/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-between gap-2">
          <a className="flex items-center group" href="/">
            <div className="py-1 flex items-center gap-2 sm:gap-2.5">
              <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center border border-brand-navy text-[9px] sm:text-[10px] font-serif font-semibold text-brand-navy">S&amp;P</div>
              <div className="h-8 w-px bg-brand-border hidden sm:block" />
              <div className="flex flex-col leading-none">
                <span className="font-serif text-[9px] sm:text-sm font-bold tracking-tight sm:tracking-wide text-brand-navy uppercase whitespace-nowrap">{text("brand", "Schultz & Partner")}</span>
                <span className="mt-1 block max-w-[130px] text-[6px] font-semibold leading-[1.15] tracking-[0.04em] text-brand-muted uppercase sm:max-w-none sm:whitespace-nowrap sm:text-[7px] sm:leading-normal sm:tracking-[0.16em]">{text("tagline", "Unternehmensberatung & Personalberatung")}</span>
              </div>
            </div>
          </a>
          <HeaderNavigation
            dynamicLinks={dynamicLinks.map((page) => ({
              pageId: page.page_id,
              title: page.title,
              path: page.page_path,
              parent: page.navigation_parent,
            }))}
          />
        </div>
      </div>
    </header>
  );
}
