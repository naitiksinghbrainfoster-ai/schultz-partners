import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";
import { getJobPost } from "@/lib/job-listings";
import { withHreflang } from "@/lib/hreflang";
import JobApplicationForm from "./JobApplicationForm";
import { getPageSeoMetadata } from "@/lib/seo-settings";

const pagePath = "/ueber-uns/stellenanzeigen/bewerben";
const fallbackMetadata: Metadata = withHreflang(
  pagePath,
  {
    title: "Bewerbung | Schultz & Partner",
    description:
      "Bewerben Sie sich auf eine aktuelle Stellenanzeige bei Schultz & Partner.",
  },
);

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeoMetadata(pagePath, fallbackMetadata);
}

export const dynamic = "force-dynamic";

export default async function JobApplicationPage({
  searchParams,
}: {
  searchParams: Promise<{
    job?: string | string[];
    type?: string | string[];
  }>;
}) {
  const { job: requestedJob, type: requestedType } = await searchParams;
  const jobSlug = Array.isArray(requestedJob) ? requestedJob[0] : requestedJob;
  const applicationType = Array.isArray(requestedType)
    ? requestedType[0]
    : requestedType;
  const isInitiative = applicationType === "initiative";

  let job: Awaited<ReturnType<typeof getJobPost>> = null;
  if (!isInitiative) {
    if (!jobSlug) {
      notFound();
    }
    job = await getJobPost(jobSlug);
    if (!job) {
      notFound();
    }
  }

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="bg-white text-brand-slate">
          <section className="px-4 pb-16 pt-48 sm:px-6 sm:pb-20 lg:px-8">
            <div className="mx-auto max-w-5xl">
              <h1 className="mb-10 text-center font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl">
                {isInitiative
                  ? "Initiativbewerbung"
                  : "Wir freuen uns über Ihre Bewerbung!"}
              </h1>
              <JobApplicationForm
                isInitiative={isInitiative}
                jobSlug={job?.slug}
                jobTitle={job?.title ?? "Initiativbewerbung"}
              />
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
