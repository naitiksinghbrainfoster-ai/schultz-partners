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

create index if not exists dynamic_pages_published_path_idx
  on public.dynamic_pages (page_path)
  where is_published = true;

alter table public.dynamic_pages enable row level security;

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

create table if not exists public.dynamic_page_drafts (
  page_id text primary key
    references public.dynamic_pages (page_id) on delete cascade,
  sections jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.dynamic_page_drafts enable row level security;

drop policy if exists "Admins can manage dynamic page drafts"
  on public.dynamic_page_drafts;
create policy "Admins can manage dynamic page drafts"
  on public.dynamic_page_drafts
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

grant select on public.dynamic_pages to anon, authenticated;
grant insert, update, delete on public.dynamic_pages to authenticated;
grant select, insert, update, delete on public.dynamic_page_drafts to authenticated;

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
