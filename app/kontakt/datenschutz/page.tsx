import type { Metadata } from "next";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";
import { contactFormHref } from "@/lib/contact";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("/kontakt/datenschutz");
}

type CookieItem = {
  name: string;
  provider: string;
  purpose: string;
  duration: string;
  type: string;
};

const cookieGroups: {
  title: string;
  description: string;
  items: CookieItem[];
  emptyMessage?: string;
}[] = [
  {
    title: "Notwendig",
    description:
      "Notwendige Cookies ermöglichen grundlegende Funktionen der Website. Die aufgeführte Anmeldung betrifft ausschließlich den geschützten Administrationsbereich.",
    items: [
      {
        name: "sb-<Projekt-Referenz>-auth-token",
        provider: "Supabase",
        purpose:
          "Verwaltet die Authentifizierung im geschützten Administrationsbereich.",
        duration: "Abhängig von Sitzung und Token",
        type: "HTTP-Cookie",
      },
    ],
  },
  {
    title: "Funktional",
    description:
      "Funktionale Speicherungen merken sich eine von Ihnen gewählte Sprache und ermöglichen die angeforderte Übersetzungsfunktion.",
    items: [
      {
        name: "schultz-page-language",
        provider: "Schultz & Partner",
        purpose: "Speichert die gewählte Spracheinstellung der Website.",
        duration: "Bis zum Löschen des lokalen Browserspeichers",
        type: "HTML Local Storage",
      },
      {
        name: "googtrans",
        provider: "Google",
        purpose:
          "Speichert den Übersetzungszustand, wenn Google Translate verwendet wird.",
        duration: "Anbieterabhängig; beim Zurückschalten auf Deutsch gelöscht",
        type: "HTTP-Cookie",
      },
    ],
  },
  {
    title: "Statistiken",
    description:
      "Statistik-Cookies helfen Website-Betreibern zu verstehen, wie Besucher mit Websites interagieren.",
    items: [
      {
        name: "_ga",
        provider: "Google Analytics 4",
        purpose:
          "Dient der Unterscheidung von Besuchern und der statistischen Auswertung der Websitenutzung.",
        duration: "Bis zu 2 Jahre",
        type: "HTTP-Cookie",
      },
      {
        name: "_ga_CCD0Y5GWMQ",
        provider: "Google Analytics 4",
        purpose:
          "Speichert den Sitzungsstatus für die statistische Auswertung der Websitenutzung.",
        duration: "Bis zu 2 Jahre",
        type: "HTTP-Cookie",
      },
    ],
  },
  {
    title: "Marketing",
    description:
      "Marketing-Cookies können verwendet werden, um Besucher über Websites hinweg zu verfolgen und Werbung zu personalisieren.",
    items: [],
    emptyMessage:
      "In der aktuellen Website-Version sind keine Marketing- oder Werbe-Cookies eingebunden.",
  },
];

function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="scroll-mt-32 border-t border-brand-border py-8 first:border-0 first:pt-0"
      id={id}
    >
      <h2 className="font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-base leading-7 text-slate-800">
        {children}
      </div>
    </section>
  );
}

function Subheading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="pt-2 font-serif text-lg font-semibold text-brand-navy sm:text-xl">
      {children}
    </h3>
  );
}

