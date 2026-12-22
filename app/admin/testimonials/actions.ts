"use server";

import { revalidatePath } from "next/cache";
import { requireAdminPage } from "@/lib/admin-auth";

export type CareerTestimonialActionState = {
  message: string;
  success: boolean;
};

const failed = (message: string): CareerTestimonialActionState => ({
  message,
  success: false,
});

function isValidId(id: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    id,
  );
}

function refreshCareerTestimonials() {
  revalidatePath("/admin/testimonials");
  revalidatePath("/personalberatung/karriereberatung");
}

export async function saveCareerTestimonial(
  _previousState: CareerTestimonialActionState,
  formData: FormData,
): Promise<CareerTestimonialActionState> {
  const { supabase } = await requireAdminPage();
  const id = String(formData.get("id") ?? "").trim();
  const quote = String(formData.get("quote") ?? "").trim();
  const attribution = String(formData.get("attribution") ?? "").trim();
  const service = String(formData.get("service") ?? "").trim();
  const sortOrderValue = String(formData.get("sort_order") ?? "").trim();
  const sortOrder = Number(sortOrderValue);

  if (id && !isValidId(id)) {
    return failed("The testimonial ID is invalid.");
  }
  if (!quote || quote.length > 5000) {
    return failed("Enter a testimonial of 1–5,000 characters.");
  }
  if (!attribution || attribution.length > 250) {
    return failed("Enter an attribution of 1–250 characters.");
  }
  if (service.length > 250) {
    return failed("The service label must be 250 characters or fewer.");
  }
  if (
    !/^\d+$/.test(sortOrderValue) ||
    !Number.isSafeInteger(sortOrder) ||
    sortOrder < 0
  ) {
    return failed("Sort order must be a whole number greater than or equal to 0.");
  }

  const testimonial = {
    quote,
    attribution,
    service,
    is_published: formData.get("is_published") === "on",
    sort_order: sortOrder,
  };

  try {
    const { data, error } = id
      ? await supabase
          .from("career_testimonials")
          .update(testimonial)
          .eq("id", id)
          .select("id")
          .maybeSingle()
      : await supabase
          .from("career_testimonials")
          .insert(testimonial)
          .select("id")
          .maybeSingle();

    if (error) {
      return failed(`Could not save testimonial: ${error.message}`);
    }
    if (!data) {
      return failed("The testimonial was not found or could not be saved.");
    }

    refreshCareerTestimonials();
    return { message: "Testimonial saved.", success: true };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not save testimonial.",
    );
  }
}

export async function deleteCareerTestimonial(
  _previousState: CareerTestimonialActionState,
  formData: FormData,
): Promise<CareerTestimonialActionState> {
  const { supabase } = await requireAdminPage();
  const id = String(formData.get("id") ?? "").trim();

  if (!isValidId(id)) {
    return failed("The testimonial ID is invalid.");
  }

  try {
    const { data, error } = await supabase
      .from("career_testimonials")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();

    if (error) {
      return failed(`Could not delete testimonial: ${error.message}`);
    }
    if (!data) {
      return failed("The testimonial was not found or could not be deleted.");
    }

    refreshCareerTestimonials();
    return { message: "Testimonial deleted.", success: true };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not delete testimonial.",
    );
  }
}
