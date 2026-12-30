create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.site_content (
  id uuid primary key default gen_random_uuid(),
  page_path text not null,
  content_key text not null,
  section_name text not null default 'General',
  label text not null,
  content_type text not null default 'text'
    check (content_type in ('text', 'image', 'url')),
  content_value text not null,
  sort_order integer not null default 0 check (sort_order >= 0),
  is_published boolean not null default true,
  updated_at timestamptz not null default now(),
  unique (page_path, content_key)
);

create table if not exists public.site_pages (
  page_id text primary key,
  page_path text not null unique,
  title text not null,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.dynamic_pages (
  page_id text primary key,
  page_path text not null unique,
  parent_path text not null,
  title text not null,
  is_published boolean not null default false,
  navigation_placement text not null default 'none',
  navigation_parent text,
  published_sections jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint dynamic_pages_page_id_format
    check (page_id ~ '^dynamic_[a-f0-9-]{36}$'),
  constraint dynamic_pages_path_format
    check (
      page_path ~ '^/[a-z0-9]+(-[a-z0-9]+)*(?:/[a-z0-9]+(-[a-z0-9]+)*)*$'
    )
);

alter table public.dynamic_pages
    add column if not exists navigation_placement text not null default 'none',
    add column if not exists navigation_parent text;

alter table public.dynamic_pages
    drop constraint if exists dynamic_pages_navigation_placement_check;
alter table public.dynamic_pages
    add constraint dynamic_pages_navigation_placement_check
    check (
      (navigation_placement = 'none' and navigation_parent is null)
      or (
        navigation_placement = 'header'
        and navigation_parent in (
          'unternehmensberatung',
          'personalberatung',
          'karriereberatung',
          'ueber-uns'
        )
      )
      or (
        navigation_placement = 'footer'
        and navigation_parent in (
          'service.0',
          'service.1',
          'service.2',
          'service.3',
          'service.4',
          'service.5'
        )
      )
    );

create table if not exists public.dynamic_page_drafts (
    page_id text primary key
      references public.dynamic_pages (page_id) on delete cascade,
    sections jsonb not null default '{}'::jsonb,
    updated_at timestamptz not null default now()
);

create table if not exists public.site_seo_metadata (
  page_path text primary key,
  title text not null,
  description text not null,
  keywords text[] not null default '{}',
  robots_index boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.site_page_urls (
  page_id text primary key,
  source_path text not null unique,
  current_path text not null unique,
  previous_paths text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.site_content
  add column if not exists section_name text not null default 'General';

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  category text not null,
  excerpt text not null default '',
  body text not null default '',
  cover_image text not null default '',
  cover_image_alt text not null default '',
  published_at timestamptz not null default now(),
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.job_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null,
  description text not null default '',
  image_url text not null default '/img/focused-office-discussion.png',
  job_location text not null default '',
  job_postal_code text not null default '',
  job_region text not null default '',
  job_country text not null default '',
  date_posted date,
  valid_through date,
  employment_type text not null default '',
  application_url text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ebooks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (length(slug) <= 100 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) between 1 and 200),
  short_description text not null check (length(trim(short_description)) between 1 and 500),
  full_description text not null check (length(full_description) <= 100000),
  key_information text not null default '' check (length(key_information) <= 5000),
  cover_image text not null check (length(cover_image) <= 2048),
  button_text text not null default 'Jetzt kaufen'
    check (length(trim(button_text)) between 1 and 100),
  checkout_url text not null default '' check (length(checkout_url) <= 2048),
  pdf_storage_path text,
  price_cents integer not null default 0 check (price_cents >= 0),
  currency text not null default 'EUR'
    check (currency = 'EUR'),
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ebook_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete restrict,
  ebook_id uuid references public.ebooks (id) on delete set null,
  customer_name text not null default '',
  customer_email text not null default '',
  amount_cents integer not null check (amount_cents >= 0),
  currency text not null check (currency = 'EUR'),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'successful', 'failed', 'refunded')),
  payment_provider text,
  provider_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  paid_at timestamptz,
  unique (payment_provider, provider_reference)
);

alter table public.job_posts
  add column if not exists job_location text not null default '',
  add column if not exists job_postal_code text not null default '',
  add column if not exists job_region text not null default '',
  add column if not exists job_country text not null default '',
  add column if not exists date_posted date,
  add column if not exists valid_through date,
  add column if not exists employment_type text not null default '',
  add column if not exists application_url text not null default '';

create index if not exists site_content_page_order_idx
  on public.site_content (page_path, sort_order);

create index if not exists blog_posts_published_order_idx
  on public.blog_posts (is_published, published_at desc, sort_order);

create index if not exists job_posts_published_order_idx
  on public.job_posts (is_published, sort_order, title);

create index if not exists ebooks_published_order_idx
  on public.ebooks (is_published, sort_order, created_at desc);

create or replace function public.set_site_content_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_site_content_updated_at on public.site_content;
create trigger set_site_content_updated_at
  before update on public.site_content
  for each row
  execute function public.set_site_content_updated_at();

drop trigger if exists set_blog_posts_updated_at on public.blog_posts;
create trigger set_blog_posts_updated_at
  before update on public.blog_posts
  for each row
  execute function public.set_site_content_updated_at();

drop trigger if exists set_job_posts_updated_at on public.job_posts;
create trigger set_job_posts_updated_at
  before update on public.job_posts
  for each row
  execute function public.set_site_content_updated_at();

drop trigger if exists set_ebooks_updated_at on public.ebooks;
create trigger set_ebooks_updated_at
  before update on public.ebooks
  for each row
  execute function public.set_site_content_updated_at();

drop trigger if exists set_site_pages_updated_at on public.site_pages;
create trigger set_site_pages_updated_at
  before update on public.site_pages
  for each row
  execute function public.set_site_content_updated_at();

create index if not exists dynamic_pages_published_path_idx
  on public.dynamic_pages (page_path)
  where is_published = true;

drop trigger if exists set_dynamic_pages_updated_at on public.dynamic_pages;
create trigger set_dynamic_pages_updated_at
  before update on public.dynamic_pages
  for each row
  execute function public.set_site_content_updated_at();

drop trigger if exists set_dynamic_page_drafts_updated_at on public.dynamic_page_drafts;
create trigger set_dynamic_page_drafts_updated_at
  before update on public.dynamic_page_drafts
  for each row
  execute function public.set_site_content_updated_at();

create or replace function public.is_site_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

alter table public.admin_users enable row level security;
alter table public.site_content enable row level security;
alter table public.site_pages enable row level security;
alter table public.dynamic_pages enable row level security;
alter table public.dynamic_page_drafts enable row level security;
alter table public.site_seo_metadata enable row level security;
alter table public.site_page_urls enable row level security;
alter table public.blog_posts enable row level security;
alter table public.job_posts enable row level security;
alter table public.ebooks enable row level security;
alter table public.ebook_orders enable row level security;

drop policy if exists "Admins can view their own admin record"
  on public.admin_users;
create policy "Admins can view their own admin record"
  on public.admin_users
  for select
  to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Published site content is readable"
  on public.site_content;
create policy "Published site content is readable"
  on public.site_content
  for select
  to anon, authenticated
  using (is_published or (select public.is_site_admin()));

drop policy if exists "Admins can insert site content"
  on public.site_content;
create policy "Admins can insert site content"
  on public.site_content
  for insert
  to authenticated
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can manage dynamic page drafts"
  on public.dynamic_page_drafts;
create policy "Admins can manage dynamic page drafts"
  on public.dynamic_page_drafts
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Public can view published dynamic pages"
  on public.dynamic_pages;
create policy "Public can view published dynamic pages"
  on public.dynamic_pages
  for select
  to anon, authenticated
  using (is_published = true or (select public.is_site_admin()));

drop policy if exists "Admins can manage dynamic pages"
  on public.dynamic_pages;
create policy "Admins can manage dynamic pages"
  on public.dynamic_pages
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can update site content"
  on public.site_content;
create policy "Admins can update site content"
  on public.site_content
  for update
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can delete site content"
  on public.site_content;
create policy "Admins can delete site content"
  on public.site_content
  for delete
  to authenticated
  using ((select public.is_site_admin()));