function CookieDeclaration() {
  return (
    <div className="space-y-3">
      {cookieGroups.map((group) => (
        <section
          className="border border-[#777] p-2 text-[13px] leading-5 text-[#34445b]"
          key={group.title}
        >
          <h4 className="font-semibold text-[#263b56]">
            {group.title} ({group.items.length})
          </h4>
          <p className="my-4">{group.description}</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="text-[#263b56]">
                  <th className="w-[20%] border-b border-[#34445b] px-3 py-3 font-semibold">
                    Name
                  </th>
                  <th className="w-[20%] border-b border-[#34445b] px-3 py-3 font-semibold">
                    Anbieter
                  </th>
                  <th className="w-[35%] border-b border-[#34445b] px-3 py-3 font-semibold">
                    Zweck
                  </th>
                  <th className="w-[15%] border-b border-[#34445b] px-3 py-3 font-semibold">
                    Maximale Speicherdauer
                  </th>
                  <th className="w-[10%] border-b border-[#34445b] px-3 py-3 font-semibold">
                    Typ
                  </th>
                </tr>
              </thead>
              <tbody>
                {group.items.map((item) => (
                  <tr key={item.name}>
                    <td className="border-b border-[#aaa] px-3 py-2 align-top">
                      {item.name}
                    </td>
                    <td className="border-b border-[#aaa] px-3 py-2 align-top">
                      {item.provider}
                    </td>
                    <td className="border-b border-[#aaa] px-3 py-2 align-top">
                      {item.purpose}
                    </td>
                    <td className="border-b border-[#aaa] px-3 py-2 align-top">
                      {item.duration}
                    </td>
                    <td className="border-b border-[#aaa] px-3 py-2 align-top">
                      {item.type}
                    </td>
                  </tr>
                ))}
                {group.emptyMessage && (
                  <tr>
                    <td
                      className="border-b border-[#aaa] px-3 py-3 align-top"
                      colSpan={5}
                    >
                      {group.emptyMessage}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      <p className="text-xs leading-5">
        Diese Übersicht basiert auf den derzeit eingebundenen Website-Funktionen.
        Die externen Bewertungsdienste ProvenExpert und Elfsight können eigene,
        anbieterabhängige Speicherungen verwenden; deren konkrete Namen und
        Laufzeiten sollten vor Veröffentlichung anhand eines aktuellen
        Browser-Scans geprüft werden.
      </p>
    </div>
  );
}

export default function DatenschutzPage() {
  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="bg-brand-cream pt-[120px] text-brand-slate">
          <section className="relative -mt-[120px] bg-brand-navy pb-12 pt-40 text-white sm:pb-16">
            <div className="mx-auto max-w-7xl px-6 lg:px-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-goldlight">
                Ihr Erfolg ist unser Ziel!
              </p>
              <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
                Datenschutzerklärung
              </h1>
              <p className="mt-5 text-xs text-slate-300">
                Stand: 2. Dezember 2026
              </p>
            </div>
          </section>

          <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-5xl border border-brand-border bg-white p-6 shadow-sm sm:p-10">
              <PolicySection id="ueberblick" title="1. Datenschutz auf einen Blick">
                <Subheading>Allgemeine Hinweise</Subheading>
                <p>
                  Die folgenden Hinweise geben einen einfachen Überblick
                  darüber, was mit Ihren personenbezogenen Daten passiert, wenn
                  Sie diese Website besuchen. Personenbezogene Daten sind alle
                  Daten, mit denen Sie persönlich identifiziert werden können.
                  Ausführliche Informationen zum Thema Datenschutz entnehmen
                  Sie den folgenden Abschnitten dieser Datenschutzerklärung.
                </p>

                <Subheading>Datenerfassung auf dieser Website</Subheading>
                <h4 className="font-semibold text-brand-navy">
                  Wer ist verantwortlich für die Datenerfassung auf dieser
                  Website?
                </h4>
                <p>
                  Die Datenverarbeitung auf dieser Website erfolgt durch den
                  Websitebetreiber. Dessen Kontaktdaten finden Sie im Abschnitt
                  „Hinweis zur verantwortlichen Stelle“.
                </p>

                <h4 className="font-semibold text-brand-navy">
                  Wie erfassen wir Ihre Daten?
                </h4>
                <p>
                  Ihre Daten werden zum einen dadurch erhoben, dass Sie uns
                  diese mitteilen, zum Beispiel über ein Kontaktformular.
                  Andere Daten werden automatisch oder nach Ihrer Auswahl
                  bestimmter Funktionen durch unsere IT-Systeme erfasst. Das
                  sind vor allem technische Daten wie Internetbrowser,
                  Betriebssystem oder Zeitpunkt des Seitenaufrufs. Technische
                  Verbindungsdaten entstehen, sobald Sie diese Website
                  aufrufen.
                </p>

                <h4 className="font-semibold text-brand-navy">
                  Wofür nutzen wir Ihre Daten?
                </h4>
                <p>
                  Ein Teil der Daten wird erhoben, um die Website fehlerfrei
                  bereitzustellen und zu sichern. Angaben aus Kontaktanfragen
                  nutzen wir zur Bearbeitung Ihres Anliegens. Analyse- und
                  Marketingdienste sind in der aktuellen Website-Version nicht
                  eingebunden.
                </p>

                <h4 className="font-semibold text-brand-navy">
                  Welche Rechte haben Sie bezüglich Ihrer Daten?
                </h4>
                <p>
                  Sie haben das Recht, unentgeltlich Auskunft über Herkunft,
                  Empfänger und Zweck Ihrer gespeicherten personenbezogenen
                  Daten zu erhalten. Sie können Berichtigung, Löschung oder
                  Einschränkung der Verarbeitung verlangen, eine erteilte
                  Einwilligung widerrufen und sich bei einer zuständigen
                  Aufsichtsbehörde beschweren. Weitere Informationen dazu
                  stehen im Abschnitt „Allgemeine Hinweise und
                  Pflichtinformationen“.
                </p>
                <p>
                  Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können
                  Sie sich jederzeit an uns wenden.
                </p>

                <Subheading>
                  Analyse-Tools und Tools von Drittanbietern
                </Subheading>
                <p>
                  Google Analytics 4 ist in der aktuellen Website-Version
                  eingebunden. Google Tag Manager ist nicht eingebunden. Für
                  Schriftarten, Übersetzung und
                  Bewertungsinhalte werden teilweise externe Dienste geladen.
                  Details zu diesen Verbindungen finden Sie im Abschnitt
                  „Plugins und Tools“.
                </p>
              </PolicySection>

              <PolicySection id="hosting" title="2. Hosting">
                <p>
                  Wir hosten die Inhalte unserer Website nach der vom
                  Websitebetreiber bereitgestellten Information bei folgendem
                  Anbieter:
                </p>
                <Subheading>Mittwald</Subheading>
                <p>
                  Anbieter ist die Mittwald CM Service GmbH &amp; Co. KG,
                  Königsberger Straße 4–6, 32339 Espelkamp (nachfolgend
                  „Mittwald“). Details entnehmen Sie der{" "}
                  <a
                    className="font-semibold text-brand-navy underline underline-offset-4"
                    href="https://www.mittwald.de/datenschutz"
                    rel="noreferrer"
                    target="_blank"
                  >
                    https://www.mittwald.de/datenschutz
                  </a>
                </p>
                <p>
                  Die Verwendung von Mittwald erfolgt auf Grundlage von Art. 6
                  Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an
                  einer zuverlässigen Darstellung unserer Website. Soweit eine
                  Einwilligung abgefragt wird, erfolgt die Verarbeitung
                  zusätzlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO und
                  § 25 TDDDG, soweit die Einwilligung das Speichern von Cookies
                  oder den Zugriff auf Informationen im Endgerät umfasst. Die
                  Einwilligung ist jederzeit widerrufbar.
                </p>
                <Subheading>Auftragsverarbeitung</Subheading>
                <p>
                  Nach den vom Websitebetreiber bereitgestellten Informationen
                  besteht ein Vertrag über Auftragsverarbeitung (AVV) zur
                  Nutzung des Hosting-Dienstes. Ein solcher Vertrag legt fest,
                  dass der Anbieter personenbezogene Daten nur nach Weisung und
                  unter Einhaltung der DSGVO verarbeitet.
                </p>
              </PolicySection>

              <PolicySection
                id="pflichtinformationen"
                title="3. Allgemeine Hinweise und Pflichtinformationen"
              >
                <Subheading>Datenschutz</Subheading>
                <p>
                  Die Betreiber dieser Seiten nehmen den Schutz Ihrer
                  persönlichen Daten ernst. Wir behandeln Ihre
                  personenbezogenen Daten vertraulich und entsprechend den
                  gesetzlichen Datenschutzvorschriften sowie dieser
                  Datenschutzerklärung.
                </p>
                <p>
                  Wenn Sie diese Website benutzen, werden verschiedene
                  personenbezogene Daten verarbeitet. Diese Datenschutzerklärung
                  erläutert, welche Daten wir erheben und wofür wir sie nutzen.
                  Wir weisen darauf hin, dass die Datenübertragung im Internet,
                  zum Beispiel bei der Kommunikation per E-Mail,
                  Sicherheitslücken aufweisen kann. Ein lückenloser Schutz vor
                  dem Zugriff durch Dritte ist nicht möglich.
                </p>

                <Subheading>Hinweis zur verantwortlichen Stelle</Subheading>
                <p>
                  Verantwortlich für die Datenverarbeitung auf dieser Website
                  ist:
                </p>
                <address className="not-italic">
                  Schultz &amp; Partner
                  <br />
                  Unternehmens- &amp; Personalberatung
                  <br />
                  Neuer Wall 50
                  <br />
                  20354 Hamburg
                  <br />
                  Telefon: <a href="tel:+494085372226">040 - 85 37 22 26</a>
                  <br />
                  E-Mail:{" "}
                  <a href={contactFormHref("info@schultz-partners.de")}>
                    info@schultz-partners.de
                  </a>
                </address>
                <p>
                  Verantwortliche Stelle ist die natürliche oder juristische
                  Person, die allein oder gemeinsam mit anderen über die Zwecke
                  und Mittel der Verarbeitung von personenbezogenen Daten
                  entscheidet.
                </p>

                <Subheading>Speicherdauer</Subheading>
                <p>
                  Soweit in dieser Datenschutzerklärung keine speziellere
                  Speicherdauer genannt wurde, verbleiben Ihre
                  personenbezogenen Daten bei uns, bis der Zweck für die
                  Datenverarbeitung entfällt. Wenn Sie ein berechtigtes
                  Löschersuchen geltend machen oder eine Einwilligung
                  widerrufen, werden Ihre Daten gelöscht, sofern keine anderen
                  rechtlich zulässigen Gründe für die Speicherung bestehen.
                  Gesetzliche Aufbewahrungsfristen bleiben unberührt.
                </p>

                <Subheading>
                  Allgemeine Hinweise zu den Rechtsgrundlagen der
                  Datenverarbeitung
                </Subheading>
                <p>
                  Sofern Sie in die Datenverarbeitung eingewilligt haben,
                  verarbeiten wir Ihre personenbezogenen Daten auf Grundlage
                  von Art. 6 Abs. 1 lit. a DSGVO. Sind Ihre Daten zur
                  Vertragserfüllung oder zur Durchführung vorvertraglicher
                  Maßnahmen erforderlich, verarbeiten wir sie auf Grundlage von
                  Art. 6 Abs. 1 lit. b DSGVO. Zur Erfüllung einer rechtlichen
                  Verpflichtung erfolgt die Verarbeitung auf Grundlage von Art.
                  6 Abs. 1 lit. c DSGVO. Eine Verarbeitung kann außerdem auf
                  Grundlage unseres berechtigten Interesses nach Art. 6 Abs. 1
                  lit. f DSGVO erfolgen. Über die im Einzelfall einschlägige
                  Rechtsgrundlage informieren die folgenden Abschnitte.
                </p>

                <Subheading>
                  Widerruf Ihrer Einwilligung zur Datenverarbeitung
                </Subheading>
                <p>
                  Viele Datenverarbeitungsvorgänge sind nur mit Ihrer
                  ausdrücklichen Einwilligung möglich. Sie können eine bereits
                  erteilte Einwilligung jederzeit widerrufen. Die
                  Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung
                  bleibt davon unberührt.
                </p>

                <Subheading>
                  Widerspruchsrecht gegen die Datenerhebung in besonderen
                  Fällen sowie gegen Direktwerbung (Art. 21 DSGVO)
                </Subheading>
                <p>
                  Wenn die Datenverarbeitung auf Grundlage von Art. 6 Abs. 1
                  lit. e oder f DSGVO erfolgt, haben Sie das Recht, aus Gründen
                  Ihrer besonderen Situation Widerspruch gegen die
                  Verarbeitung Ihrer personenbezogenen Daten einzulegen. Die
                  jeweilige Rechtsgrundlage entnehmen Sie dieser
                  Datenschutzerklärung. Wenn Sie Widerspruch einlegen,
                  verarbeiten wir Ihre betroffenen Daten nicht mehr, es sei
                  denn, wir können zwingende schutzwürdige Gründe nachweisen,
                  die Ihre Interessen, Rechte und Freiheiten überwiegen, oder
                  die Verarbeitung dient der Geltendmachung, Ausübung oder
                  Verteidigung von Rechtsansprüchen.
                </p>
                <p>
                  Werden Ihre personenbezogenen Daten verarbeitet, um
                  Direktwerbung zu betreiben, können Sie jederzeit Widerspruch
                  gegen diese Verarbeitung einlegen. Nach Ihrem Widerspruch
                  werden Ihre Daten nicht mehr zum Zweck der Direktwerbung
                  verwendet.
                </p>

                <Subheading>
                  Beschwerderecht bei der zuständigen Aufsichtsbehörde
                </Subheading>
                <p>
                  Im Falle von Verstößen gegen die DSGVO steht Ihnen ein
                  Beschwerderecht bei einer Datenschutzaufsichtsbehörde zu,
                  insbesondere in dem Mitgliedstaat Ihres gewöhnlichen
                  Aufenthalts, Ihres Arbeitsplatzes oder des Orts des
                  mutmaßlichen Verstoßes. Das Beschwerderecht besteht
                  unbeschadet anderer verwaltungsrechtlicher oder gerichtlicher
                  Rechtsbehelfe.
                </p>

                <Subheading>Recht auf Datenübertragbarkeit</Subheading>
                <p>
                  Sie haben das Recht, Daten, die wir auf Grundlage Ihrer
                  Einwilligung oder in Erfüllung eines Vertrags automatisiert
                  verarbeiten, in einem gängigen, maschinenlesbaren Format
                  aushändigen zu lassen. Eine direkte Übertragung an einen
                  anderen Verantwortlichen erfolgt, soweit dies technisch
                  machbar ist.
                </p>

                <Subheading>Auskunft, Löschung und Berichtigung</Subheading>
                <p>
                  Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen
                  das Recht auf unentgeltliche Auskunft über Ihre gespeicherten
                  personenbezogenen Daten, deren Herkunft und Empfänger sowie
                  den Zweck der Datenverarbeitung. Gegebenenfalls haben Sie ein
                  Recht auf Berichtigung oder Löschung. Hierzu können Sie sich
                  jederzeit an uns wenden.
                </p>

                <Subheading>Recht auf Einschränkung der Verarbeitung</Subheading>
                <p>
                  Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer
                  personenbezogenen Daten zu verlangen. Hierzu können Sie sich
                  jederzeit an uns wenden. Das Recht auf Einschränkung der
                  Verarbeitung besteht in folgenden Fällen:
                </p>
                <ul className="list-disc space-y-3 pl-6">
                  <li>
                    Wenn Sie die Richtigkeit Ihrer bei uns gespeicherten
                    personenbezogenen Daten bestreiten, benötigen wir in der
                    Regel Zeit, um dies zu überprüfen. Für die Dauer der
                    Prüfung haben Sie das Recht, die Einschränkung der
                    Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
                  </li>
                  <li>
                    Wenn die Verarbeitung Ihrer personenbezogenen Daten
                    unrechtmäßig geschah oder geschieht, können Sie statt der
                    Löschung die Einschränkung der Datenverarbeitung verlangen.
                  </li>
                  <li>
                    Wenn wir Ihre personenbezogenen Daten nicht mehr benötigen,
                    Sie sie jedoch zur Ausübung, Verteidigung oder
                    Geltendmachung von Rechtsansprüchen benötigen, haben Sie
                    das Recht, statt der Löschung die Einschränkung der
                    Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
                  </li>
                  <li>
                    Wenn Sie einen Widerspruch nach Art. 21 Abs. 1 DSGVO
                    eingelegt haben, muss eine Abwägung zwischen Ihren und
                    unseren Interessen vorgenommen werden. Solange noch nicht
                    feststeht, wessen Interessen überwiegen, haben Sie das
                    Recht, die Einschränkung der Verarbeitung Ihrer
                    personenbezogenen Daten zu verlangen.
                  </li>
                </ul>
                <p>
                  Wenn Sie die Verarbeitung Ihrer personenbezogenen Daten
                  eingeschränkt haben, dürfen diese Daten – von ihrer
                  Speicherung abgesehen – nur mit Ihrer Einwilligung oder zur
                  Geltendmachung, Ausübung oder Verteidigung von
                  Rechtsansprüchen oder zum Schutz der Rechte einer anderen
                  natürlichen oder juristischen Person oder aus Gründen eines
                  wichtigen öffentlichen Interesses der Europäischen Union oder
                  eines Mitgliedstaats verarbeitet werden.
                </p>

                <Subheading>SSL- bzw. TLS-Verschlüsselung</Subheading>
                <p>
                  Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der
                  Übertragung vertraulicher Inhalte eine SSL- bzw.
                  TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen
                  Sie daran, dass die Adresszeile des Browsers von „http://“
                  auf „https://“ wechselt und ein Schloss-Symbol angezeigt
                  wird. Bei aktivierter Verschlüsselung können die von Ihnen
                  übermittelten Daten nicht ohne Weiteres von Dritten
                  mitgelesen werden.
                </p>

                <Subheading>Widerspruch gegen Werbe-E-Mails</Subheading>
                <p>
                  Der Nutzung der im Rahmen der Impressumspflicht
                  veröffentlichten Kontaktdaten zur Übersendung nicht
                  ausdrücklich angeforderter Werbung und Informationsmaterialien
                  wird widersprochen. Die Betreiber behalten sich rechtliche
                  Schritte im Falle unverlangter Werbeinformationen vor.
                </p>
              </PolicySection>

              <PolicySection
                id="datenerfassung"
                title="4. Datenerfassung auf dieser Website"
              >
                <Subheading>Cookies und ähnliche Speicherungen</Subheading>
                <p>
                  Websites verwenden kleine Datenpakete, sogenannte Cookies,
                  die auf Ihrem Endgerät gespeichert werden. Sie können
                  vorübergehend für eine Sitzung oder dauerhaft gespeichert
                  bleiben. Einige Funktionen dieser Website verwenden
                  technisch notwendige Sitzungsinformationen; die
                  Spracheinstellung wird im lokalen Browserspeicher abgelegt.
                  Wenn Sie die englische Übersetzung aktivieren, wird Google
                  Translate geladen und kann eigene Cookies setzen.
                </p>
                <p>
                  Auch Cookies von Drittanbietern können gespeichert werden,
                  wenn Sie entsprechende Funktionen dieser Website nutzen.
                  Diese ermöglichen die Nutzung bestimmter Dienste der
                  Drittanbieter. Cookies können technisch notwendig sein oder
                  dazu dienen, die Nutzung der Website statistisch auszuwerten.
                </p>
                <p>
                  Technisch notwendige Cookies werden, soweit keine andere
                  Rechtsgrundlage genannt ist, auf Grundlage von Art. 6 Abs. 1
                  lit. f DSGVO gespeichert. Sofern eine Einwilligung zur
                  Speicherung von Cookies oder zum Zugriff auf Informationen
                  im Endgerät abgefragt wird, erfolgt die Verarbeitung
                  ausschließlich auf Grundlage dieser Einwilligung sowie § 25
                  TDDDG. Eine erteilte Einwilligung können Sie jederzeit
                  widerrufen.
                </p>
                <p>
                  Sie können Ihren Browser so einstellen, dass Sie über das
                  Setzen von Cookies informiert werden, Cookies nur im
                  Einzelfall erlauben oder generell ausschließen. Außerdem
                  können Sie das automatische Löschen von Cookies beim
                  Schließen des Browsers aktivieren. Wenn Sie Cookies
                  deaktivieren, kann die Funktionalität dieser Website
                  eingeschränkt sein.
                </p>
                <p>
                  Soweit Cookies von Drittanbietern oder zu Analysezwecken
                  eingesetzt werden, informieren wir Sie in dieser
                  Datenschutzerklärung über die jeweiligen Dienste und holen
                  eine Einwilligung ein, sofern dies gesetzlich erforderlich
                  ist.
                </p>
                <p>
                  Cookiebot ist als Einwilligungs-Management-System
                  eingebunden. Die Cookie-Übersicht am Ende dieser
                  Datenschutzerklärung dokumentiert die Speicherungen, die
                  sich aus den aktuell eingebundenen Funktionen ergeben; sie
                  wird nicht automatisch von Cookiebot erstellt.
                  Für optionale Cookies ist eine Einwilligung erforderlich,
                  soweit dies gesetzlich vorgeschrieben ist.
                </p>

                <Subheading>Server-Log-Dateien</Subheading>
                <p>
                  Der Provider der Seiten erhebt und speichert automatisch
                  Informationen in Server-Log-Dateien, die Ihr Browser
                  übermittelt. Dies sind:
                </p>
                <ul className="list-disc space-y-1 pl-6">
                  <li>Browsertyp und Browserversion</li>
                  <li>verwendetes Betriebssystem</li>
                  <li>Referrer-URL</li>
                  <li>Hostname des zugreifenden Rechners</li>
                  <li>Zeitpunkt der Serveranfrage</li>
                  <li>IP-Adresse</li>
                </ul>
                <p>
                  Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6
                  Abs. 1 lit. f DSGVO. Wir haben ein berechtigtes Interesse an
                  der technisch fehlerfreien Darstellung und der Sicherheit
                  unserer Website. Eine Zusammenführung dieser Daten mit
                  anderen Datenquellen ist nicht beabsichtigt.
                </p>

                <Subheading>Kontaktformular</Subheading>
                <p>
                  Wenn Sie uns über ein Kontakt- oder Rückrufformular eine
                  Anfrage zukommen lassen, verarbeiten wir Ihre Angaben aus dem
                  Formular einschließlich der Kontaktdaten zur Bearbeitung
                  Ihrer Anfrage und für mögliche Anschlussfragen. Dazu können
                  Name, E-Mail-Adresse, Telefonnummer, Unternehmen,
                  Beratungsbereich, gewünschter Rückrufzeitpunkt und Nachricht
                  gehören.
                </p>
                <p>
                  Die Website übermittelt die Anfrage über Resend an die von
                  Ihnen ausgewählte Kontaktadresse. Resend verarbeitet die
                  Nachricht zur Zustellung; anschließend wird sie in den
                  E-Mail-Systemen des Empfängers bearbeitet. Die Website selbst
                  legt keine Kontaktdatenbank mit den Formularnachrichten an.
                  Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre
                  Anfrage mit einem Vertrag oder vorvertraglichen Maßnahmen
                  zusammenhängt. In anderen Fällen beruht die Verarbeitung auf
                  unserem berechtigten Interesse an der effektiven Bearbeitung
                  (Art. 6 Abs. 1 lit. f DSGVO) oder auf Ihrer Einwilligung
                  (Art. 6 Abs. 1 lit. a DSGVO), sofern diese abgefragt wurde.
                </p>

                <Subheading>Anfrage per E-Mail, Telefon oder Telefax</Subheading>
                <p>
                  Wenn Sie uns per E-Mail, Telefon oder Telefax kontaktieren,
                  wird Ihre Anfrage inklusive aller daraus hervorgehenden
                  personenbezogenen Daten (Name, Anfrage) zum Zwecke der
                  Bearbeitung Ihres Anliegens bei uns gespeichert und
                  verarbeitet. Diese Daten geben wir nicht ohne Ihre
                  Einwilligung weiter.
                </p>
                <p>
                  Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art.
                  6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung
                  eines Vertrags zusammenhängt oder zur Durchführung
                  vorvertraglicher Maßnahmen erforderlich ist. In allen
                  übrigen Fällen beruht die Verarbeitung auf unserem
                  berechtigten Interesse an der effektiven Bearbeitung der an
                  uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO) oder
                  auf Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), sofern
                  diese abgefragt wurde; die Einwilligung ist jederzeit
                  widerrufbar.
                </p>
                <p>
                  Die von Ihnen an uns per Kontaktanfragen übersandten Daten
                  verbleiben bei uns, bis Sie uns zur Löschung auffordern,
                  Ihre Einwilligung zur Speicherung widerrufen oder der Zweck
                  für die Datenspeicherung entfällt (z. B. nach
                  abgeschlossener Bearbeitung Ihres Anliegens). Zwingende
                  gesetzliche Bestimmungen – insbesondere gesetzliche
                  Aufbewahrungsfristen – bleiben unberührt.
                </p>
                <Subheading>Webanalyse</Subheading>
                <p>
                  Diese Website verwendet Google Analytics 4 mit der Mess-ID
                  G-CCD0Y5GWMQ zur statistischen Auswertung der Websitenutzung.
                  Dabei können Nutzungsdaten und die in der Cookie-Erklärung
                  aufgeführten Statistik-Cookies verarbeitet werden. Weitere
                  Informationen finden Sie in der{" "}
                  <a
                    href="https://policies.google.com/privacy?hl=de"
                    rel="noreferrer"
                    target="_blank"
                  >
                    Datenschutzerklärung von Google
                  </a>
                  .
                </p>
              </PolicySection>

              <PolicySection id="plugins" title="5. Plugins und Tools">
                <div className="space-y-3 text-[13px] leading-5 text-[#34445b]">
                  <Subheading>Google Fonts (lokales Hosting)</Subheading>
                  <p>
                    Diese Website lädt Google Fonts von Google-Servern, um
                    Schriftarten einheitlich darzustellen. Dabei kann Ihr
                    Browser eine Verbindung zu Google herstellen und technische
                    Verbindungsdaten, einschließlich Ihrer IP-Adresse,
                    übermitteln. Weitere Informationen finden Sie in den{" "}
                    <a
                      href="https://developers.google.com/fonts/faq"
                      className="font-semibold underline underline-offset-2"
                      rel="noreferrer"
                      target="_blank"
                    >
                      https://developers.google.com/fonts/faq
                    </a>{" "}
                    und in der{" "}
                    <a
                      href="https://policies.google.com/privacy?hl=de"
                      className="font-semibold underline underline-offset-2"
                      rel="noreferrer"
                      target="_blank"
                    >
                      https://policies.google.com/privacy?hl=de
                    </a>
                    .
                  </p>

                  <Subheading>Google Translate</Subheading>
                  <p>
                    Google Translate wird geladen, wenn Sie die englische
                    Übersetzung ausdrücklich auswählen. Google kann dabei
                    technische Verbindungsdaten und Cookies verarbeiten. Ihre
                    Spracheinstellung wird zusätzlich im lokalen Browserspeicher
                    abgelegt. Weitere Informationen finden Sie in der{" "}
                    <a
                      href="https://policies.google.com/privacy?hl=de"
                      rel="noreferrer"
                      target="_blank"
                    >
                      Datenschutzerklärung von Google
                    </a>
                    .
                  </p>

                  <Subheading>Bewertungs-Widgets</Subheading>
                  <p>
                    Diese Website bindet Bewertungsinhalte von ProvenExpert und
                    Elfsight ein. Beim Laden der Widgets werden Verbindungen zu
                    den Servern der Anbieter hergestellt. Dabei können
                    technische Verbindungsdaten wie die IP-Adresse übermittelt
                    und anbieterabhängige Cookies oder ähnliche Speicherungen
                    verwendet werden. Weitere Informationen finden Sie in den
                    Datenschutzhinweisen von{" "}
                    <a
                      href="https://www.provenexpert.com/"
                      rel="noreferrer"
                      target="_blank"
                    >
                      ProvenExpert
                    </a>{" "}
                    und{" "}
                    <a
                      href="https://elfsight.com/privacy-policy/"
                      rel="noreferrer"
                      target="_blank"
                    >
                      Elfsight
                    </a>
                    .
                  </p>

                  <Subheading>Supabase</Subheading>
                  <p>
                    Supabase wird für die Verwaltung von Website-Inhalten und
                    die Authentifizierung im geschützten Administrationsbereich
                    verwendet. Dabei können Administrations- und
                    Sitzungsinformationen verarbeitet werden. Weitere
                    Informationen finden Sie in der{" "}
                    <a
                      href="https://supabase.com/privacy"
                      rel="noreferrer"
                      target="_blank"
                    >
                      Datenschutzerklärung von Supabase
                    </a>
                    .
                  </p>

                  <Subheading>Resend</Subheading>
                  <p>
                    Kontaktformular-Nachrichten werden zur Zustellung über Resend
                    verarbeitet. Weitere Informationen finden Sie in der{" "}
                    <a
                      href="https://resend.com/legal/privacy-policy"
                      rel="noreferrer"
                      target="_blank"
                    >
                      Datenschutzerklärung von Resend
                    </a>
                    .
                  </p>

                  <Subheading>
                    Google Analytics, Google Tag Manager und Cookiebot
                  </Subheading>
                  <p>
                    Google Analytics 4 ist in der aktuellen Website-Version
                    eingebunden. Google Tag Manager ist nicht integriert.
                    Cookiebot ist als Einwilligungs-Management-System
                    eingebunden.
                  </p>
                </div>
              </PolicySection>

              <PolicySection id="cookie-erklaerung" title="Cookie-Erklärung">
                <CookieDeclaration />
              </PolicySection>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
