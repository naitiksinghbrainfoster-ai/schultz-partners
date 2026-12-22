alter table public.job_posts
  add column if not exists job_postal_code text not null default '',
  add column if not exists job_region text not null default '',
  add column if not exists application_url text not null default '';

update public.job_posts
set job_location = coalesce(nullif(job_location, ''), 'Hagen'),
    job_postal_code = coalesce(nullif(job_postal_code, ''), '58093'),
    job_region = coalesce(nullif(job_region, ''), 'NRW'),
    job_country = coalesce(nullif(job_country, ''), 'DE'),
    date_posted = coalesce(date_posted, date '2026-07-01'),
    employment_type = coalesce(nullif(employment_type, ''), 'FULL_TIME'),
    application_url = coalesce(
      nullif(application_url, ''),
      'https://www.schultz-partners.de/ueber-uns/stellenanzeigen/bewerben/?tx_powermail_pi1%5Bjob%5D=Leiter%20%2F%20Leiterin%20Personalmanagement%20%28m%2Fw%2Fd%29&cHash=628a09e056f9a79ed57d548669ff046b'
    )
where slug = 'leiter-personalmanagement';

notify pgrst, 'reload schema';
