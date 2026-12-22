import HomePageSections from "@/components/HomePageSections";
import { getPageContent } from "@/lib/cms";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getJobPosts } from "@/lib/job-listings";
import PageInteractions from "./page-interactions";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [entries, jobPosts] = isSupabaseConfigured()
    ? await Promise.all([getPageContent("/"), getJobPosts()])
    : [[], []];
  const content = Object.fromEntries(
    entries.map((entry) => [entry.content_key, entry.content_value]),
  );

  return (
    <PageInteractions>
      <div id="page-content">
        <HomePageSections content={content} jobPosts={jobPosts} />
      </div>
    </PageInteractions>
  );
}
