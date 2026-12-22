import type { Metadata } from "next";
import Image from "next/image";
import PageInteractions from "@/app/page-interactions";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import CareerTestimonialsCarousel from "@/components/sections/CareerTestimonialsCarousel";
import { careerServices } from "@/lib/career-services";
import { getPublishedCareerTestimonials } from "@/lib/career-testimonials";
import KarriereInquiry from "./KarriereInquiry";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("/personalberatung/karriereberatung");
}

const faqs = [
  {
    question: "Für wen ist die Karriereberatung geeignet?",
    answer:
      "Für Fach- und Führungskräfte sowie Vorstände und Geschäftsführer mit mehrjähriger Berufserfahrung, die vor Funktionswechsel, Karrieresprung, Beförderung oder Neuanfang stehen.",
  },
  {
    question: "Was kostet eine Karriereberatung?",
    answer:
      "Wir bieten transparente Modulpakete und individuelle Vereinbarungen auf Stunden- oder Projektbasis. Im kostenlosen Erstgespräch klären wir Bedarf und Konditionen.",
  },
  {
    question:
      "Was ist der Unterschied zwischen Karriereberatung und Karrierecoaching?",
    answer:
      "Karriereberatung umfasst konkrete Marktlage, Lebenslauf, Headhunter-Ansprache und Vertragscheck. Karrierecoaching setzt an Haltung, Rollenidentität, Führungsverhalten und emotionalen Blockaden an.",
  },
  {
    question: "Was ist der LINC Personality Profiler?",
    answer:
      "Der LPP ist eine wissenschaftlich fundierte Persönlichkeitsanalyse nach dem Big-Five-Modell. Er macht Stärken, Antreiber, Motive und passende Rollen in einem differenzierten Profil sichtbar.",
  },
  {
    question: "Bieten Sie die Beratung auch online an?",
    answer:
      "Ja. Die Beratung ist vollständig virtuell über Microsoft Teams oder Zoom möglich – mit derselben Tiefe und Vertraulichkeit wie in unseren Büros.",
  },
];

