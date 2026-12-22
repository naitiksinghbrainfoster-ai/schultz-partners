import "server-only";

import type { Metadata } from "next";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { getAbsoluteSiteUrl } from "@/lib/hreflang";
import { getSeoMetadata } from "@/lib/seo-metadata";

type SeoMetadataRow = {
  title: string;
  description: string;
  keywords: string[];
  robots_index: boolean;
};

export async function getPageSeoMetadata(
  pagePath: string,
  fallback: Metadata = getSeoMetadata(pagePath),
): Promise<Metadata> {
  if (!isSupabaseConfigured()) {
    return fallback;
  }

  const supabase = await createSupabaseServerClient();
  const [seoResult, routeResult] = await Promise.all([
    supabase
      .from("site_seo_metadata")
      .select("title, description, keywords, robots_index")
      .eq("page_path", pagePath)
      .maybeSingle(),
    supabase
      .from("site_page_urls")
      .select("current_path")
      .eq("source_path", pagePath)
      .maybeSingle(),
  ]);

  if (seoResult.error) {
    if (
      seoResult.error.code === "42P01" ||
      seoResult.error.code === "PGRST205" ||
      seoResult.error.code === "PGRST204"
    ) {
      console.error(
        "SEO metadata schema is missing. Apply the SEO metadata and SEO controls migrations.",
      );
      return fallback;
    }

    throw new Error(
      `Could not load SEO metadata for ${pagePath}: ${seoResult.error.message}`,
    );
  }

  if (
    routeResult.error &&
    routeResult.error.code !== "42P01" &&
    routeResult.error.code !== "PGRST205"
  ) {
    throw new Error(
      `Could not load website URL for ${pagePath}: ${routeResult.error.message}`,
    );
  }
  if (routeResult.error) {
    console.error(
      "Website URL mapping table is missing. Apply supabase/migrations/20261207_add_seo_controls.sql.",
    );
  }

  const seo = seoResult.data as SeoMetadataRow | null;
  const currentPath = routeResult.data?.current_path ?? pagePath;
  const metadata: Metadata = {
    ...fallback,
    alternates: {
      ...fallback.alternates,
      canonical: getAbsoluteSiteUrl(currentPath),
    },
  };

  if (!seo) {
    return metadata;
  }

  return {
    ...metadata,
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    ...(seo.robots_index
      ? {}
      : { robots: { index: false, follow: true } }),
  };
}
