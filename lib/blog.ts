import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { BlogPost } from "@/lib/blog-shared";

export type { BlogPost } from "@/lib/blog-shared";
export { formatBlogDate, formatBlogDateTime } from "@/lib/blog-shared";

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
    .order("published_at", { ascending: false })
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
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

