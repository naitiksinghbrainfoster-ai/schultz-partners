update public.site_content
set content_value = 'Schildern Sie uns Ihr Anliegen. Ihre Anfrage wird direkt an den ausgewählten Ansprechpartner gesendet.'
where page_path = '/'
  and content_key = 'home.contact.form.description';

update public.site_content
set content_value = 'ANFRAGE DIREKT SENDEN'
where page_path = '/'
  and content_key = 'home.contact.form.submit_label';
