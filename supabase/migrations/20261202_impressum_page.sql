update public.site_content
set content_value = '/kontakt/impressum/'
where page_path = '/'
  and content_key = 'home.footer.imprint_href';
