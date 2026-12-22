import type { Metadata } from "next";
import Image from "next/image";
import PageInteractions from "@/app/page-interactions";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import HeadhunterSectors from "../HeadhunterSectors";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(
    "/personalberatung/headhunter/headhunter-hamburg",
  );
}

const strengths = [
  {
    icon: "domain",
    title: "Branchenvielfalt und Talentmarkt",
    paragraphs: [
      "Hamburg ist Heimat führender Unternehmen in Logistik, Handel, Medien, Luftfahrt, Finanzdienstleistungen und Technologie. Airbus, Beiersdorf, Otto Group, Lufthansa Technik und Hapag-Lloyd stehen beispielhaft für wirtschaftliche Stärke und attraktive Arbeitgeber.",
      "Für Unternehmen bedeutet das einen intensiven Wettbewerb um die besten Köpfe. Führungskräfte mit Branchenexpertise und nachweisbaren Erfolgen können sich ihre Arbeitgeber aussuchen. Passive Kandidaten werden ständig angesprochen – aber nur selten überzeugt.",
      "Ein Headhunter mit lokalem Netzwerk und Marktzugang macht hier den Unterschied. Wir wissen, welche Kandidaten wechselbereit sind, welche Motivationsstrukturen greifen und wie Sie sich als Arbeitgeber positionieren können.",
    ],
  },
  {
    icon: "groups",
    title: "Fachkräftemangel in Schlüsselbranchen",
    paragraphs: [
      "Besonders in technischen Bereichen, IT, Ingenieurwesen und spezialisierten Dienstleistungen herrscht akuter Fachkräftemangel. Die Nachfrage übersteigt das Angebot bei Weitem.",
      "Für Positionen wie IT-Architekten, Supply-Chain-Experten, Compliance-Officer oder technische Geschäftsführer sind Besetzungszeiten von sechs Monaten oder mehr keine Seltenheit – wenn überhaupt geeignete Kandidaten gefunden werden.",
      "Headhunting kann Suchzeiten verkürzen. Durch gezielte Direktansprache erreichen wir Talente, bevor sie öffentlich verfügbar sind. Unser Netzwerk umfasst auch Kandidaten aus anderen Regionen, die für Hamburg wechselbereit sind.",
    ],
  },
  {
    icon: "location_on",
    title: "Regionale Bindung und Mobilität",
    paragraphs: [
      "Hamburg zieht Talente an – dank Lebensqualität, Kulturangebot und wirtschaftlicher Dynamik. Viele Fach- und Führungskräfte suchen gezielt nach Positionen in der Metropolregion Hamburg.",
      "Gleichzeitig sind viele Hamburger regional gebunden: durch Familie, Wohneigentum und ihr soziales Umfeld. Diese Kandidaten wechseln nicht für marginale Verbesserungen, sondern für wirklich überzeugende Gelegenheiten.",
      "Wir verstehen diese Dynamiken und identifizieren sowohl lokal verwurzelte Talente als auch Kandidaten, die nach Hamburg ziehen möchten. Diese Marktkenntnis unterstützt einen effizienten Recruiting-Prozess und eine nachhaltige Besetzung.",
    ],
  },
];

const positions = [
  {
    title: "Führungspositionen & C-Level",
    text: "CEO, CFO, COO und CTO – Positionen mit Gesamtverantwortung.",
  },
  {
    title: "Bereichs- und Abteilungsleiter",
    text: "Vertriebsleiter, Operations-Leiter, Leiter Finanzen und HR-Leiter.",
  },
  {
    title: "Supply Chain und Logistik",
    text: "Head of Supply Chain, Logistikdirektor und Warehouse Manager.",
  },
  {
    title: "IT und Digitalisierung",
    text: "CIO, IT-Leiter, Head of Digital Transformation und IT-Architekten.",
  },
  {
    title: "Vertrieb und Key Account Management",
    text: "Vertriebsdirektor, Head of Sales und Key Account Manager für strategische Kunden.",
  },
  {
    title: "Marketing",
    text: "Marketingleiter, Head of Marketing, CMO und Head of Digital Marketing.",
  },
  {
    title: "Finance und Controlling",
    text: "Leiter Controlling, CFO, Treasurer und M&A-Manager.",
  },
  {
    title: "Engineering / Führungspositionen und Fachkräfte",
    text: "Entwicklungsingenieure, technische Geschäftsführer, Werksleiter und Entwicklungsleiter.",
  },
  {
    title: "HR und People Management",
    text: "CHRO, HR Business Partner und Head of Talent Acquisition.",
  },
  {
    title: "Fachkräfte und Spezialisten",
    text: "Kaufmännische, technische und IT-Fachkräfte sowie Experten für Compliance, M&A und Supply Chain.",
  },
];

