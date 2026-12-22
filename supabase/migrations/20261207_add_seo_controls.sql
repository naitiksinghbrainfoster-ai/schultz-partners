alter table public.site_seo_metadata
  add column if not exists robots_index boolean not null default true;

create table if not exists public.site_page_urls (
  page_id text primary key,
  source_path text not null unique,
  current_path text not null unique,
  previous_paths text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.site_page_urls enable row level security;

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

grant select on public.site_page_urls to anon, authenticated;
grant insert, update, delete on public.site_page_urls to authenticated;