drop policy if exists "Admins can manage site pages"
  on public.site_pages;
create policy "Admins can manage site pages"
  on public.site_pages
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

grant select on public.site_content to anon, authenticated;
grant insert, update, delete on public.site_content to authenticated;
grant select, insert, update, delete on public.site_pages to authenticated;
grant select on public.dynamic_pages to anon, authenticated;
grant insert, update, delete on public.dynamic_pages to authenticated;
grant select, insert, update, delete on public.dynamic_page_drafts to authenticated;
grant select on public.site_seo_metadata to anon, authenticated;
grant insert, update, delete on public.site_seo_metadata to authenticated;
grant select on public.site_page_urls to anon, authenticated;
grant insert, update, delete on public.site_page_urls to authenticated;
grant select on public.admin_users to authenticated;
grant execute on function public.is_site_admin() to anon, authenticated;

drop policy if exists "SEO metadata is publicly readable"
  on public.site_seo_metadata;
create policy "SEO metadata is publicly readable"
  on public.site_seo_metadata
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage SEO metadata"
  on public.site_seo_metadata;
create policy "Admins can manage SEO metadata"
  on public.site_seo_metadata
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Page URLs are publicly readable"
  on public.site_page_urls;
create policy "Page URLs are publicly readable"
  on public.site_page_urls
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage page URLs"
  on public.site_page_urls;
create policy "Admins can manage page URLs"
  on public.site_page_urls
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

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

drop policy if exists "Published blog posts are readable"
  on public.blog_posts;
create policy "Published blog posts are readable"
  on public.blog_posts
  for select
  to anon, authenticated
  using (
    (
      is_published
      and published_at <= now()
    )
    or (select public.is_site_admin())
  );

drop policy if exists "Admins can insert blog posts"
  on public.blog_posts;
create policy "Admins can insert blog posts"
  on public.blog_posts
  for insert
  to authenticated
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can update blog posts"
  on public.blog_posts;
create policy "Admins can update blog posts"
  on public.blog_posts
  for update
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can delete blog posts"
  on public.blog_posts;
create policy "Admins can delete blog posts"
  on public.blog_posts
  for delete
  to authenticated
  using ((select public.is_site_admin()));

grant select on public.blog_posts to anon, authenticated;
grant insert, update, delete on public.blog_posts to authenticated;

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

drop policy if exists "Published ebooks are readable" on public.ebooks;
create policy "Published ebooks are readable"
  on public.ebooks
  for select
  to anon, authenticated
  using (is_published or (select public.is_site_admin()));

drop policy if exists "Admins can manage ebooks" on public.ebooks;
create policy "Admins can manage ebooks"
  on public.ebooks
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

grant select on public.ebooks to anon, authenticated;
grant insert, update, delete on public.ebooks to authenticated;
revoke all on public.ebook_orders from anon, authenticated;

-- After creating the administrator in Supabase Auth, grant access with:
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'admin@example.com'
-- on conflict (user_id) do nothing;

insert into public.site_content
  (page_path, section_name, content_key, label, content_type, content_value, sort_order)
