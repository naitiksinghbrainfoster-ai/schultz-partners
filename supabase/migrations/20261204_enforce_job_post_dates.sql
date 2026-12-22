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
