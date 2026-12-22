import Script from "next/script";

export default function GoogleReviewsSection() {
  return (
    <section
      aria-labelledby="google-reviews-title"
      className="border-y border-brand-border bg-white py-16 sm:py-20"
      id="google-reviews"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-10 text-center">
          <span className="block text-xs font-bold uppercase tracking-widest text-brand-gold">
            Kundenstimmen
          </span>
          <h2
            className="mt-1 font-serif text-3xl font-normal text-brand-navy sm:text-5xl"
            id="google-reviews-title"
          >
            Bewertungen auf Google
          </h2>
        </div>
        <div
          className="elfsight-app-bb3c1131-9d7e-4f37-9dc4-916c88ee6d42"
          data-elfsight-app-lazy
        />
      </div>
      <Script
        id="elfsight-google-reviews"
        src="https://elfsightcdn.com/platform.js"
        strategy="afterInteractive"
      />
    </section>
  );
}
