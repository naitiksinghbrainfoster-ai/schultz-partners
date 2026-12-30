"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { allWebsitePageItems } from "@/lib/admin-pages";
import {
  createEmptyDynamicPageSections,
  isSafeDynamicPageId,
  validateDynamicPageSections,
  type DynamicPageSections,
} from "@/lib/dynamic-pages";
import { requireAdminPage } from "@/lib/admin-auth";
import {
  footerMenuItems,
  headerMenuGroups,
} from "@/lib/site-navigation";

export type DynamicPageActionResult = {
  success: boolean;
  message: string;
};

function isValidPagePath(path: string) {
  return /^\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(
    path,
  );
}

export async function createDynamicPage(
  _previousState: DynamicPageActionResult,
  formData: FormData,
): Promise<DynamicPageActionResult> {
  const { supabase } = await requireAdminPage();
  const title = String(formData.get("title") ?? "").trim();
  const parentPath = String(formData.get("parent_path") ?? "").trim().replace(/\/+$/, "");
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase();
  const placement = String(formData.get("navigation_placement") ?? "none");
  const navigationParent = String(formData.get("navigation_parent") ?? "");

  if (!title || title.length > 120) {
    return { success: false, message: "Enter a page title up to 120 characters." };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return {
      success: false,
      message: "Use lowercase letters, numbers, and hyphens for the page URL.",
    };
  }
  if (!isValidNavigationPlacement(placement, navigationParent)) {
    return {
      success: false,
      message: "Choose a valid navigation location and parent menu item.",
    };
  }
  if (
    !isValidPagePath(parentPath) ||
    !allWebsitePageItems.some((page) => page.path === parentPath)
  ) {
    const { data: parent, error: parentError } = await supabase
      .from("dynamic_pages")
      .select("page_path")
      .eq("page_path", parentPath)
      .maybeSingle();

    if (parentError) {
      return {
        success: false,
        message: `Could not verify the parent page: ${parentError.message}`,
      };
    }
    if (!parent || !isValidPagePath(parentPath)) {
      return { success: false, message: "Choose an existing parent page." };
    }
  }

  const pagePath = `${parentPath}/${slug}`;
  if (allWebsitePageItems.some((page) => page.path === pagePath)) {
    return {
      success: false,
      message: "This URL already exists. Choose a different URL slug.",
    };
  }
  if (
    ["/admin", "/api", "/en", "/ueber-uns/blog", "/ueber-uns/stellenanzeigen"].some(
      (reserved) => pagePath === reserved || pagePath.startsWith(`${reserved}/`),
    )
  ) {
    return {
      success: false,
      message: "This URL is reserved. Choose a different parent page or URL slug.",
    };
  }

  const { data: registeredRoutes, error: routeError } = await supabase
    .from("site_page_urls")
    .select("source_path, current_path, previous_paths");
  if (routeError) {
    return {
      success: false,
      message: `Could not verify existing website URLs: ${routeError.message}`,
    };
  }
  if (
    (registeredRoutes ?? []).some(
      (route) =>
        route.source_path === pagePath ||
        route.current_path === pagePath ||
        (route.previous_paths ?? []).includes(pagePath),
    )
  ) {
    return {
      success: false,
      message: "This URL already exists. Choose a different URL slug.",
    };
  }

  const { data: existing, error: lookupError } = await supabase
    .from("dynamic_pages")
    .select("page_id")
    .eq("page_path", pagePath)
    .maybeSingle();
  if (lookupError) {
    return {
      success: false,
      message: `Could not check the page URL: ${lookupError.message}`,
    };
  }
  if (existing) {
    return {
      success: false,
      message: "This URL already exists. Choose a different URL slug.",
    };
  }

  const pageId = `dynamic_${randomUUID()}`;
  const { error } = await supabase.from("dynamic_pages").insert({
    page_id: pageId,
    page_path: pagePath,
    parent_path: parentPath,
    title,
    is_published: false,
    navigation_placement: placement,
    navigation_parent: placement === "none" ? null : navigationParent,
    published_sections: createEmptyDynamicPageSections(),
  });
  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        message: "This URL already exists. Choose a different URL slug.",
      };
    }
    return { success: false, message: `Could not create page: ${error.message}` };
  }
  const { error: draftError } = await supabase
    .from("dynamic_page_drafts")
    .insert({
      page_id: pageId,
      sections: createEmptyDynamicPageSections(),
    });
  if (draftError) {
    const { error: cleanupError } = await supabase
      .from("dynamic_pages")
      .delete()
      .eq("page_id", pageId);
    return {
      success: false,
      message: cleanupError
        ? `Page draft could not be initialized: ${draftError.message}. Cleanup also failed: ${cleanupError.message}`
        : `Page draft could not be initialized: ${draftError.message}`,
    };
  }

  revalidatePath("/admin/pages");
  redirect(`/admin/pages/${pageId}`);
}

