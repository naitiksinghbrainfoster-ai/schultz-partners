drop trigger if exists sync_customer_profile_on_auth_user on auth.users;
drop function if exists public.sync_customer_profile();
drop table if exists public.customer_profiles;

drop policy if exists "Published ebooks are readable" on public.ebooks;
create policy "Published ebooks are readable"
  on public.ebooks
  for select
  to anon, authenticated
  using (is_published or (select public.is_site_admin()));

drop function if exists public.has_successful_ebook_order(uuid);

alter table public.ebooks
  alter column price_cents set default 0;

alter table public.ebook_orders
  alter column ebook_id drop not null,
  drop constraint if exists ebook_orders_ebook_id_fkey;

alter table public.ebook_orders
  add constraint ebook_orders_ebook_id_fkey
  foreign key (ebook_id)
  references public.ebooks (id)
  on delete set null;

drop policy if exists "Customers can view their ebook orders"
  on public.ebook_orders;
revoke all on table public.ebook_orders from public, anon, authenticated;

drop trigger if exists set_ebook_orders_updated_at on public.ebook_orders;
drop index if exists public.ebook_orders_user_created_idx;
drop index if exists public.ebook_orders_ebook_status_idx;

drop policy if exists "Admins can view ebook PDFs" on storage.objects;
drop policy if exists "Customers can download purchased ebook PDFs" on storage.objects;
drop policy if exists "Admins can upload ebook PDFs" on storage.objects;
drop policy if exists "Admins can update ebook PDFs" on storage.objects;
drop policy if exists "Admins can delete ebook PDFs" on storage.objects;
