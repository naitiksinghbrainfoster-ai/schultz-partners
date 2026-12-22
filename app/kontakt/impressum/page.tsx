import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";
import { contactFormHref } from "@/lib/contact";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("/kontakt/impressum");
}

const photoCreditColumns = [
  [
    "#46731316 © FotolEdhar",
    "#55297806 © Sergey Nivens",
    "#19644619 © iceteaimages",
    "#19644310 © iceteaimages",
    "#54757194 © contrastwerkstatt",
    "#57159358 © tashatuvango",
    "#56107616 © tashatuvango",
    "#53921830 © Rido",
    "#33213 © Kristian Peetz",
    "#1709602 © McKay",
    "#3708797 © pressmaster",
    "#297719484 © khwanchai",
    "#152735034 © mstein",
    "#316128766 © Timo",
    "#463559246 © opolja",
    "#136641264 © Sikov",
    "#211257016 © Pormezz",
    "#535208525 © 535208525",
    "#255859996 © joyfotoliakid",
  ],
  [
    "#000004834094 © lisegagne",
    "#46801075 © Yuri-Arcurs",
    "#50624974 © Yuri-Arcurs",
    "#54056821 © Pressmaster",
    "#64744359 © Rido",
    "#54491875 © Alphaspirit",
    "#19644611 © Iceteaimages",
    "#64823908 © Kantver",
    "#65339481 © Tsung Lin WU",
    "#47213883 © Intheskies",
    "#276831752 © sebra",
    "#278522594 © Who is Danny",
    "#300778434 © InsideCreativeHouse",
    "#500082151 © Miha Creative",
    "#298477935 © Kawee",
    "#279341914 © LIGHTFIELD-STUDIOS",
    "#72567721 © Tuomas-Kujansuu",
    "#275068025 © Andrii-Yalanskyi",
  ],
  [
    "#56979333 © Hainichfoto",
    "#70204744 © Wernerimages",
    "#54401926 © Coloures Pic",
    "#57661645 © Adrian_illie825",
    "#61364097 © Jeanette Dietl",
    "#69590233 © Tashatuvango",
    "#61714918 © Jeanette Dietl",
    "#70462529 © Jeanette Dietl",
    "#71191779 © Jeanette Dietl",
    "#73384843 © Marco2811",
    "#169070675 © bunditinay",
    "#301436805 © Olivier Le Moal",
    "#202169920 © gstockstudio",
    "#300778039 © InsideCreativeHouse",
    "#321696896 © Blue Planet Studio",
    "#555883138 © Robert-Kneschke",
    "#132614535 © Song_about_summer",
    "#138978672 © EKH-Pictures",
  ],
] as const;

function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-brand-border py-7 first:border-0 first:pt-0">
      <h2 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-sm leading-7 text-slate-800">
        {children}
      </div>
    </section>
  );
}