function isValidNavigationPlacement(placement: string, parent: string) {
  if (placement === "none") return parent === "";
  if (placement === "header") {
    return headerMenuGroups.some((menu) => menu.id === parent);
  }
  if (placement === "footer") {
    return footerMenuItems.some((menu) => menu.id === parent);
  }
  return false;
}

async function getPageForEdit(pageId: string) {
  if (!isSafeDynamicPageId(pageId)) {
    throw new Error("The dynamic page ID is invalid.");
  }
  const { supabase } = await requireAdminPage();
  const { data, error } = await supabase
    .from("dynamic_pages")
    .select("page_path")
    .eq("page_id", pageId)
    .maybeSingle();
  if (error) {
    throw new Error(`Could not verify dynamic page: ${error.message}`);
  }
  if (!data) {
    throw new Error("The dynamic page was not found.");
  }
  return { supabase, pagePath: data.page_path };
}

export async function saveDynamicPageNavigation(
  pageId: string,
  placement: string,
  navigationParent: string,
): Promise<DynamicPageActionResult> {
  if (!isValidNavigationPlacement(placement, navigationParent)) {
    return {
      success: false,
      message: "Choose a valid navigation location and parent menu item.",
    };
  }
  const { supabase, pagePath } = await getPageForEdit(pageId);
  const { error } = await supabase
    .from("dynamic_pages")
    .update({
      navigation_placement: placement,
      navigation_parent: placement === "none" ? null : navigationParent,
    })
    .eq("page_id", pageId);
  if (error) {
    return {
      success: false,
      message: `Could not save page placement: ${error.message}`,
    };
  }
  revalidatePath(pagePath);
  revalidatePath("/", "layout");
  revalidatePath("/admin/pages");
  revalidatePath(`/admin/pages/${pageId}`);
  return { success: true, message: "Page placement saved." };
}

export async function updateDynamicPageDetails(
  pageId: string,
  title: string,
  requestedParentPath: string,
  requestedSlug: string,
): Promise<DynamicPageActionResult> {
  if (!isSafeDynamicPageId(pageId)) {
    return { success: false, message: "The dynamic page ID is invalid." };
  }

  const normalizedTitle = title.trim();
  const parentPath = requestedParentPath.trim().replace(/\/+$/, "");
  const slug = requestedSlug.trim().toLowerCase();
  if (!normalizedTitle || normalizedTitle.length > 120) {
    return {
      success: false,
      message: "Enter a page title up to 120 characters.",
    };
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return {
      success: false,
      message: "Use lowercase letters, numbers, and hyphens for the page URL.",
    };
  }
  if (!isValidPagePath(parentPath)) {
    return { success: false, message: "Choose an existing parent page." };
  }

  const { supabase } = await requireAdminPage();
  const { data: currentPage, error: currentPageError } = await supabase
    .from("dynamic_pages")
    .select("page_path")
    .eq("page_id", pageId)
    .maybeSingle();
  if (currentPageError) {
    return {
      success: false,
      message: `Could not load the dynamic page: ${currentPageError.message}`,
    };
  }
  if (!currentPage) {
    return { success: false, message: "The dynamic page was not found." };
  }
  if (
    parentPath === currentPage.page_path ||
    parentPath.startsWith(`${currentPage.page_path}/`)
  ) {
    return {
      success: false,
      message: "A page cannot be placed below itself or one of its descendants.",
    };
  }

  const staticParentExists = allWebsitePageItems.some(
    (page) =>
      page.path === parentPath &&
      page.path !== "/" &&
      page.path !== "/ueber-uns/blog",
  );
  if (!staticParentExists) {
    const { data: dynamicParent, error: parentError } = await supabase
      .from("dynamic_pages")
      .select("page_path")
      .eq("page_path", parentPath)
      .neq("page_id", pageId)
      .maybeSingle();
    if (parentError) {
      return {
        success: false,
        message: `Could not verify the parent page: ${parentError.message}`,
      };
    }
    if (!dynamicParent) {
      return { success: false, message: "Choose an existing parent page." };
    }
  }

  const pagePath = `${parentPath}/${slug}`;
  if (
    ["/admin", "/api", "/_next", "/en", "/ueber-uns/blog", "/ueber-uns/stellenanzeigen"].some(
      (reserved) => pagePath === reserved || pagePath.startsWith(`${reserved}/`),
    )
  ) {
    return {
      success: false,
      message: "This URL is reserved. Choose a different parent page or URL slug.",
    };
  }

  if (pagePath !== currentPage.page_path) {
    const { data: children, error: childrenError } = await supabase
      .from("dynamic_pages")
      .select("page_id")
      .eq("parent_path", currentPage.page_path)
      .limit(1);
    if (childrenError) {
      return {
        success: false,
        message: `Could not verify child pages: ${childrenError.message}`,
      };
    }
    if (children?.length) {
      return {
        success: false,
        message: "Update or move this page’s child pages before changing its URL.",
      };
    }
    if (allWebsitePageItems.some((page) => page.path === pagePath)) {
      return {
        success: false,
        message: "This URL already exists. Choose a different parent page or slug.",
      };
    }

    const { data: registeredRoutes, error: routeError } = await supabase
      .from("site_page_urls")
      .select("page_id, source_path, current_path, previous_paths");
    if (routeError) {
      return {
        success: false,
        message: `Could not verify existing website URLs: ${routeError.message}`,
      };
    }
    if (
      (registeredRoutes ?? []).some(
        (route) =>
          route.page_id !== pageId &&
          (route.source_path === pagePath ||
            route.current_path === pagePath ||
            (route.previous_paths ?? []).includes(pagePath)),
      )
    ) {
      return {
        success: false,
        message: "This URL already exists. Choose a different parent page or slug.",
      };
    }

    const { data: existingPage, error: lookupError } = await supabase
      .from("dynamic_pages")
      .select("page_id")
      .eq("page_path", pagePath)
      .neq("page_id", pageId)
      .maybeSingle();
    if (lookupError) {
      return {
        success: false,
        message: `Could not check the page URL: ${lookupError.message}`,
      };
    }
    if (existingPage) {
      return {
        success: false,
        message: "This URL already exists. Choose a different parent page or slug.",
      };
    }
  }

  const { error: updateError } = await supabase
    .from("dynamic_pages")
    .update({
      page_path: pagePath,
      parent_path: parentPath,
      title: normalizedTitle,
    })
    .eq("page_id", pageId);
  if (updateError) {
    if (updateError.code === "23505") {
      return {
        success: false,
        message: "This URL already exists. Choose a different parent page or slug.",
      };
    }
    return {
      success: false,
      message: `Could not update page details: ${updateError.message}`,
    };
  }

  revalidatePath(currentPage.page_path);
  revalidatePath(pagePath);
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/pages");
  revalidatePath(`/admin/pages/${pageId}`);
  return { success: true, message: "Page details saved." };
}

