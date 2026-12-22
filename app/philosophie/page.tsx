import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("/philosophie");
}

export default function PhilosophiePage() {
  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-white text-brand-slate">
          <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-brand-navy pt-36 text-white sm:min-h-[430px] sm:pt-40 lg:min-h-[470px]">
            <Image
              alt="Strategische Beratung und Unternehmensentwicklung"
              className="object-cover object-center opacity-40"
              fill
              priority
              sizes="100vw"
              src="/img/Corporate%20Strategy%20Meeting%20and%20Action%20Plan%20(1).png"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/95 via-[#0b192c]/75 to-[#0b192c]/35" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                Unternehmens- &amp; Personalberatung
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Philosophie
              </h1>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200 sm:text-base">
                Ihr Erfolg ist unser Ziel!
              </p>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:gap-16">
              <article>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Unsere Haltung
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                  Unsere Philosophie
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-px w-16 bg-brand-gold"
                />
                <p className="mt-7 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Wir sind groß genug, um professionell zu arbeiten, und klein
                  genug, um unsere Kunden individuell und persönlich zu
                  beraten.
                </p>
                <p className="mt-5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Unsere Partner kommen aus der Industrie und Wirtschaft und
                  bringen langjährige operative und strategische
                  Top-Managementerfahrung in die individuellen Beratungsprojekte
                  ein.
                </p>
              </article>

              <article className="md:pt-16">
                <p className="text-sm leading-relaxed text-brand-muted sm:text-base">
                  Der Mittelstand ist die Lebensader der deutschen Industrie
                  und der Motor von Innovation. Wir wollen mit Erfahrung und
                  Kompetenz unseren Beitrag zum Erfolg des Mittelstands im
                  Allgemeinen und zum Erfolg Ihres Unternehmens im Speziellen
                  leisten.
                </p>
                <p className="mt-5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Wir bieten individuelle Lösungen, die in enger Zusammenarbeit
                  mit unseren Kunden entstehen – Ihr Erfolg ist unser Ziel.
                </p>
                <div className="mt-8 border-l-4 border-brand-gold bg-[#f7f9fb] p-5">
                  <p className="font-serif text-lg font-semibold leading-relaxed text-brand-navy">
                    Persönliche Verantwortung, klare Kommunikation und
                    unternehmerisches Denken verbinden unsere Beratung.
                  </p>
                </div>
              </article>
            </div>
          </section>

          <section className="mx-auto w-full max-w-7xl px-6 py-6 lg:px-12">
            <div className="relative overflow-hidden rounded-2xl bg-[#0e1c2f] p-8 text-white shadow-2xl lg:p-12">
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-[#775a19]/15 blur-2xl" />
              <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="mb-3 flex items-center gap-2">
                    <span aria-hidden="true" className="material-symbols-outlined text-2xl text-[#ffdea5]">
                      lock
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffdea5]">
                      Souveräner Mandantenschutz
                    </span>
                  </div>
                  <h2 className="mb-4 font-serif text-2xl font-semibold leading-snug sm:text-3xl">
                    Vertraulichkeit als oberstes Gebot hanseatischer Beratung
                  </h2>
                  <p className="mb-4 max-w-2xl text-sm leading-relaxed text-[#eff1f3]/90 sm:text-base">
                    Wir pflegen mit jedem Mandanten eine persönliche
                    1:1-Beziehung. Ein Senior Partner ist während der gesamten
                    Zusammenarbeit der exklusive Ansprechpartner.
                  </p>
                  <blockquote className="mb-4 max-w-2xl font-serif text-lg italic leading-relaxed text-[#eff1f3]/90">
                    „Viele unserer anspruchsvollsten Mandate unterliegen
                    strengsten Geheimhaltungsvereinbarungen. Diskretion schützt
                    den Marktwert und den operativen Handlungsspielraum unserer
                    Mandanten.“
                  </blockquote>
                  <span className="text-sm font-semibold tracking-wide text-[#ffdea5]">
                    — Geschäftsführung Schultz &amp; Partner
                  </span>
                </div>
                <div className="flex flex-col gap-4 lg:col-span-4">
                  <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5 backdrop-blur-md">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/15">
                      <span aria-hidden="true" className="material-symbols-outlined text-[28px] text-[#ffdea5]">
                        verified
                      </span>
                    </span>
                    <span>
                      <strong className="block text-sm">BVMW Mitglied</strong>
                      <span className="text-xs text-[#eff1f3]/75">
                        Bundesverband mittelständische Wirtschaft
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-4 rounded-xl bg-white/10 p-5 backdrop-blur-md">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white/15">
                      <span aria-hidden="true" className="material-symbols-outlined text-[28px] text-[#ffdea5]">
                        workspace_premium
                      </span>
                    </span>
                    <span>
                      <strong className="block text-sm">Persönlicher Partnerdialog</strong>
                      <span className="text-xs text-[#eff1f3]/75">
                        Verbindliche Begleitung auf Geschäftsführungsebene
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
