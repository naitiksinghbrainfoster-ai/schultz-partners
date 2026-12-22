const stats = [
  { value: 1000, prefix: ">", label: "STELLENBESETZUNGEN" },
  { value: 15, label: "JAHRE ERFAHRUNG" },
  { value: 75, prefix: ">", label: "RESTRUKTURIERUNGEN" },
  { value: 250, prefix: ">", label: "ZUFRIEDENE KUNDEN" },
  { value: 99, prefix: ">", suffix: "%", label: "BESETZUNGSQUOTE" },
];

export default function StatsSection() {
  return (
    <section className="relative z-10 w-full bg-[#f3f1eb] px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto w-full max-w-7xl">
        <div className="rounded-2xl border border-brand-border/80 bg-white p-4 shadow-[0_15px_40px_-5px_rgba(10,25,47,0.12)] sm:px-8 sm:py-6">
          <div className="grid grid-cols-2 items-center gap-2 sm:grid-cols-3 xl:grid-cols-5">
            {stats.map((stat) => (
              <div
                className="stat-card-shimmer group flex cursor-default flex-col items-center rounded-xl px-2 py-4 text-center transition-all duration-300 hover:bg-brand-offwhite/50 sm:items-start sm:px-3 sm:py-3 sm:text-left"
                key={stat.label}
              >
                <div className="flex items-baseline font-serif text-2xl font-bold leading-none tracking-tight text-brand-navy sm:text-3xl lg:text-4xl">
                  {stat.prefix && (
                    <span className="font-serif text-brand-gold">{stat.prefix}</span>
                  )}
                  <span className="counter-number" data-target={stat.value}>
                    {stat.value}
                  </span>
                  {stat.suffix && (
                    <span className="font-serif text-brand-gold">{stat.suffix}</span>
                  )}
                </div>
                <div className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-navy sm:text-xs">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
