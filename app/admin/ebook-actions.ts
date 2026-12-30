"use server";

import { revalidatePath } from "next/cache";
import { requireAdminPage } from "@/lib/admin-auth";
import { isValidEbookCheckoutUrl } from "@/lib/ebook-checkout-url.mjs";
import { parseEbookPrice } from "@/lib/ebook-price.mjs";

export type EbookActionState = {
  message: string;
  success: boolean;
};

const failed = (message: string): EbookActionState => ({
  message,
  success: false,
});

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  );
}

function isValidCoverImage(value: string) {
  if (value.startsWith("/") && !value.startsWith("//")) {
    return !value.includes("\\") && !value.includes("..");
  }
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function revalidateEbooks(slug?: string) {
  revalidatePath("/ebooks");
  revalidatePath("/admin/ebooks");
  revalidatePath("/admin");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/ebooks/${slug}`);
}

export async function saveEbook(
  _previousState: EbookActionState,
  formData: FormData,
): Promise<EbookActionState> {
  const { supabase } = await requireAdminPage();
  const id = String(formData.get("id") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const shortDescription = String(
    formData.get("short_description") ?? "",
  ).trim();
  const fullDescription = String(
    formData.get("full_description") ?? "",
  ).trim();
  const rawPrice = formData.get("price_eur");
  const priceCents =
    typeof rawPrice === "string" ? parseEbookPrice(rawPrice) : null;
  const buttonText = String(formData.get("button_text") ?? "").trim();
  const checkoutUrl = String(formData.get("checkout_url") ?? "");
  const coverImage = String(formData.get("cover_image") ?? "").trim();
  const sortOrder = Number(formData.get("sort_order") ?? 0);
  const isPublished = formData.get("is_published") === "on";

  if (id && !isUuid(id)) return failed("The e-book ID is invalid.");
  if (slug.length > 100 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return failed("Use a lowercase URL slug with letters, numbers, and hyphens.");
  }
  if (!title || title.length > 200) {
    return failed("Enter an e-book title of at most 200 characters.");
  }
  if (!shortDescription || shortDescription.length > 500) {
    return failed("Enter a short description of at most 500 characters.");
  }
  if (fullDescription.length > 100_000) {
    return failed("The full description must be at most 100,000 characters.");
  }
  if (priceCents === null) {
    return failed(
      "Enter a valid non-negative EUR price with no more than two decimal places.",
    );
  }
  if (!buttonText || buttonText.length > 100) {
    return failed("Enter button text of at most 100 characters.");
  }
  if (
    checkoutUrl.length > 2048 ||
    (checkoutUrl && !isValidEbookCheckoutUrl(checkoutUrl))
  ) {
    return failed(
      "Enter a valid HTTPS product or checkout URL on digistore24.com or checkout-ds24.com.",
    );
  }
  if (isPublished && !checkoutUrl) {
    return failed("Enter a Digistore24 checkout URL before publishing this e-book.");
  }
  if (!Number.isSafeInteger(sortOrder) || sortOrder < 0 || sortOrder > 100_000) {
    return failed("Sort order must be a whole number between 0 and 100000.");
  }
  if (
    coverImage.length > 2048 ||
    !isValidCoverImage(coverImage)
  ) {
    return failed("Choose a cover image from the Media Gallery.");
  }

  let previousSlug: string | null = null;
  if (id) {
    const { data, error } = await supabase
      .from("ebooks")
      .select("slug")
      .eq("id", id)
      .maybeSingle();
    if (error) return failed(`Could not load the e-book: ${error.message}`);
    if (!data) return failed("This e-book no longer exists. Refresh the page.");
    previousSlug = data.slug;
  }

  const values = {
    slug,
    title,
    short_description: shortDescription,
    full_description: fullDescription,
    price_cents: priceCents,
    cover_image: coverImage,
    button_text: buttonText,
    checkout_url: checkoutUrl,
    is_published: isPublished,
    sort_order: sortOrder,
  };

  const { data, error } = id
    ? await supabase
        .from("ebooks")
        .update(values)
        .eq("id", id)
        .select("id, slug")
        .maybeSingle()
    : await supabase.from("ebooks").insert(values).select("id, slug").maybeSingle();

  if (error) {
    return failed(`Could not save e-book: ${error.message}`);
  }
  if (!data) {
    return failed("The e-book could not be saved. Refresh the page and try again.");
  }

  revalidateEbooks(previousSlug ?? undefined);
  revalidateEbooks(data.slug);
  return { message: "E-Book saved.", success: true };
}

export async function deleteEbook(
  _previousState: EbookActionState,
  formData: FormData,
): Promise<EbookActionState> {
  const id = String(formData.get("id") ?? "").trim();
  if (!isUuid(id)) return failed("The e-book ID is invalid.");

  const { supabase } = await requireAdminPage();
  const { data: ebook, error: ebookError } = await supabase
    .from("ebooks")
    .select("slug")
    .eq("id", id)
    .maybeSingle();
  if (ebookError) return failed(`Could not load the e-book: ${ebookError.message}`);
  if (!ebook) return failed("This e-book no longer exists.");

  const { error } = await supabase.from("ebooks").delete().eq("id", id);
  if (error) return failed(`Could not delete the e-book: ${error.message}`);

  revalidateEbooks(ebook.slug);
  return { message: "E-Book deleted.", success: true };
}
