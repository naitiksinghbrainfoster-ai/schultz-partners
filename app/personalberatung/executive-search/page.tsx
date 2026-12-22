import type { Metadata } from "next";
import Image from "next/image";
import PageInteractions from "@/app/page-interactions";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { contactOffices } from "@/lib/contact-data";
import ExecutiveSearchInquiry from "./ExecutiveSearchInquiry";
import { contactFormHref } from "@/lib/contact";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("/personalberatung/executive-search");
}

const faqs = [
  {
    question: "Was ist Executive Search?",
    answer:
      "Executive Search ist die gezielte Suche und Auswahl von Fach- und Führungskräften für Schlüsselpositionen, häufig per Direktansprache. Anders als bei der reinen Anzeigensuche werden auch Kandidaten erreicht, die nicht aktiv suchen. Schultz & Partner kombiniert dafür Direktansprache, anzeigengestützte Suche, Social-Media-Recherche und die eigene Kandidatendatenbank.",
  },
  {
    question: "Worin unterscheiden sich Executive Search und Personalberatung?",
    answer:
      "Executive Search konzentriert sich auf die Besetzung von Führungs- und Spezialistenpositionen, vor allem über Direktansprache. Personalberatung umfasst darüber hinaus weitere Felder wie anzeigengestützte Suche, Gehaltsbenchmarking, Mitarbeiterbefragungen und operative HR-Unterstützung. Schultz & Partner bietet beides aus einer Hand.",
  },
  {
    question: "Wie stellt Schultz & Partner den richtigen Fit sicher?",
    answer:
      "Wir bewerten Kandidaten ganzheitlich – fachlich, kulturell und persönlich. Grundsätzlich führen wir zwei Interviews pro Kandidat mit industrieerfahrenen Beratern und stellen Ihnen nur Kandidaten vor, die wirklich auf die Position passen. So sichern wir langfristig erfolgreiche Besetzungen.",
  },
  {
    question: "Gibt es eine Garantie auf die Besetzung?",
    answer:
      "Ja. Auf jede Besetzung gewähren wir eine 6-Monatsgarantie. Unsere Besetzungsquote in der Personalberatung liegt bei 98 %.",
  },
  {
    question: "In welchen Regionen ist Schultz & Partner aktiv?",
    answer:
      "Wir beraten aus unseren Büros in Hamburg und Bremen und unterstützen Unternehmen in ganz Norddeutschland sowie deutschlandweit. Das Angebot richtet sich ausschließlich an Unternehmen.",
  },
];

const processCards = [
  {
    icon: "fact_check",
    title: "Klare und übersichtliche Vereinbarung zu den Konditionen",
    text: "Leistungen und Konditionen stimmen wir transparent mit Ihnen ab.",
  },
  {
    icon: "query_stats",
    title: "Regelmäßige Fortschrittsreviews mit unseren Klienten",
    text: "Sie erhalten Einblick in Suchfortschritt, Kandidatenpipeline und Marktresonanz.",
  },
  {
    icon: "forum",
    title: "Offene und transparente Vorgehensweise mit den Kandidaten",
    text: "Wir kommunizieren Erwartungen, Prozessschritte und Rückmeldungen klar.",
  },
  {
    icon: "person_search",
    title: "Vorstellung nur von Kandidaten, die wirklich auf die Position passen",
    text: "Wir prüfen die fachliche und persönliche Eignung sorgfältig, bevor wir Kandidaten vorstellen.",
  },
  {
    icon: "groups",
    title: "Grundsätzlich zwei Interviews pro Kandidat",
    text: "Die Gespräche führen industrieerfahrene Berater.",
  },
  {
    icon: "support_agent",
    title: "Kundenkontakt immer mit einem erfahrenen Senior Partner",
    text: "Ihr Ansprechpartner begleitet das Mandat durchgängig und persönlich.",
  },
  {
    icon: "verified",
    title: "6-Monatsgarantie auf jede Besetzung",
    text: "Sollte das Arbeitsverhältnis in dieser Zeit enden, suchen wir kostenfrei nach.",
  },
];

