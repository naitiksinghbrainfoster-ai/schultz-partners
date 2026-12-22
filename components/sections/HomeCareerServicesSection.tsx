import CareerServicesCards from "./CareerServicesCards";

export default function HomeCareerServicesSection() {
  return (
    <section
      aria-labelledby="home-career-services-title"
      className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
            Systematisch &amp; praxisnah
          </p>
          <h2
            className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl"
            id="home-career-services-title"
          >
            Unsere Leistungen in der Karriereberatung
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted">
            Alle Beratungen finden persönlich in unseren Büros in Hamburg oder
            Bremen statt – oder auf Wunsch im Online-Format via Teams oder Zoom.
            Jede Beratung beginnt mit einem kostenlosen Vorgespräch.
          </p>
        </div>
        <CareerServicesCards className="mt-10 grid gap-5 md:grid-cols-2" />
      </div>
    </section>
  );
}