values
  ('/', 'Hero & Startseite', 'home.hero.title_line1', 'Überschrift – erste Zeile', 'text', 'Hanseatische Klarheit.', 10),
  ('/', 'Hero & Startseite', 'home.hero.title_highlight', 'Überschrift – hervorgehobener Text', 'text', 'Strategische Exzellenz', 20),
  ('/', 'Hero & Startseite', 'home.hero.title_suffix', 'Überschrift – Schluss', 'text', ' auf Spitzenebene.', 30),
  ('/', 'Hero & Startseite', 'home.hero.quote', 'Leitspruch', 'text', '„Ihr Erfolg ist unser Ziel.“', 40),
  ('/', 'Hero & Startseite', 'home.hero.primary_cta', 'Primärer Button', 'text', 'Erstgespräch anfragen', 50),
  ('/', 'Hero & Startseite', 'home.hero.primary_href', 'Primärer Button – Ziel', 'url', '#kontakt', 55),
  ('/', 'Hero & Startseite', 'home.hero.secondary_cta', 'Sekundärer Button', 'text', 'Leistungen erkunden', 60),
  ('/', 'Hero & Startseite', 'home.hero.secondary_href', 'Sekundärer Button – Ziel', 'url', '#unternehmensberatung', 65),
  ('/', 'Hero & Startseite', 'home.hero.poster', 'Hintergrundbild / Video-Vorschaubild', 'image', '/img/modern-canal-side-office-building.png', 70),
  ('/', 'Kopfbereich', 'home.header.hamburg_phone_label', 'Hamburg – Bezeichnung', 'text', 'Hamburg', 1),
  ('/', 'Kopfbereich', 'home.header.hamburg_phone', 'Hamburg – Telefonnummer', 'text', '040 - 85 37 22 26', 2),
  ('/', 'Kopfbereich', 'home.header.bremen_phone_label', 'Bremen – Bezeichnung', 'text', 'Bremen', 3),
  ('/', 'Kopfbereich', 'home.header.bremen_phone', 'Bremen – Telefonnummer', 'text', '0421 - 24 43 039', 4),
  ('/', 'Kopfbereich', 'home.header.brand', 'Unternehmensname', 'text', 'Schultz & Partner', 5),
  ('/', 'Kopfbereich', 'home.header.tagline', 'Unternehmensbeschreibung', 'text', 'Unternehmensberatung & Personalberatung', 6),
  ('/', 'Personalberatung', 'home.recruitment.eyebrow', 'Kleine Überschrift', 'text', 'Unser Angebot an Dienstleistungen', 100),
  ('/', 'Personalberatung', 'home.recruitment.title', 'Bereichsüberschrift', 'text', 'Personalberatung und Headhunting', 110),
  ('/', 'Personalberatung', 'home.recruitment.intro_left', 'Einleitung – linker Absatz 1', 'text', 'Die Auswahl, Motivation und langfristige Bindung von Mitarbeitern zählt heute zu den wichtigsten Aufgaben eines Unternehmens. Wir decken das gesamte Spektrum moderner Personalwirtschaft ab – vom Recruiting über Bindung und Coaching bis zum Outplacement.', 120),
  ('/', 'Personalberatung', 'home.recruitment.intro_left_2', 'Einleitung – linker Absatz 2', 'text', 'Unser Ziel ist es, Sie in folgenden Bereichen zu unterstützen: systematische Auswahl von Führungskräften und Spezialisten (Executive Search und Headhunting), HR- und Interimmanagement sowie Karriereberatung und Coaching bei beruflichen und persönlichen Veränderungsprozessen.', 130),
  ('/', 'Personalberatung', 'home.recruitment.intro_right', 'Einleitung – rechter Absatz', 'text', 'Wir stellen höchste Ansprüche an die Lösung der Aufgabenstellung und an uns selbst. Unseren Erfolg messen wir an der Qualität und Nachhaltigkeit der erzielten Lösungen. Mit unserer Erfahrung erfüllen wir die Wünsche unserer Kunden.', 140),
  ('/', 'Personalberatung', 'home.recruitment.closing', 'Abschlusssatz', 'text', 'Wir freuen uns auf eine Zusammenarbeit mit Ihnen!', 150),
  ('/', 'Personalberatung', 'home.recruitment.format', 'Beratungsformat', 'text', 'Wir beraten sowohl vor Ort als auch im Online-Format.', 160),
  ('/', 'Personalberatung', 'home.recruitment.services.0.title', 'Karte 1 – Überschrift', 'text', 'Personalberatung', 170),
  ('/', 'Personalberatung', 'home.recruitment.services.0.description', 'Karte 1 – Beschreibung', 'text', 'Sie haben einen Personalengpass und benötigen kurz- oder längerfristig Unterstützung? Wir finden die passende Lösung für Ihre Personalfragen.', 180),
  ('/', 'Personalberatung', 'home.recruitment.services.0.image', 'Karte 1 – Bild', 'image', '/img/focused-office-discussion.png', 190),
  ('/', 'Personalberatung', 'home.recruitment.services.0.image_alt', 'Karte 1 – Bildbeschreibung', 'text', 'Zwei Kollegen besprechen gemeinsam Unterlagen', 200),
  ('/', 'Personalberatung', 'home.recruitment.services.0.request_label', 'Karte 1 – Button 1', 'text', 'Personalberatung anfragen', 210),
  ('/', 'Personalberatung', 'home.recruitment.services.0.more_label', 'Karte 1 – Button 2', 'text', 'Mehr zur Personalberatung', 220),
  ('/', 'Personalberatung', 'home.recruitment.services.0.more_href', 'Karte 1 – Zielseite', 'url', '/personalberatung/hr-management', 230),
  ('/', 'Personalberatung', 'home.recruitment.services.0.contact_href', 'Karte 1 – Kontaktziel', 'url', '#kontakt', 235),
  ('/', 'Personalberatung', 'home.recruitment.services.1.title', 'Karte 2 – Überschrift', 'text', 'Karriereberatung', 240),
  ('/', 'Personalberatung', 'home.recruitment.services.1.description', 'Karte 2 – Beschreibung', 'text', 'Sie planen eine berufliche Neuorientierung oder möchten Ihren Wert am Markt testen und wissen nicht, wie Sie vorgehen sollen?', 250),
  ('/', 'Personalberatung', 'home.recruitment.services.1.image', 'Karte 2 – Bild', 'image', '/img/waterfront-office-meeting-dialogue.png', 260),
  ('/', 'Personalberatung', 'home.recruitment.services.1.image_alt', 'Karte 2 – Bildbeschreibung', 'text', 'Beratungsgespräch in einem modernen Büro', 270),
  ('/', 'Personalberatung', 'home.recruitment.services.1.request_label', 'Karte 2 – Button 1', 'text', 'Karriereberatung anfragen', 280),
  ('/', 'Personalberatung', 'home.recruitment.services.1.more_label', 'Karte 2 – Button 2', 'text', 'Mehr zur Karriereberatung', 290),
  ('/', 'Personalberatung', 'home.recruitment.services.1.more_href', 'Karte 2 – Zielseite', 'url', '/personalberatung/karriereberatung', 300),
  ('/', 'Personalberatung', 'home.recruitment.services.1.contact_href', 'Karte 2 – Kontaktziel', 'url', '#kontakt', 305),
  ('/', 'Personalberatung', 'home.recruitment.services.2.title', 'Karte 3 – Überschrift', 'text', 'Headhunting', 310),
  ('/', 'Personalberatung', 'home.recruitment.services.2.description', 'Karte 3 – Beschreibung', 'text', 'Wir verbinden langjährige Erfahrung aus mittelständischen und konzernverbundenen Unternehmen mit fundierter Expertise in Personalberatung und Headhunting.', 320),
  ('/', 'Personalberatung', 'home.recruitment.services.2.image', 'Karte 3 – Bild', 'image', '/img/executive-boardroom-discussion.png', 330),
  ('/', 'Personalberatung', 'home.recruitment.services.2.image_alt', 'Karte 3 – Bildbeschreibung', 'text', 'Führungskräfte im Gespräch am Konferenztisch', 340),
  ('/', 'Personalberatung', 'home.recruitment.services.2.request_label', 'Karte 3 – Button 1', 'text', 'Headhunting anfragen', 350),
  ('/', 'Personalberatung', 'home.recruitment.services.2.more_label', 'Karte 3 – Button 2', 'text', 'Mehr zum Headhunting', 360),
  ('/', 'Personalberatung', 'home.recruitment.services.2.more_href', 'Karte 3 – Zielseite', 'url', '/personalberatung#headhunting', 370),
  ('/', 'Personalberatung', 'home.recruitment.services.2.contact_href', 'Karte 3 – Kontaktziel', 'url', '#kontakt', 375),
  ('/', 'Unternehmensberatung', 'home.business.eyebrow', 'Kleine Überschrift', 'text', 'Geschäftsbereich 01', 400),
  ('/', 'Unternehmensberatung', 'home.business.title', 'Bereichsüberschrift', 'text', 'Unternehmensberatung', 410),
  ('/', 'Unternehmensberatung', 'home.business.description', 'Einleitung', 'text', 'Wir sind auf den Mittelstand ausgerichtete Experten für Transformation, Restrukturierung und ganzheitliche M&A-Integration. Wir beraten sowohl vor Ort als auch in flexiblen Formaten.', 420),
  ('/', 'Unternehmensberatung', 'home.business.link_label', 'Linktext zur Leistungsseite', 'text', 'Mehr zur Unternehmensberatung', 430),
  ('/', 'Unternehmensberatung', 'home.business.link_href', 'Zielseite', 'url', '/unternehmensberatung', 440),
  ('/', 'Unternehmensberatung', 'home.business.request_label', 'Karten-Linktext', 'text', 'Leistung anfragen', 450),
  ('/', 'Unternehmensberatung', 'home.business.request_href', 'Karten-Linkziel', 'url', '#kontakt', 455),
  ('/', 'Unternehmensberatung', 'home.business.practice.0.focus', 'Leistung 1 – Schwerpunkt', 'text', 'Zukunftsfähigkeit', 460),
  ('/', 'Unternehmensberatung', 'home.business.practice.0.title', 'Leistung 1 – Überschrift', 'text', 'Strategische Neuausrichtung', 470),
  ('/', 'Unternehmensberatung', 'home.business.practice.0.description', 'Leistung 1 – Beschreibung', 'text', 'Ein dauerhaft erfolgreiches Unternehmen zeichnet sich dadurch aus, dass es seine Strategien, Kernkompetenzen und Geschäftsmodelle regelmäßig hinterfragt und anpasst.', 480),
  ('/', 'Unternehmensberatung', 'home.business.practice.0.image', 'Leistung 1 – Bild', 'image', '/img/strategische-neuausrichtung-im-konferenzraum-1.png', 490),
  ('/', 'Unternehmensberatung', 'home.business.practice.0.image_alt', 'Leistung 1 – Bildbeschreibung', 'text', 'Strategische Neuausrichtung im Konferenzraum', 500),
  ('/', 'Unternehmensberatung', 'home.business.practice.1.focus', 'Leistung 2 – Schwerpunkt', 'text', 'Krisenfestigkeit', 510),
  ('/', 'Unternehmensberatung', 'home.business.practice.1.title', 'Leistung 2 – Überschrift', 'text', 'Restrukturierung', 520),
  ('/', 'Unternehmensberatung', 'home.business.practice.1.description', 'Leistung 2 – Beschreibung', 'text', 'Wenn Marktumbrüche rasches Handeln fordern: Begleitung von Sanierungsgutachten, Liquiditätssicherung und vertrauensbildenden Maßnahmen gegenüber Banken und Gläubigern.', 530),
  ('/', 'Unternehmensberatung', 'home.business.practice.1.image', 'Leistung 2 – Bild', 'image', '/img/corporate-strategy-meeting-and-action-plan-1.png', 540),
  ('/', 'Unternehmensberatung', 'home.business.practice.1.image_alt', 'Leistung 2 – Bildbeschreibung', 'text', 'Team entwickelt gemeinsam einen Unternehmensplan', 550),
  ('/', 'Unternehmensberatung', 'home.business.practice.2.focus', 'Leistung 3 – Schwerpunkt', 'text', 'Wertschöpfung', 560),
  ('/', 'Unternehmensberatung', 'home.business.practice.2.title', 'Leistung 3 – Überschrift', 'text', 'Post Merger Integration (PMI)', 570),
  ('/', 'Unternehmensberatung', 'home.business.practice.2.description', 'Leistung 3 – Beschreibung', 'text', 'Post Merger Integration und Change Management sind der Schlüssel zum Erfolg nach der Akquisition. Wir realisieren Synergien und harmonisieren Unternehmenskulturen.', 580),
  ('/', 'Unternehmensberatung', 'home.business.practice.2.image', 'Leistung 3 – Bild', 'image', '/img/executive-boardroom-discussion.png', 590),
  ('/', 'Unternehmensberatung', 'home.business.practice.2.image_alt', 'Leistung 3 – Bildbeschreibung', 'text', 'Führungskräfte besprechen eine Unternehmensentscheidung', 600),
  ('/', 'Kompetenzbereiche', 'home.sharpest.eyebrow', 'Kleine Überschrift', 'text', 'Ganzheitliche Begleitung', 700),
  ('/', 'Kompetenzbereiche', 'home.sharpest.title', 'Titel – erster Teil', 'text', 'Where we do our', 710),
  ('/', 'Kompetenzbereiche', 'home.sharpest.title_highlight', 'Titel – Hervorhebung', 'text', 'sharpest work.', 720),
  ('/', 'Kompetenzbereiche', 'home.sharpest.description', 'Einleitung', 'text', 'Veränderungen verlangen simultane Antworten: strategisch, organisatorisch und personell. Wir verknüpfen exekutive Beratung mit gezielter Headhunting-Kompetenz.', 730),
  ('/', 'Kompetenzbereiche', 'home.sharpest.focus_label', 'Karussell – Badge', 'text', 'Fokus Disziplin', 740),
  ('/', 'Kompetenzbereiche', 'home.sharpest.cta_label', 'Karussell – Button', 'text', 'Book a Consultation', 750),
  ('/', 'Kompetenzbereiche', 'home.sharpest.cta_href', 'Karussell – Button-Ziel', 'url', '#kontakt', 755),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.0.title', 'Bereich 1 – Überschrift', 'text', 'Corporate Strategy & Governance', 760),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.0.description', 'Bereich 1 – Beschreibung', 'text', 'We help you position, prioritise, and commit to a direction, one that holds up when the pressure comes. Pragmatische Neuausrichtung ohne akademische Umwege.', 770),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.0.image', 'Bereich 1 – Bild', 'image', '/img/creative-collaboration-at-the-idea-board.png', 780),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.0.image_alt', 'Bereich 1 – Bildbeschreibung', 'text', 'Colleagues working together at an idea board', 790),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.1.title', 'Bereich 2 – Überschrift', 'text', 'Corporate Finance', 800),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.1.description', 'Bereich 2 – Beschreibung', 'text', 'We bring clarity to capital structure, transactions, and valuation, so the numbers behind your next move add up.', 810),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.1.image', 'Bereich 2 – Bild', 'image', '/img/collaborative-office-document-review.png', 820),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.1.image_alt', 'Bereich 2 – Bildbeschreibung', 'text', 'Colleagues reviewing business documents together', 830),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.2.title', 'Bereich 3 – Überschrift', 'text', 'Governance & Boards', 840),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.2.description', 'Bereich 3 – Beschreibung', 'text', 'We sharpen the conversations and structures behind important decisions, making governance a source of strength.', 850),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.2.image', 'Bereich 3 – Bild', 'image', '/img/executive-boardroom-discussion.png', 860),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.2.image_alt', 'Bereich 3 – Bildbeschreibung', 'text', 'Executives discussing a decision around a boardroom table', 870),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.3.title', 'Bereich 4 – Überschrift', 'text', 'Growth', 880),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.3.description', 'Bereich 4 – Beschreibung', 'text', 'We help you spot the next growth curve and commit to it before the current one flattens out.', 890),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.3.image', 'Bereich 4 – Bild', 'image', '/img/modern-office-presentation-around-the-table-1.png', 900),
  ('/', 'Kompetenzbereiche', 'home.sharpest.area.3.image_alt', 'Bereich 4 – Bildbeschreibung', 'text', 'A team discussing a presentation around a table', 910),
  ('/', 'Referenzen & Mandate', 'home.references.eyebrow', 'Kleine Überschrift', 'text', 'Referenzen & Mandatspraxis', 1000),
  ('/', 'Referenzen & Mandate', 'home.references.title', 'Bereichsüberschrift', 'text', 'Souveräne Weichenstellungen im Markt', 1010),
  ('/', 'Referenzen & Mandate', 'home.references.description', 'Einleitung', 'text', 'Diskretion ist unser oberstes Gebot. Wir schützen die Identität unserer Klienten und agieren geräuschlos im Hintergrund.', 1020),
  ('/', 'Referenzen & Mandate', 'home.references.feature.image', 'Standortkarte – Bild', 'image', '/img/modern-canal-side-office-building.png', 1030),
  ('/', 'Referenzen & Mandate', 'home.references.feature.image_alt', 'Standortkarte – Bildbeschreibung', 'text', 'Modernes Bürogebäude am Hamburger Kanal', 1040),
  ('/', 'Referenzen & Mandate', 'home.references.feature.image_label', 'Standortkarte – Bildlabel', 'text', 'Flaggschiff Kanzleisitz', 1050),
  ('/', 'Referenzen & Mandate', 'home.references.feature.eyebrow', 'Standortkarte – Kleine Überschrift', 'text', 'Hanseatische Exzellenz seit 1998', 1060),
  ('/', 'Referenzen & Mandate', 'home.references.feature.title', 'Standortkarte – Überschrift', 'text', 'Neuer Wall 50 – Im pulsierenden Zentrum der Hamburger Wirtschaft', 1070),
  ('/', 'Referenzen & Mandate', 'home.references.feature.description', 'Standortkarte – Beschreibung', 'text', 'Direkt am Alsterfleet empfangen wir Vorstände, Aufsichtsräte und Unternehmer zu diskreten Beratungsgesprächen. Von hier aus steuern wir bundesweite Restrukturierungs- und Personalmandate mit kompromissloser Präzision.', 1080),
  ('/', 'Referenzen & Mandate', 'home.references.feature.stat1.value', 'Kennzahl 1 – Wert', 'text', '14 Tage', 1090),
  ('/', 'Referenzen & Mandate', 'home.references.feature.stat1.label', 'Kennzahl 1 – Bezeichnung', 'text', 'Shortlist-Garantie', 1100),
  ('/', 'Referenzen & Mandate', 'home.references.feature.stat2.value', 'Kennzahl 2 – Wert', 'text', '100%', 1110),
  ('/', 'Referenzen & Mandate', 'home.references.feature.stat2.label', 'Kennzahl 2 – Bezeichnung', 'text', 'Anonymitäts-Garantie', 1120),
  ('/', 'Referenzen & Mandate', 'home.references.feature.cta', 'Standortkarte – Button', 'text', 'Standort ansehen', 1130),
  ('/', 'Referenzen & Mandate', 'home.references.feature.cta_href', 'Standortkarte – Button-Ziel', 'url', '#kontakt', 1135),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.0.sector', 'Mandat 1 – Branche', 'text', 'Automotive • Zulieferer', 1140),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.0.title', 'Mandat 1 – Überschrift', 'text', 'Sanierung & CRO-Besetzung', 1150),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.0.description', 'Mandat 1 – Beschreibung', 'text', 'Erfolgreiche Refinanzierung von 85 Mio. € Verbindlichkeiten und Besetzung eines Interims-Vorstands innerhalb von 72 Stunden.', 1160),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.0.result', 'Mandat 1 – Ergebnis', 'text', 'Fortführung gesichert • 620 Arbeitsplätze erhalten', 1170),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.1.sector', 'Mandat 2 – Branche', 'text', 'Maritime Industrie • Hamburg', 1180),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.1.title', 'Mandat 2 – Überschrift', 'text', 'C-Level Executive Search Nachfolge', 1190),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.1.description', 'Mandat 2 – Beschreibung', 'text', 'Diskrete Rekrutierung eines neuen CEO für ein inhabergeführtes Logistikunternehmen im Hamburger Hafen ohne Informationsverlust im Markt.', 1200),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.1.result', 'Mandat 2 – Ergebnis', 'text', 'Besetzung in 6 Wochen • 100% Cultural Fit', 1210),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.2.sector', 'Mandat 3 – Branche', 'text', 'Maschinenbau • Bremen', 1220),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.2.title', 'Mandat 3 – Überschrift', 'text', 'Post Merger Integration (PMI)', 1230),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.2.description', 'Mandat 3 – Beschreibung', 'text', 'Strategische Begleitung der Verschmelzung zweier Technologieführer, Harmonisierung der C-Suite und IT-Konsolidierung.', 1240),
  ('/', 'Referenzen & Mandate', 'home.references.mandate.2.result', 'Mandat 3 – Ergebnis', 'text', 'Realisierung von 12 Mio. € Synergien', 1250),
  ('/', 'Unsere Haltung', 'home.values.image', 'Bild', 'image', '/img/warm-minimalist-consultation-around-table.png', 1300),
  ('/', 'Unsere Haltung', 'home.values.image_alt', 'Bildbeschreibung', 'text', 'Führungskräfte im vertraulichen Gespräch', 1310),
  ('/', 'Unsere Haltung', 'home.values.eyebrow', 'Kleine Überschrift', 'text', 'Unsere Haltung', 1320),
  ('/', 'Unsere Haltung', 'home.values.title_prefix', 'Titel – erster Teil', 'text', 'Built for the', 1330),
  ('/', 'Unsere Haltung', 'home.values.title_highlight', 'Titel – Hervorhebung', 'text', 'hardest decisions', 1340),
  ('/', 'Unsere Haltung', 'home.values.title_suffix', 'Titel – Schluss', 'text', 'without obvious answers.', 1350),
  ('/', 'Unsere Haltung', 'home.values.description', 'Einleitung', 'text', 'The obvious decisions don’t need us. We exist for the ones that keep founders and boards awake, where the right call is rarely clear and consequences are lasting. That is exactly where we work.', 1360),
  ('/', 'Unsere Haltung', 'home.values.value.0.symbol', 'Wert 1 – Symbol', 'text', '↓', 1370),
  ('/', 'Unsere Haltung', 'home.values.value.0.title', 'Wert 1 – Überschrift', 'text', 'We stay', 1380),
  ('/', 'Unsere Haltung', 'home.values.value.0.description', 'Wert 1 – Beschreibung', 'text', 'Not a deck and a handshake. We''re there until the call is made, and through what follows. Operative Umsetzung zählt.', 1390),
  ('/', 'Unsere Haltung', 'home.values.value.1.symbol', 'Wert 2 – Symbol', 'text', '≠', 1400),
  ('/', 'Unsere Haltung', 'home.values.value.1.title', 'Wert 2 – Überschrift', 'text', 'We''re honest', 1410),
  ('/', 'Unsere Haltung', 'home.values.value.1.description', 'Wert 2 – Beschreibung', 'text', 'We say what the decision needs, not what you hoped to hear, even when it stings the most. Hanseatische Klarheit.', 1420),
  ('/', 'Kontakt', 'home.contact.eyebrow', 'Kleine Überschrift', 'text', 'PERSÖNLICHE PRÄSENZ', 1500),
  ('/', 'Kontakt', 'home.contact.title', 'Bereichsüberschrift', 'text', 'In Hamburg & Bremen zu Hause', 1510),
  ('/', 'Kontakt', 'home.contact.description', 'Einleitung', 'text', 'Verwurzelt im hanseatischen Wirtschaftsraum, bundesweit vernetzt. Wir empfangen Sie diskret in unseren Kanzleiräumen am Neuen Wall sowie in unserem Bremer Büro.', 1520),
  ('/', 'Kontakt', 'home.contact.hamburg.eyebrow', 'Hamburg – Kleine Überschrift', 'text', 'UNSER BÜRO IN HAMBURG', 1530),
  ('/', 'Kontakt', 'home.contact.hamburg.title', 'Hamburg – Standorttitel', 'text', 'Hamburg – Neuer Wall 50', 1540),
  ('/', 'Kontakt', 'home.contact.hamburg.address', 'Hamburg – Adresse', 'text', '20354 Hamburg • Direkt am Alsterfleet', 1550),
  ('/', 'Kontakt', 'home.contact.hamburg.phone', 'Hamburg – Telefon', 'text', '040 - 85 37 22 26', 1560),
  ('/', 'Kontakt', 'home.contact.hamburg.fax', 'Hamburg – Fax', 'text', '040 - 85 37 20 77', 1570),
  ('/', 'Kontakt', 'home.contact.hamburg.email', 'Hamburg – E-Mail', 'text', 'hamburg@schultz-partners.de', 1580),
  ('/', 'Kontakt', 'home.contact.bremen.eyebrow', 'Bremen – Kleine Überschrift', 'text', 'UNSER BÜRO IN BREMEN', 1590),
  ('/', 'Kontakt', 'home.contact.bremen.title', 'Bremen – Standorttitel', 'text', 'Bremen – Neidenburger Straße 12', 1600),
  ('/', 'Kontakt', 'home.contact.bremen.address', 'Bremen – Adresse', 'text', '28207 Bremen', 1610),
  ('/', 'Kontakt', 'home.contact.bremen.phone', 'Bremen – Telefon', 'text', '0421 - 24 43 039', 1620),
  ('/', 'Kontakt', 'home.contact.bremen.fax', 'Bremen – Fax', 'text', '0421-445111', 1630),
  ('/', 'Kontakt', 'home.contact.bremen.email', 'Bremen – E-Mail', 'text', 'bremen@schultz-partners.de', 1640),
  ('/', 'Kontakt', 'home.contact.membership.title', 'Mitgliedschaft – Titel', 'text', 'Akkreditiertes Mitglied im BDU', 1650),
  ('/', 'Kontakt', 'home.contact.membership.description', 'Mitgliedschaft – Beschreibung', 'text', 'Bundesverband Deutscher Unternehmensberater e.V.', 1660),
  ('/', 'Kontakt', 'home.contact.form.badge', 'Kontaktformular – Badge', 'text', 'Streng Vertraulich', 1670),
  ('/', 'Kontakt', 'home.contact.form.title', 'Kontaktformular – Überschrift', 'text', 'Unverbindliches Erstgespräch vereinbaren', 1680),
  ('/', 'Kontakt', 'home.contact.form.description', 'Kontaktformular – Beschreibung', 'text', 'Schildern Sie uns Ihr Anliegen. Ihre Anfrage wird direkt an den ausgewählten Ansprechpartner gesendet.', 1690),
  ('/', 'Kontakt', 'home.contact.form.salutation_label', 'Kontaktformular – Feld Anrede', 'text', 'ANREDE', 1700),
  ('/', 'Kontakt', 'home.contact.form.first_name_label', 'Kontaktformular – Feld Vorname', 'text', 'VORNAME *', 1710),
  ('/', 'Kontakt', 'home.contact.form.first_name_placeholder', 'Kontaktformular – Platzhalter Vorname', 'text', 'Maximilian', 1720),
  ('/', 'Kontakt', 'home.contact.form.last_name_label', 'Kontaktformular – Feld Nachname', 'text', 'NACHNAME *', 1730),
  ('/', 'Kontakt', 'home.contact.form.last_name_placeholder', 'Kontaktformular – Platzhalter Nachname', 'text', 'Mustermann', 1740),
  ('/', 'Kontakt', 'home.contact.form.company_label', 'Kontaktformular – Feld Unternehmen', 'text', 'UNTERNEHMEN / POSITION', 1750),
  ('/', 'Kontakt', 'home.contact.form.company_placeholder', 'Kontaktformular – Platzhalter Unternehmen', 'text', 'z.B. Geschäftsführung, Beirat', 1760),
  ('/', 'Kontakt', 'home.contact.form.consulting_label', 'Kontaktformular – Feld Beratungsbereich', 'text', 'BERATUNGSBEREICH *', 1770),
  ('/', 'Kontakt', 'home.contact.form.email_label', 'Kontaktformular – Feld E-Mail', 'text', 'E-MAIL ADRESSE *', 1780),
  ('/', 'Kontakt', 'home.contact.form.email_placeholder', 'Kontaktformular – Platzhalter E-Mail', 'text', 'name@unternehmen.de', 1790),
  ('/', 'Kontakt', 'home.contact.form.phone_label', 'Kontaktformular – Feld Telefon', 'text', 'TELEFON / MOBILNUMMER', 1800),
  ('/', 'Kontakt', 'home.contact.form.phone_placeholder', 'Kontaktformular – Platzhalter Telefon', 'text', '+49 170 1234567', 1810),
  ('/', 'Kontakt', 'home.contact.form.message_label', 'Kontaktformular – Feld Anliegen', 'text', 'MANDATSSKIZZE / ANLIEGEN', 1820),
  ('/', 'Kontakt', 'home.contact.form.message_placeholder', 'Kontaktformular – Platzhalter Anliegen', 'text', 'Schildern Sie in wenigen Worten Rahmenbedingungen, zeitlichen Horizont und Zielsetzung...', 1830),
  ('/', 'Kontakt', 'home.contact.form.consent', 'Kontaktformular – Datenschutzhinweis', 'text', 'Ich willige in die vertrauliche Verarbeitung meiner Daten gemäß DSGVO zur Vorbereitung eines Kontaktaufnahme ein. Keine Weitergabe an Dritte.', 1840),
  ('/', 'Kontakt', 'home.contact.form.submit_label', 'Kontaktformular – Button', 'text', 'ANFRAGE DIREKT SENDEN', 1850),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.0.value', 'Kennzahl 1 – Wert', 'text', '25', 1900),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.0.suffix', 'Kennzahl 1 – Zusatzzeichen', 'text', '+', 1910),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.0.label', 'Kennzahl 1 – Bezeichnung', 'text', 'JAHRE EXPERTISE', 1920),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.0.description', 'Kennzahl 1 – Beschreibung', 'text', 'Hanseatische Tradition', 1930),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.1.value', 'Kennzahl 2 – Wert', 'text', '98', 1940),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.1.suffix', 'Kennzahl 2 – Zusatzzeichen', 'text', '%', 1950),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.1.label', 'Kennzahl 2 – Bezeichnung', 'text', 'BESETZUNGSQUOTE', 1960),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.1.description', 'Kennzahl 2 – Beschreibung', 'text', 'Vorstände & C-Level', 1970),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.2.value', 'Kennzahl 3 – Wert', 'text', '350', 1980),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.2.suffix', 'Kennzahl 3 – Zusatzzeichen', 'text', '+', 1990),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.2.label', 'Kennzahl 3 – Bezeichnung', 'text', 'MANDATE & PMI', 2000),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.2.description', 'Kennzahl 3 – Beschreibung', 'text', 'Erfolgreiche Projekte', 2010),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.3.value', 'Kennzahl 4 – Wert', 'text', '100', 2020),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.3.suffix', 'Kennzahl 4 – Zusatzzeichen', 'text', '%', 2030),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.3.label', 'Kennzahl 4 – Bezeichnung', 'text', 'INHABERGEFÜHRT', 2040),
  ('/', 'Zahlen & Fakten', 'home.stats.stat.3.description', 'Kennzahl 4 – Beschreibung', 'text', 'Persönliche Partnerführung', 2050),
  ('/', 'Footer', 'home.footer.brand', 'Unternehmensname', 'text', 'Schultz & Partner', 2100),
  ('/', 'Footer', 'home.footer.tagline', 'Unternehmensbeschreibung', 'text', 'Unternehmensberatung & Personalberatung', 2110),
  ('/', 'Footer', 'home.footer.description', 'Kurzbeschreibung', 'text', 'Hanseatische Unternehmensberatung und Personalberatung für den Mittelstand und Unternehmen im Wandel. Vertraulich, unabhängig, partnerschaftlich geführt.', 2120),
  ('/', 'Footer', 'home.footer.services_heading', 'Überschrift – Dienstleistungen', 'text', 'Dienstleistungen', 2130),
  ('/', 'Footer', 'home.footer.service.0.label', 'Leistung 1 – Linktext', 'text', 'Personalberatung', 2140),
  ('/', 'Footer', 'home.footer.service.0.href', 'Leistung 1 – Zielseite', 'url', '/personalberatung/hr-management', 2150),
  ('/', 'Footer', 'home.footer.service.1.label', 'Leistung 2 – Linktext', 'text', 'Karriereberatung & Coaching', 2160),
  ('/', 'Footer', 'home.footer.service.1.href', 'Leistung 2 – Zielseite', 'url', '/personalberatung/karriereberatung', 2170),
  ('/', 'Footer', 'home.footer.service.2.label', 'Leistung 3 – Linktext', 'text', 'Executive Search / Headhunting', 2180),
  ('/', 'Footer', 'home.footer.service.2.href', 'Leistung 3 – Zielseite', 'url', '/personalberatung#headhunting', 2190),
  ('/', 'Footer', 'home.footer.service.3.label', 'Leistung 4 – Linktext', 'text', 'Strategische Neuausrichtung', 2200),
  ('/', 'Footer', 'home.footer.service.3.href', 'Leistung 4 – Zielseite', 'url', '/unternehmensberatung/strategieberatung-operative-umsetzung', 2210),
  ('/', 'Footer', 'home.footer.service.4.label', 'Leistung 5 – Linktext', 'text', 'Restrukturierung', 2220),
  ('/', 'Footer', 'home.footer.service.4.href', 'Leistung 5 – Zielseite', 'url', '/unternehmensberatung/restrukturierungsberatung/', 2230),
  ('/', 'Footer', 'home.footer.service.5.label', 'Leistung 6 – Linktext', 'text', 'Post Merger Integration (PMI)', 2240),
  ('/', 'Footer', 'home.footer.service.5.href', 'Leistung 6 – Zielseite', 'url', '/unternehmensberatung/post-merger-integration', 2250),
  ('/', 'Footer', 'home.footer.hamburg_heading', 'Hamburg – Überschrift', 'text', 'Büro Hamburg', 2260),
  ('/', 'Footer', 'home.footer.hamburg_street', 'Hamburg – Straße', 'text', 'Neuer Wall 50', 2270),
  ('/', 'Footer', 'home.footer.hamburg_city', 'Hamburg – Postleitzahl und Ort', 'text', '20354 Hamburg', 2280),
  ('/', 'Footer', 'home.footer.hamburg_phone', 'Hamburg – Telefon', 'text', '040 - 85 37 22 26', 2290),
  ('/', 'Footer', 'home.footer.hamburg_fax', 'Hamburg – Fax', 'text', '040 - 85 37 20 77', 2300),
  ('/', 'Footer', 'home.footer.hamburg_email', 'Hamburg – E-Mail', 'text', 'hamburg@schultz-partners.de', 2310),
  ('/', 'Footer', 'home.footer.bremen_heading', 'Bremen – Überschrift', 'text', 'Büro Bremen', 2320),
  ('/', 'Footer', 'home.footer.bremen_street', 'Bremen – Straße', 'text', 'Neidenburger Straße 12', 2330),
  ('/', 'Footer', 'home.footer.bremen_city', 'Bremen – Postleitzahl und Ort', 'text', '28207 Bremen', 2340),
  ('/', 'Footer', 'home.footer.bremen_phone', 'Bremen – Telefon', 'text', '0421 - 24 43 039', 2350),
  ('/', 'Footer', 'home.footer.bremen_fax', 'Bremen – Fax', 'text', '0421-445111', 2360),
  ('/', 'Footer', 'home.footer.bremen_email', 'Bremen – E-Mail', 'text', 'bremen@schultz-partners.de', 2370),
  ('/', 'Footer', 'home.footer.copyright', 'Copyright-Zeile', 'text', '© 2026 Schultz & Partner Unternehmensberatung & Personalberatung. Alle Rechte vorbehalten.', 2380),
  ('/', 'Footer', 'home.footer.imprint_label', 'Impressum – Linktext', 'text', 'Impressum', 2390),
  ('/', 'Footer', 'home.footer.imprint_href', 'Impressum – Zielseite', 'url', '/kontakt/impressum/', 2400),
  ('/', 'Footer', 'home.footer.privacy_label', 'Datenschutz – Linktext', 'text', 'Datenschutz', 2410),
  ('/', 'Footer', 'home.footer.privacy_href', 'Datenschutz – Zielseite', 'url', '/kontakt/datenschutz/', 2420)