const principles = [
  {
    title: "Lokale Marktkenntnis und Netzwerkzugang",
    paragraphs: [
      "Unser Vorteil: Über 15 Jahre Präsenz in Hamburg. Diese langjährige Verankerung hat uns ein dichtes Netzwerk zu Führungskräften, Spezialisten und Entscheidern verschafft.",
      "Wir kennen die Hamburger Unternehmenslandschaft, wissen, welche Unternehmen wachsen, welche restrukturieren und wo Talente potenziell wechselbereit sind. Diese Informationen sind im Headhunting Gold wert.",
      "Unser Netzwerk umfasst auch Kandidaten, die Hamburg als Zielregion angeben – etwa Norddeutsche, die zurück in die Heimat möchten, oder internationale Talente, die Hamburgs Lebensqualität schätzen.",
    ],
    image: "/img/Collaborative%20Office%20Document%20Review.png",
    imageAlt: "Beratungsgespräch zum Hamburger Kandidaten- und Unternehmensnetzwerk",
  },
  {
    title: "Diskretion und Vertraulichkeit",
    paragraphs: [
      "Gerade in Hamburg, wo die Geschäftswelt überschaubar ist und man sich kennt, ist Diskretion oberste Priorität. Ihre Personalpläne bleiben vertraulich – weder Wettbewerber noch die Öffentlichkeit erfahren von Ihrer Suche.",
      "Auch gegenüber Kandidaten wahren wir Vertraulichkeit. Erst nach beidseitiger Freigabe erfolgt der Austausch von Unternehmensnamen. So schützen wir Ihre Interessen und die der Kandidaten.",
    ],
    image: "/img/Focused%20Office%20Discussion.png",
    imageAlt: "Vertrauliches Gespräch zwischen Beratern und Führungskräften",
  },
  {
    title: "Transparenter Prozess mit regelmäßigen Updates",
    paragraphs: [
      "Sie wissen jederzeit, wo im Prozess wir stehen. Regelmäßige Status-Updates, transparente Kommunikation und klare Zeitpläne sind für uns selbstverständlich.",
      "Vom ersten Briefing über die Kandidatensuche bis zur finalen Vertragsverhandlung begleiten wir Sie professionell. Sie erhalten detaillierte Kandidatenprofile, unsere Einschätzungen und Empfehlungen.",
    ],
    image: "/img/Waterfront%20Office%20Meeting%20Dialogue.png",
    imageAlt: "Berater besprechen Kandidatenprofile und den weiteren Auswahlprozess",
  },
];

const marketAdvantages = [
  {
    title: "15+ Jahre Hamburger Marktexpertise",
    paragraphs: [
      "Wir sind vor Ort – seit über 15 Jahren. Diese langjährige Präsenz hat uns tiefe Marktkenntnis, exklusive Netzwerke und Vertrauen bei Kandidaten verschafft.",
      "Wir kennen die Hamburger Unternehmenslandschaft, verstehen Branchendynamiken und erreichen passive Talente, die andere nicht erreichen.",
    ],
  },
  {
    title: "Exklusive Kandidatennetzwerke",
    paragraphs: [
      "Unsere Stärke sind langjährige Beziehungen zu Führungskräften und Spezialisten in Hamburg. Viele dieser Talente vertrauen uns seit Jahren, auch wenn sie aktuell nicht wechseln möchten.",
      "Wenn die richtige Gelegenheit kommt, sind sie gesprächsbereit – aber nur mit Headhuntern, die sie kennen und schätzen. Dieses Vertrauen öffnet Türen.",
    ],
  },
  {
    title: "Branchenübergreifende Expertise",
    paragraphs: [
      "Von Logistik über Medien bis zur Luftfahrt decken wir die für Hamburg relevanten Branchen ab.",
      "Diese branchenübergreifende Expertise ermöglicht auch Cross-Industry-Suchen: Manchmal kommen die besten Kandidaten aus benachbarten Branchen.",
    ],
  },
  {
    title: "Erfolgsbasierte Vergütung mit Garantie",
    paragraphs: [
      "Sie zahlen nur bei erfolgreicher Besetzung. Unser Honorar ist erfolgsbasiert und orientiert sich an Branchenstandards. Zusätzlich bieten wir eine Wiederbesetzungsgarantie: Sollte der vermittelte Kandidat während der Probezeit ausscheiden, suchen wir kostenfrei Ersatz.",
      "Diese Garantie zeigt: Wir tragen unternehmerisches Risiko und sind von der Qualität unserer Arbeit überzeugt.",
    ],
  },
];

