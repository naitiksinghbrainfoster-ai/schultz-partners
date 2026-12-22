alter table public.site_content
  add column if not exists section_name text not null default 'General';

create table if not exists public.job_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  description text not null default '',
  image_url text not null default '/img/Focused%20Office%20Discussion.png',
  job_location text not null default '',
  job_country text not null default '',
  date_posted date,
  valid_through date,
  employment_type text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.job_posts
  add column if not exists job_location text not null default '',
  add column if not exists job_country text not null default '',
  add column if not exists date_posted date,
  add column if not exists valid_through date,
  add column if not exists employment_type text not null default '';

create index if not exists job_posts_published_order_idx
  on public.job_posts (is_published, sort_order, title);

drop trigger if exists set_job_posts_updated_at on public.job_posts;
create trigger set_job_posts_updated_at
  before update on public.job_posts
  for each row
  execute function public.set_site_content_updated_at();

alter table public.job_posts enable row level security;

drop policy if exists "Published job posts are readable"
  on public.job_posts;
create policy "Published job posts are readable"
  on public.job_posts
  for select
  to anon, authenticated
  using (
    (
      is_published
      and (date_posted is null or date_posted <= (now() at time zone 'Europe/Berlin')::date)
      and (valid_through is null or valid_through >= (now() at time zone 'Europe/Berlin')::date)
    )
    or (select public.is_site_admin())
  );

drop policy if exists "Admins can insert job posts"
  on public.job_posts;
create policy "Admins can insert job posts"
  on public.job_posts
  for insert
  to authenticated
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can update job posts"
  on public.job_posts;
create policy "Admins can update job posts"
  on public.job_posts
  for update
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can delete job posts"
  on public.job_posts;
create policy "Admins can delete job posts"
  on public.job_posts
  for delete
  to authenticated
  using ((select public.is_site_admin()));

grant select on public.job_posts to anon, authenticated;
grant insert, update, delete on public.job_posts to authenticated;

insert into public.job_posts
  (slug, title, description, image_url, is_published, sort_order)
values
  ('leiter-personalmanagement', 'Leiter / Leiterin Personalmanagement (m/w/d)', 'Wir suchen eine Führungskraft für den Landesverband West des Deutschen Jugendherbergswerkes. Die Position umfasst Personalführung, operative Personalprozesse und die Weiterentwicklung der Organisationsstruktur.', '/img/Personalberatunghero.png', true, 10),
  ('senior-java-entwickler', 'Senior Java Entwickler (m/w/d)', 'Senior Java Entwickler für erfolgreiche Softwareunternehmen in Achim gesucht. Gesucht werden Erfahrung mit Softwarearchitektur, hybrider Entwicklung und modernen Entwicklungsumgebungen.', '/img/Modern%20Office%20Presentation%20Around%20the%20Table%20(1).png', true, 20),
  ('teamleitung-kundenbetreuung-gewerbewesen-software', 'Teamleitung Kundenbetreuung Gewerbewesen Software (m/w/d)', 'Interessante Leitungsaufgabe als Teamleitung in einem führenden Softwareunternehmen im Bereich Kundenbetreuung. Softwarelastiges Umfeld und Führungserfahrung werden vorausgesetzt.', '/img/Executive%20Boardroom%20Discussion.png', true, 30),
  ('bauingenieur-neumuenster', 'Bauingenieur (m/w/d) am Standort Neumünster', 'Eine interessierte Fachkraft für innovative Bau-, Ingenieur- und Projektaufgaben wird für ein erfolgreiches Unternehmen in Schleswig-Holstein gesucht.', '/img/Collaborative%20Office%20Document%20Review.png', true, 40),
  ('bauzeichner-neumuenster', 'Bauzeichner am Standort Neumünster (m/w/d)', 'Kommen Sie in das Team einer technisch anspruchsvollen Ingenieurgesellschaft. Interesse an der Bearbeitung komplexer Bauvorhaben ist erwünscht.', '/img/Corporate%20Strategy%20Meeting%20and%20Action%20Plan%20(1).png', true, 50),
  ('wirtschaftspruefer-partnerschaft', 'Wirtschaftsprüfer (m/w/d) mit Aussicht auf Partnerschaft', 'Eine renommierte Wirtschaftsprüfungs- und Steuerberatungsgesellschaft sucht einen Wirtschaftsprüfer mit Perspektive auf eine Partnerschaft.', '/img/Warm%20Minimalist%20Consultation%20Around%20Table.png', true, 60),
  ('vertriebsinnendienst', 'Mitarbeiter/in Vertriebsinnendienst Vollzeit oder Teilzeit', 'Eine Position in der Vertriebsabteilung eines kleinen, inhabergeführten Unternehmens in Bremen. Gute Vertriebsorganisation und sicheres Auftreten werden erwartet.', '/img/Waterfront%20Office%20Meeting%20Dialogue2.png', true, 70),
  ('regionalleiter', 'Regionalleiter / Regional Manager (m/w/d)', 'Wir suchen für die Verkaufsregion Nürnberg / Würzburg / Frankfurt eine leistungs- und führungsorientierte Persönlichkeit mit Marktkenntnis.', '/img/Dusk%20Waterfront%20Executive%20Meeting.png', true, 80)
on conflict (slug) do nothing;

notify pgrst, 'reload schema';