on conflict (page_path, content_key) do update
set section_name = excluded.section_name,
    label = excluded.label,
    content_type = excluded.content_type,
    sort_order = excluded.sort_order;

insert into public.blog_posts
  (slug, title, category, published_at, cover_image, is_published, sort_order)
values
  ('fachkraftemangel-mittelstand-ursachen-strategien', 'Fachkräftemangel & Mittelstand: Ursachen & Strategien', 'Personalberatung', '2026-10-26', '/img/collaborative-office-document-review.png', true, 10),
  ('fuhrungsstile-im-uberblick', 'Führungsstile im Überblick: Welcher Führungsstil passt zu Ihrem Unternehmen?', 'Führung', '2026-10-19', '/img/professional-portrait-by-a-bright-window.png', true, 20),
  ('was-kostet-ein-headhunter', 'Was kostet ein Headhunter? Honorarmodelle und Kosten transparent erklärt', 'Executive Search', '2026-10-12', '/img/creative-collaboration-at-the-idea-board.png', true, 30),
  ('anforderungsprofil-erstellen', 'Anforderungsprofil erstellen: So definieren Sie die ideale Besetzung', 'Personalberatung', '2026-10-05', '/img/modern-office-presentation-around-the-table-1.png', true, 40),
  ('mitarbeiterbindung-massnahmen-strategien', 'Mitarbeiterbindung: Maßnahmen und Strategien gegen Fluktuation', 'HR-Management', '2026-09-28', '/img/waterfront-office-meeting-dialogue.png', true, 50),
  ('mitarbeitergesprache-leitfaden', 'Mitarbeitergespräche: Leitfaden für schwierige Fragen und Vorlagen', 'Führung', '2026-09-22', '/img/focused-office-discussion.png', true, 60),
  ('onboarding-prozess', 'Onboarding-Prozess: Neue Mitarbeiter vom ersten Tag an erfolgreich einarbeiten', 'HR-Management', '2026-09-15', '/img/waterfront-office-meeting-dialogue-2.png', true, 70),
  ('interim-management-wann-und-warum', 'Interim Management: Wann und warum Unternehmen auf Führungskräfte setzen', 'Unternehmensberatung', '2026-09-01', '/img/executive-boardroom-discussion.png', true, 80),
  ('change-management-erfolgreich-durch-wandel', 'Change Management: Unternehmen erfolgreich durch den Wandel führen', 'Transformation', '2026-09-18', '/img/warm-minimalist-consultation-around-table.png', true, 90),
  ('unternehmensnachfolge-im-mittelstand', 'Unternehmensnachfolge im Mittelstand: So gelingt der Generationswechsel', 'Nachfolge', '2026-09-04', '/img/dusk-waterfront-executive-meeting.png', true, 100)
