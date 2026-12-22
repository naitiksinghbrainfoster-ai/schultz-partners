# Supabase setup

1. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and
   publishable/anon key. Do not use a service-role key in the website. Configure
   `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASSWORD` with your IONOS
   mailbox settings for contact forms and job applications. Use
   `smtp.ionos.de`, port `587` with TLS, and the full mailbox address as the
   username. Keep the mailbox password only in `.env.local` and server-side
   deployment secrets. Contact forms go to the selected Schultz & Partner
   contact; job applications go to `bewerbung@schultz-partners.de`.
2. Run [`schema.sql`](./schema.sql) in the Supabase SQL Editor. It creates the
   content tables, row-level security policies, and public `site-media` bucket.
   For an existing Supabase project, run
   [`migrations/20261130_add_job_posts.sql`](./migrations/20261130_add_job_posts.sql)
   in the SQL Editor. It creates the job-posting table and seeds the existing
   vacancies without overwriting existing job records. It also adds the
   `site_content.section_name` column needed by the page editor. The full schema
   includes both changes for new projects.
   Run
   [`migrations/20261202_job_post_card_copy.sql`](./migrations/20261202_job_post_card_copy.sql)
   to update the eight existing job-card titles and descriptions to the supplied
   copy.
   Run
   [`migrations/20261202_job_post_detail_card_fields.sql`](./migrations/20261202_job_post_detail_card_fields.sql)
   to add the job detail-card fields and seed the Leiter/Leiterin job metadata.
   Run
   [`migrations/20261202_leiter_personalmanagement_full_description.sql`](./migrations/20261202_leiter_personalmanagement_full_description.sql)
   to add the complete Leiter/Leiterin Personalmanagement description.
   Also run
   [`migrations/20261201_direct_contact_email.sql`](./migrations/20261201_direct_contact_email.sql)
   to update the homepage contact-form copy for direct email delivery.
   Run
   [`migrations/20261202_privacy_page.sql`](./migrations/20261202_privacy_page.sql)
   to point the footer's privacy link to the new privacy page.
   Run
   [`migrations/20261202_impressum_page.sql`](./migrations/20261202_impressum_page.sql)
   to point the footer's imprint link to the new imprint page.
   Run
   [`migrations/20261202_remove_idw_s6_copy.sql`](./migrations/20261202_remove_idw_s6_copy.sql)
   to update existing homepage, references, and footer copy.
   Run
   [`migrations/20261202_footer_executive_search_label.sql`](./migrations/20261202_footer_executive_search_label.sql)
   to update the existing footer service label and description.
   Run
   [`migrations/20261202_blog_post_scheduling.sql`](./migrations/20261202_blog_post_scheduling.sql)
   to hide scheduled blog articles from public access until their publication
   date.
3. In Supabase Authentication, create the administrator account. Then grant it
   access in the SQL Editor (replace the example address):

   ```sql
   insert into public.admin_users (user_id)
   select id
   from auth.users
   where email = 'admin@example.com'
   on conflict (user_id) do nothing;
   ```

4. Start the app with `npm run dev` and open `/admin`.

The schema seeds editable homepage content grouped by section headings in the
admin editor, including the header, hero, service cards, references, contact
details, statistics, and footer. Re-running the schema adds the section grouping
column and seeds missing fields without overwriting existing content values.
The homepage reads published values from Supabase and keeps the existing site
copy as a fallback.
Blog articles use their own `blog_posts` table and are editable from the Blog
articles section in `/admin`, including publication status, cover image,
article body, and URL slug. Articles can be scheduled by selecting a future
publication date; they become public automatically at 00:00 Europe/Berlin on
that date. The app must run on a Next.js server host; static export is disabled.

Job postings use their own `job_posts` table and are managed from
`/admin/jobs`. Admins can add, edit, publish, unpublish, and delete multiple
vacancies. The existing eight postings are seeded only when their slugs are
not already present.
