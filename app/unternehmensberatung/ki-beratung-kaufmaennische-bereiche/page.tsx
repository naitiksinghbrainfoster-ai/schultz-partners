import Image from "next/image";
import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";
import { requireAdminPage } from "@/lib/admin-auth";
import {
  contactFormHref,
  defaultContactRecipient,
} from "@/lib/contact";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export const dynamic = "force-dynamic";

const fallbackMetadata: Metadata = {
  title: "KI-Beratung für kaufmännische Bereiche | Konzeptentwurf | Schultz & Partner",
  robots: {
    index: false,
    follow: false,
  },
};

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(
    "/unternehmensberatung/ki-beratung-kaufmaennische-bereiche",
    fallbackMetadata,
  );
}

const applications = [
  {
    number: "01",
    icon: "monitoring",
    title: "Finanzen & Controlling",
    description:
      "Unterstützung bei der Analyse kaufmännischer Daten, der Aufbereitung von Informationen und der Vorbereitung betriebswirtschaftlicher Entscheidungen.",
  },
  {
    number: "02",
    icon: "groups",
    title: "Personalwesen & HR",
    description:
      "Potenziale zur Unterstützung administrativer HR-Prozesse, zur Strukturierung von Informationen und zur Optimierung wiederkehrender Aufgaben erkennen.",
  },
  {
    number: "03",
    icon: "handshake",
    title: "Vertrieb & Kundenmanagement",
    description:
      "Möglichkeiten zur effizienteren Verarbeitung von Kundeninformationen, zur Unterstützung von Vertriebsprozessen und zur Verbesserung interner Abläufe identifizieren.",
  },
  {
    number: "04",
    icon: "shopping_cart",
    title: "Einkauf & Beschaffung",
    description:
      "Daten und Informationen im Einkauf besser strukturieren, Prozesse analysieren und mögliche Ansatzpunkte für effizientere Abläufe erkennen.",
  },
  {
    number: "05",
    icon: "description",
    title: "Kaufmännische Verwaltung",
    description:
      "Wiederkehrende administrative Tätigkeiten und dokumentenbezogene Prozesse auf mögliche KI-Unterstützung prüfen.",
  },
  {
    number: "06",
    icon: "query_stats",
    title: "Unternehmenssteuerung",
    description:
      "KI-Potenziale zur Informationsaufbereitung, Datenanalyse und Unterstützung betriebswirtschaftlicher Entscheidungen bewerten.",
  },
];

const approachSteps = [
  {
    number: "01",
    title: "Analyse",
    description:
      "Wir betrachten bestehende kaufmännische Prozesse und identifizieren mögliche Einsatzbereiche für künstliche Intelligenz.",
  },
  {
    number: "02",
    title: "Potenzialbewertung",
    description:
      "Wir bewerten, welche Anwendungsfälle einen nachvollziehbaren Mehrwert bieten und zu den Anforderungen des Unternehmens passen.",
  },
  {
    number: "03",
    title: "Entwicklung einer Strategie",
    description:
      "Wir erarbeiten Orientierung für einen strukturierten und zielgerichteten Einsatz von KI im kaufmännischen Umfeld.",
  },
  {
    number: "04",
    title: "Umsetzungsvorbereitung",
    description:
      "Wir unterstützen bei der Priorisierung geeigneter Maßnahmen und der Vorbereitung der nächsten Umsetzungsschritte.",
  },
];

const successFactors = [
  "Klare Ziele und konkrete Anwendungsfälle",
  "Wirtschaftlicher Nutzen und Praxistauglichkeit",
  "Einbindung bestehender kaufmännischer Prozesse",
  "Datenschutz und verantwortungsvoller Umgang mit Informationen",
  "Akzeptanz und Einbindung der Mitarbeitenden",
];