const successStories = [
  {
    title: "Geschäftsführer für Logistikdienstleister",
    text: "Besetzung einer CEO-Position innerhalb von 12 Wochen. Der Kandidat kam aus der Automobillogistik und brachte internationale Erfahrung mit.",
  },
  {
    title: "CTO für E-Commerce-Unternehmen",
    text: "Suche nach einem technischen Geschäftsführer mit Scale-up-Erfahrung. Erfolgreiche Vermittlung eines Kandidaten aus Berlin, der nach Hamburg zog.",
  },
  {
    title: "Vertriebsleiter Maritime Wirtschaft",
    text: "Hochspezialisierte Position in der Schifffahrtsbranche. Der Kandidat wurde über unser Netzwerk identifiziert und war nicht aktiv auf Jobsuche.",
  },
  {
    title: "Head of Supply Chain für Handelskonzern",
    text: "Komplexe Position mit Verantwortung für internationale Lieferketten. Besetzung innerhalb von 10 Wochen.",
  },
];

const faqs = [
  {
    question: "Wie lange dauert eine Headhunter-Suche in Hamburg?",
    answer:
      "Für Führungspositionen sollten Sie 8 bis 16 Wochen einplanen. Hamburg bietet einen großen Talentpool, aber hochqualifizierte Kandidaten sind umkämpft. Hochspezialisierte Nischen können länger dauern.",
  },
  {
    question: "Arbeiten Sie nur in Hamburg oder auch im Umland?",
    answer:
      "Wir decken die gesamte Metropolregion Hamburg ab, einschließlich Norderstedt, Pinneberg, Lüneburg und weiterer Umlandgemeinden. Viele Kandidaten sind regional mobil.",
  },
  {
    question: "Was kostet ein Headhunter in Hamburg?",
    answer:
      "Die Honorare liegen typischerweise zwischen 25 und 35 Prozent des Bruttojahresgehalts der zu besetzenden Position. Die genauen Konditionen klären wir im Erstgespräch.",
  },
  {
    question: "Können Sie auch internationale Kandidaten nach Hamburg vermitteln?",
    answer:
      "Ja, über unser Partnernetzwerk können wir auch internationale Searches durchführen. Viele internationale Talente schätzen Hamburg als Arbeits- und Lebensort.",
  },
  {
    question: "Was unterscheidet Sie von anderen Headhuntern in Hamburg?",
    answer:
      "Unsere über 15-jährige lokale Präsenz, exklusive Kandidatennetzwerke und branchenübergreifende Expertise. Wir sind kein anonymer Dienstleister, sondern ein vertrauensvoller Partner mit Hamburger Wurzeln.",
  },
];

