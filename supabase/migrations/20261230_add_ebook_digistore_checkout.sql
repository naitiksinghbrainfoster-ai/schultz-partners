alter table public.ebooks
  add column if not exists button_text text not null default 'Jetzt kaufen'
    check (length(trim(button_text)) between 1 and 100),
  add column if not exists checkout_url text not null default ''
    check (length(checkout_url) <= 2048);

alter table public.ebooks
  drop constraint if exists ebooks_check;
