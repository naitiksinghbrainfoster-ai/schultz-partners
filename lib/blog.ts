import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string;
  cover_image: string;
  cover_image_alt: string;
  published_at: string;
  is_published: boolean;
  sort_order: number;
};

const blogPostFields =
  "id, slug, title, category, excerpt, body, cover_image, cover_image_alt, published_at, is_published, sort_order";

export async function getBlogPosts(page: number, pageSize: number) {
  const supabase = await createSupabaseServerClient();
  const from = (page - 1) * pageSize;
  const { data, error, count } = await supabase
    .from("blog_posts")
    .select(blogPostFields, { count: "exact" })
    .eq("is_published", true)
    .lte("published_at", new Date().toISOString())
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false })
    .range(from, from + pageSize - 1);

  if (error) {
    throw new Error(`Could not load blog posts: ${error.message}`);
  }

  return {
    posts: (data ?? []) as BlogPost[],
    total: count ?? 0,
  };
}

export async function getBlogPost(slug: string) {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select(blogPostFields)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load blog post: ${error.message}`);
  }

  return data as BlogPost | null;
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function formatBlogDateTime(date: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return formatBlogDate(date);
  }

  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    month: "2-digit",
    timeZone: "Europe/Berlin",
    year: "numeric",
  }).format(new Date(date));
}
