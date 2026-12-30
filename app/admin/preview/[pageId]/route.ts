import { cookies, draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { allWebsitePageItems } from "@/lib/admin-pages";
import { requireAdminPage } from "@/lib/admin-auth";
import { PAGE_PREVIEW_COOKIE } from "@/lib/page-preview";
import { isSafeDynamicPageId } from "@/lib/dynamic-pages";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ pageId: string }> },
) {
  const { pageId } = await params;
  const page = allWebsitePageItems.find((item) => item.id === pageId);

  const { supabase } = await requireAdminPage();
  const cookieStore = await cookies();
  const legacyPreview = await draftMode();
  legacyPreview.disable();

  let pagePath = page?.path;
  let isPublished = page?.id === "home";
  let isDynamicPage = false;
  if (!page && isSafeDynamicPageId(pageId)) {
    const { data, error } = await supabase
      .from("dynamic_pages")
      .select("page_path, is_published")
      .eq("page_id", pageId)
      .maybeSingle();

    if (error) {
      throw new Error(`Could not load dynamic page status: ${error.message}`);
    }
    if (!data) {
      return new Response("Page not found.", { status: 404 });
    }
    pagePath = data.page_path;
    isPublished = data.is_published;
    isDynamicPage = true;
  } else if (page && page.id !== "home") {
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
  } else if (!page) {
    return new Response("Page not found.", { status: 404 });
  }

  if (isDynamicPage) {
    cookieStore.set(PAGE_PREVIEW_COOKIE, pageId, {
      httpOnly: true,
      maxAge: 60 * 60,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  } else if (isPublished) {
    if (cookieStore.get(PAGE_PREVIEW_COOKIE)?.value === pageId) {
      cookieStore.delete(PAGE_PREVIEW_COOKIE);
    }
  } else {
    cookieStore.set(PAGE_PREVIEW_COOKIE, pageId, {
      httpOnly: true,
      maxAge: 60 * 60,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  }

  redirect(pagePath ?? "/");
}
