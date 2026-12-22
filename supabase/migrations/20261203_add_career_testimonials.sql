create table if not exists public.career_testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null check (length(btrim(quote)) between 1 and 5000),
  attribution text not null check (length(btrim(attribution)) between 1 and 250),
  service text not null default '' check (length(service) <= 250),
  is_published boolean not null default false,
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists career_testimonials_published_order_idx
  on public.career_testimonials (is_published, sort_order, created_at);

drop trigger if exists set_career_testimonials_updated_at
  on public.career_testimonials;
create trigger set_career_testimonials_updated_at
  before update on public.career_testimonials
  for each row
  execute function public.set_site_content_updated_at();

alter table public.career_testimonials enable row level security;

drop policy if exists "Published career testimonials are readable"
  on public.career_testimonials;
create policy "Published career testimonials are readable"
  on public.career_testimonials
  for select
  to anon, authenticated
  using (is_published or (select public.is_site_admin()));

drop policy if exists "Admins can insert career testimonials"
  on public.career_testimonials;
create policy "Admins can insert career testimonials"
  on public.career_testimonials
  for insert
  to authenticated
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can update career testimonials"
  on public.career_testimonials;
create policy "Admins can update career testimonials"
  on public.career_testimonials
  for update
  to authenticated
  using ((select public.is_site_admin()))
  with check ((select public.is_site_admin()));

drop policy if exists "Admins can delete career testimonials"
  on public.career_testimonials;
create policy "Admins can delete career testimonials"
  on public.career_testimonials
  for delete
  to authenticated
  using ((select public.is_site_admin()));

grant select on public.career_testimonials to anon, authenticated;
grant insert, update, delete on public.career_testimonials to authenticated;

insert into public.career_testimonials
  (id, quote, attribution, service, is_published, sort_order)
values
  (
    'e5c4fb40-cc32-4e57-8d90-7ce251aeb101',
    'Als Führungskraft in einem mittelständischen Unternehmen nehme ich seit einiger Zeit das Coaching von Schultz & Partner in Anspruch. Frau Schultz hat eine so wunderbare Art – durch ihre ruhige und freundliche Art, ihr Einfühlungsvermögen und nicht zuletzt ihre große Coaching-Erfahrung. Ich lerne sehr viel über mich, den Umgang mit schwierigen Situationen und immer wieder eine Struktur in meine Gedanken zu bringen.',
    'Führungskraft, mittelständisches Unternehmen',
    'Coaching on the Job',
    true,
    10
  ),
  (
    'e5c4fb40-cc32-4e57-8d90-7ce251aeb102',
    'Boxen-Stopp — der Begriff passt genau auf das Coaching bei Schultz und Partner. Ich habe bei den Treffen gelernt, meine individuelle Situation gezielt zu betrachten, aus verschiedenen Blickwinkeln und mit Hilfe des Coachs für mich sinnvolle Lösungen zu entwickeln — einfach toll!!!!!!',
    'Fach- und Führungskraft',
    'Karrierecoaching',
    true,
    20
  ),
  (
    'e5c4fb40-cc32-4e57-8d90-7ce251aeb103',
    'You have helped me over the past 3 months a lot to find a new job in Hamburg, after moving here from London. You showed me how to formulate a professional cover letter, find open positions and prepare for interviews via role plays. The whole consulting process was very personal and professional — a lot of this is due to your consulting, which I can fully recommend.',
    'International Executive',
    'Bewerbungsberatung & Job-Suche Hamburg',
    true,
    30
  ),
  (
    'e5c4fb40-cc32-4e57-8d90-7ce251aeb104',
    'Ich möchte mich noch einmal ganz herzlich für Ihre Unterstützung bedanken. Unser Gespräch hat mir die richtigen Impulse gegeben. Sie haben mir Mut gemacht, als ich anfing an mir zu zweifeln, und es war ganz besonders nett, auch Kontakte aus Ihrem Netzwerk weiterzugeben. Nach 3 Vorstellungsgesprächen habe ich die Position als Marketing Director gefunden.',
    'Marketing Director',
    'Karriereberatung & Netzwerk-Zugang',
    true,
    40
  )
on conflict (id) do nothing;

notify pgrst, 'reload schema';
