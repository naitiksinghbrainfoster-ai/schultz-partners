import type { Metadata } from "next";
import Image from "next/image";
import PageInteractions from "@/app/page-interactions";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(
    "/unternehmensberatung/strategieberatung-operative-umsetzung/interimmanagement-ausgewaehlte-projekte",
  );
}

const projects = [
  {
    role: "Externe Personalabteilung",
    details:
      "Übernahme der Personalfunktion eines Unternehmens mit 100 Mitarbeitenden für 6 Monate.",
  },
  {
    role: "CFO / Finanzdirektor",
    details:
      "Einsatz als CFO in einem Unternehmen mit 200 Mitarbeitenden als operative Übergangslösung für 3 Monate.",
  },
  {
    role: "Personalleiter",
    details:
      "Übernahme der Personalfunktion bei einem schnell wachsenden Start-up-Unternehmen für 6 Monate. Recruiting sowie Definition von Prozessen und Systemen mit anschließender Übergabe an den neu eingestellten Personalleiter.",
  },
  {
    role: "Kaufmännische Geschäftsführung",
    details:
      "Begleitende Übernahme der operativen kaufmännischen Funktion in einem Unternehmen mit 50 Mitarbeitenden für 1 Jahr.",
  },
  {
    role: "Geschäftsführung",
    details:
      "Übernahme der Geschäftsführung eines Unternehmens der Lebensmittelbranche für 3 Monate nach dem Tod des Inhabers.",
  },
  {
    role: "Senior Finanzanalyst",
    details:
      "Einsatz als Analyst für ein Unternehmen der Logistikbranche zur Unterstützung von M&A-Projekten für 6 Monate.",
  },
  {
    role: "Senior Projektmanager Vertrieb",
    details:
      "6-monatiger Einsatz als Projektmanager zur Definition und Einführung von Trade Terms für ein großes Unternehmen der Konsumgüterindustrie.",
  },
];

export default function InterimManagementProjectsPage() {
  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-[#f7f9fb] text-brand-slate">
          <section className="relative isolate flex min-h-[390px] items-end overflow-hidden bg-brand-navy pb-12 pt-36 text-white sm:min-h-[450px] sm:pb-16 sm:pt-40 lg:min-h-[500px]">
            <Image
              alt=""
              className="object-cover object-center opacity-40"
              fill
              priority
              sizes="100vw"
              src="/img/Dusk%20Waterfront%20Executive%20Meeting.png"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/90 via-[#0b192c]/65 to-[#0b192c]/35" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                Interim Management
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Ausgewählte Projekte
              </h1>
            </div>
          </section>

          <section className="bg-brand-navy px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-center font-serif text-3xl font-semibold text-white sm:text-4xl">
                Interimmanagement – ausgewählte Projekte
              </h2>
              <div className="mt-8 bg-white p-6 shadow-xl sm:p-8 lg:p-10">
                <ul className="space-y-4">
                  {projects.map((project) => (
                    <li
                      className="flex items-start gap-3 text-sm leading-relaxed text-brand-muted sm:text-base"
                      key={project.role}
                    >
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined mt-0.5 shrink-0 text-base text-[#775a19]"
                      >
                        chevron_right
                      </span>
                      <span>
                        <strong className="font-semibold text-brand-navy">
                          {project.role}
                        </strong>{" "}
                        – {project.details}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-brand-border pt-5 text-sm leading-relaxed text-brand-muted sm:text-base">
                  Dies ist eine Auswahl der von Schultz &amp; Partner
                  durchgeführten Interimmanagement-Projekte. Sprechen Sie uns
                  gerne mit Ihren individuellen Wünschen und Fragestellungen
                  an.
                </p>
                <div className="mt-6 text-center">
                  <a
                    className="inline-flex min-h-12 items-center justify-center bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                    href="/kontakt#anfrageformular"
                  >
                    Interim Management anfragen
                  </a>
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
