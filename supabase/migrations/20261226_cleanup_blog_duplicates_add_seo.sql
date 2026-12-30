-- Remove duplicate fallback blog entries that contain no article body.
-- Their complete versions remain published under their detailed slugs.
delete from public.blog_posts
where slug in (
  'fachkraftemangel-mittelstand-ursachen-strategien',
  'fuhrungsstile-im-uberblick',
  'was-kostet-ein-headhunter',
  'anforderungsprofil-erstellen',
  'mitarbeiterbindung-massnahmen-strategien',
  'mitarbeitergesprache-leitfaden',
  'onboarding-prozess',
  'interim-management-wann-und-warum',
  'change-management-erfolgreich-durch-wandel',
  'unternehmensnachfolge-im-mittelstand'
)
and coalesce(length(body), 0) = 0;

-- Backfill title, description and keywords for every published blog article
-- that does not already have a saved SEO metadata row.
insert into public.site_seo_metadata (
  page_path,
  title,
  description,
  keywords,
  robots_index
)
select
  '/ueber-uns/blog/detail/' || post.slug,
  left(trim(post.title) || ' | Schultz & Partner', 200),
  left(trim(coalesce(nullif(post.excerpt, ''), post.title)), 500),
  array_remove(array[
    nullif(trim(post.category), ''),
    'Schultz & Partner',
    'Unternehmensberatung',
    'Personalberatung',
    'Headhunting',
    trim(post.title)
  ], null),
  true
from public.blog_posts post
where post.is_published = true
  and coalesce(length(post.body), 0) > 0
on conflict (page_path) do update
set
  title = case
    when nullif(trim(public.site_seo_metadata.title), '') is null
      then excluded.title
    else public.site_seo_metadata.title
  end,
  description = case
    when nullif(trim(public.site_seo_metadata.description), '') is null
      then excluded.description
    else public.site_seo_metadata.description
  end,
  keywords = case
    when cardinality(public.site_seo_metadata.keywords) = 0
      then excluded.keywords
    else public.site_seo_metadata.keywords
  end;

create or replace function public.add_default_blog_seo()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.is_published = true then
    insert into public.site_seo_metadata (
      page_path,
      title,
      description,
      keywords,
      robots_index
    )
    values (
      '/ueber-uns/blog/detail/' || new.slug,
      left(trim(new.title) || ' | Schultz & Partner', 200),
      left(trim(coalesce(nullif(new.excerpt, ''), new.title)), 500),
      array_remove(array[
        nullif(trim(new.category), ''),
        'Schultz & Partner',
        'Unternehmensberatung',
        'Personalberatung',
        'Headhunting',
        trim(new.title)
      ], null),
      true
    )
    on conflict (page_path) do nothing;
  end;

  return new;
end;
$$;

drop trigger if exists add_default_blog_seo_on_insert on public.blog_posts;
create trigger add_default_blog_seo_on_insert
  after insert or update of title, excerpt, category, is_published, slug
  on public.blog_posts
  for each row
  execute function public.add_default_blog_seo();
