insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'website-media',
  'website-media',
  true,
  5242880,
  array[
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
    'image/svg+xml'
  ]
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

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