const referenceClusters = [
  {
    title: "Konsumgüter / Luxusgüter",
    clients: [
      { name: "P&G", src: "https://www.schultz-partners.de/fileadmin/_processed_/d/a/csm_PG_23c529a9b1.jpg" },
      { name: "Tchibo", src: "https://www.schultz-partners.de/fileadmin/_processed_/8/1/csm_tschibo_a29a54e574.png" },
      { name: "Punica", src: "https://www.schultz-partners.de/fileadmin/_processed_/9/1/csm_Punica_03b4373cfc.jpg" },
      { name: "Pepsi", src: "https://www.schultz-partners.de/fileadmin/_processed_/d/4/csm_Pepsi_be9acb3033.jpg" },
      { name: "Louis Vuitton", src: "https://www.schultz-partners.de/fileadmin/_processed_/5/c/csm_Louis_Vuitton_a2dd1b75c8.jpg" },
      { name: "Rufin Cosmetic", src: "https://www.schultz-partners.de/fileadmin/_processed_/d/5/csm_rufin_9257272384.jpg" },
      { name: "Montblanc", src: "https://www.schultz-partners.de/fileadmin/_processed_/0/5/csm_montblanc_26bf33e139.png" },
      { name: "Citizen", src: "https://www.schultz-partners.de/fileadmin/_processed_/2/5/csm_citizen_9c1ffac4da.png" },
      { name: "EDEKA", src: "https://www.schultz-partners.de/fileadmin/_processed_/a/1/csm_edeka-logo_fea91adf0f.jpg" },
      { name: "Forellen Abel", src: "https://www.schultz-partners.de/fileadmin/_processed_/d/5/csm_forellen_abel_2876603cb7.jpg" },
    ],
  },
  {
    title: "Soziale Dienstleistungen, Kommunales & Verbände",
    clients: [
      { name: "Diakonie", src: "https://www.schultz-partners.de/fileadmin/_processed_/0/9/csm_diakonie-logo_51fab8dd73.jpg" },
      { name: "Deutsches Rotes Kreuz", src: "https://www.schultz-partners.de/fileadmin/_processed_/9/8/csm_drk2_d9b9258dcd.png" },
      { name: "Studentenwerk Rostock", src: "https://www.schultz-partners.de/fileadmin/_processed_/a/a/csm_Studentenwerk_Rostock_db58895cd0.jpg" },
      { name: "Stadt Neukloster", src: "https://www.schultz-partners.de/fileadmin/_processed_/5/e/csm_Stadt_Neukloster_c679292d67.jpg" },
      { name: "Zweckverband Wismar", src: "https://www.schultz-partners.de/fileadmin/_processed_/1/1/csm_Zweckverband_Wismar_10cb5236a0.jpg" },
      { name: "Universität Göttingen", src: "https://www.schultz-partners.de/fileadmin/_processed_/9/e/csm_uni_goettingen_a0554a7af7.jpg" },
      { name: "HNE Eberswalde", src: "https://www.schultz-partners.de/fileadmin/_processed_/b/a/csm_hne_eberswalde_281ab7a2d3.jpg" },
      { name: "Verband Deutscher Reeder", src: "https://www.schultz-partners.de/fileadmin/_processed_/8/0/csm_verband_deutscher_reeder_ffcf1b90de.jpg" },
      { name: "BVL", src: "https://www.schultz-partners.de/fileadmin/_processed_/0/0/csm_bvl_261627b8d4.png" },
      { name: "Zahnärzte EFK", src: "https://www.schultz-partners.de/fileadmin/_processed_/9/d/csm_zahnaerzte-efk_322ef67079.png" },
      { name: "UKSH", src: "https://www.schultz-partners.de/fileadmin/_processed_/0/f/csm_uksh_5d4aa57f73.png" },
      { name: "Studierendenwerk", src: "https://www.schultz-partners.de/fileadmin/_processed_/a/4/csm_studierendenwerk_6ec19eb6f0.png" },
      { name: "Hamburger Friedhöfe", src: "https://www.schultz-partners.de/fileadmin/_processed_/b/1/csm_logo-hamburger-friedhoefe_3be5862228.jpg" },
      { name: "ADAC", src: "https://www.schultz-partners.de/fileadmin/_processed_/e/d/csm_adac_3151171c30.png" },
      { name: "Cuxhaven", src: "https://www.schultz-partners.de/fileadmin/_processed_/7/4/csm_cuxhaven-logo_4849f8cf3c.png" },
    ],
  },
  {
    title: "Informationstechnologie",
    clients: [
      { name: "Antares", src: "https://www.schultz-partners.de/fileadmin/_processed_/e/1/csm_antares-logo_6ae13c6bd0.jpg" },
      { name: "Naviga", src: "https://www.schultz-partners.de/fileadmin/_processed_/4/d/csm_naviga_b0849e2dc8.jpg" },
      { name: "Provis", src: "https://www.schultz-partners.de/fileadmin/_processed_/f/0/csm_provis_4d8c01bd85.jpg" },
      { name: "IDS", src: "https://www.schultz-partners.de/fileadmin/_processed_/0/4/csm_IDS_065731bfe5.jpg" },
      { name: "Coalition Marketing UK Ltd.", src: "https://www.schultz-partners.de/fileadmin/_processed_/d/2/csm_Coalition_MarketingUK_4d4d622b41.jpg" },
      { name: "JW Childs Associates", src: "https://www.schultz-partners.de/fileadmin/_processed_/b/d/csm_JW_Childs_Associates_561e58e531.jpg" },
      { name: "Telefónica", src: "https://www.schultz-partners.de/fileadmin/_processed_/e/d/csm_Telefonica_Logo_8c34187d02.png" },
    ],
  },
  {
    title: "Chemische Industrie & Bauwesen",
    clients: [
      { name: "Shell", src: "https://www.schultz-partners.de/fileadmin/_processed_/c/e/csm_shell-logo_f0ad24290b.jpg" },
      { name: "Evonik", src: "https://www.schultz-partners.de/fileadmin/_processed_/1/1/csm_evonik_8eaed12974.png" },
      { name: "Cytec", src: "https://www.schultz-partners.de/fileadmin/_processed_/6/6/csm_cytec_8b521dabc2.png" },
      { name: "Viebrockhaus", src: "https://www.schultz-partners.de/fileadmin/_processed_/4/1/csm_viebrockhaus_38fd843378.png" },
      { name: "iBau", src: "https://www.schultz-partners.de/fileadmin/_processed_/c/d/csm_ibau_dbf5d18957.jpg" },
      { name: "Kaiser & Kühne", src: "https://www.schultz-partners.de/fileadmin/_processed_/c/d/csm_kaiser_d2883d2565.png" },
      { name: "Thies & Co.", src: "https://www.schultz-partners.de/fileadmin/_processed_/5/0/csm_thies_co_3eade49eea.jpg" },
      { name: "Adolf Weber", src: "https://www.schultz-partners.de/fileadmin/_processed_/8/a/csm_adolf_weber_24516c865b.jpg" },
      { name: "Ohly", src: "https://www.schultz-partners.de/fileadmin/_processed_/f/4/csm_ohly-logo_242639c69e.jpg" },
      { name: "Stanze Stahl", src: "https://www.schultz-partners.de/fileadmin/_processed_/9/c/csm_stanze_logo_ca7ed4fc4a.png" },
    ],
  },
  {
    title: "Dienstleistungen",
    clients: [
      { name: "Clausen & Reitsma", src: "https://www.schultz-partners.de/fileadmin/_processed_/e/9/csm_Clausen_Reitsma_9186009bca.jpg" },
      { name: "Fair Audit", src: "https://www.schultz-partners.de/fileadmin/_processed_/6/c/csm_Fair_audit_39b28ed9b5.jpg" },
      { name: "Foodservice Rewards", src: "https://www.schultz-partners.de/fileadmin/_processed_/c/6/csm_Foodservice_Rewards_ab6d3e8322.jpg" },
      { name: "CHD", src: "https://www.schultz-partners.de/fileadmin/_processed_/b/d/csm_CHD_8b726ee250.jpg" },
      { name: "BI Worldwide", src: "https://www.schultz-partners.de/fileadmin/_processed_/4/5/csm_bi_7cdfd7fd31.png" },
      { name: "KaCe Consulting", src: "https://www.schultz-partners.de/fileadmin/_processed_/f/3/csm_KaCe_181a1afef2.jpg" },
      { name: "Riedemann, Reichert & Partner", src: "https://www.schultz-partners.de/fileadmin/_processed_/6/0/csm_riedemann_reichert_6f79e1a2ce.jpg" },
    ],
  },
  {
    title: "Schiffsbau und Schifffahrt",
    clients: [
      { name: "Glamox", src: "https://www.schultz-partners.de/fileadmin/_processed_/2/7/csm_glamox_93e3aba8ad.png" },
      { name: "Gefo", src: "https://www.schultz-partners.de/fileadmin/_processed_/2/3/csm_Gefo_6613f0168e.jpg" },
      { name: "Linksrechts", src: "https://www.schultz-partners.de/fileadmin/_processed_/0/4/csm_linksrechts_d20f3aa9e6.png" },
      { name: "Maersk Line", src: "https://www.schultz-partners.de/fileadmin/_processed_/7/e/csm_maersk_808673fb8a.png" },
      { name: "Evac", src: "https://www.schultz-partners.de/fileadmin/_processed_/4/7/csm_evac_logo-left_1eafc1d4d6.png" },
    ],
  },
  {
    title: "Weitere Referenzen",
    clients: [
      { name: "Deutsche Grammophon", src: "https://www.schultz-partners.de/fileadmin/_processed_/d/2/csm_deutsche-grammaphon_5eee1e0ee2.png" },
      { name: "Gulzad", src: "https://www.schultz-partners.de/fileadmin/_processed_/4/5/csm_gulzad_33c4eb9734.png" },
      { name: "Fernakademie Touristik", src: "https://www.schultz-partners.de/fileadmin/_processed_/9/5/csm_fernakademie_touristik_c9b4f79db5.jpg" },
      { name: "Lotto Hamburg", src: "https://www.schultz-partners.de/fileadmin/_processed_/f/9/csm_lotto-hh-logo_bcb0b82486.jpg" },
      { name: "C. Woermann", src: "https://www.schultz-partners.de/fileadmin/_processed_/a/1/csm_cwoermann_45adbeffd2.png" },
      { name: "Interlock", src: "https://www.schultz-partners.de/fileadmin/_processed_/e/e/csm_interlock-medizintechnik_2_f01de207a0.png" },
      { name: "Clinipak", src: "https://www.schultz-partners.de/fileadmin/_processed_/b/e/csm_clinipak-logo_c15cba39fe.png" },
      { name: "Horizon", src: "https://www.schultz-partners.de/fileadmin/_processed_/8/a/csm_horizon_logo_6ac2c4636c.png" },
    ],
  },
];

