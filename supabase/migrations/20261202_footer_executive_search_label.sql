update public.site_content
set content_value = 'Executive Search / Headhunting'
where page_path = '/'
  and content_key = 'home.footer.service.2.label'
  and content_value = 'Executive Headhunting';

update public.site_content
set content_value = replace(
  content_value,
  'Mittelstand und Spitzenorganisationen',
  'Mittelstand und Unternehmen im Wandel'
)
where page_path = '/'
  and content_key = 'home.footer.description'
  and content_value like '%Mittelstand und Spitzenorganisationen%';
