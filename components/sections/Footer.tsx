import { homeCopy } from "@/lib/home-copy";
import { contactFormHref } from "@/lib/contact";
import { getPublishedDynamicNavigation } from "@/lib/dynamic-page-navigation";
import { footerMenuItems } from "@/lib/site-navigation";

export default async function Footer({
  content = {},
  isHomepage = false,
}: {
  content?: Record<string, string>;
  isHomepage?: boolean;
}) {
  const text = (key: string, fallback: string) => homeCopy(content, `home.footer.${key}`, fallback);
  const dynamicLinks = await getPublishedDynamicNavigation("footer");

  return (
    <footer className="border-t border-white/10 bg-[#071321] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-12 sm:px-6 sm:pb-12 sm:pt-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1fr_1fr] lg:gap-12">
          <div>
            <a aria-label="Schultz & Partner" className="inline-flex items-center rounded-lg bg-white px-3 py-2" href="#">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-brand-navy text-[10px] font-serif font-semibold text-brand-navy">S&amp;P</div>
                <div className="h-8 w-px bg-brand-border" />
                <div className="flex flex-col leading-none">
                  <span className="font-serif text-xs font-bold uppercase tracking-wide text-brand-navy sm:text-sm">{text("brand", "Schultz & Partner")}</span>
                  <span className={`mt-1 text-[6px] font-semibold uppercase tracking-[0.16em] text-brand-muted sm:text-[7px] ${isHomepage ? "whitespace-normal" : "whitespace-nowrap"}`}>{text("tagline", "Unternehmensberatung & Personalberatung")}</span>
                </div>
              </div>
            </a>
            <p className="mt-4 max-w-xs text-xs leading-[1.65] text-slate-400 sm:text-[13px]">
              {text("description", "Hanseatische Unternehmensberatung und Personalberatung für den Mittelstand und Unternehmen im Wandel. Vertraulich, unabhängig, partnerschaftlich geführt.")}
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
              {text("services_heading", "Dienstleistungen")}
            </h2>
            <ul className="space-y-2 text-xs text-slate-300 sm:text-[13px]">
              {footerMenuItems.map((item) => {
                const href = text(`${item.id}.href`, item.href);
                const children = dynamicLinks
                  .filter((page) => page.navigation_parent === item.id)
                  .filter((page) => page.page_path !== href);
                return (
                  <li key={item.id}>
                    <a className="transition-colors hover:text-white" href={href}>
                      {text(`${item.id}.label`, item.label)}
                    </a>
                    {children.length > 0 && (
                      <ul className="mt-2 space-y-2 border-l border-white/15 pl-3 text-[11px] text-slate-400">
                        {children.map((page) => (
                          <li key={page.page_id}>
                            <a className="transition-colors hover:text-white" href={page.page_path}>
                              {page.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
              {text("hamburg_heading", "Büro Hamburg")}
            </h2>
            <address className="not-italic text-xs leading-[1.8] text-slate-400 sm:text-[13px]">
              <span className="font-semibold text-white">{text("hamburg_street", "Neuer Wall 50")}</span>
              <br />
              {text("hamburg_city", "20354 Hamburg")}
              <div className="mt-2">
                <a className="transition-colors hover:text-white" href={`tel:${text("hamburg_phone", "040 - 85 37 22 26").replace(/[^\d+]/g, "")}`}>Tel: {text("hamburg_phone", "040 - 85 37 22 26")}</a>
                <br />
                Fax: {text("hamburg_fax", "040 - 85 37 20 77")}
                <br />
                <a className="transition-colors hover:text-white" href={contactFormHref(text("hamburg_email", "hamburg@schultz-partners.de"))}>{text("hamburg_email", "hamburg@schultz-partners.de")}</a>
              </div>
            </address>
          </div>

          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
              {text("bremen_heading", "Büro Bremen")}
            </h2>
            <address className="not-italic text-xs leading-[1.8] text-slate-400 sm:text-[13px]">
              <span className="font-semibold text-white">{text("bremen_street", "Neidenburger Straße 12")}</span>
              <br />
              {text("bremen_city", "28207 Bremen")}
              <div className="mt-2">
                <a className="transition-colors hover:text-white" href={`tel:${text("bremen_phone", "0421 - 24 43 039").replace(/[^\d+]/g, "")}`}>Tel: {text("bremen_phone", "0421 - 24 43 039")}</a>
                <br />
                Fax: {text("bremen_fax", "0421-445111")}
                <br />
                <a className="transition-colors hover:text-white" href={contactFormHref(text("bremen_email", "bremen@schultz-partners.de"))}>{text("bremen_email", "bremen@schultz-partners.de")}</a>
              </div>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
            <nav aria-label="Social Media" className="flex items-center gap-5">
              <a
                aria-label="Schultz & Partner auf LinkedIn"
                className="text-[#9ba7af] transition-colors hover:text-white"
                href="https://www.linkedin.com/company/schultz-partner-unternehmensberatung-personalberatung/home/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 18 18">
                  <path
                    d="M17.959 10.521v6.64H14.11v-6.195c0-1.556-.557-2.618-1.95-2.618-1.064 0-1.696.716-1.975 1.408-.102.248-.128.592-.128.939v6.466H6.207s.052-10.492 0-11.58h3.85v1.642l-.025.037h.025v-.037c.512-.788 1.425-1.913 3.47-1.913 2.533 0 4.432 1.655 4.432 5.211ZM2.179 0C.862 0 0 .864 0 2c0 1.112.837 2.002 2.128 2.002h.025c1.343 0 2.178-.89 2.178-2.002C4.306.864 3.496 0 2.179 0ZM.229 17.161h3.849V5.582H.229v11.579Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
              <a
                aria-label="Schultz & Partner auf XING"
                className="text-[#9ba7af] transition-colors hover:text-white"
                href="https://www.xing.com/pages/schultz-partnerunternehmensberatung-personalberatung"
                rel="noopener noreferrer"
                target="_blank"
              >
                <svg aria-hidden="true" className="h-5 w-[18px]" viewBox="0 0 18 20">
                  <path
                    d="M15.264.006c1.124-.005 1.427-.047 1.578.189.068.107.123.201.034.385l-.65 1.155c-.958 1.74-1.931 3.452-2.902 5.161l-2.8 4.978 3.663 6.715-.457-.824-.384-.693.1.183c.53.96.929 1.681 1.012 1.83l.015.028c.097.203.157.406.088.557-.139.302-.98.29-1.626.29-.762 0-1.466.043-1.948-.105-.104-.032-.207-.057-.303-.224l-.929-1.687-3.328-6.04c.806-2.018 2.03-4.152 3.248-6.287l2.4-4.252.552-.979c.171-.209.385-.36.681-.377.33-.018.984 0 1.608-.003ZM4.454 3.955c.558.007.742.561.986.986.565.984 1.228 2.063 1.726 2.989-.806 1.442-1.726 3.029-2.589 4.591-.564 1.02-.591 1.343-1.202 1.418l-2.99.001c-.106.012-.281-.058-.37-.247-.084-.18.184-.579.309-.801.838-1.493 2.767-4.786 2.773-4.931.01-.216-1.221-2.173-1.57-2.773-.15-.257-.423-.697-.37-1.017.033-.152.178-.193.339-.216h2.958Z"
                    fill="currentColor"
                  />
                </svg>
              </a>
            </nav>
            <p>{text("copyright", "© 2026 Schultz & Partner Unternehmensberatung & Personalberatung. Alle Rechte vorbehalten.")}</p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a className="transition-colors hover:text-white" href={text("imprint_href", "/kontakt/impressum/")}>{text("imprint_label", "Impressum")}</a>
            <a className="transition-colors hover:text-white" href={text("privacy_href", "/kontakt/datenschutz/")}>{text("privacy_label", "Datenschutz")}</a>
            <a
              aria-label="Nach oben scrollen"
              className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-slate-300 transition-colors hover:border-brand-gold hover:text-white"
              href="#"
            >
              <span className="material-symbols-outlined text-base">north</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
