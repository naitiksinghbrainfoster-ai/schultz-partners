create table if not exists public.customer_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_profiles_email_idx
  on public.customer_profiles (email);

create or replace function public.sync_customer_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_name text;
begin
  if tg_op = 'DELETE' then
    delete from public.customer_profiles
    where user_id = old.id;
    return old;
  end if;

  profile_name := coalesce(
    nullif(trim(coalesce(new.raw_user_meta_data->>'full_name', '')), ''),
    nullif(trim(coalesce(new.raw_user_meta_data->>'name', '')), ''),
    nullif(split_part(coalesce(new.email, ''), '@', 1), '')
  );

  insert into public.customer_profiles (
    user_id,
    full_name,
    email
  )
  values (
    new.id,
    coalesce(profile_name, ''),
    coalesce(new.email, '')
  )
  on conflict (user_id) do update
  set full_name = excluded.full_name,
      email = excluded.email,
      updated_at = now();

  return new;
end;
$$;

drop trigger if exists sync_customer_profile_on_auth_user on auth.users;
create trigger sync_customer_profile_on_auth_user
  after insert or update or delete on auth.users
  for each row
  execute function public.sync_customer_profile();

insert into public.customer_profiles (user_id, full_name, email)
select
  users.id,
  coalesce(
    nullif(trim(coalesce(users.raw_user_meta_data->>'full_name', '')), ''),
    nullif(trim(coalesce(users.raw_user_meta_data->>'name', '')), ''),
    nullif(split_part(coalesce(users.email, ''), '@', 1), '')
  ),
  coalesce(users.email, '')
from auth.users users
on conflict (user_id) do update
set full_name = excluded.full_name,
    email = excluded.email,
    updated_at = now();

alter table public.customer_profiles enable row level security;

drop policy if exists "Customers can view their profile" on public.customer_profiles;
create policy "Customers can view their profile"
  on public.customer_profiles
  for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or (select public.is_site_admin())
  );

grant select on public.customer_profiles to authenticated;

create table if not exists public.ebooks (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (length(slug) <= 100 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) between 1 and 200),
  short_description text not null check (length(trim(short_description)) between 1 and 500),
  full_description text not null check (length(full_description) <= 100000),
  key_information text not null default '' check (length(key_information) <= 5000),
  cover_image text not null check (length(cover_image) <= 2048),
  pdf_storage_path text,
  price_cents integer not null check (price_cents >= 0),
  currency text not null default 'EUR'
    check (currency = 'EUR'),
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (not is_published or pdf_storage_path is not null)
);

create table if not exists public.ebook_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete restrict,
  ebook_id uuid not null references public.ebooks (id) on delete restrict,
  customer_name text not null default '',
  customer_email text not null default '',
  amount_cents integer not null check (amount_cents >= 0),
  currency text not null check (currency = 'EUR'),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'successful', 'failed', 'refunded')),
  payment_provider text,
  provider_reference text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  paid_at timestamptz,
  unique (payment_provider, provider_reference)
);

create index if not exists ebooks_published_order_idx
  on public.ebooks (is_published, sort_order, created_at desc);

create index if not exists ebook_orders_user_created_idx
  on public.ebook_orders (user_id, created_at desc);

create index if not exists ebook_orders_ebook_status_idx
  on public.ebook_orders (ebook_id, payment_status);

create or replace function public.has_successful_ebook_order(
  requested_ebook_id uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.ebook_orders orders
    where orders.ebook_id = requested_ebook_id
      and orders.user_id = (select auth.uid())
      and orders.payment_status = 'successful'
  );
$$;

grant execute on function public.has_successful_ebook_order(uuid)
  to anon, authenticated;

drop trigger if exists set_ebooks_updated_at on public.ebooks;
create trigger set_ebooks_updated_at
  before update on public.ebooks
  for each row
  execute function public.set_site_content_updated_at();

drop trigger if exists set_ebook_orders_updated_at on public.ebook_orders;
create trigger set_ebook_orders_updated_at
  before update on public.ebook_orders
  for each row
  execute function public.set_site_content_updated_at();

alter table public.ebooks enable row level security;
alter table public.ebook_orders enable row level security;

drop policy if exists "Published ebooks are readable" on public.ebooks;
create policy "Published ebooks are readable"
  on public.ebooks
  for select
  to anon, authenticated
  using (
    is_published
    or (select public.is_site_admin())
    or (select public.has_successful_ebook_order(id))
  );

drop policy if exists "Admins can manage ebooks" on public.ebooks;
create policy "Admins can manage ebooks"
  on public.ebooks
  for all
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Customers can view their ebook orders" on public.ebook_orders;
create policy "Customers can view their ebook orders"
  on public.ebook_orders
  for select
  to authenticated
  using (
    user_id = (select auth.uid())
    or (select public.is_site_admin())
  );

grant select on public.ebooks to anon, authenticated;
grant insert, update, delete on public.ebooks to authenticated;
grant select on public.ebook_orders to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'ebook-pdfs',
  'ebook-pdfs',
  false,
  10485760,
  array['application/pdf']
)
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Admins can view ebook PDFs" on storage.objects;
create policy "Admins can view ebook PDFs"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'ebook-pdfs'
    and (select public.is_site_admin())
  );

drop policy if exists "Customers can download purchased ebook PDFs" on storage.objects;
create policy "Customers can download purchased ebook PDFs"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'ebook-pdfs'
    and exists (
      select 1
      from public.ebook_orders orders
      join public.ebooks books on books.id = orders.ebook_id
      where orders.user_id = (select auth.uid())
        and orders.payment_status = 'successful'
        and books.pdf_storage_path = name
    )
  );

drop policy if exists "Admins can upload ebook PDFs" on storage.objects;
create policy "Admins can upload ebook PDFs"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'ebook-pdfs'
    and (select public.is_site_admin())
  );

drop policy if exists "Admins can update ebook PDFs" on storage.objects;
create policy "Admins can update ebook PDFs"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'ebook-pdfs'
    and (select public.is_site_admin())
  )
  with check (
    bucket_id = 'ebook-pdfs'
    and (select public.is_site_admin())
  );

drop policy if exists "Admins can delete ebook PDFs" on storage.objects;
create policy "Admins can delete ebook PDFs"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'ebook-pdfs'
    and (select public.is_site_admin())
  );
