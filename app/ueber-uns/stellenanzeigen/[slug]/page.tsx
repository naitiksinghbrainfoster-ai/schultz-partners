import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";
import { getJobPost } from "@/lib/job-listings";
import {
  getJobPostHref,
  getJobPostLookupSlug,
} from "@/lib/job-post-links";
import {
  blogDocumentToText,
  hasBlogContent,
  parseBlogContent,
} from "@/lib/blog-content";
import RichTextContent from "@/components/RichTextContent";
import { withHreflang } from "@/lib/hreflang";
import { findSeoMetadata } from "@/lib/seo-metadata";
import { getPageSeoMetadata } from "@/lib/seo-settings";

type JobDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

function formatJobDate(date: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "long",
    timeZone: "UTC",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00.000Z`));
}

function getDisplayTitle(job: { title: string; employment_type: string }) {
  return job.employment_type === "FULL_TIME"
    ? `${job.title} - Vollzeit`
    : job.title;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: JobDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobPost(getJobPostLookupSlug(slug));

  if (!job) {
    return { title: "Stellenanzeige nicht gefunden | Schultz & Partner" };
  }

  const seoMetadata = findSeoMetadata(
    `/ueber-uns/stellenanzeigen/detail/${getJobPostLookupSlug(slug)}`,
  );
  const canonicalPath = getJobPostHref(job.slug);

  return getPageSeoMetadata(
    canonicalPath.replace(/\/+$/, ""),
    withHreflang(
      canonicalPath,
      seoMetadata ?? {
        title: `${getDisplayTitle(job)} | Schultz & Partner`,
        description:
          blogDocumentToText(parseBlogContent(job.description)) || job.title,
      },
    ),
  );
}

export default async function JobDetailsPage({
  params,
}: JobDetailsPageProps) {
  const { slug } = await params;
  const job = await getJobPost(getJobPostLookupSlug(slug));

  if (!job) {
    notFound();
  }

  const displayTitle = getDisplayTitle(job);
  const descriptionDocument = parseBlogContent(job.description);
  const countryLabel = job.job_country === "DE" ? "DEU" : job.job_country;
  const regionAndCountry = [job.job_region, countryLabel]
    .filter(Boolean)
    .join(" - ");
  const hasJobLocation = Boolean(
    job.job_location ||
      job.job_postal_code ||
      job.job_region ||
      job.job_country,
  );
  const applicationUrl = `/ueber-uns/stellenanzeigen/bewerben?job=${encodeURIComponent(job.slug)}`;
  const jobPosting =
    job.job_location && job.job_country && job.date_posted
      ? {
          "@context": "https://schema.org",
          "@type": "JobPosting",
          title: displayTitle,
          description: blogDocumentToText(descriptionDocument),
          datePosted: job.date_posted,
          ...(job.valid_through
            ? { validThrough: job.valid_through }
            : {}),
          ...(job.employment_type
            ? { employmentType: job.employment_type }
            : {}),
          hiringOrganization: {
            "@type": "Organization",
            name: "Schultz & Partner",
          },
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: job.job_location,
              ...(job.job_postal_code
                ? { postalCode: job.job_postal_code }
                : {}),
              ...(job.job_region ? { addressRegion: job.job_region } : {}),
              addressCountry: job.job_country,
            },
          },
        }
      : null;
  const jobPostingJson = jobPosting
    ? JSON.stringify(jobPosting).replace(/</g, "\\u003c")
    : "";

  return (
    <>
      {jobPosting && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jobPostingJson }}
        />
      )}
      <PageInteractions>
        <div id="page-content">
          <Header />
          <main className="bg-white text-brand-slate">
          <section className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-brand-navy pb-12 pt-36 text-white sm:min-h-[420px] sm:pt-40">
            <Image
              alt=""
              className="object-cover object-center opacity-30"
              fill
              priority
              sizes="100vw"
              src={job.image_url}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/80 to-brand-navy/45" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <a
                className="text-xs font-semibold uppercase tracking-wider text-slate-200 transition-colors hover:text-white"
                href="/ueber-uns/stellenanzeigen"
              >
                ← Alle Stellenanzeigen
              </a>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                Karriere &amp; Vakanzen
              </p>
              <h1 className="mt-3 max-w-4xl font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                {displayTitle}
              </h1>
            </div>
          </section>

          <section className="px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
              <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
                <article className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                    Stellenbeschreibung
                  </p>
                  <h2 className="mt-3 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
                    {displayTitle}
                  </h2>
                  {hasBlogContent(descriptionDocument) && (
                    <RichTextContent document={descriptionDocument} />
                  )}
                  <div className="mt-10 flex flex-col gap-3 border-t border-brand-border pt-6 sm:flex-row">
                    <a
                      className="inline-flex min-h-12 items-center justify-center rounded bg-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                      href={applicationUrl}
                    >
                      Direkt bewerben
                    </a>
                    <a
                      className="inline-flex min-h-12 items-center justify-center rounded border border-brand-navy px-6 py-3 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                      href="/ueber-uns/stellenanzeigen"
                    >
                      Alle offenen Positionen
                    </a>
                  </div>
                </article>
                <aside className="lg:sticky lg:top-32">
                  <div className="border border-brand-border/60 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] sm:p-7">
                    <div className="border-b border-brand-border pb-5 text-center">
                      <p className="border-b border-brand-slate/70 pb-1 font-serif text-xl tracking-wide text-brand-slate">
                        SCHULTZ &amp; PARTNER
                      </p>
                      <p className="mt-1 font-serif text-sm text-brand-muted">
                        Unternehmens- &amp; Personalberatung
                      </p>
                    </div>
                    <div className="space-y-4 border-b border-brand-border py-4 text-sm leading-6 text-brand-slate">
                      {job.date_posted && (
                        <p>
                          <strong className="font-semibold">
                            Veröffentlicht am:
                          </strong>{" "}
                          <time dateTime={job.date_posted}>
                            {formatJobDate(job.date_posted)}
                          </time>
                        </p>
                      )}
                      {hasJobLocation && (
                        <div>
                          <p className="font-semibold">Standort:</p>
                          {job.job_location && <p>{job.job_location}</p>}
                          {job.job_postal_code && (
                            <p>
                              {job.job_postal_code}
                              {job.job_location ? ` ${job.job_location}` : ""}
                            </p>
                          )}
                          {regionAndCountry && <p>{regionAndCountry}</p>}
                        </div>
                      )}
                    </div>
                    <a
                      className="mt-4 inline-flex min-h-11 items-center justify-center bg-brand-slate px-5 py-3 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-navy"
                      href={applicationUrl}
                    >
                      Direkt bewerben
                    </a>
                  </div>
                </aside>
              </div>
          </section>
          </main>
          <Footer />
        </div>
      </PageInteractions>
    </>
  );
}
