import Link from "next/link";
import PageInteractions from "@/app/page-interactions";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";

type CareerServiceKey =
  | "coaching"
  | "orientation"
  | "application"
  | "interview";

type CareerService = {
  number: string;
  title: string;
  subtitle: string;
  intro: string;
  description: string[];
  topics: { title: string; text: string }[];
  outcomes: string[];
};

const careerServices: Record<CareerServiceKey, CareerService> = {
  coaching: {
    number: "01",
    title: "Karrierecoaching on the Job",
    subtitle: "Die eigene Rolle schärfen und im Berufsalltag sicher handeln",
    intro:
      "Sie möchten Ihre aktuelle berufliche Situation aktiv gestalten, Ihre Führungsrolle weiterentwickeln oder anspruchsvolle Situationen souveräner meistern? Im Karrierecoaching betrachten wir Ihre konkrete Arbeitssituation und übersetzen Erkenntnisse in umsetzbare Schritte.",
    description: [
      "Im Mittelpunkt stehen Ihre individuellen Anliegen: zum Beispiel neue Verantwortung, wiederkehrende Konflikte oder das Gefühl, im eigenen Arbeitsumfeld nicht die gewünschte Wirkung zu erzielen. Gemeinsam machen wir sichtbar, was Sie stärkt und welche Muster Sie möglicherweise ausbremsen.",
      "Darauf aufbauend entwickeln Sie passende Handlungsoptionen für Ihren Berufsalltag. Das Coaching bietet einen vertraulichen Rahmen, um Situationen zu reflektieren, neue Perspektiven einzunehmen und den eigenen nächsten Schritt bewusst zu wählen.",
    ],
    topics: [
      {
        title: "Führungsrolle & Wirkung",
        text: "Eigene Erwartungen, Verantwortungsbereiche und den persönlichen Führungsstil reflektieren.",
      },
      {
        title: "Kommunikation & Konflikte",
        text: "Anspruchsvolle Gespräche vorbereiten und unterschiedliche Interessen konstruktiv ansprechen.",
      },
      {
        title: "Konkrete Alltagssituationen",
        text: "Neue Perspektiven in klare nächste Schritte für Ihre berufliche Praxis übersetzen.",
      },
    ],
    outcomes: [
      "Mehr Klarheit über die eigene Rolle und die gewünschte Wirkung",
      "Konkrete Strategien für schwierige Gespräche und Konfliktsituationen",
      "Ein persönlicher nächster Schritt, der im Arbeitsalltag umsetzbar ist",
    ],
  },
  orientation: {
    number: "02",
    title: "Karriereberatung – Berufliche Neuorientierung",
    subtitle: "Stärken, Motive und neue berufliche Richtungen erkennen",
    intro:
      "Manchmal steht fest, dass sich etwas verändern soll, während die passende Richtung noch offen ist. Eine strukturierte Standortbestimmung hilft, Ihre Erfahrungen, Stärken, Werte und Motive mit realistischen beruflichen Möglichkeiten zu verbinden.",
    description: [
      "Gemeinsam schauen wir auf Ihre bisherige Laufbahn, das, was Ihnen Energie gibt, und die Bedingungen, unter denen Sie gut arbeiten können. Dabei geht es nicht um eine schnelle Empfehlung, sondern darum, unterschiedliche Optionen nachvollziehbar zu prüfen.",
      "Aus den Erkenntnissen entsteht ein persönliches Zielbild. Sie erhalten Orientierung für Ihre nächsten Entscheidungen und können konkrete Schritte planen – ob innerhalb Ihres bisherigen Berufsfelds oder in eine neue Richtung.",
    ],
    topics: [
      {
        title: "Standortbestimmung",
        text: "Berufliche Erfahrungen, Kompetenzen und bisherige Entscheidungen im Zusammenhang betrachten.",
      },
      {
        title: "Motive & Werte",
        text: "Erkennen, welche Aufgaben, Arbeitsweisen und Rahmenbedingungen zu Ihnen passen.",
      },
      {
        title: "Zukunftsoptionen",
        text: "Mögliche berufliche Richtungen prüfen und einen realistischen nächsten Schritt festlegen.",
      },
    ],
    outcomes: [
      "Ein klareres Bild der eigenen Stärken, Werte und beruflichen Bedürfnisse",
      "Bewusst geprüfte Optionen statt vorschneller Entscheidungen",
      "Ein individueller Plan für die nächsten Schritte der Neuorientierung",
    ],
  },
  application: {
    number: "03",
    title: "Bewerbungsberatung & Bewerbungscoaching",
    subtitle: "Ihre Erfahrung überzeugend und nachvollziehbar positionieren",
    intro:
      "Eine gute Bewerbung macht nicht nur Stationen sichtbar, sondern zeigt Ihren konkreten Beitrag. Wir unterstützen Sie dabei, Ihren Lebenslauf, Ihr digitales Executive-Profil und Ihre Bewerbungsunterlagen klar auf Ihre beruflichen Ziele auszurichten.",
    description: [
      "Wir arbeiten heraus, welche Ergebnisse und Kompetenzen für Ihre angestrebte Position besonders relevant sind. So wird Ihre Wertschöpfung nachvollziehbar und Ihr Profil erhält eine klare Linie – abgestimmt auf Ihren beruflichen Hintergrund und den jeweiligen Markt.",
      "Im Bewerbungstraining können Sie Ihre Selbstpräsentation und den Umgang mit typischen Fragen vorbereiten. Sie gewinnen Sicherheit darin, Ihren Werdegang auf den Punkt zu bringen und Ihre nächsten Schritte überzeugend zu begründen.",
    ],
    topics: [
      {
        title: "Lebenslauf & Executive-Profil",
        text: "Stationen, Verantwortungsbereiche und relevante Ergebnisse prägnant darstellen.",
      },
      {
        title: "Bewerbungsunterlagen",
        text: "Aussage und Aufbau Ihrer Unterlagen auf Rolle und berufliches Ziel abstimmen.",
      },
      {
        title: "Selbstpräsentation",
        text: "Den eigenen Werdegang strukturiert erzählen und den persönlichen Beitrag verdeutlichen.",
      },
    ],
    outcomes: [
      "Ein klares, auf Ihre Ziele ausgerichtetes berufliches Profil",
      "Unterlagen, die Kompetenzen und Ergebnisse verständlich vermitteln",
      "Mehr Sicherheit bei der Darstellung des eigenen Werdegangs",
    ],
  },
  interview: {
    number: "04",
    title: "Interview Training & Vorstellungsgespräch-Coaching",
    subtitle: "Gut vorbereitet in Gespräche gehen und die eigene Position stärken",
    intro:
      "Vorstellungsgespräche lassen sich gezielt vorbereiten. In einem realistischen Probeinterview üben Sie, Ihre Erfahrungen verständlich darzustellen, auf anspruchsvolle Fragen einzugehen und Ihre Eignung für die Position überzeugend zu vermitteln.",
    description: [
      "Wir orientieren das Training an Ihrer angestrebten Rolle und Ihren konkreten Gesprächssituationen. Im Anschluss betrachten wir gemeinsam Ihre Antworten und Wirkung: Was kommt bereits klar an, und wo lässt sich Ihre Botschaft noch präzisieren?",
      "Auch Ihre Fragen an das Unternehmen und mögliche nächste Gesprächsschritte können Teil der Vorbereitung sein. Wenn es zu Ihrer Situation passt, beziehen wir außerdem Gehaltsverhandlung und einen prägnanten persönlichen Pitch ein.",
    ],
    topics: [
      {
        title: "Realistische Gesprächssimulation",
        text: "Ein Vorstellungsgespräch üben und mit konkretem Feedback auswerten.",
      },
      {
        title: "Antworten & Positionierung",
        text: "Erfahrungen und Erfolge passend zur angestrebten Rolle auf den Punkt bringen.",
      },
      {
        title: "Pitch & Gehaltsverhandlung",
        text: "Die eigene Kernbotschaft schärfen und wichtige Gesprächspunkte vorbereiten.",
      },
    ],
    outcomes: [
      "Mehr Sicherheit durch eine realistische Gesprächsvorbereitung",
      "Prägnante Antworten, die Ihre relevanten Erfahrungen sichtbar machen",
      "Klarheit über Ihre Kernbotschaft und offene Gesprächspunkte",
    ],
  },
};

