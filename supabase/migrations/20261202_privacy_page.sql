update public.site_content
set content_value = '/kontakt/datenschutz/'
where page_path = '/'
  and content_key = 'home.footer.privacy_href';
