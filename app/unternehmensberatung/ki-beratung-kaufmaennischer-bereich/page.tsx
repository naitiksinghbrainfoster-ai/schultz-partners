import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";

export const metadata: Metadata = {
  title: "KI-Beratung für den kaufmännischen Bereich | Schultz & Partner",
  description: "Seitenentwurf – Inhalte aus dem Kundenmaterial stehen noch aus.",
  robots: {
    index: false,
    follow: false,
  },
};

const draftSections = [
  "Ausgangslage und Zielbild",
  "Potenziale im kaufmännischen Bereich",
  "Vorgehensweise",
  "Zusammenarbeit und nächste Schritte",
];

export default function AiBusinessConsultingDraftPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="bg-[#f7f9fb]">
          <section className="bg-[#0e1c2f] px-4 pb-16 pt-40 text-white sm:px-6 sm:pb-20 sm:pt-48 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                Unternehmensberatung · Seitenentwurf
              </p>
              <h1 className="max-w-4xl font-serif text-3xl font-normal leading-tight sm:text-4xl lg:text-5xl">
                KI-Beratung für den kaufmännischen Bereich
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Entwurf in Vorbereitung. Die Inhalte werden ergänzt, sobald das
                Kundenmaterial vorliegt.
              </p>
              <span className="mt-8 inline-flex rounded-full border border-[#ffdea5]/50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#ffdea5]">
                Nicht veröffentlicht
              </span>
            </div>
          </section>

          <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-8 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-widest text-brand-gold">
                  Seitenstruktur
                </p>
                <h2 className="mt-3 font-serif text-2xl font-normal text-brand-navy sm:text-3xl">
                  Inhalte aus dem Kundenmaterial ergänzen
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {draftSections.map((section, index) => (
                  <article
                    className="border border-brand-border bg-white p-6 sm:p-8"
                    key={section}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-widest text-brand-gold">
                      Abschnitt {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-serif text-xl font-semibold text-brand-navy">
                      {section}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-darkmuted">
                      Platzhalter – mit freigegebenen Kundeninhalten befüllen.
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
