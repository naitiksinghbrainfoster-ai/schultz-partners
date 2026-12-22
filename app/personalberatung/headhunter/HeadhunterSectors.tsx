const referencedSectors = [
  "Konsumgüter / Luxusgüter / Groß- und Einzelhandel",
  "Soziale Dienstleistungen, Kommunales & Verbände",
  "Informationstechnologie",
  "Chemische Industrie & Bauwesen",
  "Dienstleistungen",
  "Schiffsbau und Schifffahrt",
  "Kulturinstitutionen, Verlagswesen, internationaler Außenhandel & Medizintechnik",
];

export default function HeadhunterSectors({
  additionalSectors = [],
}: {
  additionalSectors?: string[];
}) {
  const sectors = [...referencedSectors, ...additionalSectors];

  return (
    <section className="bg-[#f2f4f6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
            Branchenübergreifende Suche
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Branchenerfahrung aus unseren Referenzen
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            Unsere Referenzen zeigen die Bandbreite unserer Branchenkenntnis.
            Wir besetzen Positionen auch in weiteren Bereichen und prüfen jedes
            Suchmandat individuell.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector) => (
            <li
              className="flex items-start gap-3 border border-brand-border bg-white p-4 text-sm font-medium leading-relaxed text-brand-slate"
              key={sector}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined mt-0.5 shrink-0 text-lg text-[#775a19]"
              >
                domain
              </span>
              <span>{sector}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
