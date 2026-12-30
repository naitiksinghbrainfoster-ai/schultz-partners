export type AdminLanguage = "de" | "en";

export const ADMIN_LANGUAGE_COOKIE = "schultz-admin-language";

const germanTranslations: Record<string, string> = {
  "Website administration": "Website-Verwaltung",
  "Admin page menu": "Admin-Seitenmenü",
  "Admin interface language": "Sprache der Admin-Oberfläche",
  Overview: "Übersicht",
  Home: "Startseite",
  Pages: "Seiten",
  "Website pages": "Website-Seiten",
  "Blog articles": "Blogartikel",
  "E-Book Management": "E-Book-Verwaltung",
  "Media Gallery": "Mediengalerie",
  "Apply the media gallery migrations:": "Wenden Sie diese Mediengalerie-Migrationen an:",
  "Select from gallery": "Aus Galerie wählen",
  "Choose an image": "Bild auswählen",
  Close: "Schließen",
  "Search by filename": "Nach Dateiname suchen",
  "Search articles": "Artikel suchen",
  "Search title, category or URL": "Titel, Kategorie oder URL durchsuchen",
  "No articles match your search or filter.": "Keine Artikel entsprechen der Suche oder dem Filter.",
  "Loading media...": "Medien werden geladen...",
  "Could not load media library.": "Medienbibliothek konnte nicht geladen werden.",
  "No images match.": "Keine passenden Bilder gefunden.",
  SEO: "SEO",
  "Search engine settings": "Suchmaschinen-Einstellungen",
  "Manage page URLs, search visibility, SEO titles, descriptions, and keywords for website pages, blog articles, and job postings.":
    "Seiten-URLs, Suchmaschinen-Sichtbarkeit, SEO-Titel, Beschreibungen und Keywords für Website-Seiten, Blogartikel und Stellenanzeigen verwalten.",
  "Manage SEO titles, descriptions, and keywords for website pages and every blog article.":
    "SEO-Titel, Beschreibungen und Keywords für Website-Seiten und alle Blogartikel verwalten.",
  "Search engine visibility": "Suchmaschinen-Sichtbarkeit",
  "Allow search engines to index": "Suchmaschinen das Indexieren erlauben",
  "Do not index this page": "Diese Seite nicht indexieren",
  "Noindex affects search results only; the page remains public.":
    "Noindex betrifft nur Suchergebnisse; die Seite bleibt öffentlich erreichbar.",
  "Page URL": "Seiten-URL",
  "Save URL": "URL speichern",
  "Old URLs will redirect permanently. The homepage URL stays fixed.":
    "Alte URLs werden dauerhaft weitergeleitet. Die URL der Startseite bleibt unverändert.",
  "Edit this URL in the content editor:": "URL im Inhaltseditor ändern:",
  "Open editor": "Editor öffnen",
  "Website URL saved. Previous URLs redirect automatically.":
    "Website-URL gespeichert. Vorherige URLs werden automatisch weitergeleitet.",
  "Apply the SEO controls migration:": "Wenden Sie diese SEO-Steuerungs-Migration an:",
  "This website page URL cannot be changed.":
    "Die URL dieser Website-Seite kann nicht geändert werden.",
  "Enter a relative URL using lowercase letters, numbers, and hyphens.":
    "Geben Sie eine relative URL mit Kleinbuchstaben, Zahlen und Bindestrichen ein.",
  "That URL is reserved for another part of the website.":
    "Diese URL ist für einen anderen Website-Bereich reserviert.",
  "That URL is already assigned to another website page.":
    "Diese URL ist bereits einer anderen Website-Seite zugeordnet.",
  "SEO title": "SEO-Titel",
  "SEO description": "SEO-Beschreibung",
  "SEO keywords": "SEO-Keywords",
  "Separate keywords with commas": "Keywords durch Kommas trennen",
  "Save SEO settings": "SEO-Einstellungen speichern",
  "Could not load SEO settings:": "SEO-Einstellungen konnten nicht geladen werden:",
  "Apply the SEO metadata migration:": "Wenden Sie diese SEO-Migration an:",
  "Choose a registered website page or blog article.":
    "Wählen Sie eine registrierte Website-Seite oder einen Blogartikel aus.",
  "Choose a registered website page, blog article, or job posting.":
    "Wählen Sie eine registrierte Website-Seite, einen Blogartikel oder eine Stellenanzeige aus.",
  "Could not verify blog article:": "Blogartikel konnte nicht überprüft werden:",
  "The blog article was not found.": "Der Blogartikel wurde nicht gefunden.",
  "Could not verify job posting:": "Stellenanzeige konnte nicht überprüft werden:",
  "The job posting was not found.": "Die Stellenanzeige wurde nicht gefunden.",
  "Enter an SEO title between 1 and 200 characters.":
    "Geben Sie einen SEO-Titel mit 1 bis 200 Zeichen ein.",
  "Enter an SEO description between 1 and 500 characters.":
    "Geben Sie eine SEO-Beschreibung mit 1 bis 500 Zeichen ein.",
  "Each SEO keyword must be 100 characters or fewer.":
    "Jedes SEO-Keyword darf höchstens 100 Zeichen enthalten.",
  "Could not save SEO metadata:": "SEO-Metadaten konnten nicht gespeichert werden:",
  "SEO metadata saved.": "SEO-Metadaten gespeichert.",
  "Could not save SEO metadata.": "SEO-Metadaten konnten nicht gespeichert werden.",
  "No blog articles found.": "Keine Blogartikel gefunden.",
  "No job postings found.": "Keine Stellenanzeigen gefunden.",
  "Job postings": "Stellenanzeigen",
  "Career testimonials": "Karriere-Referenzen",
  "View live website": "Live-Website ansehen",
  "Manage all website pages": "Alle Website-Seiten verwalten",
  "Browse website pages and manage their status.":
    "Website-Seiten durchsuchen und ihren Status verwalten.",
  "Browse website pages, manage their admin publication status, and open each page’s grouped content sections.":
    "Website-Seiten durchsuchen, ihren internen Veröffentlichungsstatus verwalten und die nach Abschnitten gruppierten Inhalte öffnen.",
  "Page status is an internal admin label and does not change public URLs. Blog posts and job postings remain managed in their separate workspaces.":
    "Der Seitenstatus ist eine interne Admin-Kennzeichnung und ändert keine öffentlichen URLs. Blogbeiträge und Stellenanzeigen werden weiterhin separat verwaltet.",
  "Homepage is always published": "Die Startseite bleibt immer veröffentlicht",
  "Page status is an internal admin label and does not change public URLs. Page fields configured in the CMS appear below, grouped by their section heading.":
    "Der Seitenstatus ist eine interne Admin-Kennzeichnung und ändert keine öffentlichen URLs. Unten erscheinen die im CMS angelegten Seitenfelder, gruppiert nach Abschnitt.",
  "Total website pages": "Website-Seiten gesamt",
  "Website page": "Website-Seite",
  "Page status": "Seitenstatus",
  "Filter by status": "Nach Status filtern",
  "All statuses": "Alle Status",
  "Apply filter": "Filter anwenden",
  "No pages match this filter.": "Keine Seiten entsprechen diesem Filter.",
  section: "Abschnitt",
  sections: "Abschnitte",
  "Move to draft": "Als Entwurf speichern",
  "Publish page": "Seite veröffentlichen",
  "Could not load pages:": "Seiten konnten nicht geladen werden:",
  "Could not load page sections:": "Seitenabschnitte konnten nicht geladen werden:",
  "Could not load page status:": "Seitenstatus konnte nicht geladen werden:",
  "Could not load page status summary:":
    "Seitenstatus-Übersicht konnte nicht geladen werden:",
  "A page status record is missing for:": "Der Seitenstatus fehlt für:",
  "Page status record is missing. Apply the site pages migration.":
    "Der Seitenstatus fehlt. Wenden Sie die Seiten-Migration an.",
  "Apply the site pages migration to load this draft’s section fields.":
    "Wenden Sie die Seiten-Migration an, um die Abschnittsfelder dieses Entwurfs zu laden.",
  "Apply the site pages migration:": "Wenden Sie diese Seiten-Migration an:",
  "Browse website pages": "Website-Seiten durchsuchen",
  "View website": "Website ansehen",
  "Sign out": "Abmelden",
  "Admin overview": "Admin-Übersicht",
  "Website page editor": "Website-Seiteneditor",
  "View page": "Seite ansehen",
  field: "Feld",
  fields: "Felder",
  Published: "Veröffentlicht",
  Draft: "Entwurf",
  Scheduled: "Geplant",
  "Content management": "Inhaltsverwaltung",
  "Welcome to your workspace": "Willkommen in Ihrem Arbeitsbereich",
  "Choose a page from the menu to manage its website content, or open the separate blog workspace to manage articles.":
    "Wählen Sie eine Seite aus dem Menü, um deren Website-Inhalte zu verwalten, oder öffnen Sie den Blog-Bereich, um Artikel zu bearbeiten.",
  "Live website pages": "Veröffentlichte Website-Seiten",
  "Published blog articles": "Veröffentlichte Blogartikel",
  "Admin account": "Admin-Konto",
  Active: "Aktiv",
  "Signed in": "Angemeldet",
  "Unable to load articles": "Artikel konnten nicht geladen werden",
  "Editorial workspace": "Redaktionsbereich",
  Editorial: "Redaktion",
  "Create, edit and publish blog articles separately.":
    "Blogartikel separat erstellen, bearbeiten und veröffentlichen.",
  "Manage blog": "Blog verwalten",
  "Careers workspace": "Karrierebereich",
  "Manage multiple published and draft vacancies.":
    "Veröffentlichte und gespeicherte Stellen verwalten.",
  "Manage jobs": "Stellen verwalten",
  "Edit homepage content": "Startseiten-Inhalte bearbeiten",
  "Select a page to edit": "Wählen Sie eine Seite zum Bearbeiten",
  "Create, edit and publish articles independently from website pages.":
    "Artikel unabhängig von den Website-Seiten erstellen, bearbeiten und veröffentlichen.",
  "Managed independently from standard website content.":
    "Unabhängig von den regulären Website-Inhalten verwaltet.",
  article: "Artikel",
  articles: "Artikel",
  "Create a new article": "Neuen Artikel erstellen",
  "Add a title, article content, cover image and publication details":
    "Titel, Artikelinhalt, Titelbild und Veröffentlichungsdetails hinzufügen",
  "Could not load blog articles:": "Blogartikel konnten nicht geladen werden:",
  "Article title": "Artikeltitel",
  "URL slug": "URL-Kurzname",
  "Article URL": "Artikel-URL",
  "Edit this URL and save the article to apply the change.":
    "Bearbeiten Sie diese URL und speichern Sie den Artikel, um die Änderung zu übernehmen.",
  "Article address:": "Artikeladresse:",
  "Generated from the title; you can edit it.":
    "Wird aus dem Titel erstellt und kann bearbeitet werden.",
  "Category (optional)": "Kategorie (optional)",
  "Publication date": "Veröffentlichungsdatum",
  "Publication status": "Veröffentlichungsstatus",
  "Publish now": "Jetzt veröffentlichen",
  "Schedule for a future date": "Für ein späteres Datum planen",
  "Scheduled articles go live at 00:00 Europe/Berlin on the selected date.":
    "Geplante Artikel werden am ausgewählten Datum um 00:00 Uhr (Europe/Berlin) veröffentlicht.",
  "Short description": "Kurzbeschreibung",
  "Article content": "Artikelinhalt",
  "Cover image URL": "URL des Titelbilds",
  "Upload cover image (optional, max 10 MB)": "Titelbild hochladen (optional, max. 10 MB)",
  "Cover image alt text": "Alternativtext des Titelbilds",
  "Sort order": "Sortierung",
  "Saving...": "Wird gespeichert...",
  "Save article": "Artikel speichern",
  "Add article": "Artikel hinzufügen",
  Preview: "Vorschau",
  "Deleting...": "Wird gelöscht...",
  Delete: "Löschen",
  Careers: "Karriere",
  "Published vacancies are public; unpublished posts stay saved here for later use.":
    "Veröffentlichte Stellen sind öffentlich sichtbar. Nicht veröffentlichte Stellen bleiben hier gespeichert.",
  job: "Stelle",
  jobs: "Stellen",
  "Create a new job posting": "Neue Stellenanzeige erstellen",
  "Add a title, description, image, and publication status":
    "Titel, Beschreibung, Bild und Veröffentlichungsstatus hinzufügen",
  "Could not load job postings:": "Stellenanzeigen konnten nicht geladen werden:",
  "Saved for later": "Für später gespeichert",
  "Manage job postings": "Stellenanzeigen verwalten",
  "Published vacancies appear on the website. Unpublished roles remain saved here so they can be reactivated later.":
    "Veröffentlichte Stellen erscheinen auf der Website. Nicht veröffentlichte Stellen bleiben hier gespeichert und können später wieder aktiviert werden.",
  "Job title": "Stellentitel",
  "Job description": "Stellenbeschreibung",
  "Paste from Word to keep headings, paragraphs, lists, and basic formatting.":
    "Fügen Sie Inhalte aus Word ein, um Überschriften, Absätze, Listen und grundlegende Formatierungen zu übernehmen.",
  "Work location (city or region)": "Arbeitsort (Stadt oder Region)",
  "Postal code": "Postleitzahl",
  "State / region": "Bundesland / Region",
  "Country code": "Ländercode",
  "Direct application URL": "Direkte Bewerbungs-URL",
  "Employment type": "Beschäftigungsart",
  "Not specified": "Nicht angegeben",
  "Full-time": "Vollzeit",
  "Part-time": "Teilzeit",
  Contractor: "Freie Mitarbeit",
  Temporary: "Befristet",
  Intern: "Praktikum",
  Volunteer: "Ehrenamt",
  "Per diem": "Tagesbasis",
  Other: "Sonstiges",
  "Original publication date": "Ursprüngliches Veröffentlichungsdatum",
  "Application deadline (optional)": "Bewerbungsfrist (optional)",
  "Google for Jobs markup is added only when the work location, country, and original publication date are provided.":
    "Google-for-Jobs-Auszeichnungen werden nur ergänzt, wenn Arbeitsort, Land und ursprüngliches Veröffentlichungsdatum angegeben sind.",
  "Image URL or site image path": "Bild-URL oder Website-Bildpfad",
  "Upload image (optional, max 10 MB)": "Bild hochladen (optional, max. 10 MB)",
  "Published on the website": "Auf der Website veröffentlicht",
  "Uncheck to keep this role saved in admin without showing it publicly.":
    "Deaktivieren, um die Stelle im Admin zu speichern, ohne sie öffentlich anzuzeigen.",
  "Save job post": "Stellenanzeige speichern",
  "Add job post": "Stellenanzeige hinzufügen",
  Testimonials: "Referenzen",
  "Published testimonials appear in the Karriereberatung carousel.":
    "Veröffentlichte Referenzen erscheinen im Karriereberatungs-Karussell.",
  "Add a testimonial": "Referenz hinzufügen",
  "Add a quote and choose whether it appears on the website.":
    "Zitat hinzufügen und festlegen, ob es auf der Website angezeigt wird.",
  Testimonial: "Referenz",
  Attribution: "Name / Quelle",
  "Service label (optional)": "Leistungsbezeichnung (optional)",
  "Save testimonial": "Referenz speichern",
  "Add testimonial": "Referenz hinzufügen",
  "Page path": "Seitenpfad",
  "Editor label": "Editor-Bezeichnung",
  "Content key": "Inhaltsschlüssel",
  "Content type": "Inhaltstyp",
  Text: "Text",
  Image: "Bild",
  URL: "URL",
  "Content value": "Inhaltswert",
  Value: "Wert",
  "Text, image URL, or link": "Text, Bild-URL oder Link",
  "Section heading": "Abschnittsüberschrift",
  "Hero / Personalberatung / Zahlen": "Kopfbereich / Personalberatung / Kennzahlen",
  "Homepage headline": "Startseiten-Überschrift",
  "article-url": "artikel-url",
  "job-title": "stellenname",
  "/img/example.png or https://...": "/img/beispiel.png oder https://...",
  Order: "Reihenfolge",
  "Preview current value": "Aktuellen Wert ansehen",
  "Save hero section": "Hero-Bereich speichern",
  "Save changes": "Änderungen speichern",
  "Add content": "Inhalt hinzufügen",
  "Add a field to": "Feld hinzufügen zu",
  "The page path is preselected. Use a unique content key such as":
    "Der Seitenpfad ist vorausgewählt. Verwenden Sie einen eindeutigen Inhaltsschlüssel, zum Beispiel",
  "Existing fields": "Vorhandene Felder",
  "Edit, publish, reorder or remove this page’s content fields.":
    "Seiteninhalte bearbeiten, veröffentlichen, sortieren oder entfernen.",
  "No fields configured for this page yet": "Für diese Seite sind noch keine Felder eingerichtet",
  "Add a content field above to get started.":
    "Fügen Sie oben ein Inhaltsfeld hinzu, um zu beginnen.",
  "This page keeps its existing website design. CMS values replace text or media only when the page section is connected to that content key.":
    "Diese Seite behält ihr bestehendes Website-Design. CMS-Werte ersetzen Texte oder Medien nur, wenn der Seitenabschnitt mit diesem Inhaltsschlüssel verknüpft ist.",
  "Administrator sign in": "Administrator-Anmeldung",
  "Welcome back": "Willkommen zurück",
  "Use your authorized account to access the website workspace.":
    "Melden Sie sich mit Ihrem autorisierten Konto an, um den Website-Bereich zu öffnen.",
  "Email address": "E-Mail-Adresse",
  Password: "Passwort",
  "Signing in...": "Anmeldung läuft...",
  "Sign in securely": "Sicher anmelden",
  "Back to website": "Zurück zur Website",
  "Access restricted to authorized administrators":
    "Zugriff nur für autorisierte Administratoren",
  "Content management workspace": "Bereich zur Inhaltsverwaltung",
  "A considered space for your digital presence.":
    "Ein durchdachter Bereich für Ihren digitalen Auftritt.",
  "Sign in to manage your website content, publish articles, and keep your brand experience up to date.":
    "Melden Sie sich an, um Website-Inhalte zu verwalten, Artikel zu veröffentlichen und Ihren Markenauftritt aktuell zu halten.",
  "Secure administrator access": "Sicherer Administratorzugang",
  "Loading admin page": "Admin-Seite wird geladen",
  "Rich text formatting": "Rich-Text-Formatierung",
  "Heading 1": "Überschrift 1",
  "Heading 2": "Überschrift 2",
  "Heading 3": "Überschrift 3",
  Paragraph: "Absatz",
  Bold: "Fett",
  Italic: "Kursiv",
  "Bullet list": "Aufzählung",
  "Numbered list": "Nummerierte Liste",
  "Table": "Tabelle",
  Link: "Link",
  "Align left": "Linksbündig",
  "Align center": "Zentriert",
  "Align right": "Rechtsbündig",
  Justify: "Blocksatz",
  "Enter link URL": "Link-URL eingeben",
  "Enter a valid http, https, mailto, tel, or relative link.":
    "Geben Sie eine gültige http-, https-, mailto-, tel- oder relative URL ein.",
  Homepage: "Startseite",
  Company: "Unternehmen",
  "Management consulting": "Unternehmensberatung",
  "HR consulting": "Personalberatung",
  "All services": "Alle Bereiche",
  "Strategy consulting & implementation": "Strategieberatung & operative Umsetzung",
  "Restructuring consulting": "Restrukturierungsberatung",
  "Post-merger integration framework": "Post-Merger-Integration-Phasenmodell",
  "Reward matrix": "Belohnungsmatrix",
  "Career consulting / coaching": "Karriereberatung / Coaching",
  References: "Referenzen",
  Contact: "Kontakt",
  "Admin setup required": "Admin-Einrichtung erforderlich",
  Set: "Legen Sie",
  and: "und",
  "in the Supabase SQL Editor.": "im Supabase SQL Editor fest.",
  "Could not load content summary:": "Inhaltsübersicht konnte nicht geladen werden:",
  "Could not load page content:": "Seiteninhalte konnten nicht geladen werden:",
  "Could not load blog summary:": "Blog-Übersicht konnte nicht geladen werden:",
  "Could not load job posting summary:": "Stellenübersicht konnte nicht geladen werden:",
  "Could not load testimonials:": "Referenzen konnten nicht geladen werden:",
  "Manage career testimonials": "Karriere-Referenzen verwalten",
  "Add, edit, publish, or remove testimonials shown on the Karriereberatung page.":
    "Referenzen auf der Karriereberatungs-Seite hinzufügen, bearbeiten, veröffentlichen oder entfernen.",
  "Homepage content is grouped by visible sections. You can edit text, images, labels, and links; unchanged fields keep their current values.":
    "Die Startseiten-Inhalte sind nach sichtbaren Bereichen gruppiert. Texte, Bilder, Beschriftungen und Links lassen sich bearbeiten; ohne Änderung bleiben die bisherigen Inhalte erhalten.",
  "The testimonial ID is invalid.": "Die Referenz-ID ist ungültig.",
  "Testimonial saved.": "Referenz gespeichert.",
  "Testimonial deleted.": "Referenz gelöscht.",
  "Enter your email address and password.":
    "Geben Sie Ihre E-Mail-Adresse und Ihr Passwort ein.",
  "Sign-in failed. Check your credentials and try again.":
    "Anmeldung fehlgeschlagen. Prüfen Sie Ihre Zugangsdaten und versuchen Sie es erneut.",
  "Could not verify this account. Please try again.":
    "Das Konto konnte nicht verifiziert werden. Bitte versuchen Sie es erneut.",
  "Your session has expired. Sign in again.":
    "Ihre Sitzung ist abgelaufen. Bitte melden Sie sich erneut an.",
  "This account is not authorized to manage site content.":
    "Dieses Konto ist nicht zur Verwaltung der Website-Inhalte berechtigt.",
  "This account has not been granted admin access.":
    "Dieses Konto hat keinen Admin-Zugriff.",
  "Page path must start with / and cannot include a query or hash.":
    "Der Seitenpfad muss mit / beginnen und darf keine Abfrage oder keinen Anker enthalten.",
  "The page ID is invalid.": "Die Seiten-ID ist ungültig.",
  "Choose a valid page publication status.":
    "Wählen Sie einen gültigen Veröffentlichungsstatus für die Seite.",
  "Could not update page status:": "Seitenstatus konnte nicht aktualisiert werden:",
  "The page status record is missing. Apply the site pages migration and try again.":
    "Der Seitenstatus fehlt. Wenden Sie die Seiten-Migration an und versuchen Sie es erneut.",
  "Add a section heading, content key, and field label.":
    "Geben Sie eine Abschnittsüberschrift, einen Inhaltsschlüssel und eine Feldbezeichnung ein.",
  "Choose a supported content type.": "Wählen Sie einen unterstützten Inhaltstyp.",
  "Sort order must be a non-negative whole number.":
    "Die Sortierung muss eine nicht negative ganze Zahl sein.",
  "Use a JPG, PNG, WebP, or GIF image.": "Verwenden Sie ein JPG-, PNG-, WebP- oder GIF-Bild.",
  "Images must be 10 MB or smaller.": "Bilder dürfen höchstens 10 MB groß sein.",
  "Enter a value or upload an image.": "Geben Sie einen Wert ein oder laden Sie ein Bild hoch.",
  "Content saved.": "Inhalt gespeichert.",
  "Use a lowercase URL slug with letters, numbers, and hyphens.":
    "Verwenden Sie einen URL-Kurznamen mit Kleinbuchstaben, Zahlen und Bindestrichen.",
  "Add both a job title and a job description.":
    "Geben Sie sowohl einen Stellentitel als auch eine Stellenbeschreibung ein.",
  "Use a site image path or a valid http/https image URL.":
    "Verwenden Sie einen Website-Bildpfad oder eine gültige http/https-Bild-URL.",
  "Enter a valid original publication date.":
    "Geben Sie ein gültiges ursprüngliches Veröffentlichungsdatum ein.",
  "Enter a valid application deadline.": "Geben Sie eine gültige Bewerbungsfrist ein.",
  "Enter a valid http/https application URL.":
    "Geben Sie eine gültige http/https-Bewerbungs-URL ein.",
  "The application deadline must be later than the publication date.":
    "Die Bewerbungsfrist muss nach dem Veröffentlichungsdatum liegen.",
  "Enter a two-letter country code, such as DE.":
    "Geben Sie einen zweistelligen Ländercode ein, zum Beispiel DE.",
  "Choose a valid employment type.": "Wählen Sie eine gültige Beschäftigungsart.",
  "Job post saved.": "Stellenanzeige gespeichert.",
  "A job post ID is required.": "Eine Stellenanzeigen-ID ist erforderlich.",
  "The job post was not found or could not be saved.":
    "Die Stellenanzeige wurde nicht gefunden oder konnte nicht gespeichert werden.",
  "Job post was not found or could not be deleted.":
    "Die Stellenanzeige wurde nicht gefunden oder konnte nicht gelöscht werden.",
  "Job post deleted.": "Stellenanzeige gelöscht.",
  "Add a title.": "Geben Sie einen Titel ein.",
  "Choose a valid publication date.": "Wählen Sie ein gültiges Veröffentlichungsdatum.",
  "Publication date and time": "Veröffentlichungsdatum und Uhrzeit",
  "Scheduled articles go live at the selected time in Europe/Berlin.":
    "Geplante Artikel werden zur ausgewählten Uhrzeit in Europe/Berlin veröffentlicht.",
  "Choose a valid publication date and time.":
    "Wählen Sie ein gültiges Veröffentlichungsdatum und eine gültige Uhrzeit.",
  "Choose the current time or an earlier time to publish now.":
    "Wählen Sie die aktuelle Uhrzeit oder eine frühere Uhrzeit, um sofort zu veröffentlichen.",
  "Choose a future date and time to schedule this article.":
    "Wählen Sie ein zukünftiges Datum und eine zukünftige Uhrzeit, um den Artikel einzuplanen.",
  "Choose a valid publication status.": "Wählen Sie einen gültigen Veröffentlichungsstatus.",
  "Choose today or an earlier date to publish now.":
    "Wählen Sie das heutige oder ein früheres Datum, um sofort zu veröffentlichen.",
  "Choose a future date to schedule this article.":
    "Wählen Sie ein zukünftiges Datum, um den Artikel einzuplanen.",
  "Blog post saved.": "Blogartikel gespeichert.",
  "A blog post ID is required.": "Eine Blogartikel-ID ist erforderlich.",
  "Blog post was not found or could not be deleted.":
    "Der Blogartikel wurde nicht gefunden oder konnte nicht gelöscht werden.",
  "Blog post deleted.": "Blogartikel gelöscht.",
  "Enter a testimonial of 1–5,000 characters.":
    "Geben Sie eine Referenz mit 1 bis 5.000 Zeichen ein.",
  "Enter an attribution of 1–250 characters.":
    "Geben Sie einen Namen oder eine Quelle mit 1 bis 250 Zeichen ein.",
  "The service label must be 250 characters or fewer.":
    "Die Leistungsbezeichnung darf höchstens 250 Zeichen enthalten.",
  "Sort order must be a whole number greater than or equal to 0.":
    "Die Sortierung muss eine ganze Zahl größer oder gleich 0 sein.",
  "The testimonial was not found or could not be saved.":
    "Die Referenz wurde nicht gefunden oder konnte nicht gespeichert werden.",
  "The testimonial was not found or could not be deleted.":
    "Die Referenz wurde nicht gefunden oder konnte nicht gelöscht werden.",
};

