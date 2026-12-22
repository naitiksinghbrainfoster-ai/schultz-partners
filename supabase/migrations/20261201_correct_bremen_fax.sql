update public.site_content
set content_value = '0421-445111'
where page_path = '/'
  and content_key in ('home.contact.bremen.fax', 'home.footer.bremen_fax');
