import "server-only";

import { cookies } from "next/headers";
import { allWebsitePageItems } from "@/lib/admin-pages";
import { PAGE_PREVIEW_COOKIE } from "@/lib/page-preview";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type SiteContentEntry = {
  id: string;
  page_path: string;
  content_key: string;
  section_name: string;
  label: string;
  content_type: "text" | "image" | "url";
  content_value: string;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
};

export type SitePageContentEntry = Omit<SiteContentEntry, "section_name">;

export function getSiteContentErrorMessage(error: {
  code?: string;
  message: string;
}) {
  if (
    error.message.includes("section_name") &&
    (error.code === "42703" || error.code === "PGRST204")
  ) {
    return "The site_content.section_name column is missing. Run supabase/migrations/20261130_add_job_posts.sql in the Supabase SQL Editor, then reload this page.";
  }

  return error.message;
}

export async function getPageContent(
  pagePath: string,
): Promise<SitePageContentEntry[]> {
  const [cookieStore, supabase] = await Promise.all([
    cookies(),
    createSupabaseServerClient(),
  ]);
  const pageId = allWebsitePageItems.find(
    (page) => page.path === pagePath,
  )?.id;
  const isPreview =
    pageId !== undefined &&
    cookieStore.get(PAGE_PREVIEW_COOKIE)?.value === pageId;
  let query = supabase
    .from("site_content")
    .select(
      "id, page_path, content_key, label, content_type, content_value, sort_order, is_published, updated_at",
    )
    .eq("page_path", pagePath)
  if (!isPreview) {
    query = query.eq("is_published", true);
  }
  const { data, error } = await query.order("sort_order", { ascending: true });

  if (error) {
    throw new Error(`Could not load content for ${pagePath}: ${error.message}`);
  }

  return (data ?? []) as SitePageContentEntry[];
}
