import Image from "next/image";
import { homeCopy } from "@/lib/home-copy";

const practices = [
  {
    number: "01",
    focus: "Zukunftsfähigkeit",
    title: "Strategische Neuausrichtung",
    detailHref: "/unternehmensberatung/strategieberatung-operative-umsetzung",
    requestLabel: "Strategische Neuausrichtung anfragen",
    detailLabel: "Mehr zur strategischen Neuausrichtung",
    description:
      "Ein dauerhaft erfolgreiches Unternehmen zeichnet sich dadurch aus, dass es seine Strategien und seine Organisation regelmäßig hinterfragt und gegebenenfalls überarbeitet und anpasst.",
    image: "/img/Strategische Neuausrichtung im Konferenzraum (1).png",
    imageAlt: "Strategische Neuausrichtung im Konferenzraum",
  },
  {
    number: "02",
    focus: "Krisenfestigkeit",
    title: "Restrukturierung",
    detailHref: "/unternehmensberatung/restrukturierungsberatung/",
    requestLabel: "Restrukturierung anfragen",
    detailLabel: "Mehr zur Restrukturierung",
    description:
      "Einen statischen Markt und eine auf Jahrzehnte funktionierende Strategie gibt es in der heutigen Geschäftslandschaft nicht mehr, umso bedeutender sind aktiv begleitete frühzeitige vorausschauende Richtungswechsel.",
    image: "/img/Corporate Strategy Meeting and Action Plan (1).png",
    imageAlt: "Team entwickelt gemeinsam einen Unternehmensplan",
  },
  {
    number: "03",
    focus: "Wertschöpfung",
    title: "Post Merger Integration",
    detailHref: "/unternehmensberatung/post-merger-integration",
    requestLabel: "Post Merger Integration anfragen",
    detailLabel: "Mehr zu Post Merger Integration",
    description:
      "Post Merger Integration und Change-Management sind die Schlüssel zum Erfolg beim Unternehmenskauf. Der Fokus auf die Akquisition darf nicht mit dem Abschluss des Kaufvertrages aufhören.",
    image: "/img/Executive Boardroom Discussion.png",
    imageAlt: "Führungskräfte besprechen eine Unternehmensentscheidung",
  },
];

export default function BusinessConsultingSection({
  content,
}: {
  content: Record<string, string>;
}) {
  const text = (key: string, fallback: string) => homeCopy(content, `home.business.${key}`, fallback);
  const cards = practices.map((practice, index) => {
    const prefix = `practice.${index}`;
    return {
      ...practice,
      focus: text(`${prefix}.focus`, practice.focus),
      title: text(`${prefix}.title`, practice.title),
      description: text(`${prefix}.description`, practice.description),
      image: text(`${prefix}.image`, practice.image),
      imageAlt: text(`${prefix}.image_alt`, practice.imageAlt),
      requestLabel: text(`${prefix}.request_label`, practice.requestLabel),
      detailLabel: text(`${prefix}.detail_label`, practice.detailLabel),
    };
  });

  return (
    <section
      className="border-y border-brand-border bg-[#f3f1eb] py-16 sm:py-20"
      id="unternehmensberatung"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 border-b border-slate-300/60 pb-8 md:mb-16 md:flex-row md:items-end">
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-brand-gold">
              {text("eyebrow", "Geschäftsbereich 01")}
            </span>
            <h2 className="mt-1 break-words font-serif text-3xl font-normal text-brand-navy sm:text-5xl">
              {text("title", "Unternehmensberatung")}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-brand-darkmuted sm:text-base">
            {text("description", "Wir sind auf den Mittelstand ausgerichtete Experten für Transformation, Restrukturierung und ganzheitliche M&A-Integration. Wir beraten sowohl vor Ort als auch in flexiblen Formaten.")}
          </p>
        </div>

        <div className="mb-8">
          <a
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:text-brand-gold"
            href={text("link_href", "/unternehmensberatung")}
          >
            <span>{text("link_label", "Mehr zur Unternehmensberatung")}</span>
            <span aria-hidden="true" className="material-symbols-outlined text-base">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {cards.map((practice) => (
            <article
              className="group flex h-full flex-col border border-brand-border bg-white p-6 transition-shadow duration-300 hover:shadow-lg sm:p-8"
              key={practice.number}
            >
              <div className="relative mb-6 h-48 overflow-hidden bg-slate-100">
                <Image
                  alt={practice.imageAlt}
                  className="object-cover grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 33vw, 400px"
                  src={practice.image}
                />
              </div>
              <div className="flex flex-1 flex-col">
                <span className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-brand-gold">
                  {practice.number} / {practice.focus}
                </span>
                <h3 className="mb-3 break-words font-serif text-2xl font-bold text-brand-navy">
                  {practice.title}
                </h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-brand-darkmuted">
                  {practice.description}
                </p>
                <div className="space-y-2.5 border-t border-brand-border pt-4">
                  <a
                    className="block w-full rounded-lg bg-brand-navy px-3 py-2.5 text-center text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                    href="/kontakt#anfrageformular"
                  >
                    {practice.requestLabel}
                  </a>
                  <a
                    className="block w-full rounded-lg bg-brand-offwhite px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-wider text-brand-slate transition-colors hover:bg-brand-border/60"
                    href={practice.detailHref}
                  >
                    {practice.detailLabel}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
