update public.site_content
set content_value = replace(
  content_value,
  'sowie im Technologiepark Bremen',
  'sowie in unserem Bremer Büro'
)
where page_path = '/'
  and content_key = 'home.contact.description'
  and content_value like '%sowie im Technologiepark Bremen%';

update public.site_content
set content_value = replace(content_value, ' • Technologiepark', '')
where page_path = '/'
  and content_key = 'home.contact.bremen.address'
  and content_value like '%Technologiepark%';
