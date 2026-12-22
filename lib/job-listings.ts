import "server-only";

import { getBerlinDate } from "@/lib/blog-date";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type JobPost = {
  id: string;
  slug: string;
  title: string;
  description: string;
  image_url: string;
  job_location: string;
  job_postal_code: string;
  job_region: string;
  job_country: string;
  date_posted: string | null;
  valid_through: string | null;
  employment_type: string;
  application_url: string;
  is_published: boolean;
  sort_order: number;
};

const jobPostFields =
  "id, slug, title, description, image_url, job_location, job_postal_code, job_region, job_country, date_posted, valid_through, employment_type, application_url, is_published, sort_order";

export function getJobPostsErrorMessage(error: {
  code?: string;
  message: string;
}) {
  if (
    error.code === "PGRST204" ||
    error.code === "PGRST205" ||
    error.code === "42703" ||
    error.code === "42P01"
  ) {
    return "The job_posts table or its latest columns are missing from Supabase. Run supabase/migrations/20261130_add_job_posts.sql and supabase/migrations/20261202_job_post_detail_card_fields.sql in the Supabase SQL Editor, then reload this page.";
  }

  return error.message;
}

export async function getJobPosts() {
  const supabase = await createSupabaseServerClient();
  const today = getBerlinDate();
  const { data, error } = await supabase
    .from("job_posts")
    .select(jobPostFields)
    .eq("is_published", true)
    .or(`date_posted.is.null,date_posted.lte.${today}`)
    .or(`valid_through.is.null,valid_through.gte.${today}`)
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  if (error) {
    throw new Error(
      `Could not load job posts: ${getJobPostsErrorMessage(error)}`,
    );
  }

  return (data ?? []) as JobPost[];
}

export async function getJobPost(slug: string) {
  const supabase = await createSupabaseServerClient();
  const today = getBerlinDate();
  const { data, error } = await supabase
    .from("job_posts")
    .select(jobPostFields)
    .eq("slug", slug)
    .eq("is_published", true)
    .or(`date_posted.is.null,date_posted.lte.${today}`)
    .or(`valid_through.is.null,valid_through.gte.${today}`)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not load job post: ${getJobPostsErrorMessage(error)}`);
  }

  return data as JobPost | null;
}
