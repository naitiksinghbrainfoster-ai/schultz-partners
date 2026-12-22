drop policy if exists "Published blog posts are readable"
  on public.blog_posts;

alter table public.blog_posts
  alter column published_at type timestamptz
  using published_at::timestamp at time zone 'Europe/Berlin';

alter table public.blog_posts
  alter column published_at set default now();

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

notify pgrst, 'reload schema';
