import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { allWebsitePageItems } from "@/lib/admin-pages";
import { requireAdminPage } from "@/lib/admin-auth";
import { PAGE_PREVIEW_COOKIE } from "@/lib/page-preview";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ pageId: string }> },
) {
  const { pageId } = await params;
  const page = allWebsitePageItems.find((item) => item.id === pageId);

  if (!page) {
    return new Response("Page not found.", { status: 404 });
  }

  const { supabase } = await requireAdminPage();
  const cookieStore = await cookies();
  const legacyPreview = await draftMode();
  legacyPreview.disable();

  let isPublished = page.id === "home";
  if (page.id !== "home") {
    const { data, error } = await supabase
      .from("site_pages")
      .select("is_published")
      .eq("page_id", page.id)
      .maybeSingle();

    if (error) {
      throw new Error(`Could not load page status: ${error.message}`);
    }
    if (!data) {
      return new Response("Page status not found.", { status: 404 });
    }
    isPublished = data.is_published;
  }

  if (isPublished) {
    if (cookieStore.get(PAGE_PREVIEW_COOKIE)?.value === page.id) {
      cookieStore.delete(PAGE_PREVIEW_COOKIE);
    }
  } else {
    cookieStore.set(PAGE_PREVIEW_COOKIE, page.id, {
      httpOnly: true,
      maxAge: 60 * 60,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  redirect(page.path);
}