on conflict (slug) do nothing;

insert into public.job_posts
  (slug, title, description, image_url, is_published, sort_order)
values
  (
    'leiter-personalmanagement',
    'Leiter / Leiterin Personalmanagement (m/w/d)',
    $leiter_description$
{
  "type": "doc",
  "content": [
    {"type":"paragraph","content":[{"type":"text","text":"Wir suchen eine Personalleitung für für den Landesverband Westfalen-Lippe des Deutschen Jugendherbergswerkes mit insgesamt 500 Mitarbeitenden in Hagen und den Jugendherbergen."}]},
    {"type":"paragraph","content":[{"type":"text","text":"Diese interessante strategische wie operative Rolle bietet viel Gestaltungs- und Entscheidungsspielraum in einem modernen Leitungsteam."}]},
    {"type":"paragraph","content":[{"type":"text","text":"Unser Klient- der Landesverband Westfalen-Lippe des Deutschen Jugendherbergswerkes - suchen zur Verstärkung des Teams von über 500 Mitarbeiterinnen und Mitarbeitern zum nächstmöglichen Zeitpunkt eine engagierte, strategisch und kommunikationsstarke Persönlichkeit als"}]},
    {"type":"paragraph","content":[{"type":"text","text":"Leiter / Leiterin Personalmanagement (m/w/d) für den Landesverband Westfalen-Lippe des Deutschen Jugendherbergswerkes","marks":[{"type":"bold"}]}]},
    {"type":"paragraph","content":[{"type":"text","text":"Jugendherbergen haben Tradition – und sind dabei alles andere als von gestern. Zwischen Münsterland, Ruhrgebiet und Sauerland bieten 27 Standorte mehr als nur Betten zum Übernachten: Wir schaffen Begegnungen und unvergessliche Erlebnisse. Bei uns werden Fremde zu Freunden, kicken Jugendliche in unseren Feriencamps und drehen Schulklassen Youtube-Videos gegen Cyber-Mobbing. Eine bunte Gesellschaft verstehen wir als Bereicherung und Gastfreundlichkeit als schönste Sache der Welt. Wir sind Urlaubsort. Lernort. Bildungsort. Und freuen uns über Verstärkung für unser Team von über 500 Mitarbeitenden."}]},
    {"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Ihre Aufgaben:"}]},
    {"type":"bulletList","content":[
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Verantwortung für das Personalmanagement des Landesverbandes"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Führung des Personal-Teams der Geschäftsstelle in Hagen (~4 Mitarbeitende)"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Für unsere Jugendherbergen insbesondere:"}]},{"type":"bulletList","content":[
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Steuerung des Recruiting-Prozesses, einschließlich Stellenanzeigen, Bewerbermanagement, Vorstellungsgesprächen und Vertragsgestaltung"}]}]},
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Planung der Personalentwicklung, u.a. Schulungen, Weiterbildungen und Mitarbeiterentwicklungsprogramme"}]}]},
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Unterstützung bei der Personalbeschaffung und dem Onboarding neuer Mitarbeitender"}]}]},
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Ansprechpartner*in für Führungskräfte in wesentlichen personalrelevanten Anliegen"}]}]}
      ]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Für unsere Geschäftsstelle / den Landesverband:"}]},{"type":"bulletList","content":[
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Beratung der Geschäftsführung und der Führungskräfte in allen personalrelevanten Fragestellungen"}]}]},
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Weiterentwicklung von Statistiken und Personalkennzahlen"}]}]}
      ]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Führung der Personaladministration / Lohnbuchhaltung"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Sicherstellung der Einhaltung aller gesetzlichen Bestimmungen und Richtlinien im Personalbereich"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Kontinuierliche Optimierung der Prozesse"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Für unsere Kooperation mit unserem Partner DJH Landesverband Unterweser-Ems:"}]},{"type":"bulletList","content":[
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Initiierung, Federführung und Koordination von Projekten der Kooperation im Personalmanagement"}]}]},
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Begleitung von Change- und Transformationsprozessen innerhalb der Organisations-/Unternehmensstrukturen in Abstimmung mit unserem Kooperationspartner"}]}]}
      ]}]}
    ]},
    {"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Ihr Profil:"}]},
    {"type":"bulletList","content":[
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Abgeschlossenes Studium im Bereich Personalmanagement, Betriebswirtschaft oder eine vergleichbare Qualifikation"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Mehrjährige Berufs- und Führungserfahrung im Personalwesen"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Sehr gute Kenntnisse im Arbeitsrecht sowie Know-How im Bereich der Lohnbuchhaltung"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Sicherer Umgang mit MS-Office und gängigen HR-Softwarelösungen"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Kommunikationsstärke"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Organisationsgeschick, selbstständige Arbeitsweise und Verantwortungsbewusstsein"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Diskretion und ein hohes Maß an Vertraulichkeit im Umgang mit sensiblen Daten"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Serviceorientierte Einstellung als Schlüssel zum gemeinsamen Erfolg"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Konzeptionelle Kompetenz sowie Verständnis für Unternehmenszusammenhänge"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Methodische Expertise zur"}]},{"type":"bulletList","content":[
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Entwicklung, Implementierung und Standardisierung von Personalprozessen und -instrumenten"}]}]},
        {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Gestaltung, Entwurf, Planung und Umsetzung von Projekten"}]}]}
      ]}]}
    ]},
    {"type":"heading","attrs":{"level":2},"content":[{"type":"text","text":"Wir bieten:"}]},
    {"type":"bulletList","content":[
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Sinnstiftendes Arbeiten mit Gestaltungsspielräumen in der Balance von Gemeinnützigkeit, wirtschaftlichem Erfolg und Nachhaltigkeit"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Faire Vergütung"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Flexible Arbeitszeiten mit der Möglichkeit zum mobilen Arbeiten"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Freiwillige Arbeitgeberleistungen: vermögenswirksame Leistungen; 100 % arbeitgeberfinanzierte Altersvorsorge"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Freie DJH-Mitgliedschaft und Freiübernachtungen in unseren Jugendherbergen für dich und deine Familie"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Jobrad-Angebot, Firmen-Fitness und weitere Benefits"}]}]},
      {"type":"listItem","content":[{"type":"paragraph","content":[{"type":"text","text":"Fünf-Tage-Woche und 30 Tage Jahresurlaub"}]}]}
    ]},
    {"type":"paragraph","content":[{"type":"text","text":"Sitz ist in der Geschäftsstelle in Hagen."}]},
    {"type":"paragraph","content":[{"type":"text","text":"Unser Klient wünscht sich eine erfahrene, kommunikationsstarke und engagierte Persönlichkeit mit einem sympathischen und überzeugenden Auftreten."}]},
    {"type":"paragraph","content":[{"type":"text","text":"Wenn wir Ihr Interesse geweckt haben, dann schicken Sie bitte Ihre aussagefähigen Bewerbungsunterlagen (Lebenslauf, Zeugniskopien sowie Angabe der Gehaltsvorstellung und möglicher Eintrittstermin) mit der Referenznummer B2898 per E-Mail an Schultz & Partner (bewerbung@schultz-partners.de). Für erste Fragen steht Ihnen Herr Jörg Schultz telefonisch unter 040/ 85 37 2226 gern zur Verfügung. Vertraulichkeit ist garantiert."}]},
    {"type":"paragraph","content":[{"type":"text","text":"Direkt bewerben","marks":[{"type":"link","attrs":{"href":"https://www.schultz-partners.de/ueber-uns/stellenanzeigen/bewerben/?tx_powermail_pi1%5Bjob%5D=Leiter%20%2F%20Leiterin%20Personalmanagement%20%28m%2Fw%2Fd%29&cHash=628a09e056f9a79ed57d548669ff046b"}}]}]}
  ]
}
$leiter_description$,
    '/img/Personalberatunghero.png',
    true,
    10
  ),
  ('senior-java-entwickler', 'Senior Java Entwickler (m/w/d)', 'Senior Java Entwickler für erfolgreiche Softwarefirma in Achim gesucht. Gesundes Unternehmen, sehr gute Teamatmosphäre und ein interessantes Jobangebot in Hybrid-Arbeit! Bewerben Sie sich jetzt!', '/img/modern-office-presentation-around-the-table-1.png', true, 20),
  ('teamleitung-kundenbetreuung-gewerbewesen-software', 'Teamleitung Kundenbetreuung Gewerbewesen Software (m/w/d)', 'Interessante Leitungsaufgabe als Teamleitung Kundenbetreuung im Bereich Software im Großraum Bremen! Langfristiges Arbeiten in einem dynamischen und sicheren Umfeld.', '/img/executive-boardroom-discussion.png', true, 30),
  ('bauingenieur-neumuenster', 'Bauingenieur (m/w/d) am Standort Neumünster', 'Eine interessante Aufgabe als Bauingenieur, in einem motivierten und erfahrenen Team, das Wert auf Kollegialität und Work-Life Balance legt erwartet Sie!', '/img/collaborative-office-document-review.png', true, 40),
  ('bauzeichner-neumuenster', 'Bauzeichner am Standort Neumünster (m/w/d)', 'Kommen Sie in das Team der Jennrich Ingenieurgesellschaft in Neumünster. Interessante Projekte, Kollegialität und eine interessante Vergütung warten auf Sie!', '/img/corporate-strategy-meeting-and-action-plan-1.png', true, 50),
  ('wirtschaftspruefer-partnerschaft', 'Wirtschaftsprüfer (m/w/d) mit Aussicht auf Partnerschaft', 'Eine renommierte Wirtschaftsprüfungs- und Steuerberatungsgesellschaft im Großraum Bremen sucht zum nächstmöglichen Zeitpunkt eine/n erfahrene/n Wirtschaftsprüfer/in mit der Aussicht auf Partnerschaft.', '/img/warm-minimalist-consultation-around-table.png', true, 60),
  ('vertriebsinnendienst', 'Mitarbeiter/in Vertriebsinnendienst (m/w/d) Vollzeit oder Teilzeit', 'Interessante Position als Mitarbeiter/in im Vertriebsinnendienst bei einem lokalen Champion in Bremen zu besetzen. Gutes Arbeitsklima, interessante Vergütungsbestandteile und ein tolles Team warten!', '/img/waterfront-office-meeting-dialogue-2.png', true, 70),
  ('regionalleiter', 'Regionalleiter /Regional Manager (m/w/d)', 'Wir suchen für die Verkaufsregion Nürnberg / Würzburg / Franken eine führungs- und vertriebsstarke, ergebnisorientierte und begeisternde Persönlichkeit.', '/img/dusk-waterfront-executive-meeting.png', true, 80)
