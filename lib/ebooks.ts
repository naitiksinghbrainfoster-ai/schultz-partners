import "server-only";

import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";

export type Ebook = {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  full_description: string;
  price_cents: number;
  cover_image: string;
  button_text: string;
  checkout_url: string;
  is_published: boolean;
  sort_order: number;
  created_at: string;
};

const ebookFields =
  "id, slug, title, short_description, full_description, price_cents, cover_image, button_text, checkout_url, is_published, sort_order, created_at";

export async function getPublishedEbooks(page = 1, pageSize = 4) {
  const safePage = Number.isSafeInteger(page) && page > 0 ? page : 1;
  const safePageSize =
    Number.isSafeInteger(pageSize) && pageSize > 0 ? pageSize : 4;
  const from = (safePage - 1) * safePageSize;
  const to = from + safePageSize - 1;

  if (!isSupabaseConfigured()) {
    return {
      ebooks: [] as Ebook[],
      count: 0,
      error: "E-book listings are not configured. Configure Supabase and apply the e-book migration.",
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data, count, error } = await supabase
    .from("ebooks")
    .select(ebookFields, { count: "exact" })
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })
    .range(from, to);

  return {
    ebooks: (data ?? []) as Ebook[],
    count: count ?? 0,
    error: error?.message ?? null,
  };
}

export async function getPublishedEbook(slug: string) {
  if (!isSupabaseConfigured()) {
    return { ebook: null, error: "E-book listings are not configured." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("ebooks")
    .select(ebookFields)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  return {
    ebook: (data as Ebook | null) ?? null,
    error: error?.message ?? null,
  };
}

