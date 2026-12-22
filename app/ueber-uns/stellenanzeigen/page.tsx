import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import PageInteractions from "@/app/page-interactions";
import { getJobPosts } from "@/lib/job-listings";
import { getJobPostHref } from "@/lib/job-post-links";
import { getPageContent } from "@/lib/cms";
import { blogDocumentToText, parseBlogContent } from "@/lib/blog-content";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata("/ueber-uns/stellenanzeigen");
}

export const dynamic = "force-dynamic";

export default async function StellenanzeigenPage() {
  const jobPosts = await getJobPosts();
  const contentEntries = await getPageContent("/ueber-uns/stellenanzeigen");
  const content = Object.fromEntries(
    contentEntries.map((entry) => [entry.content_key, entry.content_value]),
  );
  const heroEyebrow = content["hero.eyebrow"] ?? "Karriere & Vakanzen";
  const heroTitle =
    content["hero.title"] ?? "Unsere aktuellen Stellenanzeigen";
  const heroSubtitle = content["hero.subtitle"] ?? "Ihr Erfolg ist unser Ziel!";
  const heroBackgroundImage =
    content["hero.background_image"] ??
    "/img/Focused%20Office%20Discussion.png";

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-white text-brand-slate">
          <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#0e1c2f] pt-36 text-white sm:min-h-[430px] sm:pt-40 lg:min-h-[470px]">
            <Image
              alt=""
              className="object-cover object-center opacity-35"
              fill
              priority
              sizes="100vw"
              src={heroBackgroundImage}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/95 via-[#0b192c]/82 to-[#0b192c]/45" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                {heroEyebrow}
              </p>
              <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                {heroTitle}
              </h1>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200 sm:text-base">
                {heroSubtitle}
              </p>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                  Aktuelle Vakanzen
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                  Offene Positionen
                </h2>
                <span
                  aria-hidden="true"
                  className="mt-4 block h-px w-16 bg-brand-gold"
                />
              </div>

              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {jobPosts.map((job) => (
                  <article
                    className="flex flex-col overflow-hidden border border-brand-border bg-[#f7f9fb] shadow-sm"
                    key={job.id}
                  >
                    <div className="relative h-[210px] overflow-hidden">
                      <Image
                        alt=""
                        className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        src={job.image_url}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <a
                        className="group flex flex-1 flex-col"
                        href={getJobPostHref(job.slug)}
                      >
                        <h3 className="font-serif text-xl font-semibold leading-[1.3] text-brand-navy transition-colors group-hover:text-brand-slate">
                          {job.title}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="mt-4 block h-px w-full bg-brand-border"
                        />
                        <p className="mt-5 line-clamp-3 flex-1 text-sm leading-relaxed text-brand-muted">
                          {blogDocumentToText(parseBlogContent(job.description))}
                        </p>
                      </a>
                      <div className="mt-6 flex flex-col gap-2">
                        <a
                          className="inline-flex min-h-11 items-center justify-center rounded bg-brand-navy px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate"
                          href={getJobPostHref(job.slug)}
                        >
                          Zur Jobbeschreibung
                        </a>
                        <a
                          className="inline-flex min-h-11 items-center justify-center rounded border border-brand-navy px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                          href={`/ueber-uns/stellenanzeigen/bewerben?job=${encodeURIComponent(job.slug)}`}
                        >
                          Direkt bewerben
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-brand-navy px-4 py-12 text-white sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                  Initiativ bewerben
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                  Keine passende Position dabei?
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Teilen Sie uns Ihren Wunschbereich und Ihre Qualifikationen diskret mit.
                </p>
              </div>
              <a
                className="inline-flex min-h-12 items-center justify-center rounded bg-[#ffdea5] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#261900] transition-colors hover:bg-white"
                href="/ueber-uns/stellenanzeigen/bewerben?type=initiative"
              >
                Initiativ bewerben
              </a>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
