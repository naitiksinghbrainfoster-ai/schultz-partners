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
