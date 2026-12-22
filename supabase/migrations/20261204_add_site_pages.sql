create table if not exists public.site_pages (
  page_id text primary key,
  page_path text not null unique,
  title text not null,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

alter table public.site_pages enable row level security;

drop policy if exists "Admins can manage site pages"
  on public.site_pages;
create policy "Admins can manage site pages"
  on public.site_pages
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

grant select, insert, update, delete on public.site_pages to authenticated;

drop trigger if exists set_site_pages_updated_at on public.site_pages;
create trigger set_site_pages_updated_at
  before update on public.site_pages
  for each row
  execute function public.set_site_content_updated_at();

insert into public.site_pages (page_id, page_path, title, is_published)
values
  ('home', '/', 'Startseite', true),
  ('philosophie', '/philosophie', 'Philosophie', true),
  ('referenzen', '/referenzen', 'Referenzen', true),
  ('senior-partner', '/senior-partner', 'Senior Partner', true),
  ('kontakt', '/kontakt', 'Kontakt', true),
  ('unternehmensberatung-home', '/unternehmensberatung', 'Alle Bereiche', true),
  ('strategieberatung', '/unternehmensberatung/strategieberatung-operative-umsetzung', 'Strategieberatung & operative Umsetzung', true),
  ('restrukturierung', '/unternehmensberatung/restrukturierungsberatung', 'Restrukturierungsberatung', true),
  ('post-merger-integration', '/unternehmensberatung/post-merger-integration', 'Post Merger Integration', true),
  ('pmi-phasenmodell', '/unternehmensberatung/post-merger-integration/post-merger-integration-phasenmodell-nach-schultz-partner', 'Post Merger Integration Phasenmodell', true),
  ('personalberatung-home', '/personalberatung', 'Alle Bereiche', true),
  ('executive-search', '/personalberatung/executive-search', 'Executive Search', true),
  ('headhunter', '/personalberatung/headhunter', 'Headhunter', true),
  ('headhunter-hamburg', '/personalberatung/headhunter/headhunter-hamburg', 'Headhunter Hamburg', true),
  ('headhunter-bremen', '/personalberatung/headhunter/headhunter-bremen', 'Headhunter Bremen', true),
  ('hr-management', '/personalberatung/hr-management', 'HR Management', true),
  ('karriereberatung', '/personalberatung/karriereberatung', 'Karriereberatung / Coaching', true),
  ('belohnungsmatrix', '/personalberatung/karriereberatung/belohnungsmatrix-in-der-karriereberatung-nach-schultz-partner', 'Belohnungsmatrix', true),
  ('datenschutz', '/kontakt/datenschutz', 'Datenschutz', true),
  ('impressum', '/kontakt/impressum', 'Impressum', true),
  ('berufliche-neuorientierung', '/personalberatung/karriereberatung/berufliche-neuorientierung', 'Berufliche Neuorientierung', true),
  ('bewerbungsberatung', '/personalberatung/karriereberatung/bewerbungsberatung-bewerbungstraining', 'Bewerbungsberatung & Bewerbungstraining', true),
  ('interview-training', '/personalberatung/karriereberatung/interview-training-vorstellungsgespraech', 'Interview-Training', true),
  ('karriereberatung-neuorientierung', '/personalberatung/karriereberatung/karriereberatung-berufliche-neuorientierung', 'Karriereberatung und Neuorientierung', true),
  ('karrierecoaching', '/personalberatung/karriereberatung/karrierecoaching-on-the-job', 'Karrierecoaching on the Job', true),
  ('blog-overview', '/ueber-uns/blog', 'Blog-Übersicht', true),
  ('job-overview', '/ueber-uns/stellenanzeigen', 'Stellenanzeigen-Übersicht', true),
  ('job-application', '/ueber-uns/stellenanzeigen/bewerben', 'Bewerbungsformular', true),
  ('interimmanagement-projects', '/unternehmensberatung/strategieberatung-operative-umsetzung/interimmanagement-ausgewaehlte-projekte', 'Interimmanagement – Ausgewählte Projekte', true),
  ('ki-beratung-kaufmaennische-bereiche', '/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI-Beratung für kaufmännische Bereiche', false)
on conflict (page_id) do nothing;

update public.site_pages
set is_published = true
where page_id = 'home';

insert into public.site_content
  (page_path, section_name, content_key, label, content_type, content_value, sort_order)
values
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.eyebrow', 'Kleine Überschrift', 'text', 'Unternehmensberatung · Kaufmännische Bereiche', 10),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.title', 'Hauptüberschrift', 'text', 'KI-Beratung für kaufmännische Bereiche', 20),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.subtitle', 'Unterüberschrift', 'text', 'Künstliche Intelligenz sinnvoll einsetzen. Kaufmännische Prozesse zukunftsorientiert gestalten.', 30),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.description', 'Einleitung', 'text', 'Künstliche Intelligenz eröffnet Unternehmen neue Möglichkeiten, kaufmännische Abläufe effizienter zu gestalten, Informationen besser zu nutzen und fundierte Entscheidungen vorzubereiten.', 40),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.supporting_copy', 'Begleitender Text', 'text', 'Schultz & Partner begleitet Unternehmen dabei, geeignete Einsatzmöglichkeiten zu erkennen und den sinnvollen Einsatz von KI im kaufmännischen Umfeld zu entwickeln.', 50),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.cta_label', 'Button-Text', 'text', 'KI-Beratung anfragen', 60),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.image', 'Hintergrundbild', 'image', '/img/Executive Boardroom Discussion.png', 70),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Hero-Bereich', 'hero.image_alt', 'Bildbeschreibung', 'text', 'Führungskräfte besprechen gemeinsam kaufmännische Unternehmensfragen', 80),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI als Chance', 'opportunity.eyebrow', 'Kleine Überschrift', 'text', 'KI im kaufmännischen Bereich', 100),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI als Chance', 'opportunity.title', 'Abschnittsüberschrift', 'text', 'KI als Chance für kaufmännische Bereiche', 110),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI als Chance', 'opportunity.paragraph.0', 'Absatz 1', 'text', 'Künstliche Intelligenz verändert die Art und Weise, wie Unternehmen Informationen verarbeiten, Entscheidungen vorbereiten und ihre kaufmännischen Prozesse organisieren.', 120),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI als Chance', 'opportunity.paragraph.1', 'Absatz 2', 'text', 'Ob im Finanzwesen, Controlling, Einkauf, Personalwesen oder Vertrieb – KI kann dabei unterstützen, wiederkehrende Aufgaben zu vereinfachen, Daten effizienter auszuwerten und Arbeitsabläufe weiterzuentwickeln.', 130),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI als Chance', 'opportunity.paragraph.2', 'Absatz 3', 'text', 'Entscheidend ist nicht der Einsatz möglichst vieler Technologien, sondern die Auswahl der Lösungen, die zum Unternehmen, seinen Zielen und seinen bestehenden Strukturen passen.', 140),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI als Chance', 'opportunity.image', 'Abschnittsbild', 'image', '/img/Collaborative Office Document Review.png', 150),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'KI als Chance', 'opportunity.image_alt', 'Bildbeschreibung', 'text', 'Beratende und Führungskräfte prüfen gemeinsam kaufmännische Unterlagen', 160),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.eyebrow', 'Kleine Überschrift', 'text', 'Mögliche Einsatzfelder', 200),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.title', 'Abschnittsüberschrift', 'text', 'Kaufmännische Prozesse gezielt betrachten', 210),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.intro', 'Einleitung', 'text', 'Mögliche Einsatzbereiche hängen von den jeweiligen Anforderungen, Abläufen und Zielen des Unternehmens ab.', 220),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.0.title', 'Karte 1 – Überschrift', 'text', 'Finanzen & Controlling', 230),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.0.description', 'Karte 1 – Beschreibung', 'text', 'Unterstützung bei der Analyse kaufmännischer Daten, der Aufbereitung von Informationen und der Vorbereitung betriebswirtschaftlicher Entscheidungen.', 240),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.1.title', 'Karte 2 – Überschrift', 'text', 'Personalwesen & HR', 250),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.1.description', 'Karte 2 – Beschreibung', 'text', 'Potenziale zur Unterstützung administrativer HR-Prozesse, zur Strukturierung von Informationen und zur Optimierung wiederkehrender Aufgaben erkennen.', 260),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.2.title', 'Karte 3 – Überschrift', 'text', 'Vertrieb & Kundenmanagement', 270),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.2.description', 'Karte 3 – Beschreibung', 'text', 'Möglichkeiten zur effizienteren Verarbeitung von Kundeninformationen, zur Unterstützung von Vertriebsprozessen und zur Verbesserung interner Abläufe identifizieren.', 280),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.3.title', 'Karte 4 – Überschrift', 'text', 'Einkauf & Beschaffung', 290),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.3.description', 'Karte 4 – Beschreibung', 'text', 'Daten und Informationen im Einkauf besser strukturieren, Prozesse analysieren und mögliche Ansatzpunkte für effizientere Abläufe erkennen.', 300),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.4.title', 'Karte 5 – Überschrift', 'text', 'Kaufmännische Verwaltung', 310),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.4.description', 'Karte 5 – Beschreibung', 'text', 'Wiederkehrende administrative Tätigkeiten und dokumentenbezogene Prozesse auf mögliche KI-Unterstützung prüfen.', 320),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.5.title', 'Karte 6 – Überschrift', 'text', 'Unternehmenssteuerung', 330),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Mögliche Einsatzbereiche', 'applications.5.description', 'Karte 6 – Beschreibung', 'text', 'KI-Potenziale zur Informationsaufbereitung, Datenanalyse und Unterstützung betriebswirtschaftlicher Entscheidungen bewerten.', 340),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.eyebrow', 'Kleine Überschrift', 'text', 'Unser Beratungsansatz', 400),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.title', 'Abschnittsüberschrift', 'text', 'Von der ersten Idee zum sinnvollen KI-Einsatz', 410),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.0.title', 'Schritt 1 – Überschrift', 'text', 'Analyse', 420),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.0.description', 'Schritt 1 – Beschreibung', 'text', 'Wir betrachten bestehende kaufmännische Prozesse und identifizieren mögliche Einsatzbereiche für künstliche Intelligenz.', 430),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.1.title', 'Schritt 2 – Überschrift', 'text', 'Potenzialbewertung', 440),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.1.description', 'Schritt 2 – Beschreibung', 'text', 'Wir bewerten, welche Anwendungsfälle einen nachvollziehbaren Mehrwert bieten und zu den Anforderungen des Unternehmens passen.', 450),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.2.title', 'Schritt 3 – Überschrift', 'text', 'Entwicklung einer Strategie', 460),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.2.description', 'Schritt 3 – Beschreibung', 'text', 'Wir erarbeiten Orientierung für einen strukturierten und zielgerichteten Einsatz von KI im kaufmännischen Umfeld.', 470),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.3.title', 'Schritt 4 – Überschrift', 'text', 'Umsetzungsvorbereitung', 480),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Beratungsansatz', 'approach.3.description', 'Schritt 4 – Beschreibung', 'text', 'Wir unterstützen bei der Priorisierung geeigneter Maßnahmen und der Vorbereitung der nächsten Umsetzungsschritte.', 490),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.eyebrow', 'Kleine Überschrift', 'text', 'Verantwortungsvoll vorgehen', 500),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.title', 'Abschnittsüberschrift', 'text', 'Worauf es beim KI-Einsatz ankommt', 510),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.description', 'Einleitung', 'text', 'Ein erfolgreicher Einsatz von künstlicher Intelligenz erfordert eine klare Zielsetzung und eine sorgfältige Betrachtung der bestehenden Unternehmensprozesse.', 520),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.factor.0', 'Aspekt 1', 'text', 'Klare Ziele und konkrete Anwendungsfälle', 530),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.factor.1', 'Aspekt 2', 'text', 'Wirtschaftlicher Nutzen und Praxistauglichkeit', 540),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.factor.2', 'Aspekt 3', 'text', 'Einbindung bestehender kaufmännischer Prozesse', 550),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.factor.3', 'Aspekt 4', 'text', 'Datenschutz und verantwortungsvoller Umgang mit Informationen', 560),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.factor.4', 'Aspekt 5', 'text', 'Akzeptanz und Einbindung der Mitarbeitenden', 570),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.image', 'Abschnittsbild', 'image', '/img/Focused Office Discussion.png', 580),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Worauf es ankommt', 'success.image_alt', 'Bildbeschreibung', 'text', 'Unternehmer besprechen gemeinsam Informationen und nächste Schritte', 590),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Abschließender Kontakt', 'closing.eyebrow', 'Kleine Überschrift', 'text', 'Ihr nächster Schritt', 600),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Abschließender Kontakt', 'closing.title', 'Abschnittsüberschrift', 'text', 'Lassen Sie uns die Möglichkeiten von KI für Ihr Unternehmen betrachten.', 610),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Abschließender Kontakt', 'closing.description', 'Beschreibung', 'text', 'Sie möchten herausfinden, wie künstliche Intelligenz Ihre kaufmännischen Bereiche sinnvoll unterstützen kann? Wir sprechen gerne mit Ihnen über Ihre Ausgangssituation und mögliche Ansatzpunkte.', 620),
  ('/unternehmensberatung/ki-beratung-kaufmaennische-bereiche', 'Abschließender Kontakt', 'closing.cta_label', 'Button-Text', 'text', 'KI-Beratung anfragen', 630)
on conflict (page_path, content_key) do nothing;
