import { homeCopy } from "@/lib/home-copy";
import { contactFormHref } from "@/lib/contact";
import HomeContactForms from "./HomeContactForms";

export default function ContactSection({
  content,
}: {
  content: Record<string, string>;
}) {
  const text = (key: string, fallback: string) => homeCopy(content, `home.contact.${key}`, fallback);
  const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#fbfcfd] border-t border-slate-200/80" id="kontakt">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <span className="text-xs font-semibold tracking-wider text-amber-700 uppercase block mb-2">{text("eyebrow", "PERSÖNLICHE PRÄSENZ")}</span>
          <h2 className="text-3xl lg:text-4xl font-serif text-slate-900 font-normal leading-tight mb-4">{text("title", "In Hamburg & Bremen zu Hause")}</h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-8">{text("description", "Verwurzelt im hanseatischen Wirtschaftsraum, bundesweit vernetzt. Wir empfangen Sie diskret in unseren Kanzleiräumen am Neuen Wall sowie in unserem Bremer Büro.")}</p>
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm mb-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] font-bold tracking-wider uppercase text-slate-400 mb-1">{text("hamburg.eyebrow", "UNSER BÜRO IN HAMBURG")}</div>
                <div className="font-bold text-slate-900 text-base mb-0.5">{text("hamburg.title", "Hamburg – Neuer Wall 50")}</div>
                <div className="text-xs text-slate-500 mb-3">{text("hamburg.address", "20354 Hamburg • Direkt am Alsterfleet")}</div>
              </div>
              <span className="material-symbols-outlined text-slate-700 text-lg">apartment</span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-slate-400">call</span>
                <a className="hover:text-slate-900 transition-colors" href={phoneHref(text("hamburg.phone", "040 - 85 37 22 26"))}>{text("hamburg.phone", "040 - 85 37 22 26")}</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-slate-400">fax</span>
                <span>{text("hamburg.fax", "040 - 85 37 20 77")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-slate-400">mail</span>
                <a className="hover:text-slate-900 transition-colors" href={contactFormHref(text("hamburg.email", "hamburg@schultz-partners.de"))}>{text("hamburg.email", "hamburg@schultz-partners.de")}</a>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm mb-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] font-bold tracking-wider uppercase text-slate-400 mb-1">{text("bremen.eyebrow", "UNSER BÜRO IN BREMEN")}</div>
                <div className="font-bold text-slate-900 text-base mb-0.5">{text("bremen.title", "Bremen – Neidenburger Straße 12")}</div>
                <div className="text-xs text-slate-500 mb-3">{text("bremen.address", "28207 Bremen")}</div>
              </div>
              <span className="material-symbols-outlined text-slate-700 text-lg">domain</span>
            </div>
            <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-slate-400">call</span>
                <a className="hover:text-slate-900 transition-colors" href={phoneHref(text("bremen.phone", "0421 - 24 43 039"))}>{text("bremen.phone", "0421 - 24 43 039")}</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-slate-400">fax</span>
                <span>{text("bremen.fax", "0421-445111")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-slate-400">mail</span>
                <a className="hover:text-slate-900 transition-colors" href={contactFormHref(text("bremen.email", "bremen@schultz-partners.de"))}>{text("bremen.email", "bremen@schultz-partners.de")}</a>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-lg">check_circle</span>
            </div>
            <div>
              <div className="font-semibold text-xs text-slate-900">{text("membership.title", "Akkreditiertes Mitglied im BDU")}</div>
              <div className="text-[11px] text-slate-500">{text("membership.description", "Bundesverband Deutscher Unternehmensberater e.V.")}</div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <HomeContactForms content={content} />
        </div>
      </div>
    </section>
  );
}