function validateSections(value: unknown): value is DynamicPageSections {
  if (!validateDynamicPageSections(value)) return false;
  return JSON.stringify(value).length <= 300_000;
}

export async function saveDynamicPageDraft(
  pageId: string,
  sections: unknown,
): Promise<DynamicPageActionResult> {
  if (!validateSections(sections)) {
    return {
      success: false,
      message: "Review the page fields. Content is invalid or too large.",
    };
  }
  const { supabase, pagePath } = await getPageForEdit(pageId);
  const { error } = await supabase.from("dynamic_page_drafts").upsert(
    { page_id: pageId, sections },
    { onConflict: "page_id" },
  );
  if (error) {
    return { success: false, message: `Could not save draft: ${error.message}` };
  }
  revalidatePath(pagePath);
  revalidatePath(`/admin/pages/${pageId}`);
  revalidatePath("/admin/pages");
  return { success: true, message: "Draft saved." };
}

export async function publishDynamicPage(
  pageId: string,
  sections: unknown,
): Promise<DynamicPageActionResult> {
  if (!validateSections(sections)) {
    return {
      success: false,
      message: "Review the page fields. Content is invalid or too large.",
    };
  }
  const { supabase, pagePath } = await getPageForEdit(pageId);
  const { error: draftError } = await supabase.from("dynamic_page_drafts").upsert(
    { page_id: pageId, sections },
    { onConflict: "page_id" },
  );
  if (draftError) {
    return {
      success: false,
      message: `Could not save page draft before publishing: ${draftError.message}`,
    };
  }
  const { error } = await supabase
    .from("dynamic_pages")
    .update({
      published_sections: sections,
      is_published: true,
    })
    .eq("page_id", pageId);
  if (error) {
    return { success: false, message: `Could not publish page: ${error.message}` };
  }
  revalidatePath(pagePath);
  revalidatePath(`/admin/pages/${pageId}`);
  revalidatePath("/admin/pages");
  revalidatePath("/sitemap.xml");
  return { success: true, message: "Page published." };
}

export async function unpublishDynamicPage(
  pageId: string,
): Promise<DynamicPageActionResult> {
  const { supabase, pagePath } = await getPageForEdit(pageId);
  const { error } = await supabase
    .from("dynamic_pages")
    .update({ is_published: false })
    .eq("page_id", pageId);
  if (error) {
    return { success: false, message: `Could not unpublish page: ${error.message}` };
  }
  revalidatePath(pagePath);
  revalidatePath(`/admin/pages/${pageId}`);
  revalidatePath("/admin/pages");
  revalidatePath("/sitemap.xml");
  return { success: true, message: "Page unpublished." };
}
