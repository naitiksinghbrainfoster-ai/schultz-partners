import Image from "next/image";
import { shouldOptimizeImage } from "@/lib/image-optimization";
import type { JobPost } from "@/lib/job-listings";
import { blogDocumentToText, parseBlogContent } from "@/lib/blog-content";
import { getJobPostHref } from "@/lib/job-post-links";

export default function HomeJobPostsSection({
  jobs,
}: {
  jobs: JobPost[];
}) {
  if (jobs.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="home-job-posts-title"
      className="border-y border-brand-border bg-brand-offwhite px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
              Karriere &amp; Vakanzen
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl"
              id="home-job-posts-title"
            >
              Aktuelle Stellenanzeigen
            </h2>
          </div>
          <a
            className="text-sm font-semibold text-brand-navy underline decoration-brand-gold underline-offset-4 transition-colors hover:text-[#775a19]"
            href="/ueber-uns/stellenanzeigen"
          >
            Alle Stellenanzeigen ansehen
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {jobs.slice(0, 3).map((job) => {
            const description = blogDocumentToText(
              parseBlogContent(job.description),
            );

            return (
              <article
                className="group flex h-full flex-col overflow-hidden border border-brand-border bg-white shadow-sm transition-shadow hover:shadow-md"
                key={job.id}
              >
                <a
                  aria-label={`Stellenanzeige ansehen: ${job.title}`}
                  className="relative block h-48 overflow-hidden bg-brand-offwhite"
                  href={getJobPostHref(job.slug)}
                >
                  <Image
                    alt={job.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    src={job.image_url}
                    unoptimized={!shouldOptimizeImage(job.image_url)}
                  />
                </a>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-xl font-semibold leading-snug text-brand-navy">
                    <a
                      className="transition-colors hover:text-[#775a19]"
                      href={getJobPostHref(job.slug)}
                    >
                      {job.title}
                    </a>
                  </h3>
                  {description && (
                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-brand-muted">
                      {description}
                    </p>
                  )}
                  <a
                    className="mt-5 inline-flex min-h-10 items-center justify-center bg-brand-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                    href={getJobPostHref(job.slug)}
                  >
                    Zur Stellenanzeige
                  </a>
                  <a
                    className="mt-2 inline-flex min-h-10 items-center justify-center border border-brand-navy px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                    href={`/ueber-uns/stellenanzeigen/bewerben?job=${encodeURIComponent(job.slug)}`}
                  >
                    Direkt bewerben
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