export default function CareerServiceDetail({
  serviceKey,
}: {
  serviceKey: CareerServiceKey;
}) {
  const service = careerServices[serviceKey];

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-[#f7f9fb] text-brand-slate">
          <section className="bg-[#f2f4f6] px-4 pb-16 pt-40 sm:px-6 sm:pb-20 sm:pt-44 lg:px-8 lg:pb-24 lg:pt-48">
            <div className="mx-auto max-w-7xl">
              <nav
                aria-label="Breadcrumb"
                className="mb-6 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#775a19]"
              >
                <Link
                  className="hover:text-brand-navy"
                  href="/personalberatung"
                >
                  Personalberatung
                </Link>
                <span aria-hidden="true" className="text-brand-muted">/</span>
                <Link
                  className="hover:text-brand-navy"
                  href="/personalberatung/karriereberatung"
                >
                  Karriereberatung
                </Link>
                <span aria-hidden="true" className="text-brand-muted">/</span>
                <span aria-current="page" className="text-brand-muted">
                  {service.title}
                </span>
              </nav>
              <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-14">
                <div className="lg:col-span-8">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                    Kernleistung {service.number} · Karriereberatung
                  </p>
                  <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
                    {service.title}
                  </h1>
                  <p className="mt-5 max-w-3xl font-serif text-xl leading-relaxed text-[#775a19] sm:text-2xl">
                    {service.subtitle}
                  </p>
                  <p className="mt-5 max-w-3xl text-sm leading-relaxed text-brand-muted sm:text-base">
                    {service.intro}
                  </p>
                </div>
                <aside className="border-l-2 border-[#c7a45c] bg-white p-6 shadow-sm lg:col-span-4">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#775a19]">
                    Vertraulich &amp; individuell
                  </p>
                  <p className="mt-3 font-serif text-xl font-semibold text-brand-navy">
                    Ihr nächster Schritt beginnt mit einem Gespräch.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    Persönlich in Hamburg oder Bremen – oder flexibel per Teams
                    oder Zoom.
                  </p>
                  <a
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded bg-brand-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                    href="/kontakt/#anfrageformular"
                  >
                    Erstgespräch anfragen
                    <span aria-hidden="true" className="material-symbols-outlined text-base">
                      arrow_forward
                    </span>
                  </a>
                </aside>
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Ihr Anliegen im Mittelpunkt
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                  Klarheit gewinnen und ins Handeln kommen
                </h2>
              </div>
              <div className="space-y-5 text-sm leading-relaxed text-brand-muted sm:text-base lg:col-span-7">
                {service.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Schwerpunkte
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Woran wir gemeinsam arbeiten
                </h2>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {service.topics.map((topic, index) => (
                  <article className="bg-white p-6 shadow-sm" key={topic.title}>
                    <p className="font-serif text-2xl text-[#775a19]">
                      0{index + 1}
                    </p>
                    <h3 className="mt-4 font-serif text-xl font-semibold text-brand-navy">
                      {topic.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                      {topic.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Ihr persönlicher Mehrwert
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Was Sie für sich mitnehmen
                </h2>
              </div>
              <ul className="space-y-4">
                {service.outcomes.map((outcome) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-relaxed text-brand-muted sm:text-base"
                    key={outcome}
                  >
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined mt-0.5 shrink-0 text-lg text-[#775a19]"
                    >
                      check_circle
                    </span>
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="bg-brand-navy px-4 py-14 text-white sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                  Der nächste Schritt
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                  Lassen Sie uns über Ihre berufliche Situation sprechen.
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Vereinbaren Sie ein vertrauliches Erstgespräch in Hamburg,
                  Bremen oder online.
                </p>
              </div>
              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <a
                  className="inline-flex min-h-12 items-center justify-center rounded bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-[#ffdea5]"
                  href="/kontakt/#anfrageformular"
                >
                  Erstgespräch anfragen
                </a>
                <Link
                  className="text-sm font-semibold text-slate-200 transition-colors hover:text-white"
                  href="/personalberatung/karriereberatung"
                >
                  ← Alle Kernleistungen
                </Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
