import Image from "next/image";
import { homeCopy } from "@/lib/home-copy";

const values = [
  {
    symbol: "↓",
    title: "Persönliche Begleitung",
    description:
      "Wir begleiten Sie von der Klärung Ihrer Fragestellung über die Entwicklung eines passenden Vorgehens bis zur Umsetzung der vereinbarten Maßnahmen.",
  },
  {
    symbol: "≠",
    title: "Klare Empfehlungen",
    description:
      "Wir arbeiten unabhängig, partnerschaftlich und diskret. Unsere Empfehlungen richten sich an den Zielen Ihres Unternehmens und Ihrer konkreten Situation aus.",
  },
];

export default function EditorialValuesSection({
  content,
}: {
  content: Record<string, string>;
}) {
  const text = (key: string, fallback: string) => homeCopy(content, `home.approach.${key}`, fallback);
  const imageText = (key: string, fallback: string) =>
    homeCopy(content, `home.values.${key}`, fallback);
  const cards = values.map((value, index) => {
    const prefix = `value.${index}`;
    return {
      ...value,
      symbol: text(`${prefix}.symbol`, value.symbol),
      title: text(`${prefix}.title`, value.title),
      description: text(`${prefix}.description`, value.description),
    };
  });

  return (
    <section
      className="border-t border-brand-border bg-white py-16 sm:py-20"
      id="ueber-uns" 
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8"  id="12-unsere-haltung">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative z-10 h-[360px] overflow-hidden sm:h-[450px]">
                <Image
                  alt={imageText("image_alt", "Führungskräfte im vertraulichen Gespräch")}
                  className="object-cover grayscale contrast-125"
                  fill
                  sizes="(max-width: 1023px) 100vw, 42vw"
                  src={imageText("image", "/img/Warm Minimalist Consultation Around Table.png")}
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -right-6 z-0 hidden h-40 w-40 border-2 border-brand-gold sm:block"
              />
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7" >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                {text("eyebrow", "Unsere Haltung")}
              </span>
              <h2
                className="mt-2 scroll-mt-32 font-serif text-3xl font-normal leading-tight text-brand-navy sm:text-5xl"
               
              >
                {text("title_prefix", "Beratung mit")} <em className="font-normal">{text("title_highlight", "hanseatischer Klarheit")}</em>{" "}
                {text("title_suffix", "und operativer Erfahrung.")}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-darkmuted">
                {text("description", "Als unabhängige Unternehmens- und Personalberatung unterstützen wir Unternehmen und Führungskräfte bei wichtigen Veränderungs- und Personalentscheidungen. Wir verbinden langjährige Praxiserfahrung mit einer individuellen, strukturierten und vertraulichen Zusammenarbeit.")}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 pt-2 sm:grid-cols-2">
              {cards.map((value) => (
                <article
                  className="border border-brand-border bg-white p-6"  
                  key={value.title}
                >
                  <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-full bg-brand-gold/20 text-sm font-bold text-brand-gold">
                    {value.symbol}
                  </div>
                  <h3 className="mb-2 font-serif text-2xl font-bold text-brand-navy">
                    {value.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-brand-darkmuted sm:text-sm">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
