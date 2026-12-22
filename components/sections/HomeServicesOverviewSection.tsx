import Image from "next/image";
import { homeCopy } from "@/lib/home-copy";

export default function HomeServicesOverviewSection({
  content,
}: {
  content: Record<string, string>;
}) {
  const text = (key: string, fallback: string) =>
    homeCopy(content, `home.recruitment.${key}`, fallback);
  const ctaClassName =
    "inline-flex min-h-14 items-center justify-center bg-brand-navy px-5 py-3 text-center text-sm font-medium uppercase text-white transition-colors hover:bg-brand-slate sm:px-7";

  return (
    <section
      aria-labelledby="home-services-overview-title"
      className="bg-white py-10 sm:py-12 lg:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-brand-slate sm:text-sm">
              {text("eyebrow", "Unser Angebot an Dienstleistungen")}
            </p>
            <h2
              className="mt-7 max-w-3xl font-serif text-3xl font-normal leading-[1.18] tracking-tight text-[#303b40] sm:text-4xl xl:text-[2.5rem]"
              id="home-services-overview-title"
            >
              {text(
                "overview_title",
                "Individuelle Leistungen & Kompetenz, die Ihr Geschäft voranbringen – in Personalberatung, Restrukturierung, Strategieberatung und Headhunting!",
              )}
            </h2>
          </div>

          <div className="space-y-5 text-sm leading-[1.6] text-brand-darkmuted sm:text-base lg:text-lg">
            <p>
              {text(
                "overview_intro",
                "Wir sind eine auf den Mittelstand ausgerichtete Unternehmensberatung und Personalberatung, die sich auf die Kernelemente des Wandels in Unternehmen spezialisiert hat – der Personalbeschaffung / dem Headhunting, der Strategischen Neuausrichtung, der Restrukturierung, der Post Merger Integration sowie dem begleitenden Change-Management.",
              )}
            </p>
            <p>
              {text(
                "overview_description",
                "Ein dauerhaft erfolgreiches Unternehmen zeichnet sich dadurch aus, dass es seine Strategien und seine Organisation regelmäßig hinterfragt und gegebenenfalls überarbeitet und anpasst.",
              )}
            </p>
            <div className="flex flex-wrap gap-3 pt-1 sm:gap-5">
              <a
                className={ctaClassName}
                href="/unternehmensberatung"
              >
                {text("overview_consulting_label", "Unternehmensberatung")}
              </a>
              <a
                aria-label="Aktuelle Stellenanzeigen ansehen"
                className="group inline-flex min-h-14 items-center gap-3 border border-brand-navy bg-white pr-5 text-left transition-colors hover:bg-brand-offwhite"
                href="/ueber-uns/stellenanzeigen"
              >
                <span className="relative h-14 w-16 shrink-0 overflow-hidden">
                  <Image
                    alt="Berufstätiger im Beratungsgespräch"
                    className="object-cover"
                    fill
                    sizes="64px"
                    src="/img/csm_seite_karriereberatung_wann-suchen_AdobeStock_563024265_bc23940b33.webp"
                  />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold uppercase text-brand-navy">
                    {text("overview_jobs_label", "Stellenanzeigen")}
                  </span>
                  <span className="text-xs text-brand-muted">
                    Aktuelle Vakanzen entdecken
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined text-brand-gold transition-transform group-hover:translate-x-1"
                >
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