export default function ExecutiveSearchPage() {
  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-[#f7f9fb] text-brand-slate">
          <section className="bg-[#f2f4f6] px-4 pb-16 pt-40 sm:px-6 sm:pb-20 sm:pt-44 lg:px-8 lg:pb-24 lg:pt-48">
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-0.5 w-6 bg-[#775a19]" />
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                    Personalberatung / Executive Search
                  </p>
                </div>
                <h1 className="font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
                  Executive Search
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg sm:leading-8">
                  Erfolg in der Personalsuche ist planbar – wir finden die
                  Führungskräfte, die fachlich und menschlich zu Ihrem
                  Unternehmen passen.
                </p>
                <div className="mt-7 space-y-3">
                  {[
                    "98 % Besetzungsquote in der diskreten Personalberatung",
                    "6 Monate Besetzungsgarantie auf jede Besetzung",
                    "Persönliche Begleitung durch erfahrene Senior Partner",
                  ].map((item) => (
                    <div className="flex items-center gap-3" key={item}>
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined text-xl text-[#775a19]"
                      >
                        check_circle
                      </span>
                      <span className="text-sm font-semibold text-brand-navy">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    className="inline-flex min-h-12 items-center justify-center rounded bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                    href="#kontakt-formular"
                  >
                    Kostenloses Erstgespräch vereinbaren
                  </a>
                  <a
                    className="inline-flex min-h-12 items-center justify-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#775a19] transition-colors hover:text-brand-navy"
                    href="#prozess"
                  >
                    Vorgehensweise ansehen
                    <span aria-hidden="true" className="material-symbols-outlined text-lg">
                      arrow_downward
                    </span>
                  </a>
                </div>
              </div>
              <div className="relative lg:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-lg">
                  <Image
                    alt="Senior Executive beim vertraulichen Strategiegespräch"
                    className="object-cover"
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 42vw"
                    src="/img/Executive%20Boardroom%20Discussion.png"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 hidden border-t-2 border-brand-gold bg-white p-4 shadow-md sm:flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#775a19]">
                    Mandate Excellence
                  </span>
                  <span className="text-xs font-bold text-brand-navy">
                    Hanseatische Diskretion
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 md:grid-cols-4">
              {[
                ["20+", "Jahre Erfahrung", "der Senior Partner"],
                ["98 %", "Besetzungsquote", "in der Personalberatung"],
                ["6 Monate", "Besetzungsgarantie", "auf jede Besetzung"],
                ["BVMW", "Mitglied im BVMW", "Bundesverband der Mittelständischen Wirtschaft"],
              ].map(([counter, title, text]) => (
                <article className="border-l border-brand-border px-4 py-2" key={title}>
                  <span className="font-serif text-4xl text-[#775a19]">{counter}</span>
                  <h2 className="mt-2 text-xs font-bold uppercase tracking-wider text-brand-navy">
                    {title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-brand-muted">{text}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="bg-[#f7f9fb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                Methodik &amp; Anspruch
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Was ist Executive Search?
              </h2>
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {[
                  {
                    icon: "target",
                    title: "Gezielte Suche und Auswahl",
                    text:
                      "Executive Search bezeichnet die gezielte Suche und Auswahl von Fach- und Führungskräften für geschäftskritische Schlüsselpositionen – häufig auch Headhunting oder Direktansprache genannt.",
                    extra:
                      "Im Gegensatz zur rein anzeigengetriebenen Personalsuche erreichen wir auch Kandidaten, die nicht aktiv auf Stellensuche sind, aber für die richtige Aufgabe offen wären.",
                  },
                  {
                    icon: "hub",
                    title: "Individuell kombinierte Suchwege",
                    text:
                      "Bei Schultz & Partner verstehen wir Executive Search als individuell zusammengesetzten Suchprozess: Aus klassischer Direktansprache, anzeigengestützter Suche, Social-Media-Recherche und der Suche in unseren vernetzten Datenbanken wählen wir die Wege, die für Ihre Vakanz am besten passen.",
                    extra:
                      "Entscheidend ist nicht nur die fachliche Qualifikation, sondern der „Fit“ zwischen Kandidat und Unternehmen – also Kultur, Werte und Persönlichkeit.",
                  },
                ].map((item) => (
                  <article className="bg-[#f2f4f6] p-7" key={item.title}>
                    <span className="flex h-10 w-10 items-center justify-center bg-brand-navy text-white">
                      <span aria-hidden="true" className="material-symbols-outlined text-[22px]">
                        {item.icon}
                      </span>
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-brand-navy">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">{item.text}</p>
                    <p className="mt-3 border-t border-brand-border pt-4 text-sm leading-relaxed text-brand-muted">
                      {item.extra}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            className="scroll-mt-28 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            id="prozess"
          >
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="relative min-h-[380px] overflow-hidden rounded-lg lg:col-span-5 lg:min-h-[520px]">
                <Image
                  alt="Geschäftsführung bespricht Kandidaten für eine Schlüsselposition"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  src="/img/Warm%20Minimalist%20Consultation%20Around%20Table.png"
                />
                <div className="absolute bottom-5 right-5 rounded bg-brand-navy px-5 py-4 text-white shadow-lg">
                  <span className="block font-serif text-3xl text-[#fed488]">98 %</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    Besetzungsquote
                  </span>
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Kulturelle Synchronisation
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Executive Search durch Schultz &amp; Partner – der richtige Fit entscheidet
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Einer der entscheidenden Faktoren für den Unternehmenserfolg
                  ist das Personal. Nur mit den richtigen Mitarbeitern, die
                  fachlich, technisch und charakterlich zum Unternehmen passen,
                  lässt sich Erfolg nachhaltig sichern. Dabei ist der „Fit“
                  zwischen Kandidat und Unternehmen entscheidend: Auch ein
                  brillanter Lebenslauf garantiert keine Bewährung, wenn
                  Unternehmenskultur, Prägung und Interessenlage nicht
                  zusammenpassen.
                </p>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Unsere langjährige Industrie- und Dienstleistungserfahrung
                  erlaubt es uns, gerade die weichen und kulturellen Faktoren
                  früh und sicher zu erkennen. Wir sind auf schwierige Fälle
                  spezialisiert und präsentieren Ihnen ausschließlich
                  Kandidaten, die sowohl die fachlichen als auch die
                  kulturellen Anforderungen erfüllen – und damit den Fit
                  mitbringen, um langfristig erfolgreich zu sein.
                </p>
                <h3 className="mt-6 font-serif text-xl font-semibold text-brand-navy">
                  Unsere Suchwege – individuell kombiniert
                </h3>
                <ul className="mt-3 space-y-2">
                  {[
                    "Klassisches Executive Search (Direktansprache / Headhunting)",
                    "Anzeigengestützte Suche mit größter relevanter Reichweite",
                    "Social-Media-Suche",
                    "Suche in unserer umfangreichen, vernetzten Kandidatendatenbank",
                  ].map((searchPath) => (
                    <li
                      className="flex items-start gap-2 text-sm leading-relaxed text-brand-muted sm:text-base"
                      key={searchPath}
                    >
                      <span aria-hidden="true" className="material-symbols-outlined mt-0.5 text-sm text-[#775a19]">
                        chevron_right
                      </span>
                      {searchPath}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Durch unser weitreichendes Netzwerk von Personalberatungen im
                  In- und Ausland können wir auch anspruchsvolle Vakanzen mit
                  qualifizierten Führungskräften besetzen. Unsere
                  Besetzungsquote liegt mit 98 % auf einem sehr hohen Niveau.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-[#f7f9fb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7 lg:order-1">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Transparenz &amp; Verlässlichkeit
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Transparente Executive Search für unsere Klienten
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Eine partnerschaftliche Zusammenarbeit bedeutet für uns
                  absolute Nachvollziehbarkeit in jedem Prozessschritt.
                </p>
                <div className="mt-6 grid gap-3">
                  {processCards.map((item) => (
                    <article className="flex items-start gap-3 rounded bg-white p-4 shadow-sm" key={item.title}>
                      <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[#775a19]">
                        {item.icon}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-brand-navy">{item.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-brand-muted">{item.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[420px] overflow-hidden rounded-lg lg:col-span-5 lg:order-2 lg:min-h-[520px]">
                <Image
                  alt="Senior Partner prüfen Kandidatendossiers"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  src="/img/Corporate%20Strategy%20Meeting%20and%20Action%20Plan%20(1).png"
                />
                <div className="absolute bottom-4 right-4 hidden border-t-2 border-brand-gold bg-white p-4 shadow-md sm:block">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#775a19]">
                    Garantie
                  </span>
                  <span className="text-xs font-bold text-brand-navy">180 Tage Absicherung</span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto max-w-4xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Persönliche Verantwortung
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Executive Search mit persönlicher Verantwortung – Ihre Senior Partner
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Bei Schultz &amp; Partner liegt jedes Executive-Search-Mandat
                  in den Händen erfahrener Senior Partner – Berater, die selbst
                  jahrelang in Top-Positionen der Wirtschaft Verantwortung
                  getragen haben. Ihr Kundenkontakt läuft immer über einen
                  Senior Partner, nicht über wechselnde Junior-Kräfte.
                </p>
              </div>
              <article className="mx-auto mt-10 grid max-w-6xl gap-8 text-sm leading-relaxed text-brand-muted sm:text-base lg:grid-cols-2">
                <div>
                  <h3 className="font-semibold text-brand-navy">
                    Jörg Schultz – Inhaber &amp; Senior Partner
                  </h3>
                  <p className="mt-4">
                    Als erfahrener CFO, Personalvorstand, kaufmännischer
                    Geschäftsführer und Geschäftsführer von Unternehmen der
                    Konsumgüterindustrie und der Reederei hat Jörg Schultz
                    seine Kompetenzen in inhabergeführten, konzernverbundenen
                    und Private-Equity-geführten Unternehmen aufgebaut. Zuvor
                    bekleidete er leitende Positionen im Finanzbereich bei
                    Procter &amp; Gamble Europe.
                  </p>
                </div>
                <div>
                  <p>
                    Zu seinen Spezialgebieten zählen strategisches Management,
                    M&amp;A und Controlling, Post Merger Integration sowie
                    Restrukturierung und Change Management. Seine
                    Praxiserfahrung gibt er als Gastdozent an Universitäten und
                    Fachhochschulen weiter; zudem ist er zertifizierter LINC
                    Personality Profiler Coach.
                  </p>
                  <p className="mt-4">
                    Bei Schultz &amp; Partner verantwortet er gemeinsam mit
                    seinem Team die Bereiche Unternehmensberatung und
                    Personalberatung.
                  </p>
                </div>
              </article>
              <div className="mt-8 text-center">
                <a
                  className="inline-flex min-h-11 items-center justify-center border border-brand-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                  href="/senior-partner/"
                >
                  Mehr über unsere Senior-Partner
                </a>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto max-w-4xl text-center">
                <h2 className="font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Executive Search mit Branchenerfahrung – unsere Referenzen
                </h2>
              </div>
              <div className="mx-auto mt-8 grid max-w-6xl gap-6 text-sm leading-relaxed text-brand-muted sm:text-base lg:grid-cols-2">
                <p>
                  Unsere Erfahrung reicht über zahlreiche Branchen – von
                  Konsum- und Luxusgütern über IT, Chemie und Bauwesen,
                  Schiffbau und Schifffahrt bis zu sozialen Dienstleistungen,
                  Kommunen und Verbänden. Diese Bandbreite erlaubt es uns, die
                  Sprache Ihrer Kandidaten zu sprechen und auch spezialisierte
                  Positionen passgenau zu besetzen.
                </p>
                <p>
                  Zu unseren Referenzen zählen Unternehmen und Organisationen
                  wie Procter &amp; Gamble, Tchibo, Louis Vuitton, Montblanc,
                  EDEKA, ADAC, Shell, Evonik, Maersk und das UKSH. Schultz
                  &amp; Partner ist zudem Mitglied im Bundesverband der
                  Mittelständischen Wirtschaft (BVMW).
                </p>
              </div>
              <div className="mt-12 space-y-8">
                {referenceClusters.map((cluster) => (
                  <article className="overflow-hidden bg-white shadow-sm" key={cluster.title}>
                    <h3 className="bg-brand-navy px-4 py-3 text-center font-serif text-base font-semibold text-white">
                      {cluster.title}
                    </h3>
                    <ul className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-3 sm:gap-4 sm:p-8 md:grid-cols-4 lg:grid-cols-5">
                      {cluster.clients.map((client) => (
                        <li
                          className="flex min-h-24 items-center justify-center p-2"
                          key={client.name}
                        >
                          <div className="relative h-16 w-full">
                            <Image
                              alt={client.name}
                              className="object-contain"
                              fill
                              sizes="(max-width: 639px) 40vw, (max-width: 1023px) 22vw, 16vw"
                              src={client.src}
                              unoptimized
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <p className="mt-10 text-center text-sm font-semibold text-brand-navy">
                Wir sind Mitglied im Bundesverband der Mittelständischen
                Wirtschaft (BVMW).
              </p>
              <div className="mt-5 text-center">
                <a
                  className="inline-flex min-h-11 items-center justify-center bg-brand-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                  href="#kontakt-formular"
                >
                  Wir freuen uns von Ihnen zu hören
                </a>
              </div>
            </div>
          </section>

          <section className="bg-[#f2f4f6] px-4 py-14 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <h2 className="mx-auto max-w-3xl text-center font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Executive Search Consultants in Hamburg und Bremen
              </h2>
              <p className="mx-auto mt-5 max-w-4xl text-sm leading-relaxed text-brand-muted sm:text-base">
                Unsere Executive Search Consultants beraten Sie aus zwei
                Standorten in Norddeutschland und unterstützen Unternehmen
                deutschlandweit. Vertraulichkeit ist dabei garantiert.
              </p>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {contactOffices.map((office) => {
                  const city = office.name.replace("Unser Büro in ", "");

                  return (
                    <article className="bg-white p-6 shadow-sm" key={office.name}>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#775a19]">
                        Standort {city}
                      </p>
                      <h3 className="mt-3 font-serif text-xl font-semibold text-brand-navy">
                        Büro {city}
                      </h3>
                      <p className="mt-2 text-sm text-brand-muted">
                        {office.address[0]}
                        <br />
                        {office.address[1]}
                      </p>
                      <div className="mt-5 flex flex-col gap-2 text-sm">
                        <p>
                          <span className="font-semibold text-brand-navy">
                            Telefon:{" "}
                          </span>
                          <a
                            className="font-semibold text-brand-navy"
                            href={office.phoneHref}
                          >
                            {office.phone}
                          </a>
                        </p>
                        <p className="font-semibold text-brand-navy">
                          Fax: {office.fax}
                        </p>
                        <a
                          className="text-brand-muted"
                          href={contactFormHref(office.email)}
                        >
                          {office.email}
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Transparenz &amp; Antworten
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Häufige Fragen zu Executive Search
                </h2>
              </div>
              <div className="mt-8 space-y-2">
                {faqs.map((faq) => (
                  <details className="group border border-brand-border bg-[#f7f9fb]" key={faq.question}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-brand-navy marker:hidden">
                      <span>{faq.question}</span>
                      <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[#775a19] transition-transform group-open:rotate-180">
                        expand_more
                      </span>
                    </summary>
                    <p className="border-t border-brand-border px-5 py-4 text-sm leading-relaxed text-brand-muted">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section
            className="scroll-mt-28 bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
            id="kontakt-formular"
          >
            <div className="mx-auto max-w-7xl">
              <div className="bg-white p-6 shadow-md sm:p-8 lg:p-10">
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                      Diskrete Kontaktaufnahme
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                      Executive Search anfragen
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-brand-muted sm:text-base">
                      Sprechen Sie direkt mit einem erfahrenen Senior Partner
                      über Ihre Vakanz – vertraulich und unverbindlich.
                    </p>
                    <div className="mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
                      <a className="bg-[#f2f4f6] p-4 text-sm text-brand-navy" href="tel:+494085372226">
                        <span className="block text-xs text-brand-muted">Hamburg</span>
                        <strong>040 - 85 37 22 26</strong>
                      </a>
                      <a className="bg-[#f2f4f6] p-4 text-sm text-brand-navy" href="tel:+494212443039">
                        <span className="block text-xs text-brand-muted">Bremen</span>
                        <strong>0421 - 24 43 039</strong>
                      </a>
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <ExecutiveSearchInquiry />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