export default function HeadhunterHamburgPage() {
  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-[#f7f9fb] text-brand-slate">
          <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-[#0e1c2f] pb-14 pt-32 text-white sm:min-h-[600px] sm:pb-16 sm:pt-36 lg:min-h-[620px] lg:pb-20 lg:pt-40">
            <Image
              alt=""
              className="object-cover object-center opacity-60"
              fill
              priority
              sizes="100vw"
              src="/img/Dusk%20Waterfront%20Executive%20Meeting2.png"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/75 via-[#0b192c]/45 to-[#0b192c]/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071321]/45 via-transparent to-[#071321]/5" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-0.5 w-8 bg-brand-gold" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ffdea5] sm:text-xs">
                    Executive Search &amp; Headhunting Hamburg
                  </p>
                </div>
                <h1 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
                  Headhunter Hamburg:
                  <span className="block text-[#ffdea5]">
                    Führungskräfte für die Metropolregion Hamburg
                  </span>
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-8">
                  Sie suchen Führungskräfte oder Spezialisten in Hamburg?
                  Unsere Headhunter kennen den Hamburger Arbeitsmarkt und
                  finden passende Talente für Ihre Schlüsselpositionen – diskret,
                  effizient und nachhaltig.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-[#f7f9fb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto mb-10 max-w-5xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Regionaler Marktfokus
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Warum ist Schultz &amp; Partner Ihr Headhunter in Hamburg?
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                  <p>
                    Hamburg ist Deutschlands zweitgrößter Wirtschaftsstandort
                    und eine der dynamischsten Metropolregionen Europas. Von der
                    maritimen Wirtschaft über Medien und Luftfahrt bis hin zu
                    innovativen Start-ups bietet die Metropolregion Hamburg ein vielfältiges
                    Unternehmensökosystem.
                  </p>
                  <p>
                    Doch genau diese Vielfalt macht Recruiting anspruchsvoll.
                    Hochqualifizierte Führungskräfte und Spezialisten sind in
                    Hamburg stark gefragt. Klassische Stellenanzeigen erreichen
                    viele Talente nicht – die Besten sind oft nicht aktiv auf
                    Jobsuche.
                  </p>
                  <p>
                    Als Headhunter in Hamburg verfügen wir über tiefgreifende
                    Marktkenntnis und gewachsene Netzwerke in der Region. Seit
                    über 15 Jahren sind wir in der Metropolregion Hamburg verankert und
                    haben Hunderte Führungspositionen besetzt – vom Mittelstand
                    bis zum Konzern.
                  </p>
                  <p>
                    Wir kennen die Hamburger Unternehmenslandschaft und
                    erreichen passende Kandidaten, die über traditionelle
                    Kanäle oft nicht erreichbar sind. Diese lokale Expertise
                    kann den Unterschied zwischen einer schnellen und einer
                    nachhaltigen Besetzung machen.
                  </p>
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-3">
                {strengths.map((item) => (
                  <article className="border border-brand-border bg-white p-6 shadow-sm" key={item.title}>
                    <span className="mb-5 flex h-12 w-12 items-center justify-center bg-[#f2f4f6] text-[#775a19]">
                      <span aria-hidden="true" className="material-symbols-outlined text-[26px]">
                        {item.icon}
                      </span>
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-brand-navy">{item.title}</h3>
                    <div className="mt-3 space-y-4 text-sm leading-relaxed text-brand-muted">
                      {item.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="scroll-mt-28 bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8" id="leistungen">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto mb-12 max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Mandate &amp; Expertise
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Unsere Leistungen als Headhunter in Hamburg
                </h2>
              </div>
              {[
                {
                  number: "01",
                  label: "Executive Search",
                  title: "Executive Search für Führungspositionen",
                  paragraphs: [
                    "Wir besetzen C-Level-Positionen und Führungsrollen der zweiten Ebene: Geschäftsführer, Bereichsleiter, Abteilungsleiter und Prokuristen. Diese Positionen erfordern mehr als fachliche Expertise – Führungskompetenz, strategisches Denken und kulturelle Passung sind entscheidend.",
                    "Unsere ganzheitliche Kandidatenbewertung geht weit über den Lebenslauf hinaus. Wir analysieren Führungsstil, Veränderungskompetenz, Kommunikationsfähigkeit und Motivationsstrukturen. So lernen Sie Kandidaten kennen, die langfristig erfolgreich in Ihrer Organisation agieren können.",
                    "Besonders in Hamburg, wo Unternehmen von traditionellen Handelskonzernen bis zu agilen Tech-Start-ups reichen, ist Cultural Fit erfolgskritisch. Wir berücksichtigen neben Qualifikationen auch Persönlichkeiten und Unternehmenswerte.",
                  ],
                  points: [],
                  image: "/img/Focused%20Office%20Discussion.png",
                  alt: "Executive Search für Führungskräfte in Hamburg",
                },
                {
                  number: "02",
                  label: "Expert Recruiting",
                  title: "Spezialistensuche für Schlüsselfunktionen",
                  paragraphs: [
                    "Neben Führungskräften rekrutieren wir kaufmännische Fachkräfte und hochspezialisierte Experten: IT-Architekten, Datenwissenschaftler, Compliance-Experten, M&A-Berater, Supply-Chain-Manager und technische Leiter.",
                    "Diese Talente sind rar und meist nicht aktiv auf Jobsuche. Active Sourcing und Direktansprache sind dafür entscheidend. Wir nutzen unsere Branchennetzwerke, pflegen langfristige Kandidatenbeziehungen und kennen die Hamburger Tech- und Spezialistenszene.",
                    "Gerade im IT-Bereich, in dem Hamburg mit Unternehmen wie XING, Google, Facebook und zahlreichen Tech-Start-ups ein wichtiger Standort ist, sind exklusive Netzwerke besonders wertvoll.",
                  ],
                  points: [],
                  image: "/img/Executive%20Boardroom%20Discussion.png",
                  alt: "Spezialistensuche für Schlüsselpositionen",
                },
                {
                  number: "03",
                  label: "Branchenfokus",
                  title: "Branchenfokus: Von Logistik bis Medien",
                  paragraphs: [
                    "Schultz & Partner verfügt über Expertise in den für Hamburg typischen Branchen:",
                  ],
                  points: [
                    "Logistik und Supply Chain: Hamburg ist Deutschlands Logistik-Drehscheibe. Wir besetzen Positionen von Operations-Leitern bis zu Geschäftsführern in Spedition, Hafenwirtschaft und Logistikdienstleistungen.",
                    "Maritime Wirtschaft: Schifffahrt, Hafenbetrieb und Maritime Services – wir kennen die Branche und ihre spezifischen Anforderungen.",
                    "Handel und E-Commerce: Von der Otto Group bis zu innovativen Online-Händlern – wir rekrutieren Führungskräfte im Retail- und E-Commerce-Sektor.",
                    "Medien und Kreativwirtschaft: Als Medienstandort bietet Hamburg vielfältige Verlage, Agenturen und Medienunternehmen, für die wir passende Fach- und Führungskräfte finden.",
                    "Luftfahrt und Industrie: Airbus, Lufthansa Technik und zahlreiche Zulieferer prägen die Region. Wir rekrutieren technische Führungskräfte und Ingenieure.",
                    "Finanzdienstleistungen und Consulting: Von Asset Management bis Unternehmensberatung finden wir die passenden Experten.",
                  ],
                  image: "/img/Collaborative%20Office%20Document%20Review.png",
                  alt: "Beratungsgespräch zu Branchen und Schlüsselpositionen in Hamburg",
                },
              ].map((service, index) => (
                <div className="mb-12 grid items-center gap-8 last:mb-0 lg:grid-cols-12 lg:gap-14" key={service.title}>
                  <div className={`relative min-h-[300px] overflow-hidden sm:min-h-[360px] lg:col-span-6 ${index === 1 ? "lg:order-2" : ""}`}>
                    <Image alt={service.alt} className="object-cover" fill sizes="(max-width: 1023px) 100vw, 50vw" src={service.image} />
                  </div>
                  <div className={`lg:col-span-6 ${index === 1 ? "lg:order-1" : ""}`}>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                      {service.number} / {service.label}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">{service.title}</h3>
                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                      {service.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {service.points.length > 0 && (
                      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                        {service.points.map((point) => (
                          <li className="flex items-start gap-2" key={point}>
                            <span
                              aria-hidden="true"
                              className="material-symbols-outlined mt-0.5 shrink-0 text-base text-[#775a19]"
                            >
                              chevron_right
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-10 max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">Portfolio</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Für welche Positionen engagieren Sie einen Headhunter in Hamburg?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Typische Positionen, die wir in Hamburg besetzen:
                </p>
              </div>
              <ul className="max-w-5xl space-y-3">
                {positions.map((position) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-relaxed text-brand-muted sm:text-base"
                    key={position.title}
                  >
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined mt-0.5 shrink-0 text-base text-[#775a19]"
                    >
                      chevron_right
                    </span>
                    <span>
                      <strong className="font-semibold text-brand-navy">
                        {position.title}:
                      </strong>{" "}
                      {position.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-5xl text-sm leading-relaxed text-brand-muted sm:text-base">
                Gemeinsam ist diesen Positionen: Sie sind geschäftskritisch,
                schwer zu besetzen und erfordern Kandidaten, die über
                herausragende Qualifikationen und nachweisbare Erfolge verfügen.
              </p>
            </div>
          </section>

          <HeadhunterSectors />

          <section className="bg-[#0e1c2f] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mx-auto mb-12 max-w-2xl text-center">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">Methodik &amp; Werte</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">So arbeiten wir als Headhunter Hamburg</h2>
              </div>
              <div className="space-y-12 lg:space-y-16">
                {principles.map((principle, index) => (
                  <article className="grid items-center gap-7 lg:grid-cols-12 lg:gap-14" key={principle.title}>
                    <div className={`relative min-h-[260px] overflow-hidden sm:min-h-[320px] lg:col-span-5 ${index % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
                      <Image
                        alt={principle.imageAlt}
                        className="object-cover"
                        fill
                        sizes="(max-width: 1023px) 100vw, 42vw"
                        src={principle.image}
                      />
                    </div>
                    <div className={`lg:col-span-7 ${index % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                        0{index + 1} / So arbeiten wir
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                        {principle.title}
                      </h3>
                      <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                        {principle.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {marketAdvantages.map((advantage) => (
                <article className="border-t border-brand-navy pt-5 text-center" key={advantage.title}>
                  <h2 className="font-serif text-2xl font-semibold leading-tight text-brand-navy">
                    {advantage.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-relaxed text-brand-muted">
                    {advantage.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="bg-[#0e1c2f] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                  Track Record
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">
                  Erfolgsbeispiele: Headhunting in Hamburg
                </h2>
                <p className="mt-4 text-sm font-semibold leading-relaxed text-slate-200 sm:text-base">
                  Über 15 Jahre Expertise in Hamburg haben uns Hunderte
                  erfolgreiche Vermittlungen ermöglicht. Hier einige
                  anonymisierte Beispiele:
                </p>
              </div>
              <ul className="mt-8 max-w-5xl space-y-4">
                {successStories.map((story) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-200 sm:text-base"
                    key={story.title}
                  >
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined mt-0.5 shrink-0 text-base text-[#ffdea5]"
                    >
                      chevron_right
                    </span>
                    <span>
                      <strong className="font-semibold text-white">
                        {story.title}:
                      </strong>{" "}
                      {story.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-5xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Diese Erfolge basieren auf unserem lokalen Netzwerk,
                Branchenkenntnis und professionellen Prozessen. Für Sie bedeutet
                das schnellere Besetzungen, bessere Kandidaten und nachhaltige
                Ergebnisse.
              </p>
              <div className="mt-7 flex justify-center">
                <a
                  className="inline-flex min-h-11 items-center justify-center bg-[#e9c176] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#261900] transition-colors hover:bg-white"
                  href="/kontakt#anfrageformular"
                >
                  Jetzt Termin vereinbaren
                </a>
              </div>
            </div>
          </section>

          <section className="bg-[#f7f9fb] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-center font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                FAQ: Häufige Fragen zu Headhunting in Hamburg
              </h2>
              <div className="mt-8 space-y-2">
                {faqs.map((faq) => (
                  <details className="group border border-brand-border bg-white" key={faq.question}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-brand-navy marker:hidden">
                      <span>{faq.question}</span>
                      <span aria-hidden="true" className="material-symbols-outlined shrink-0 text-[#775a19] transition-transform group-open:rotate-180">
                        expand_more
                      </span>
                    </summary>
                    <p className="border-t border-brand-border px-5 py-4 text-sm leading-relaxed text-brand-muted">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="scroll-mt-28 bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8" id="kontakt-hamburg">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">Kontaktieren Sie uns</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Wir freuen uns über Ihre Kontaktaufnahme
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                Sprechen Sie direkt mit unseren geschäftsführenden Partnern über
                Ihre Suchprofile in Hamburg und Norddeutschland.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a className="inline-flex min-h-12 items-center justify-center bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white" href="/kontakt#anfrageformular">
                  Vertrauliche Anfrage senden
                </a>
                <a className="inline-flex min-h-12 items-center justify-center border border-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy" href="tel:+494085372226">
                  040 - 85 37 22 26
                </a>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
