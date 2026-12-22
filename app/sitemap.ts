import type { MetadataRoute } from "next";
import { allWebsitePageItems } from "@/lib/admin-pages";
import { getJobPostHref } from "@/lib/job-post-links";
import { getAbsoluteSiteUrl } from "@/lib/hreflang";
import { findSeoMetadata } from "@/lib/seo-metadata";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

type SeoIndexRecord = {
  page_path: string;
  robots_index: boolean;
};

function isMissingTable(error: { code?: string }) {
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    error.code === "PGRST204"
  );
}

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isSupabaseConfigured()) {
    return allWebsitePageItems
      .filter((page) => {
        const robots = findSeoMetadata(page.path)?.robots;
        return !(
          robots &&
          typeof robots === "object" &&
          "index" in robots &&
          robots.index === false
        );
      })
      .map((page) => ({ url: getAbsoluteSiteUrl(page.path) }));
  }

  const supabase = await createSupabaseServerClient();
  const [routesResult, seoResult, blogsResult, jobsResult] = await Promise.all([
    supabase.from("site_page_urls").select("page_id, current_path"),
    supabase.from("site_seo_metadata").select("page_path, robots_index"),
    supabase
      .from("blog_posts")
      .select("slug")
      .eq("is_published", true),
    supabase
      .from("job_posts")
      .select("slug")
      .eq("is_published", true),
  ]);

  for (const result of [routesResult, seoResult, blogsResult, jobsResult]) {
    if (result.error && !isMissingTable(result.error)) {
      throw new Error(`Could not generate sitemap: ${result.error.message}`);
    }
    if (result.error) {
      console.error(
        `Sitemap table is missing (${result.error.code}). Apply the Supabase SEO migrations.`,
      );
    }
  }

  const currentPathByPageId = new Map(
    (routesResult.data ?? []).map((route) => [
      route.page_id,
      route.current_path,
    ]),
  );
  const robotsIndexByPath = new Map(
    ((seoResult.data ?? []) as SeoIndexRecord[]).map((seo) => [
      seo.page_path,
      seo.robots_index,
    ]),
  );
  const urls = new Map<string, MetadataRoute.Sitemap[number]>();

  for (const page of allWebsitePageItems) {
    const defaultRobots = findSeoMetadata(page.path)?.robots;
    const defaultNoindex = Boolean(
      defaultRobots &&
        typeof defaultRobots === "object" &&
        "index" in defaultRobots &&
        defaultRobots.index === false,
    );
    if (
      robotsIndexByPath.get(page.path) === false ||
      defaultNoindex
    ) {
      continue;
    }
    const currentPath = currentPathByPageId.get(page.id) ?? page.path;
    urls.set(currentPath, { url: getAbsoluteSiteUrl(currentPath) });
  }

  for (const post of blogsResult.data ?? []) {
    const path = `/ueber-uns/blog/detail/${post.slug}`;
    if (robotsIndexByPath.get(path) !== false) {
      urls.set(path, { url: getAbsoluteSiteUrl(path) });
    }
  }

  for (const job of jobsResult.data ?? []) {
    const path = getJobPostHref(job.slug).replace(/\/+$/, "");
    if (robotsIndexByPath.get(path) !== false) {
      urls.set(path, { url: getAbsoluteSiteUrl(path) });
    }
  }

  return Array.from(urls.values());
}
