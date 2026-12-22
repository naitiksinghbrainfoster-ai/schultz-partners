drop policy if exists "Published blog posts are readable"
  on public.blog_posts;

create policy "Published blog posts are readable"
  on public.blog_posts
  for select
  to anon, authenticated
  using (
    (
      is_published
      and published_at <= (now() at time zone 'Europe/Berlin')::date
    )
    or (select public.is_site_admin())
  );

notify pgrst, 'reload schema';