export default function ImpressumPage() {
  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="bg-brand-cream pt-[120px] text-brand-slate">
          <section className="relative -mt-[120px] bg-brand-navy pb-12 pt-40 text-white sm:pb-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-goldlight">
                Schultz &amp; Partner
              </p>
              <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
                Impressum
              </h1>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Anbieterkennzeichnung und gesetzliche Pflichtangaben.
              </p>
            </div>
          </section>

          <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-5xl border border-brand-border bg-white p-6 shadow-sm sm:p-10">
              <LegalSection title="Angaben gemäß § 5 DDG">
                <address className="not-italic">
                  <strong className="text-brand-navy">Schultz &amp; Partner</strong>
                  <br />
                  Unternehmens- &amp; Personalberatung
                  <br />
                  Neuer Wall 50
                  <br />
                  20354 Hamburg
                  <br />
                  Telefon: <a href="tel:+494085372226">040 - 85 37 22 26</a>
                  <br />
                  Fax: 040 - 85 37 20 77
                  <br />
                  E-Mail:{" "}
                  <a href={contactFormHref("info@schultz-partners.de")}>
                    info@schultz-partners.de
                  </a>
                </address>
              </LegalSection>

              <LegalSection title="Vertretungsberechtigte Gesellschafter">
                <p>Sabine Schultz und Jörg Schultz</p>
              </LegalSection>

              <LegalSection title="Registereintrag">
                <p>
                  Registergericht: Amtsgericht Hamburg
                  <br />
                  Registernummer: PR 570
                </p>
              </LegalSection>

              <LegalSection title="Verantwortlich für den Inhalt">
                <p>
                  Verantwortlich für journalistisch-redaktionelle Inhalte nach
                  § 18 Abs. 2 MStV:
                  <br />
                  Jörg Schultz, Anschrift wie oben.
                </p>
              </LegalSection>

              <LegalSection title="Webdesign und Programmierung">
                <p>
                  Brainfoster
                  <br />
                  <a
                    className="font-medium text-brand-navy underline underline-offset-4 hover:text-[#775a19]"
                    href="https://brainfoster.com/"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    https://brainfoster.com/
                  </a>
                </p>
              </LegalSection>

              <LegalSection title="Haftung für Inhalte">
                <p>
                  Die Inhalte unserer Seiten wurden mit größter Sorgfalt
                  erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität
                  der Inhalte können wir jedoch keine Gewähr übernehmen. Als
                  Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene
                  Inhalte auf diesen Seiten nach den allgemeinen Gesetzen
                  verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
                  Diensteanbieter jedoch nicht verpflichtet, übermittelte oder
                  gespeicherte fremde Informationen zu überwachen oder nach
                  Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
                  hinweisen. Verpflichtungen zur Entfernung oder Sperrung der
                  Nutzung von Informationen nach den allgemeinen Gesetzen
                  bleiben hiervon unberührt. Eine diesbezügliche Haftung ist
                  jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten
                  Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden
                  Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
                </p>
              </LegalSection>

              <LegalSection title="Haftung für Links">
                <p>
                  Unser Angebot enthält Links zu externen Webseiten Dritter, auf
                  deren Inhalte wir keinen Einfluss haben. Deshalb können wir
                  für diese fremden Inhalte auch keine Gewähr übernehmen. Für
                  die Inhalte der verlinkten Seiten ist stets der jeweilige
                  Anbieter oder Betreiber der Seiten verantwortlich. Die
                  verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf
                  mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren
                  zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente
                  inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne
                  konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar.
                  Bei Bekanntwerden von Rechtsverletzungen werden wir derartige
                  Links umgehend entfernen.
                </p>
              </LegalSection>

              <LegalSection title="Urheberrecht">
                <p>
                  Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
                  diesen Seiten unterliegen dem deutschen Urheberrecht. Die
                  Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                  Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen
                  der schriftlichen Zustimmung des jeweiligen Autors bzw.
                  Erstellers. Downloads und Kopien dieser Seite sind nur für
                  den privaten, nicht kommerziellen Gebrauch gestattet. Soweit
                  die Inhalte auf dieser Seite nicht vom Betreiber erstellt
                  wurden, werden die Urheberrechte Dritter beachtet.
                  Insbesondere werden Inhalte Dritter als solche gekennzeichnet.
                  Sollten Sie trotzdem auf eine Urheberrechtsverletzung
                  aufmerksam werden, bitten wir um einen entsprechenden Hinweis.
                  Bei Bekanntwerden von Rechtsverletzungen werden wir derartige
                  Inhalte umgehend entfernen.
                </p>
              </LegalSection>

              <LegalSection title="Informationspflicht nach Verbraucherstreitbeilegungsgesetz (VSBG)">
                <p>
                  Zur Teilnahme an einem Streitbeilegungsverfahren vor einer
                  Verbraucherschlichtungsstelle sind wir nicht verpflichtet und
                  nicht bereit.
                </p>
                <p>
                  Die frühere EU-Plattform zur Online-Streitbeilegung wurde am
                  20. Juli 2025 eingestellt. Informationen zu
                  Streitbeilegungsstellen finden Sie auf der{" "}
                  <a
                    href="https://consumer-redress.ec.europa.eu/dispute-resolution-bodies"
                    rel="noreferrer"
                    target="_blank"
                  >
                    Website der Europäischen Union
                  </a>
                  .
                </p>
                <p className="text-xs">
                  Quellen:{" "}
                  <a
                    href="https://www.e-recht24.de/muster-disclaimer.htm"
                    rel="noreferrer"
                    target="_blank"
                  >
                    Disclaimer eRecht24
                  </a>
                </p>
              </LegalSection>

              <section className="border-t border-brand-border pt-7">
                <h2 className="font-serif text-xl font-semibold text-brand-navy sm:text-2xl">
                  Bildnachweise
                </h2>
                <p className="mt-4 text-sm leading-7 text-brand-muted">
                  Die Bilder, die auf dieser Website verwendet werden, stammen
                  von{" "}
                  <a
                    href="https://stock.adobe.com/de/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    AdobeStock
                  </a>
                  .
                </p>
                <div className="mt-6 grid gap-x-6 gap-y-1 text-xs leading-5 text-brand-muted sm:grid-cols-2 lg:grid-cols-3">
                  {photoCreditColumns.map((column, columnIndex) => (
                    <div key={columnIndex}>
                      {column.map((credit) => (
                        <p key={credit}>{credit}</p>
                      ))}
                    </div>
                  ))}
                </div>
              </section>

              <div className="border-t border-brand-border pt-6 text-sm text-brand-muted">
                Weitere Informationen zur Verarbeitung personenbezogener Daten
                finden Sie in unserer{" "}
                <a
                  className="font-semibold text-brand-navy underline underline-offset-2 hover:text-[#775a19]"
                  href="/kontakt/datenschutz/"
                >
                  Datenschutzerklärung
                </a>
                .
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
