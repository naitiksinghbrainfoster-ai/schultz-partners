update storage.buckets
set allowed_mime_types = array[
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml'
]
where id = 'site-media';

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
