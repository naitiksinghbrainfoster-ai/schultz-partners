export default function HeroSection({
  content,
}: {
  content: Record<string, string>;
}) {
  const text = (key: string, fallback: string) => content[key] ?? fallback;

  return (
    <section className="relative w-full min-h-[540px] sm:min-h-[580px] pt-20 sm:pt-32 pb-10 sm:pb-14 flex flex-col justify-between bg-[#FAFAF8] overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          aria-hidden="true"
          autoPlay
          className="absolute inset-0 h-full w-full object-cover object-center"
          loop
          muted
          playsInline
          preload="metadata"
          tabIndex={-1}
        >
          <source src="/video/8380118b32.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto pt-8 pb-20 sm:pt-40 sm:pb-24">
        <div className="max-w-2xl space-y-4 p-4 sm:p-6 lg:max-w-3xl">
          <div className="space-y-2.5">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.14] tracking-tight font-normal drop-shadow-sm">{text("home.hero.title_line1", "Hanseatische Klarheit.")}<br /><span className="italic text-amber-300">{text("home.hero.title_highlight", "Strategische Exzellenz")}</span>{text("home.hero.title_suffix", " auf Spitzenebene.")}</h1>
            <p className="max-w-2xl break-words text-sm font-semibold leading-relaxed text-white sm:text-base">
              {text("home.hero.introduction", "Schultz & Partner verbindet Unternehmensberatung und Personalberatung: Wir begleiten strategische Unternehmenstransformationen, Restrukturierungen und die Besetzung von Führungskräften durch Executive Search und Headhunting.")}
            </p>
            <p className="font-serif text-lg font-normal italic text-amber-200 sm:text-xl">
              {text("home.hero.quote", "„Ihr Erfolg ist unser Ziel.“")}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-xl bg-brand-navy hover:bg-brand-slate text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-md ring-1 ring-white/70 hover:shadow-lg group" href="/kontakt">
              <span>{text("home.hero.primary_cta", "Erstgespräch anfragen")}</span>
              <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
            </a>
          </div>
          <div className="pt-1" />
        </div>
      </div>
    </section>
  );
}