on conflict (slug) do nothing;

update public.job_posts
set job_location = 'Hagen',
    job_postal_code = '58093',
    job_region = 'NRW',
    job_country = 'DE',
    date_posted = date '2026-07-01',
    employment_type = 'FULL_TIME',
    application_url = 'https://www.schultz-partners.de/ueber-uns/stellenanzeigen/bewerben/?tx_powermail_pi1%5Bjob%5D=Leiter%20%2F%20Leiterin%20Personalmanagement%20%28m%2Fw%2Fd%29&cHash=628a09e056f9a79ed57d548669ff046b'
where slug = 'leiter-personalmanagement'
  and job_location = ''
  and job_postal_code = ''
  and job_region = ''
  and job_country = ''
  and date_posted is null
  and employment_type = ''
  and application_url = '';

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'site-media',
  'site-media',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'website-media',
  'website-media',
  true,
  10485760,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view site media" on storage.objects;
create policy "Public can view site media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'site-media');

drop policy if exists "Admins can upload site media" on storage.objects;
create policy "Admins can upload site media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'site-media'
    and (select public.is_site_admin())
  );

drop policy if exists "Public can view website media" on storage.objects;
create policy "Public can view website media"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'website-media');

drop policy if exists "Admins can upload website media" on storage.objects;
create policy "Admins can upload website media"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'website-media'
    and (select public.is_site_admin())
  );

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'ebook-pdfs',
  'ebook-pdfs',
  false,
  10485760,
  array['application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create table if not exists public.media_folders (
  path text primary key check (
    path ~ '^[a-zA-Z0-9][a-zA-Z0-9 _/-]{0,254}$'
    and path !~ '(^/|/$|//|\\.\\.)'
  ),
  created_at timestamptz not null default now()
);