const germanPrefixes: Array<[string, string]> = [
  ["Could not load website URLs:", "Website-URLs konnten nicht geladen werden:"],
  ["Could not save website URL:", "Website-URL konnte nicht gespeichert werden:"],
  ["Image upload failed:", "Bild-Upload fehlgeschlagen:"],
  ["Could not save content:", "Inhalt konnte nicht gespeichert werden:"],
  ["Could not save job post:", "Stellenanzeige konnte nicht gespeichert werden:"],
  ["Could not delete job post:", "Stellenanzeige konnte nicht gelöscht werden:"],
  ["Could not save blog post:", "Blogartikel konnte nicht gespeichert werden:"],
  ["Could not delete blog post:", "Blogartikel konnte nicht gelöscht werden:"],
  ["Could not save testimonial:", "Referenz konnte nicht gespeichert werden:"],
  ["Could not delete testimonial:", "Referenz konnte nicht gelöscht werden:"],
];

const englishTranslations: Record<string, string> = {
  Startseite: "Homepage",
  Seiten: "Pages",
  Unternehmen: "Company",
  Unternehmensberatung: "Management consulting",
  Personalberatung: "HR consulting",
  "Alle Bereiche": "All services",
  "Strategieberatung & operative Umsetzung":
    "Strategy consulting & implementation",
  Restrukturierungsberatung: "Restructuring consulting",
  "Post Merger Integration": "Post-merger integration",
  "Post Merger Integration Phasenmodell":
    "Post-merger integration framework",
  Philosophie: "Our philosophy",
  Referenzen: "References",
  "Senior Partner": "Senior partners",
  Kontakt: "Contact",
  Headhunter: "Executive recruiter",
  "Headhunter Hamburg": "Executive recruiter Hamburg",
  "Headhunter Bremen": "Executive recruiter Bremen",
  "Karriereberatung / Coaching": "Career consulting / coaching",
  Belohnungsmatrix: "Reward matrix",
  "Blogbeiträge": "Blog articles",
  Datenschutz: "Privacy policy",
  Impressum: "Legal notice",
  "Berufliche Neuorientierung": "Career change",
  "Bewerbungsberatung & Bewerbungstraining":
    "Application consulting & training",
  "Interview-Training": "Interview training",
  "Karriereberatung und Neuorientierung":
    "Career consulting and career change",
  "Karrierecoaching on the Job": "On-the-job career coaching",
  "Blog-Übersicht": "Blog overview",
  "Stellenanzeigen-Übersicht": "Job listings overview",
  Bewerbungsformular: "Application form",
  "Interimmanagement – Ausgewählte Projekte":
    "Interim management – Selected projects",
  "KI-Beratung für kaufmännische Bereiche":
    "AI consulting for commercial departments",
};

export function translateAdminText(
  language: AdminLanguage,
  text: string,
): string {
  if (language === "de") {
    const translation = germanTranslations[text];
    if (translation) {
      return translation;
    }

    const prefix = germanPrefixes.find(([english]) => text.startsWith(english));
    return prefix ? `${prefix[1]}${text.slice(prefix[0].length)}` : text;
  }

  return englishTranslations[text] ?? text;
}