export default async function AiCommercialConsultingDraftPage() {
  const { supabase } = await requireAdminPage();
  const pagePath =
    "/unternehmensberatung/ki-beratung-kaufmaennische-bereiche";
  const { data: contentEntries, error: contentError } = await supabase
    .from("site_content")
    .select("content_key, content_value")
    .eq("page_path", pagePath);

  if (contentError) {
    throw new Error(`Could not load AI consulting page content: ${contentError.message}`);
  }

  const contentByKey = new Map(
    (contentEntries ?? []).map((entry) => [
      entry.content_key,
      entry.content_value,
    ]),
  );
  const text = (key: string, fallback: string) =>
    contentByKey.get(key) ?? fallback;
  const editableApplications = applications.map((application, index) => ({
    ...application,
    title: text(`applications.${index}.title`, application.title),
    description: text(
      `applications.${index}.description`,
      application.description,
    ),
  }));
  const editableApproachSteps = approachSteps.map((step, index) => ({
    ...step,
    title: text(`approach.${index}.title`, step.title),
    description: text(`approach.${index}.description`, step.description),
  }));
  const editableSuccessFactors = successFactors.map((factor, index) =>
    text(`success.factor.${index}`, factor),
  );
  const contactHref = contactFormHref(defaultContactRecipient);

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="bg-[#f7f9fb]">
          <section className="relative isolate flex min-h-[620px] items-end overflow-hidden bg-[#0e1c2f] pb-14 pt-36 text-white sm:min-h-[680px] sm:pb-20 sm:pt-40">
            <Image
              alt={text(
                "hero.image_alt",
                "Führungskräfte besprechen gemeinsam kaufmännische Unternehmensfragen",
              )}
              className="object-cover object-center opacity-45"
              fill
              priority
              sizes="100vw"
              src={text(
                "hero.image",
                "/img/Executive Boardroom Discussion.png",
              )}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/90 via-[#0b192c]/65 to-[#0b192c]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071321]/60 via-transparent to-[#071321]/15" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ffdea5]/40 bg-[#0e1c2f]/70 px-3 py-1.5 text-[#ffdea5] backdrop-blur-sm">
                <span aria-hidden="true" className="material-symbols-outlined text-sm">
                  visibility
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] sm:text-xs">
                  Interner Konzeptentwurf · Nicht veröffentlicht
                </span>
              </div>
              <div className="max-w-4xl">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                  {text(
                    "hero.eyebrow",
                    "Unternehmensberatung · Kaufmännische Bereiche",
                  )}
                </p>
                <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
                  {text(
                    "hero.title",
                    "KI-Beratung für kaufmännische Bereiche",
                  )}
                </h1>
                <p className="mt-5 max-w-3xl font-serif text-xl leading-snug text-[#ffdea5] sm:text-2xl">
                  {text(
                    "hero.subtitle",
                    "Künstliche Intelligenz sinnvoll einsetzen. Kaufmännische Prozesse zukunftsorientiert gestalten.",
                  )}
                </p>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base sm:leading-7">
                  {text(
                    "hero.description",
                    "Künstliche Intelligenz eröffnet Unternehmen neue Möglichkeiten, kaufmännische Abläufe effizienter zu gestalten, Informationen besser zu nutzen und fundierte Entscheidungen vorzubereiten.",
                  )}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base sm:leading-7">
                  {text(
                    "hero.supporting_copy",
                    "Schultz & Partner begleitet Unternehmen dabei, geeignete Einsatzmöglichkeiten zu erkennen und den sinnvollen Einsatz von KI im kaufmännischen Umfeld zu entwickeln.",
                  )}
                </p>
                <a
                  className="mt-7 inline-flex min-h-12 items-center gap-2 rounded bg-[#ffdea5] px-5 py-3 text-sm font-semibold text-[#0e1c2f] transition-colors hover:bg-white"
                  href={contactHref}
                >
                  {text("hero.cta_label", "KI-Beratung anfragen")}
                  <span aria-hidden="true" className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                  {text("opportunity.eyebrow", "KI im kaufmännischen Bereich")}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
                  {text(
                    "opportunity.title",
                    "KI als Chance für kaufmännische Bereiche",
                  )}
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-darkmuted sm:text-base">
                  <p>
                    {text(
                      "opportunity.paragraph.0",
                      "Künstliche Intelligenz verändert die Art und Weise, wie Unternehmen Informationen verarbeiten, Entscheidungen vorbereiten und ihre kaufmännischen Prozesse organisieren.",
                    )}
                  </p>
                  <p>
                    {text(
                      "opportunity.paragraph.1",
                      "Ob im Finanzwesen, Controlling, Einkauf, Personalwesen oder Vertrieb – KI kann dabei unterstützen, wiederkehrende Aufgaben zu vereinfachen, Daten effizienter auszuwerten und Arbeitsabläufe weiterzuentwickeln.",
                    )}
                  </p>
                  <p>
                    {text(
                      "opportunity.paragraph.2",
                      "Entscheidend ist nicht der Einsatz möglichst vieler Technologien, sondern die Auswahl der Lösungen, die zum Unternehmen, seinen Zielen und seinen bestehenden Strukturen passen.",
                    )}
                  </p>
                </div>
              </div>
              <div className="relative min-h-[280px] overflow-hidden rounded-sm sm:min-h-[380px] lg:col-span-5 lg:col-start-8">
                <Image
                  alt={text(
                    "opportunity.image_alt",
                    "Beratende und Führungskräfte prüfen gemeinsam kaufmännische Unterlagen",
                  )}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  src={text(
                    "opportunity.image",
                    "/img/Collaborative Office Document Review.png",
                  )}
                />
              </div>
            </div>
          </section>

          <section className="border-y border-brand-border bg-[#f3f1eb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-9 max-w-3xl sm:mb-12">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                  {text("applications.eyebrow", "Mögliche Einsatzfelder")}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
                  {text(
                    "applications.title",
                    "Kaufmännische Prozesse gezielt betrachten",
                  )}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-darkmuted sm:text-base">
                  {text(
                    "applications.intro",
                    "Mögliche Einsatzbereiche hängen von den jeweiligen Anforderungen, Abläufen und Zielen des Unternehmens ab.",
                  )}
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                {editableApplications.map((application) => (
                  <article
                    className="group flex min-h-64 flex-col border border-brand-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/60 hover:shadow-[0_12px_30px_rgba(10,25,47,0.08)] sm:p-7"
                    key={application.number}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f3f1eb] text-brand-gold transition-colors group-hover:bg-brand-navy group-hover:text-brand-goldlight">
                        <span aria-hidden="true" className="material-symbols-outlined text-2xl">
                          {application.icon}
                        </span>
                      </span>
                      <span className="font-serif text-sm font-semibold tracking-widest text-brand-muted/70">
                        {application.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-brand-navy">
                      {application.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-darkmuted">
                      {application.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-10 max-w-3xl sm:mb-12">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                  {text("approach.eyebrow", "Unser Beratungsansatz")}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
                  {text(
                    "approach.title",
                    "Von der ersten Idee zum sinnvollen KI-Einsatz",
                  )}
                </h2>
              </div>
              <div className="grid gap-0 border-y border-brand-border sm:grid-cols-2 lg:grid-cols-4">
                {editableApproachSteps.map((step, index) => (
                  <article
                    className={`border-t border-brand-border py-7 sm:px-6 sm:py-8 lg:px-7 ${
                      index === 0 ? "border-t-0" : ""
                    } ${
                      index % 2 === 1 ? "sm:border-l" : ""
                    } ${
                      index < 2 ? "sm:border-t-0" : ""
                    } ${
                      index > 0 ? "lg:border-l" : ""
                    } lg:border-t-0`}
                    key={step.number}
                  >
                    <span className="font-serif text-4xl font-semibold text-brand-gold/70">
                      {step.number}
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-brand-navy">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-darkmuted">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#f3f1eb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-12 lg:gap-16">
              <div className="relative min-h-[280px] overflow-hidden rounded-sm sm:min-h-[380px] lg:col-span-5">
                <Image
                  alt={text(
                    "success.image_alt",
                    "Unternehmer besprechen gemeinsam Informationen und nächste Schritte",
                  )}
                  className="object-cover"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  src={text(
                    "success.image",
                    "/img/Focused Office Discussion.png",
                  )}
                />
              </div>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                  {text("success.eyebrow", "Verantwortungsvoll vorgehen")}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight tracking-tight text-brand-navy sm:text-4xl">
                  {text(
                    "success.title",
                    "Worauf es beim KI-Einsatz ankommt",
                  )}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-darkmuted sm:text-base">
                  {text(
                    "success.description",
                    "Ein erfolgreicher Einsatz von künstlicher Intelligenz erfordert eine klare Zielsetzung und eine sorgfältige Betrachtung der bestehenden Unternehmensprozesse.",
                  )}
                </p>
                <ul className="mt-6 space-y-3">
                  {editableSuccessFactors.map((factor) => (
                    <li className="flex items-start gap-3 text-sm leading-relaxed text-brand-slate sm:text-base" key={factor}>
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined mt-0.5 shrink-0 text-lg text-brand-gold"
                      >
                        check_circle
                      </span>
                      <span>{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-[#0e1c2f] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                  {text("closing.eyebrow", "Ihr nächster Schritt")}
                </p>
                <h2 className="mt-3 max-w-3xl font-serif text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  {text(
                    "closing.title",
                    "Lassen Sie uns die Möglichkeiten von KI für Ihr Unternehmen betrachten.",
                  )}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  {text(
                    "closing.description",
                    "Sie möchten herausfinden, wie künstliche Intelligenz Ihre kaufmännischen Bereiche sinnvoll unterstützen kann? Wir sprechen gerne mit Ihnen über Ihre Ausgangssituation und mögliche Ansatzpunkte.",
                  )}
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <a
                  className="inline-flex min-h-12 items-center gap-2 rounded bg-[#ffdea5] px-5 py-3 text-sm font-semibold text-[#0e1c2f] transition-colors hover:bg-white"
                  href={contactHref}
                >
                  {text("closing.cta_label", "KI-Beratung anfragen")}
                  <span aria-hidden="true" className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </section>

          <aside className="border-t border-brand-gold/30 bg-[#fffdf8] px-4 py-5 text-center sm:px-6">
            <p className="text-xs font-semibold tracking-wide text-brand-slate">
              Interner Konzeptentwurf zur Prüfung · Nicht veröffentlicht ·
              Veröffentlichung erst nach ausdrücklicher Kundenfreigabe
            </p>
          </aside>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
