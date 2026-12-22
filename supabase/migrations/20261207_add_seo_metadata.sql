create table if not exists public.site_seo_metadata (
  page_path text primary key,
  title text not null,
  description text not null,
  keywords text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.site_seo_metadata enable row level security;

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

grant select
  on public.site_seo_metadata
  to anon, authenticated;

grant insert, update, delete
  on public.site_seo_metadata
  to authenticated;
