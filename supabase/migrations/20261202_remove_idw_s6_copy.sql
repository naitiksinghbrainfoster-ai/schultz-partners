update public.site_content
set content_value = regexp_replace(
  regexp_replace(
    content_value,
    '[[:space:]]+nach[[:space:]]+IDW[[:space:]]+S6',
    '',
    'gi'
  ),
  '[[:space:]]*\([[:space:]]*IDW[[:space:]]+S6[[:space:]]*\)',
  '',
  'gi'
)
where page_path = '/'
  and content_key in (
    'home.business.description',
    'home.business.practice.1.title',
    'home.references.mandate.0.title',
    'home.footer.service.4.label'
  )
  and content_value ~* 'IDW[[:space:]]+S6';