alter table public.media_folders enable row level security;

drop policy if exists "Admins can manage media folders"
  on public.media_folders;
create policy "Admins can manage media folders"
  on public.media_folders
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

grant select, insert, delete on public.media_folders to authenticated;

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  bucket_id text not null
    check (bucket_id in ('website-media', 'site-media')),
  object_path text not null
    check (
      object_path <> ''
      and left(object_path, 1) <> '/'
      and position('//' in object_path) = 0
      and position('/../' in '/' || object_path || '/') = 0
      and position('/./' in '/' || object_path || '/') = 0
      and position(chr(92) in object_path) = 0
    ),
  public_url text not null,
  file_name text not null,
  mime_type text not null
    check (
      mime_type in (
        'image/jpeg',
        'image/png',
        'image/webp',
        'image/gif',
        'image/svg+xml'
      )
    ),
  size_bytes bigint not null check (size_bytes > 0),
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (bucket_id, object_path)
);

create index if not exists media_assets_created_at_idx
  on public.media_assets (created_at desc);

alter table public.media_assets enable row level security;

drop policy if exists "Admins can manage media assets"
  on public.media_assets;
create policy "Admins can manage media assets"
  on public.media_assets
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

grant select, insert, update, delete on public.media_assets to authenticated;

drop policy if exists "Admins can update site media" on storage.objects;
create policy "Admins can update site media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'site-media'
    and (select public.is_site_admin())
  )
  with check (
    bucket_id = 'site-media'
    and (select public.is_site_admin())
  );

drop policy if exists "Admins can delete site media" on storage.objects;
create policy "Admins can delete site media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'site-media'
    and (select public.is_site_admin())
  );

drop policy if exists "Admins can update website media" on storage.objects;
create policy "Admins can update website media"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'website-media'
    and (select public.is_site_admin())
  )
  with check (
    bucket_id = 'website-media'
    and (select public.is_site_admin())
  );

drop policy if exists "Admins can delete website media" on storage.objects;
create policy "Admins can delete website media"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'website-media'
    and (select public.is_site_admin())
  );
