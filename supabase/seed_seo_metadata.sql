-- SEO metadata seed from the project catalog (58 records).
-- Safe to rerun: existing rows are updated by page_path.
-- Paste into Supabase SQL Editor and run.

insert into public.site_seo_metadata
  (page_path, title, description, keywords, robots_index)
select page_path, title, description, keywords, robots_index
from jsonb_to_recordset($seo$
[
  {
    "page_path": "/",
    "title": "Personalberatung, Headhunting, Unternehmensberatung",
    "description": "Wir sind eine Personalberatung, Unternehmensberatung, Headhunting und Karriereberatung. Ihr langfristiger Erfolg ist unser Ziel.",
    "keywords": [
      "Schultz & Partner",
      "Unternehmensberatung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/kontakt",
    "title": "Kontakt │ Unternehmens- & Personalberatung Hamburg",
    "description": "Kontaktieren Sie Schultz & Partner in Hamburg oder Bremen für Unternehmensberatung, Personalberatung, Headhunting, Restrukturierung und Karriereberatung.",
    "keywords": [
      "Kontakt Schultz & Partner",
      "Unternehmensberatung Hamburg",
      "Personalberatung Bremen",
      "Kontakt Unternehmensberatung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung",
    "title": "Personalberater Hamburg │ Headhunter & Personalvermittlung",
    "description": "Schultz & Partner ist Ihr Personalberater in Hamburg für Headhunting, Personalvermittlung, Recruiting und Outplacement. Individuelle Lösungen für Unternehmen.",
    "keywords": [
      "Outplacement Hamburg",
      "Recruiting Spezialisten Hamburg",
      "Personalvermittlung Headhunter",
      "Personalberater Hamburg",
      "Executive Search Hamburg"
    ],
    "robots_index": true
  },
  {
    "page_path": "/unternehmensberatung",
    "title": "Carve Out Strategie │ Unternehmensberatung │ Schultz & Partner",
    "description": "Schultz & Partner unterstützt Unternehmen bei der Entwicklung und Umsetzung von Carve Out Strategien sowie bei M&A, Restrukturierung und Post Merger Integration.",
    "keywords": [
      "Carve Out Strategie",
      "Carve Out Beratung",
      "Carve Out M&A",
      "strategische Unternehmensberatung",
      "M&A Beratung Hamburg",
      "Post Merger Integration",
      "Restrukturierungsberatung Hamburg"
    ],
    "robots_index": true
  },
  {
    "page_path": "/referenzen",
    "title": "Referenzen │ Unternehmens- & Personalberatung │ Schultz & Partner",
    "description": "Erfolgreiche Projekte und Referenzen von Schultz & Partner aus Unternehmensberatung, Personalberatung, Headhunting und Strategieberatung.",
    "keywords": [
      "Referenzen Schultz & Partner",
      "Unternehmensberatung Referenzen",
      "Personalberatung Referenzen",
      "Strategieberatung Referenzen",
      "Executive Search Referenzen"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/headhunter",
    "title": "Ihr Headhunter für Führungskräfte in Hamburg und Bremen",
    "description": "Schultz & Partner Headhunter sind die Experten für die Besetzung von Führungspositionen in Hamburg und Bremen. Jetzt effektiv die perfekten Kandidaten finden.",
    "keywords": [
      "Headhunter Führungskräfte Hamburg",
      "Personalberatung Hamburg",
      "Headhunter Hamburg",
      "Executive Search Hamburg"
    ],
    "robots_index": true
  },
  {
    "page_path": "/kontakt/impressum",
    "title": "Impressum - Unternehmensberatung & Personalberatung",
    "description": "Impressum der Schultz & Partner Unternehmensberatung & Personalberatung, Headhunting, Karriereberatung, Executive Search. Büros in Hamburg und Bremen",
    "keywords": [
      "Schultz Partner Kontakt",
      "Schultz Partner Impressum",
      "Beratungsunternehmen Deutschland",
      "Unternehmensberatung Norddeutschland"
    ],
    "robots_index": true
  },
  {
    "page_path": "/kontakt/datenschutz",
    "title": "Datenschutz - Unternehmensberatung & Personalberatung",
    "description": "Datenschutz der Schultz & Partner Unternehmensberatung & Personalberatung, Headhunting, Karriereberatung, Executive Search. Büros in Hamburg und Bremen",
    "keywords": [
      "Datenschutz auf Websites",
      "Cookie-Richtlinie",
      "Cookie-Verwaltung",
      "SSL-Verschlüsselung",
      "Datenschutzrechte",
      "Auskunftsrecht DSGVO"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/karriereberatung",
    "title": "Karriereberatung Hamburg & Bremen │ Schultz & Partner",
    "description": "Professionelle Karriereberatung in Hamburg und Bremen. Schultz & Partner unterstützt Fach- und Führungskräfte mit Karrierecoaching, Outplacement und beruflicher Neuorientierung.",
    "keywords": [
      "Karriereberatung Hamburg",
      "Karrierecoach Hamburg",
      "Outplacement Bremen",
      "Outplacement-Beratung Hamburg",
      "berufliche Neuorientierung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/senior-partner",
    "title": "Schultz & Partner Senior Partner Personalberatung",
    "description": "Jörg Schultz Headhunter und Unternehmensberater, Sabine Schultz Headhunter und Personalberatung. Senior Partner mit über 20 jähriger Erfahrung",
    "keywords": [
      "Jörg Schultz",
      "Unternehmensberatung Hamburg",
      "Personalberatung Hamburg",
      "Unternehmensberatung Bremen"
    ],
    "robots_index": true
  },
  {
    "page_path": "/unternehmensberatung/restrukturierungsberatung",
    "title": "Beratung Restrukturierung │ Restrukturierungsberatung",
    "description": "Professionelle Beratung bei Restrukturierung, Sanierung und Neuausrichtung. Schultz & Partner entwickelt individuelle Lösungen und begleitet die Umsetzung.",
    "keywords": [
      "Beratung Restrukturierung",
      "Restrukturierungsberatung",
      "Restrukturierungsberatung Hamburg",
      "Sanierungsberatung",
      "Change Management"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/hr-management",
    "title": "Personalberatung und HR-Management Beratung Experten",
    "description": "Interim Management Ressourcen für Human Resource Projekte, HR-Management Projekte wie Mitarbeiterbefragungen, Einführung von HR-Tools und HR-IT-Systemen.",
    "keywords": [
      "Interim Management Bremen",
      "HR-Management Hamburg",
      "Personalberatung",
      "Mitarbeiterbefragung",
      "HR-Tools"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog",
    "title": "Blog │ Unternehmensberatung, Personalberatung & Headhunting",
    "description": "Aktuelle Fachbeiträge von Schultz & Partner zu Unternehmensberatung, Personalberatung, Headhunting, Recruiting,",
    "keywords": [
      "Unternehmensberatung Blog",
      "Personalberatung Blog",
      "Headhunting Blog",
      "Recruiting",
      "Restrukturierung",
      "Karriereberatung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/executive-search",
    "title": "Executive Search │ Führungskräfte & Headhunting │ Schultz & Partner",
    "description": "Executive Search für die gezielte Besetzung von Führungspositionen: Schultz & Partner unterstützt Unternehmen bei der Suche und Auswahl qualifizierter Führungskräfte.",
    "keywords": [
      "Executive Search",
      "Executive Search Hamburg",
      "Führungskräfte Recruiting",
      "Direktansprache Führungskräfte",
      "Top Management Recruiting"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen",
    "title": "Stellenanzeigen │ Aktuelle Stellenangebote │ Schultz & Partner",
    "description": "Aktuelle Stellenanzeigen und Stellenangebote von Schultz & Partner. Entdecken Sie attraktive Karrierechancen und bewerben Sie sich direkt auf passende Positionen.",
    "keywords": [
      "Stellenanzeigen",
      "Stellenangebote",
      "Jobs Hamburg",
      "Jobs Bremen",
      "Karrierechancen Hamburg"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/wirtschaftspruefer-mwd",
    "title": "Detail - Schultz Unternehmensberatung & Personalberatung",
    "description": "Eine renommierte Wirtschaftsprüfungs- und Steuerberatungsgesellschaft im Großraum Bremen sucht zum nächstmöglichen Zeitpunkt eine/n erfahrene/n Wirtschaftsprüfer/in mit der Aussicht auf Partnerschaft.",
    "keywords": [
      "Wirtschaftsprüfer m/w/d",
      "Stellenangebot Wirtschaftsprüfer",
      "Job Wirtschaftsprüfer",
      "Wirtschaftsprüfer gesucht",
      "Karriere als Wirtschaftsprüfer",
      "offene Stelle Wirtschaftsprüfer",
      "Wirtschaftsprüfer Stellenanzeige",
      "Wirtschaftsprüfung",
      "Jahresabschlussprüfung",
      "Abschlussprüfung",
      "Wirtschaftsprüfer Examen",
      "Wirtschaftsprüfer Berufserfahrung",
      "Prüfungsleitung",
      "Wirtschaftsprüfungsgesellschaft",
      "Finanzprüfung",
      "Rechnungslegung",
      "Bilanzierung",
      "Steuerrecht",
      "Fachkräfte gesucht",
      "Führungsposition Wirtschaftsprüfung",
      "Jobs Hamburg",
      "Jobs Bremen",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/wirtschaftspruefer",
    "title": "Wirtschaftsprüfer gesucht? Steuerberater mit Prüfungserfahrung",
    "description": "Schultz & Partner sucht erfahrene Wirtschaftsprüfer und Steuerberater mit Prüfungserfahrung im Großraum Hannover und Bremen. Jetzt berufliche Chance entdecken!",
    "keywords": [
      "Wirtschaftsprüfer gesucht",
      "Steuerberater mit Prüfungserfahrung",
      "Wirtschaftsprüfer Stellenangebot"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/hse-manager",
    "title": "HSE Manager (m/w/d) – Health, Safety & Environment",
    "description": "Sie sind erfahrener HSE Manager (m/w/d)? Übernehmen Sie die Leitung von Health, Safety & Environment in einem international erfolgreichen Unternehmen in Hamburg. Jetzt bewerben!",
    "keywords": [
      "HSE Manager",
      "HSE Manager Jobs",
      "HSE Stellenangebote",
      "Health Safety Environment",
      "HSE Leitung",
      "HSE Management",
      "Umweltmanagement",
      "Arbeitssicherheit",
      "Sicherheitsmanagement",
      "Environmental Health and Safety",
      "EHS Manager",
      "ISO 14001",
      "ISO 45001",
      "ISO 50001",
      "HSE Führungskraft",
      "HSE Job Hamburg"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/assistent-der-geschaeftsfuehrung",
    "title": "Assistent der Geschäftsführung (m/w/d) – Stellenangebot",
    "description": "Sie suchen eine neue berufliche Herausforderung als Assistent der Geschäftsführung (m/w/d)? Entdecken Sie eine spannende Karrieremöglichkeit und bewerben Sie sich jetzt über Schultz & Partner.",
    "keywords": [
      "Assistent der Geschäftsführung",
      "Assistenz der Geschäftsführung",
      "Geschäftsführer Assistenz",
      "Assistenz Geschäftsleitung",
      "Executive Assistant",
      "Management Assistant",
      "Assistenz der Geschäftsleitung Jobs",
      "Assistent der Geschäftsführung Stellenangebote",
      "Assistenz Job",
      "Management Assistenz",
      "Sekretariat Geschäftsführung",
      "Executive Assistant Jobs",
      "Assistenz Führungskräfte"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/bauzeichner-mwd",
    "title": "Detail - Schultz Unternehmensberatung & Personalberatung",
    "description": "Kommen Sie in das Team der Jennrich Ingenieursgesellschaft in Neumünster. Interessante Projekte, Kollegialität und eine interessante Vergütung warten auf Sie!",
    "keywords": [
      "Bauzeichner m/w/d",
      "Stellenangebot Bauzeichner",
      "Job Bauzeichner",
      "Bauzeichner gesucht",
      "Karriere als Bauzeichner",
      "offene Stelle Bauzeichner",
      "Bauzeichner Stellenanzeige",
      "Bauzeichner Hochbau",
      "Bauzeichner Tiefbau",
      "technische Zeichnungen",
      "Bauplanung",
      "Baukonstruktion",
      "CAD Zeichner",
      "CAD Planung",
      "AutoCAD",
      "Bauzeichnungen erstellen",
      "Bauprojekte",
      "Bauwesen",
      "Bautechnik",
      "technische Fachkräfte",
      "Fachkräfte gesucht",
      "Jobs Hamburg",
      "Jobs Bremen",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/bauingenieur-mwd",
    "title": "Detail - Schultz Unternehmensberatung & Personalberatung",
    "description": "Eine interessante Aufgabe als Bauingenieur, in einem motivierten und erfahrenen Team, das Wert auf Kollegialität und Work-Life Balance legt erwartet Sie!",
    "keywords": [
      "Bauingenieur m/w/d",
      "Stellenangebot Bauingenieur",
      "Job Bauingenieur",
      "Bauingenieur gesucht",
      "Karriere als Bauingenieur",
      "offene Stelle Bauingenieur",
      "Bauingenieur Stellenanzeige",
      "Bauingenieurwesen",
      "Bauplanung",
      "Bauprojektmanagement",
      "Bauleitung",
      "Projektsteuerung",
      "Hochbau",
      "Tiefbau",
      "Tragwerksplanung",
      "Statik",
      "Baukonstruktion",
      "technische Gebäudeplanung",
      "Bauprojekte",
      "Bauwesen",
      "Bauingenieur Berufserfahrung",
      "technische Fachkräfte",
      "Jobs Hamburg",
      "Jobs Bremen",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/detail/leiter-leiterin-personalmanagement-mwd",
    "title": "Detail - Schultz Unternehmensberatung & Personalberatung",
    "description": "Wir suchen eine Personalleitung für den Landesverband Westfalen-Lippe des Deutschen Jugendherbergswerkes mit insgesamt 500 Mitarbeitenden in Hagen und den Jugendherbergen. Diese interessante strategische wie operative Rolle bietet viel Gestaltungs- und Entscheidungsspielraum in einem modernen Leitungsteam.",
    "keywords": [
      "Leiter Personalmanagement m/w/d",
      "Leiterin Personalmanagement m/w/d",
      "Stellenangebot Personalmanagement",
      "Leitung Personalmanagement",
      "Personalleiter gesucht",
      "Personalleiterin gesucht",
      "HR-Leitung",
      "HR Manager",
      "Personalmanagement",
      "Personalstrategie",
      "Personalplanung",
      "Personalentwicklung",
      "Personalführung",
      "Mitarbeiterführung",
      "Recruiting",
      "Personalbeschaffung",
      "Talentmanagement",
      "Arbeitsrecht",
      "HR-Prozesse",
      "strategisches Personalmanagement",
      "Führungskräfteposition",
      "Karriere im Personalwesen",
      "Jobs Hamburg",
      "Jobs Bremen",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/senior-java-entwickler-mwd",
    "title": "Detail - Schultz Unternehmensberatung & Personalberatung",
    "description": "Senior Java Entwickler für erfolgreiche Softwarefirma in Achim gesucht. Gesundes Unternehmen, sehr gute Teamatmosphäre und ein interessantes Jobangebot in Hybrid-Arbeit! Bewerben Sie sich jetzt!",
    "keywords": [
      "Senior Java Entwickler m/w/d",
      "Stellenangebot Java Entwickler",
      "Senior Java Developer",
      "Java Entwickler gesucht",
      "Java Programmierer",
      "Java Softwareentwickler",
      "Softwareentwickler Java",
      "Java Entwicklung",
      "Backend Entwicklung",
      "Softwareentwicklung",
      "objektorientierte Programmierung",
      "Java Programmierung",
      "Spring Framework",
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "Softwarearchitektur",
      "Datenbankentwicklung",
      "agile Softwareentwicklung",
      "IT Stellenangebote",
      "IT Fachkräfte",
      "Karriere als Java Entwickler",
      "Jobs Hamburg",
      "Jobs Bremen",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/teamleitung-kundenbetreuung-gewerbewesen-software-mwd",
    "title": "Detail - Schultz Unternehmensberatung & Personalberatung",
    "description": "Interessante Leitungsaufgabe als Teamleitung Kundenbetreuung im Bereich Software im Großraum Bremen! Langfristiges Arbeiten in einem dynamischen und sicheren Umfeld.",
    "keywords": [
      "Teamleitung Kundenbetreuung m/w/d",
      "Teamleiter Kundenbetreuung",
      "Teamleiterin Kundenbetreuung",
      "Stellenangebot Kundenbetreuung",
      "Teamleitung Gewerbewesen Software",
      "Kundenbetreuung Gewerbewesen",
      "Software Kundenservice",
      "Kundenservice Leitung",
      "Customer Support Teamleitung",
      "Kundenmanagement",
      "Kundenservice",
      "Kundenberatung",
      "Mitarbeiterführung",
      "Teamführung",
      "Supportmanagement",
      "Softwarebetreuung",
      "Gewerbewesen Software",
      "kommunale Software",
      "Anwenderbetreuung",
      "Kundenkommunikation",
      "Beschwerdemanagement",
      "IT Kundenservice",
      "Jobs im Kundenservice",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/mitarbeiterin-vertriebsinnendienst-mwd-vollzeit-oder-teilzeit",
    "title": "Detail - Schultz Unternehmensberatung & Personalberatung",
    "description": "Interessante Position als Mitarbeiter/in im Vertriebsinnendienst bei einem lokalen Champion in Bremen zu besetzen. Gutes Arbeitsklima, interessante Vergütungsbestandteile und ein tolles Team warten!",
    "keywords": [
      "Mitarbeiterin Vertriebsinnendienst m/w/d",
      "Mitarbeiter Vertriebsinnendienst",
      "Stellenangebot Vertriebsinnendienst",
      "Vertriebsinnendienst Vollzeit",
      "Vertriebsinnendienst Teilzeit",
      "Sachbearbeiter Vertriebsinnendienst",
      "Vertriebsassistenz",
      "Innendienstmitarbeiter",
      "Vertriebsmitarbeiter Innendienst",
      "Kundenbetreuung",
      "Auftragsbearbeitung",
      "Angebotserstellung",
      "Auftragsabwicklung",
      "Kundenkommunikation",
      "Verkaufsinnendienst",
      "Vertriebsunterstützung",
      "CRM-Systeme",
      "Büroorganisation",
      "kaufmännische Mitarbeiterin",
      "kaufmännische Fachkraft",
      "Jobs im Vertrieb",
      "Stellenangebote Vertrieb",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/headhunter/headhunter-bremen",
    "title": "Headhunter Bremen │ Executive Search & Personalberatung",
    "description": "Schultz & Partner ist Ihr Headhunter in Bremen für Executive Search, Führungskräfte und Spezialisten. Professionelles Headhunting mit regionaler Marktkenntnis.",
    "keywords": [
      "Headhunter Bremen",
      "Headhunter Bremerhaven",
      "Personalberatung Bremen",
      "Executive Search Bremen",
      "Führungskräfte Recruiting Bremen"
    ],
    "robots_index": true
  },
  {
    "page_path": "/unternehmensberatung/strategieberatung-operative-umsetzung",
    "title": "Strategieberatung & Operative Umsetzung │ Schultz & Partner",
    "description": "Strategieberatung und operative Umsetzung für Unternehmen: Schultz & Partner unterstützt bei Unternehmensstrategie, Change Management, Prozessen und Wachstum.",
    "keywords": [
      "Strategieberatung",
      "Strategieberatung Hamburg",
      "Unternehmensstrategie",
      "Prozessberatung",
      "Organisationsentwicklung",
      "Wachstumsstrategie"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/headhunter/headhunter-hamburg",
    "title": "Headhunter Hamburg │ Executive Search & Personalberatung",
    "description": "Headhunter Hamburg für Führungskräfte und Spezialisten: Schultz & Partner unterstützt Unternehmen mit Executive Search, Direktansprache und lokaler Marktkenntnis.",
    "keywords": [
      "Headhunter Hamburg",
      "Headhunting Hamburg",
      "Executive Search Hamburg",
      "Führungskräfte Recruiting Hamburg",
      "Active Sourcing Hamburg"
    ],
    "robots_index": true
  },
  {
    "page_path": "/unternehmensberatung/post-merger-integration",
    "title": "Post Merger Integration Beratung │ Schultz & Partner",
    "description": "Professionelle Post Merger Integration Beratung: Schultz & Partner unterstützt Unternehmen bei PMI-Planung, Projektmanagement, Change Management und Integration.",
    "keywords": [
      "Post Merger Integration",
      "PMI Beratung",
      "PMI Consulting",
      "M&A Integration",
      "Unternehmensintegration",
      "Carve-Out Beratung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/unternehmensberatung/strategieberatung-operative-umsetzung/interimmanagement-ausgewaehlte-projekte",
    "title": "Interimmanagement, Schultz & Partner Unternehmensberatung",
    "description": "Ausgewählte Projekte aus dem Interimmanagement - Umsetzung von Systemeinführungen, Einführung von HR Management Systemen und operative Unterstützung",
    "keywords": [
      "Interimmanagement",
      "Interim Management Projekte",
      "Interimmanagement Referenzen",
      "ausgewählte Interimmanagement-Projekte",
      "Interim Manager",
      "Interim Manager Vermittlung",
      "Interim Management Beratung",
      "temporäres Management",
      "Management auf Zeit",
      "Führung auf Zeit",
      "operative Unternehmensführung",
      "Strategieberatung",
      "operative Umsetzung",
      "Unternehmenssteuerung",
      "Projektmanagement",
      "Krisenmanagement",
      "Change Management",
      "Restrukturierung",
      "Unternehmensentwicklung",
      "Managementberatung",
      "Führungskräfte auf Zeit",
      "Interimmanagement Hamburg",
      "Interimmanagement Bremen",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/unternehmensberatung/post-merger-integration/post-merger-integration-phasenmodell-nach-schultz-partner",
    "title": "PMI Phasenmodell",
    "description": "Post Merger Integration Phasen Modell nach Schultz & Partner, das als Grundlage für die Beratungstätigkeit im PMI 100fach verwendet wurde",
    "keywords": [
      "PMI",
      "Post Merger Integration",
      "M&A",
      "Culture Fit",
      "kulturelles PMI"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/karriereberatung/belohnungsmatrix-in-der-karriereberatung-nach-schultz-partner",
    "title": "Belohnungsmatrix nach Schultz & Partner",
    "description": "Die Belohnungsmatrix nach Schultz & Partner ist ein Tool für Visualisierung von Motivatoren und Treibern von Mitarbeitern bzw. Coachees in der Karriereberatung.",
    "keywords": [
      "Belohnungsmatrix",
      "Schultz & Partner",
      "Karriereberatung Hamburg",
      "Karriereberatung Bremen",
      "Coaching"
    ],
    "robots_index": true
  },
  {
    "page_path": "/philosophie",
    "title": "Unsere Philosophie │ Unternehmens- & Personalberatung",
    "description": "Erfahren Sie mehr über die Philosophie von Schultz & Partner: individuelle Beratung, langjährige Managementerfahrung und nachhaltige Lösungen für den Mittelstand.",
    "keywords": [
      "Schultz & Partner Philosophie",
      "individuelle Unternehmensberatung",
      "Unternehmensberatung Mittelstand",
      "Managementberatung",
      "nachhaltige Unternehmensberatung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/fachkraeftemangel-im-mittelstand-ursachen-strategien",
    "title": "Fachkräftemangel im Mittelstand: Ursachen & Strategien - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Fachkräftemangel im Mittelstand: aktuelle Zahlen, Ursachen und wirksame Strategien, mit denen Sie Fachkräfte gewinnen und binden. Jetzt lesen!",
    "keywords": [
      "fachkräftemangel",
      "fachkräftemangel definition",
      "fachkräftemangel berufe",
      "fachkräftemangel ursachen",
      "fachkräftemangel statistik",
      "fachkräftemangel folgen"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/mitarbeiterbindung-massnahmen-und-strategien-gegen-fluktuation",
    "title": "Mitarbeiterbindung: Maßnahmen und Strategien gegen Fluktuation - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Mitarbeiterbindung stärken: Definition, die 6 Säulen und wirksame Maßnahmen, mit denen der Mittelstand seine Leistungsträger langfristig hält. Jetzt lesen!",
    "keywords": [
      "mitarbeiterbindung",
      "mitarbeiterbindung maßnahmen",
      "mitarbeiterbindung definition",
      "6 säulen der mitarbeiterbindung",
      "mitarbeiterbindung instrumente",
      "mitarbeiterbindung strategien"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/passive-kandidaten-erfolgreich-ansprechen-strategien-fuer-recruiter",
    "title": "Passive Kandidaten ansprechen – Strategien | Schultz & Partner - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Passive Kandidaten erfolgreich ansprechen: Direktansprache-Strategien, Active Sourcing und Executive Search für Top-Talente. Jetzt informieren!",
    "keywords": [
      "Passive Kandidaten ansprechen",
      "passive Kandidaten gewinnen",
      "Active Sourcing",
      "Recruiting Strategien",
      "Kandidatenansprache",
      "Direktansprache von Kandidaten",
      "Talentgewinnung",
      "Fachkräfte gewinnen",
      "Fachkräftemangel",
      "Recruiting Methoden",
      "Personalbeschaffung",
      "Personalgewinnung",
      "Headhunting",
      "Executive Search",
      "Talent Acquisition",
      "Bewerbermanagement",
      "Personalmarketing",
      "Social Recruiting",
      "Kandidatenkommunikation",
      "Recruiting Tipps für Recruiter",
      "qualifizierte Mitarbeiter finden",
      "Fachkräfte rekrutieren",
      "Personalberatung",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/anforderungsprofil-erstellen-so-definieren-sie-die-ideale-besetzung",
    "title": "Anforderungsprofil erstellen: So definieren Sie die ideale Besetzung - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Anforderungsprofil erstellen in 4 Schritten: klarer Aufbau, Muss- und Kann-Kriterien und Tipps für die Besetzung von Führungspositionen. Jetzt lesen!",
    "keywords": [
      "anforderungsprofil",
      "anforderungsprofil erstellen",
      "anforderungsprofil vorlage",
      "anforderungsprofil beispiel",
      "stellenbeschreibung anforderungsprofil",
      "anforderungsprofil führungskraft"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/mitarbeitergespraeche-fuehren-leitfaden-fuer-fuehrungskraefte-fragen-und-vorlage",
    "title": "Mitarbeitergespräche führen: Leitfaden für Führungskräfte Fragen und Vorlage - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Mitarbeitergespräche führen leicht gemacht: Leitfaden mit drei Phasen, konkreten Fragen und Protokoll Vorlage für Führungskräfte. Jetzt lesen!",
    "keywords": [
      "mitarbeitergespräch",
      "mitarbeitergespräch leitfaden",
      "mitarbeitergespräch fragen",
      "mitarbeitergespräch pflicht",
      "mitarbeitergespräch protokoll vorlage",
      "mitarbeitergespräch führen"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/kosten-einer-fehlbesetzung-so-vermeiden-sie-teure-recruiting-fehler",
    "title": "Kosten Fehlbesetzung vermeiden – Recruiting - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Kosten einer Fehlbesetzung: 150-300% des Jahresgehalts. So vermeiden Sie teure Recruiting-Fehler durch nachhaltige Personalauswahl. Jetzt informieren!",
    "keywords": [
      "Kosten einer Fehlbesetzung",
      "Fehlbesetzung vermeiden",
      "Kosten einer falschen Personalentscheidung",
      "Recruiting Fehler vermeiden",
      "teure Recruiting Fehler",
      "Fehlbesetzung im Unternehmen",
      "Personalauswahl",
      "Mitarbeiter einstellen",
      "Bewerberauswahl",
      "Recruiting Prozess optimieren",
      "Personalbeschaffung",
      "Personalgewinnung",
      "Mitarbeiterrekrutierung",
      "Fachkräfte finden",
      "qualifizierte Mitarbeiter gewinnen",
      "Auswahlverfahren",
      "Bewerbermanagement",
      "Personalplanung",
      "Eignungsdiagnostik",
      "Recruiting Strategien",
      "Personalberatung",
      "Headhunting",
      "Executive Search",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/fuehrungsstile-im-ueberblick-welcher-fuehrungsstil-passt-zu-ihrem-unternehmen",
    "title": "Führungsstile im Überblick: Welcher Führungsstil passt zu Ihrem Unternehmen? - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Führungsstile im Überblick: von Lewin und Weber bis zu modernen Ansätzen. So finden Sie den Führungsstil, der zu Ihrem Unternehmen passt. Jetzt lesen!",
    "keywords": [
      "führungsstil",
      "führungsstile nach lewin",
      "partizipativer führungsstil",
      "führungsstil autoritär",
      "4 führungsstile",
      "moderne führungsstile"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/was-kostet-ein-headhunter-honorarmodelle-und-kosten-transparent-erklaert",
    "title": "Was kostet ein Headhunter? Honorarmodelle und Kosten transparent erklärt - Schultz & Partner Unternehmensberatung & Personalberatung",
    "description": "Was kostet ein Headhunter? Alle Honorarmodelle, Einflussfaktoren und der Unterschied zur Personalvermittlung, transparent erklärt. Jetzt lesen!",
    "keywords": [
      "headhunter kosten",
      "headhunting kosten",
      "personalvermittlungskosten",
      "was kostet ein headhunter",
      "headhunter kosten für unternehmen",
      "headhunter beauftragen kosten"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/active-sourcing",
    "title": "Active Sourcing: Gezielte Kandidatensuche | Schultz & Partner",
    "description": "Erfahren Sie, wie Active Sourcing Unternehmen hilft, qualifizierte Fach- und Führungskräfte gezielt anzusprechen. Schultz & Partner unterstützt Sie mit professionellem Headhunting und strategischer Personalbeschaffung.",
    "keywords": [
      "Active Sourcing Strategie",
      "Direktansprache von Kandidaten",
      "Personalbeschaffung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/social-recruiting-masterplan-so-gewinnen-sie-die-besten-talente-fuer-sich",
    "title": "Social Recruiting: Talente erfolgreich gewinnen | Schultz & Partner",
    "description": "Erfahren Sie, wie Sie mit Social Recruiting qualifizierte Fach- und Führungskräfte über LinkedIn, XING, Instagram und weitere soziale Netzwerke erreichen und erfolgreich für Ihr Unternehmen gewinnen.",
    "keywords": [
      "Social Recruiting",
      "Social Recruiting Strategie",
      "Social Recruiting Masterplan",
      "Social Media Recruiting",
      "Social Hiring",
      "Social Recruitment",
      "Personalgewinnung",
      "Mitarbeitergewinnung",
      "Fachkräfte gewinnen",
      "Talente finden",
      "Recruiting über Social Media",
      "LinkedIn Recruiting",
      "XING Recruiting",
      "Instagram Recruiting",
      "Recruiting Kampagne",
      "Personalbeschaffung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/outplacement-beratung-trennungen-professionell-und-wertschaetzend-gestalten",
    "title": "Outplacement Beratung: Trennungen professionell gestalten",
    "description": "Erfahren Sie, wie professionelle Outplacement Beratung Unternehmen bei fairen und wertschätzenden Trennungsprozessen unterstützt. Schultz & Partner begleitet Unternehmen und Mitarbeitende bei beruflichen Veränderungen und Neuorientierungen.",
    "keywords": [
      "Outplacement Beratung",
      "Outplacement",
      "Professionelles Outplacement",
      "Trennungsmanagement",
      "Personalabbau",
      "Mitarbeitertrennung",
      "Professionelle Trennungsprozesse",
      "Wertschätzende Trennung",
      "Berufliche Neuorientierung",
      "Karriereberatung",
      "Outplacement Unternehmen",
      "Outplacement Dienstleistungen",
      "Personalmanagement",
      "Change Management",
      "Mitarbeiterberatung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/fuehrungskraefteentwicklung-wie-sie-interne-fuehrungskraefte-gezielt-aufbauen",
    "title": "Führungskräfteentwicklung: Talente gezielt fördern",
    "description": "Erfahren Sie, wie Unternehmen durch gezielte Führungskräfteentwicklung interne Talente fördern, Führungskompetenzen stärken und zukünftige Führungskräfte systematisch aufbauen. Entdecken Sie effektive Strategien für nachhaltige Personalentwicklung.",
    "keywords": [
      "Führungskräfteentwicklung",
      "Führungskräfte entwickeln",
      "Führungskräfteförderung",
      "Führungskräfte aufbauen",
      "Personalentwicklung",
      "Strategische Personalentwicklung",
      "Führungskompetenz",
      "Leadership Development",
      "Nachwuchsführungskräfte",
      "Talent Management",
      "Mitarbeiterentwicklung",
      "Führungskräfte Coaching",
      "Leadership Training",
      "Managemententwicklung",
      "Interne Führungskräfteentwicklung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/change-management-unternehmen-erfolgreich-durch-den-wandel-fuehren",
    "title": "Change Management: Unternehmen erfolgreich verändern",
    "description": "Erfahren Sie, wie professionelles Change Management Unternehmen dabei unterstützt, Veränderungsprozesse erfolgreich umzusetzen, Mitarbeitende einzubinden und nachhaltige Transformationen zu gestalten. Schultz & Partner begleitet Unternehmen sicher durch den Wandel.",
    "keywords": [
      "Change Management",
      "Change Management Beratung",
      "Veränderungsmanagement",
      "Veränderungsprozesse Unternehmen",
      "Change Management Strategie",
      "Organisationsentwicklung",
      "Unternehmenswandel",
      "Transformation Management",
      "Change Leadership",
      "Mitarbeiterführung im Wandel",
      "Strategisches Management",
      "Unternehmensentwicklung",
      "Change Prozesse",
      "Transformation Beratung",
      "Restrukturierung Unternehmen"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/quiet-quitting-die-wahre-geschichte-hinter-dem-arbeitsphaenomen-2026",
    "title": "Quiet Quitting: Ursachen, Folgen & Lösungen für Unternehmen",
    "description": "Was steckt hinter Quiet Quitting und welche Auswirkungen hat das Phänomen auf Unternehmen? Erfahren Sie mehr über Ursachen, Mitarbeiterbindung und Strategien zur Förderung von Motivation und Engagement am Arbeitsplatz.",
    "keywords": [
      "Quiet Quitting",
      "Quiet Quitting Bedeutung",
      "Quiet Quitting Ursachen",
      "Quiet Quitting Deutschland",
      "Quiet Quitting Arbeitswelt",
      "Quiet Quitting Phänomen",
      "Mitarbeiterengagement",
      "Mitarbeitermotivation",
      "Mitarbeiterbindung",
      "Mitarbeiterzufriedenheit",
      "Arbeitsmotivation",
      "Unternehmenskultur",
      "Fachkräftebindung",
      "Personalmanagement",
      "Mitarbeiterfluktuation",
      "New Work",
      "Employee Engagement"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/cultural-fit-im-recruiting-warum-fachliche-qualifikation-nicht-ausreicht",
    "title": "Cultural Fit im Recruiting: Passende Talente finden",
    "description": "Warum ist Cultural Fit im Recruiting entscheidend? Erfahren Sie, wie Unternehmen neben fachlichen Qualifikationen auch kulturelle Werte, persönliche Kompetenzen und Teamfit berücksichtigen, um langfristig passende Mitarbeitende zu gewinnen.",
    "keywords": [
      "Cultural Fit",
      "Cultural Fit Recruiting",
      "Cultural Fit im Recruiting",
      "Cultural Fit Bedeutung",
      "Unternehmenskultur Recruiting",
      "Mitarbeiterrecruiting",
      "Recruiting Strategie",
      "Personalgewinnung",
      "Fachkräfte finden",
      "Mitarbeiter finden",
      "Personalauswahl",
      "Kandidatenauswahl",
      "Cultural Matching",
      "Team Fit",
      "Mitarbeiterbindung",
      "Personalberatung",
      "Executive Search"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/employer-branding-strategie-entwickeln-der-praxisnahe-leitfaden-fuer-personalchefs",
    "title": "Employer Branding Strategie: Leitfaden für Unternehmen",
    "description": "Wie entwickeln Unternehmen eine erfolgreiche Employer Branding Strategie? Entdecken Sie praxisnahe Maßnahmen, um Ihre Arbeitgebermarke zu stärken, qualifizierte Fachkräfte anzuziehen und Mitarbeitende langfristig zu binden.",
    "keywords": [
      "Employer Branding",
      "Employer Branding Strategie",
      "Employer Branding entwickeln",
      "Arbeitgebermarke",
      "Arbeitgeberattraktivität",
      "Employer Branding Maßnahmen",
      "Personalmarketing",
      "Mitarbeitergewinnung",
      "Fachkräfte gewinnen",
      "Mitarbeiterbindung",
      "Recruiting Strategie",
      "Personalbeschaffung",
      "Employer Branding Konzept",
      "Arbeitgeberpositionierung",
      "Talent Acquisition",
      "HR Marketing",
      "Personalstrategie"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/onboarding-prozess-neue-mitarbeiter-vom-ersten-tag-an-erfolgreich-einarbeiten",
    "title": "Onboarding Prozess: Neue Mitarbeiter erfolgreich einarbeiten",
    "description": "Wie gelingt ein erfolgreicher Onboarding Prozess? Erfahren Sie, wie Unternehmen neue Mitarbeitende strukturiert einarbeiten, schneller integrieren und langfristig binden. Entdecken Sie praktische Tipps für ein nachhaltiges Onboarding.",
    "keywords": [
      "Onboarding Prozess",
      "Mitarbeiter Onboarding",
      "Onboarding neuer Mitarbeiter",
      "Onboarding Strategie",
      "Mitarbeiter einarbeiten",
      "Einarbeitungsprozess",
      "Neue Mitarbeiter integrieren",
      "Personalmanagement",
      "Mitarbeiterbindung",
      "Mitarbeiterintegration",
      "Onboarding Maßnahmen",
      "Digitales Onboarding",
      "HR Management",
      "Mitarbeiterzufriedenheit",
      "Employer Experience",
      "Personalentwicklung",
      "Recruiting Prozess"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/interim-management-wann-und-warum-unternehmen-auf-temporaere-fuehrungskraefte-setzen",
    "title": "Interim Management: Wann Unternehmen davon profitieren",
    "description": "Wann ist Interim Management die richtige Lösung für Unternehmen? Erfahren Sie, wie erfahrene Interim Manager temporäre Führungspositionen übernehmen, Managementlücken schließen und Unternehmen bei Restrukturierungen und Veränderungsprozessen unterstützen.",
    "keywords": [
      "Interim Management",
      "Interim Manager",
      "Interim Management Beratung",
      "Interim Führungskräfte",
      "Temporäre Führungskräfte",
      "Interim Management Unternehmen",
      "Management auf Zeit",
      "Führungskräfte auf Zeit",
      "Interim Management Lösungen",
      "Restrukturierung Unternehmen",
      "Change Management",
      "Krisenmanagement",
      "Unternehmensführung",
      "Executive Management",
      "Interim Management Deutschland",
      "Personalberatung"
    ],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/blog/detail/restrukturierung-im-mittelstand-wann-sie-noetig-wird-und-wie-sie-gelingt",
    "title": "Restrukturierung im Mittelstand: Strategien zum Erfolg",
    "description": "Wann ist eine Restrukturierung im Mittelstand notwendig? Erfahren Sie, wie Unternehmen wirtschaftliche Herausforderungen bewältigen, Geschäftsprozesse optimieren und durch strategische Restrukturierung ihre Wettbewerbsfähigkeit langfristig sichern.",
    "keywords": [
      "Restrukturierung im Mittelstand",
      "Restrukturierung Unternehmen",
      "Unternehmensrestrukturierung",
      "Restrukturierungsberatung",
      "Strategische Restrukturierung",
      "Mittelstand Beratung",
      "Unternehmenssanierung",
      "Unternehmenskrise bewältigen",
      "Krisenmanagement",
      "Change Management",
      "Unternehmensentwicklung",
      "Prozessoptimierung",
      "Organisationsentwicklung",
      "Wirtschaftliche Sanierung",
      "Restrukturierungsstrategie",
      "Turnaround Management",
      "Unternehmensberatung Mittelstand"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/karriereberatung/karrierecoaching-on-the-job",
    "title": "Karrierecoaching on the Job | Schultz & Partner",
    "description": "Vertrauliches Karrierecoaching für mehr Klarheit in der Führungsrolle, souveräne Kommunikation und konkrete nächste Schritte im Berufsalltag.",
    "keywords": [],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/karriereberatung/bewerbungsberatung-bewerbungstraining",
    "title": "Bewerbungsberatung, Coaching und Interview Training",
    "description": "Wir unterstützen Sie mit individuellen, maßgeschneiderten Bewerbungsunterlagen, Interview Training und einer umfassenden Bewerbungsberatung und Coaching.",
    "keywords": [
      "Bewerbungsberatung",
      "Bewerbungscoaching",
      "Bewerbungstraining",
      "Bewerbungsgespräch Vorbereitung",
      "Vorstellungsgespräch Training",
      "Interviewtraining",
      "Interview Coaching",
      "Lebenslauf erstellen",
      "Lebenslauf optimieren",
      "Anschreiben erstellen",
      "Bewerbungsunterlagen prüfen",
      "Zeugnisanalyse",
      "Arbeitszeugnis prüfen",
      "professionelle Bewerbungsberatung",
      "Karriereberatung",
      "Karriere Coaching",
      "Job Coaching",
      "berufliche Neuorientierung",
      "Bewerbungstipps",
      "Vorbereitung auf Vorstellungsgespräche",
      "Führungskräfte Bewerbung",
      "Bewerbungsberatung Hamburg",
      "Bewerbungsberatung Bremen",
      "Schultz & Partner"
    ],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/karriereberatung/interview-training-vorstellungsgespraech",
    "title": "Interview Training & Vorstellungsgespräch-Coaching | Schultz & Partner",
    "description": "Bereiten Sie sich mit realistischen Gesprächssimulationen, Feedback und einem überzeugenden Pitch auf Ihr nächstes Vorstellungsgespräch vor.",
    "keywords": [],
    "robots_index": true
  },
  {
    "page_path": "/personalberatung/karriereberatung/karriereberatung-berufliche-neuorientierung",
    "title": "Karriereberatung – Berufliche Neuorientierung | Schultz & Partner",
    "description": "Finden Sie Klarheit über Ihre Stärken, Motive und beruflichen Möglichkeiten – mit individueller Beratung zur Neuorientierung.",
    "keywords": [],
    "robots_index": true
  },
  {
    "page_path": "/ueber-uns/stellenanzeigen/bewerben",
    "title": "Bewerbung | Schultz & Partner",
    "description": "Bewerben Sie sich auf eine aktuelle Stellenanzeige bei Schultz & Partner.",
    "keywords": [],
    "robots_index": true
  },
  {
    "page_path": "/unternehmensberatung/ki-beratung-kaufmaennische-bereiche",
    "title": "KI-Beratung für kaufmännische Bereiche | Konzeptentwurf | Schultz & Partner",
    "description": "",
    "keywords": [],
    "robots_index": false
  }
]
$seo$::jsonb) as data(page_path text, title text, description text, keywords text[], robots_index boolean)
on conflict (page_path) do update set
  title = excluded.title,
  description = excluded.description,
  keywords = excluded.keywords,
  robots_index = excluded.robots_index,
  updated_at = now();
