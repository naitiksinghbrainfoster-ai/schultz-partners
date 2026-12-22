import Image from "next/image";
import { homeCopy } from "@/lib/home-copy";

const serviceAreas = [
  {
    title: "Unternehmensberatung",
    description:
      "Strategische Neuausrichtung, Restrukturierung sowie Begleitung von Unternehmenskauf und -verkauf.",
    href: "/unternehmensberatung",
    label: "Leistungen der Unternehmensberatung",
  },
  {
    title: "Personalberatung",
    description:
      "Personalberatung, HR-Management und individuelle Karriereberatung für Unternehmen und Führungskräfte.",
    href: "/personalberatung",
    label: "Leistungen der Personalberatung",
  },
  {
    title: "Executive Search und Headhunting",
    description:
      "Maßgeschneiderte Suchverfahren für die Besetzung von Fach- und Führungspositionen.",
    href: "/personalberatung/headhunter",
    label: "Mehr zu Executive Search und Headhunting",
  },
];

export default function ReferencesSection({
  content,
}: {
  content: Record<string, string>;
}) {
  const text = (key: string, fallback: string) => homeCopy(content, `home.references.overview.${key}`, fallback);
  const imageText = (key: string, fallback: string) =>
    homeCopy(content, `home.references.${key}`, fallback);
  const cards = serviceAreas.map((service, index) => {
    const prefix = `area.${index}`;
    return {
      ...service,
      title: text(`${prefix}.title`, service.title),
      description: text(`${prefix}.description`, service.description),
      label: text(`${prefix}.label`, service.label),
    };
  });

  return (
    <section
      className="border-y border-brand-border bg-[#f3f1eb] py-16 sm:py-20"
      id="mandate"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-brand-gold">
              {text("eyebrow", "Referenzen und Leistungen")}
            </span>
            <h2 className="mt-1 font-serif text-3xl font-normal text-brand-navy sm:text-5xl">
              {text("title", "Erfahrung in unterschiedlichen Branchen")}
            </h2>
          </div>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-brand-darkmuted md:mt-0">
            {text("description", "Unsere Beratung umfasst unterschiedliche Branchen, Unternehmenssituationen und Aufgabenstellungen. Auf der Referenzseite finden Sie einen Überblick über Branchen und Referenzen.")}
          </p>
        </div>

        <div className="mb-8 flex justify-end">
          <a
            className="inline-flex min-h-10 items-center justify-center bg-brand-navy px-4 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
            href="/referenzen"
          >
            Alle Referenzen ansehen
          </a>
        </div>
        <article className="mb-10 grid grid-cols-1 overflow-hidden border border-brand-border bg-white shadow-lg lg:grid-cols-12">
          <div className="relative min-h-[280px] bg-slate-200 lg:col-span-6">
            <Image
              alt={imageText("feature.image_alt", "Beratungsgespräch in einem modernen Büro")}
              className="object-cover grayscale contrast-125"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              src={imageText("feature.image", "/img/Modern Canal-Side Office Building.png")}
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12 lg:col-span-6">
            <span className="block text-xs font-bold uppercase tracking-widest text-brand-gold">
              {text("feature.eyebrow", "Beratung in unterschiedlichen Branchen")}
            </span>
            <h3 className="mb-4 mt-2 break-words font-serif text-2xl font-bold leading-tight text-brand-navy sm:text-3xl">
              {text("feature.title", "Individuelle Lösungen für vielfältige Aufgabenstellungen")}
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-brand-darkmuted">
              {text("feature.description", "Unternehmen und Führungskräfte begleiten wir in unterschiedlichen Branchen und Situationen – von strategischer Entwicklung und Restrukturierung bis zur Personalsuche. Einen Überblick über Referenzen und Branchen finden Sie auf unserer Referenzseite.")}
            </p>
            <a
              className="group inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-navy transition-colors hover:text-brand-gold"
              href="/referenzen"
            >
              <span>Branchen und Referenzen entdecken</span>
              <span aria-hidden="true" className="material-symbols-outlined ml-2 text-base">arrow_forward</span>
            </a>
          </div>
        </article>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {cards.map((mandate) => (
            <article
              className="flex flex-col border border-brand-border bg-white p-6"
              key={mandate.title}
            >
              <h3 className="mb-2 break-words font-serif text-xl font-bold text-brand-navy">
                {mandate.title}
              </h3>
              <p className="mb-5 flex-1 text-xs leading-relaxed text-brand-darkmuted sm:text-sm">
                {mandate.description}
              </p>
              <a
                className="text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:text-brand-gold"
                href={mandate.href}
              >
                {mandate.label}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