export default async function KarriereberatungPage() {
  const testimonials = await getPublishedCareerTestimonials();

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-[#f7f9fb] text-brand-slate">
          <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-[#0e1c2f] px-4 pb-14 pt-32 text-white sm:min-h-[600px] sm:px-6 sm:pb-16 sm:pt-36 lg:min-h-[620px] lg:px-8 lg:pb-20 lg:pt-40">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/75 via-[#0b192c]/45 to-[#0b192c]/25" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(197,168,105,0.1),_transparent_48%)]" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffdea5] sm:text-xs">
                  <span>Personalberatung</span>
                  <span className="text-white/50">/</span>
                  <span>Karriereberatung</span>
                </div>
                <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
                  Karriereberatung Hamburg &amp; Bremen
                </h1>
                <p className="mt-5 font-serif text-xl leading-relaxed text-[#e9c176] sm:text-2xl">
                  Für Fach- und Führungskräfte, die mehr aus ihrer Karriere
                  machen wollen
                </p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  Stehen Sie an einem Wendepunkt im Beruf? Fragen Sie sich,
                  was als Nächstes kommen soll – eine neue Stelle, eine
                  Beförderung oder ein kompletter Neuanfang? Schultz &amp;
                  Partner begleitet Sie vertraulich, erfahrungsbasiert und
                  direkt.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="relative min-h-[420px] overflow-hidden rounded shadow-xl lg:col-span-5 lg:min-h-[520px]">
                <Image
                  alt="Führungskraft im Beratungsgespräch"
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  src="/img/csm_seite_karriereberatung_wann-suchen_AdobeStock_563024265_bc23940b33.webp"
                />
                <div className="absolute bottom-5 right-5 hidden max-w-[220px] rounded bg-brand-navy p-5 text-white shadow-xl sm:block">
                  <span className="font-serif text-5xl text-[#e9c176]">25+</span>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Jahre Führungserfahrung für Ihren nächsten Karriereschritt.
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Standortbestimmung
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                  Wann suchen Fach- und Führungskräfte eine Karriereberatung?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Die Menschen, die zu uns kommen, haben meist einen konkreten
                  Anlass. Manche wissen genau, was sie wollen – andere spüren,
                  dass etwas nicht mehr stimmt, können es aber nicht in Worte
                  fassen.
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <article className="bg-[#f7f9fb] p-5 shadow-sm">
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#775a19]">
                      <span aria-hidden="true" className="material-symbols-outlined text-lg">
                        flag
                      </span>
                      Typische Anlässe
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-brand-muted">
                      {[
                        "Unzufriedenheit im Job",
                        "Kündigung oder drohende Stellenstreichung",
                        "Beförderung und neue Anforderungen",
                        "Wechsel von Branche oder Funktion",
                        "Neuorientierung zu allen Zeitpunkten der Karriere",
                        "Burnout, Erschöpfung oder Elternzeit",
                      ].map((item) => (
                        <li className="flex gap-2" key={item}>
                          <span className="text-[#775a19]">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                  <article className="bg-[#f7f9fb] p-5 shadow-sm">
                    <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#775a19]">
                      <span aria-hidden="true" className="material-symbols-outlined text-lg">
                        verified_user
                      </span>
                      Das bringen Sie mit
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-brand-muted">
                      {[
                        "Ernsthaften Veränderungswillen",
                        "Bereitschaft zur ehrlichen Selbstreflexion",
                        "Wunsch nach einem geschützten Sparringsraum",
                        "Offenheit für fundierte Diagnostik",
                      ].map((item) => (
                        <li className="flex gap-2" key={item}>
                          <span className="text-[#775a19]">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="grid items-center gap-10 bg-white p-6 shadow-md sm:p-8 lg:grid-cols-12 lg:gap-14 lg:p-10">
                <div className="lg:col-span-5 lg:order-1">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                    Ihre Mentorin &amp; Coach
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy">
                    Sabine Schultz
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-brand-muted">
                    Inhaberin &amp; Senior Partnerin | Hamburg &amp; Bremen
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-brand-muted">
                    Sabine Schultz verantwortet den Bereich Coaching und
                    Karriereberatung. Seit über 20 Jahren begleitet sie
                    Fach- und Führungskräfte in beruflichen
                    Veränderungsprozessen.
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-brand-slate">
                    {[
                      "Über 20 Jahre Beratungspraxis",
                      "Zertifizierte LINC Personality Profiler Coach",
                      "Aufsichtsratsmandat seit 2015",
                      "Standorte in Hamburg und Bremen",
                    ].map((item) => (
                      <li className="flex items-start gap-2" key={item}>
                        <span aria-hidden="true" className="material-symbols-outlined mt-0.5 text-base text-[#775a19]">
                          check_circle
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-navy transition-colors hover:text-[#775a19]"
                    href="mailto:s.schultz@schultz-partners.de"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-lg text-[#775a19]">
                      mail
                    </span>
                    s.schultz@schultz-partners.de
                  </a>
                </div>
                <div className="relative min-h-[420px] overflow-hidden rounded shadow-lg lg:col-span-7 lg:order-2">
                  <Image
                    alt="Sabine Schultz, Senior Partnerin für Karriereberatung"
                    className="object-cover"
                    fill
                    sizes="(max-width: 1023px) 100vw, 58vw"
                    src="/img/Professional%20Portrait%20by%20a%20Bright%20Window.png"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#f2f4f6] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto max-w-4xl text-center">
                <h2 className="font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                  Unsere Leistungen in der Karriereberatung
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-brand-muted">
                  Alle Beratungen finden persönlich in unseren Büros in Hamburg
                  oder Bremen statt — oder auf Wunsch im Online-Format via Teams
                  oder Zoom. Jede Beratung beginnt mit einem kostenlosen
                  Vorgespräch.
                </p>
              </div>
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {careerServices.map((service) => (
                  <article
                    className="border border-brand-border border-t-2 border-t-brand-gold bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
                    key={service.number}
                  >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="font-serif text-sm font-semibold tracking-wider text-[#775a19]">
                        {service.number}
                      </span>
                      <span aria-hidden="true" className="h-px flex-1 bg-brand-border" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold leading-tight text-brand-navy sm:text-2xl">
                      {service.number === "02"
                        ? "Berufliche Neuorientierung"
                        : service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {service.text}
                    </p>
                    {service.details.map((detail) => (
                      <p
                        className="mt-3 border-l border-brand-border pl-3 text-sm leading-relaxed text-brand-muted"
                        key={detail}
                      >
                        {detail}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </div>
          </section>

          <CareerTestimonialsCarousel testimonials={testimonials} />

          <section className="bg-[#0e1c2f] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <h2 className="text-center font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                Use Case – Coaching
              </h2>
              <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
                <article className="border-t border-white/20 pt-5">
                  <h3 className="font-serif text-2xl font-semibold">Auftrag</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">
                    Coaching-Begleitung für einen angestellten Geschäftsführer
                    in den Bereichen Führung, Kommunikation und Organisation.
                    Die Beauftragung erfolgte durch die Gesellschafter.
                  </p>
                </article>
                <article className="border-t border-white/20 pt-5">
                  <h3 className="font-serif text-2xl font-semibold">Ablauf</h3>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-200">
                    {[
                      "Analyse der Ist-Situation im Unternehmen",
                      "Eigen- und Fremdbildanalyse des Geschäftsführers",
                      "Hintergrundgespräche mit Gesellschaftern und leitenden Mitarbeitenden",
                      "Wöchentliche oder monatliche Begleitung vor Ort und über Teams",
                      "Vermittlung geeigneter Werkzeuge und Herangehensweisen",
                    ].map((item) => (
                      <li className="flex items-start gap-2" key={item}>
                        <span aria-hidden="true" className="mt-1 text-[#e9c176]">
                          ›
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
                <article className="border-t border-[#e9c176] pt-5">
                  <h3 className="font-serif text-2xl font-semibold">Ergebnis</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">
                    Über vier Monate verbesserten sich die HR-KPIs des
                    Unternehmens messbar, während zugleich die
                    Mitarbeitendenzufriedenheit stieg. Die Geschäftsführung
                    gewann mehr produktive Zeit für Strategie und
                    Entscheidungen. Auch nach Abschluss des Coachings kommt
                    der Coachee bei neuen Problemstellungen mit klar umrissenen
                    Coaching-Fragen auf uns zurück – bei Bedarf auch für das
                    Managementteam.
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="relative min-h-[360px] overflow-hidden rounded shadow-md lg:col-span-5 lg:min-h-[520px]">
                <Image
                  alt="Beratungsgespräch zu Stärken, Motiven und beruflichen Rollen"
                  className="object-cover"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  src="/img/Focused%20Office%20Discussion.png"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Diagnostik nach den Big Five
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Unsere Methode: Der LINC Personality Profiler
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Der LINC Personality Profiler (LPP) ist ein wissenschaftlich
                  fundiertes Persönlichkeitsanalyse-Instrument auf Basis des
                  international anerkannten Fünf-Faktoren-Modells (Big Five).
                  Statt Menschen in feste Typen einzuordnen, zeigt er ein
                  differenziertes Profil ihrer Stärken, Motive, Führungsstile
                  und Entwicklungsfelder.
                </p>
                <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-brand-navy">
                  Was das Profil zeigt
                </h3>
                <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm leading-relaxed text-brand-muted sm:grid-cols-2">
                  {[
                    "Wie Sie unter Druck reagieren und was Sie wirklich motiviert",
                    "Welche Führungsrollen Ihnen liegen – und welche Energie kosten",
                    "Wie Sie in Teams wahrgenommen werden und warum",
                    "Welche Berufsfelder und Rollen zu Ihrer Persönlichkeit passen",
                  ].map((item) => (
                    <li className="flex items-start gap-2" key={item}>
                      <span aria-hidden="true" className="mt-0.5 text-[#775a19]">
                        ›
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-navy">
                  Wie es in der Beratung eingesetzt wird
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                  Das Profil bildet in vielen unserer Karriereberatungen die
                  Grundlage des ersten oder zweiten Gesprächs. Es schafft eine
                  objektive Gesprächsbasis und macht blinde Flecken sichtbar,
                  die im Alltag oft schwer zu erkennen sind.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  Jörg Schultz und Sabine Schultz sind beide zertifizierte
                  LINC Personality Profiler Coaches.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Trennungsmanagement
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Outplacement – professionelle Begleitung nach einer Kündigung
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Die Trennung von einem Unternehmen ist für beide Seiten eine
                  Herausforderung. Unser Outplacement-Programm begleitet
                  Mitarbeitende nach einer Kündigung professionell auf dem Weg
                  in eine neue Position – und gibt dem Trennungsprozess für das
                  Unternehmen eine faire, menschliche Form.
                </p>
              </div>
              <div className="mt-10 grid gap-5 md:grid-cols-2">
                {[
                  {
                    icon: "corporate_fare",
                    title: "Für Unternehmen",
                    description:
                      "Wir stimmen Umfang und Format auf Ihre Situation ab – von der individuellen Begleitung einzelner Mitarbeitender bis zum Gruppen-Outplacement bei Restrukturierungen. So unterstützen wir einen strukturierten und wertschätzenden Übergang.",
                    items: [
                      "Individuelles Outplacement für einzelne Mitarbeitende",
                      "Gruppen-Outplacement bei Restrukturierungen",
                      "Fairer Trennungsprozess, der das Unternehmensimage schützt",
                      "Begleitung durch unser Outplacement Center in Bremen",
                      "Bis zu sechs Monate Begleitung inklusive aktiver Vermarktung",
                    ],
                  },
                  {
                    icon: "badge",
                    title: "Für betroffene Mitarbeitende",
                    description:
                      "Betroffene Mitarbeitende erhalten einen vertraulichen Rahmen, um die Trennung zu verarbeiten, Orientierung zu gewinnen und die Suche nach einer passenden Anschlussposition aktiv anzugehen.",
                    items: [
                      "Bewerbungsunterlagen, Positionierung und Suchstrategie",
                      "Direkter Marktzugang über unser Netzwerk",
                      "Vorbereitung auf Interviews und Assessment Center",
                      "Begleitung bis in die ersten 100 Tage im neuen Job",
                    ],
                  },
                ].map((card) => (
                  <article className="rounded bg-[#f7f9fb] p-6 shadow-sm" key={card.title}>
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className="material-symbols-outlined text-2xl text-[#775a19]">
                        {card.icon}
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-brand-navy">{card.title}</h3>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-brand-muted">
                      {card.description}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-brand-muted">
                      {card.items.map((item) => (
                        <li className="flex gap-2" key={item}>
                          <span aria-hidden="true" className="material-symbols-outlined text-base text-[#775a19]">
                            check
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
              <div className="mt-12">
                <div className="mx-auto max-w-2xl text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                    Vom ersten Gespräch bis zum nächsten Schritt
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                    Ein klarer und individueller Begleitungsprozess
                  </h3>
                </div>
                <div className="mt-7 grid gap-4 md:grid-cols-3">
                  {[
                    {
                      number: "01",
                      title: "Standort bestimmen",
                      text:
                        "Berufliche Erfahrungen, Kompetenzen und persönliche Ziele werden gemeinsam eingeordnet. Daraus entsteht eine realistische Perspektive für die nächsten Schritte.",
                    },
                    {
                      number: "02",
                      title: "Profil schärfen",
                      text:
                        "Bewerbungsunterlagen und Selbstpräsentation werden auf die angestrebten Rollen ausgerichtet. Passende Suchwege und Kontakte werden gezielt geprüft.",
                    },
                    {
                      number: "03",
                      title: "Übergang gestalten",
                      text:
                        "Gespräche und Auswahlverfahren werden vorbereitet. Bei Bedarf begleiten wir auch die weiteren Schritte bis zum Start in der neuen Position.",
                    },
                  ].map((step) => (
                    <article className="border-t-2 border-[#c7a45c] bg-[#f7f9fb] p-5" key={step.number}>
                      <p className="font-serif text-xl text-[#775a19]">{step.number}</p>
                      <h4 className="mt-2 font-serif text-lg font-semibold text-brand-navy">
                        {step.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                        {step.text}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded bg-brand-navy p-6 text-white sm:flex-row sm:items-center sm:p-7">
                <div>
                  <h3 className="font-serif text-xl font-semibold">
                    Sie planen einen Trennungsprozess oder stehen vor einem beruflichen Neustart?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    In einem vertraulichen Erstgespräch klären wir, welche
                    Unterstützung zu Ihrer Situation passt.
                  </p>
                </div>
                <a
                  className="inline-flex min-h-11 shrink-0 items-center justify-center rounded bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-[#ffdea5]"
                  href="/kontakt/#anfrageformular"
                >
                  Outplacement besprechen
                </a>
              </div>
              <div className="mt-8 flex justify-center">
                <a
                  className="inline-flex min-h-11 items-center justify-center border border-brand-navy px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                  href="/personalberatung/headhunter"
                >
                  Zur Headhunter-Seite
                </a>
              </div>
            </div>
          </section>

          <section className="bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8" id="faq">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Klarheit im Vorfeld
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Häufige Fragen zur Karriereberatung
                </h2>
              </div>
              <div className="mt-8 space-y-2">
                {faqs.map((faq) => (
                  <details className="group rounded bg-white shadow-sm" key={faq.question}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-brand-navy marker:hidden">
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

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8" id="kontakt">
            <div className="mx-auto max-w-7xl rounded bg-brand-navy p-6 text-white shadow-xl sm:p-8 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                    Unverbindlicher Austausch
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                    Jetzt kostenloses Erstgespräch anfragen
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Das erste Gespräch ist unverbindlich und kostenfrei. Wir
                    hören zu, stellen die richtigen Fragen und sagen Ihnen
                    ehrlich, ob und wie wir helfen können.
                  </p>
                  <div className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#ffdea5]">Büro Hamburg</p>
                      <p className="mt-2 text-slate-300">Neuer Wall 50<br />20354 Hamburg</p>
                      <a className="mt-2 block font-semibold text-white" href="tel:+494085372226">
                        040 - 85 37 22 26
                      </a>
                    </div>
                    <div>
                      <p className="font-bold uppercase tracking-wider text-[#ffdea5]">Büro Bremen</p>
                      <p className="mt-2 text-slate-300">Neidenburger Straße 12<br />28207 Bremen</p>
                      <a className="mt-2 block font-semibold text-white" href="tel:+494212443039">
                        0421 - 24 43 039
                      </a>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6">
                  <KarriereInquiry />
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
