import "server-only";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export type CareerTestimonial = {
  id: string;
  quote: string;
  attribution: string;
  service: string;
  is_published: boolean;
  sort_order: number;
};

const careerTestimonialFields =
  "id, quote, attribution, service, is_published, sort_order";

export function getCareerTestimonialsErrorMessage(error: {
  code?: string;
  message: string;
}) {
  if (
    error.code === "PGRST204" ||
    error.code === "PGRST205" ||
    error.code === "42703" ||
    error.code === "42P01"
  ) {
    return "The career_testimonials table is missing from Supabase. Run supabase/migrations/20261203_add_career_testimonials.sql in the Supabase SQL Editor, then reload this page.";
  }

  return error.message;
}

export async function getPublishedCareerTestimonials() {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("career_testimonials")
    .select(careerTestimonialFields)
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(
      `Could not load career testimonials: ${getCareerTestimonialsErrorMessage(error)}`,
    );
  }

  return (data ?? []) as CareerTestimonial[];
}
