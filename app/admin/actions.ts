"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  hasBlogContent,
  parseBlogContent,
} from "@/lib/blog-content";
import {
  berlinLocalDateTimeToIso,
} from "@/lib/blog-date";
import { normalizeBlogPostSlug } from "@/lib/slugify";
import { allWebsitePageItems } from "@/lib/admin-pages";
import { getJobPostLookupSlug } from "@/lib/job-post-links";
import { findSeoMetadata } from "@/lib/seo-metadata";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdminActionState = {
  message: string;
  success: boolean;
};

const failed = (message: string): AdminActionState => ({
  message,
  success: false,
});

async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Your session has expired. Sign in again.");
  }

  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !admin) {
    throw new Error("This account is not authorized to manage site content.");
  }

  return supabase;
}

export async function signIn(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return failed("Enter your email address and password.");
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      return failed("Sign-in failed. Check your credentials and try again.");
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return failed("Could not verify this account. Please try again.");
    }

    const { data: admin, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (adminError || !admin) {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        return failed(
          `This account has not been granted admin access, and sign-out failed: ${signOutError.message}`,
        );
      }
      return failed("This account has not been granted admin access.");
    }
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not sign in.",
    );
  }

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error(`Could not sign out: ${error.message}`);
  }

  redirect("/admin/login");
}

export async function saveContent(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    const supabase = await requireAdmin();
    const id = String(formData.get("id") ?? "").trim();
    const pagePath = String(formData.get("page_path") ?? "").trim();
    const contentKey = String(formData.get("content_key") ?? "").trim();
    const sectionName = String(formData.get("section_name") ?? "").trim();
    const label = String(formData.get("label") ?? "").trim();
    const contentType = String(formData.get("content_type") ?? "text");
    const textValue = String(formData.get("content_value") ?? "").trim();
    const sortOrder = Number(formData.get("sort_order") ?? 0);
    const isPublished = formData.get("is_published") === "on";

    if (
      !pagePath.startsWith("/") ||
      pagePath.startsWith("//") ||
      pagePath.includes("?") ||
      pagePath.includes("#")
    ) {
      return failed("Page path must start with / and cannot include a query or hash.");
    }

    if (!contentKey || !sectionName || !label) {
      return failed("Add a section heading, content key, and field label.");
    }

    if (!["text", "image", "url"].includes(contentType)) {
      return failed("Choose a supported content type.");
    }

    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      return failed("Sort order must be a non-negative whole number.");
    }

    let contentValue = textValue;
    let uploadedFilePath = "";
    const upload = formData.get("image_file");

    if (contentType === "image" && upload instanceof File && upload.size > 0) {
      if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(upload.type)) {
        return failed("Use a JPG, PNG, WebP, or GIF image.");
      }

      if (upload.size > 5 * 1024 * 1024) {
        return failed("Images must be 5 MB or smaller.");
      }

      const extensionByType: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif",
      };
      const extension = extensionByType[upload.type];
      const filePath = `${randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from("site-media")
        .upload(filePath, upload, { contentType: upload.type, upsert: false });

      if (uploadError) {
        return failed(`Image upload failed: ${uploadError.message}`);
      }

      contentValue = supabase.storage
        .from("site-media")
        .getPublicUrl(filePath).data.publicUrl;
      uploadedFilePath = filePath;
    }

    if (!contentValue) {
      return failed("Enter a value or upload an image.");
    }

    const content = {
      page_path: pagePath,
      content_key: contentKey,
      section_name: sectionName,
      label,
      content_type: contentType,
      content_value: contentValue,
      sort_order: sortOrder,
      is_published: isPublished,
    };

    const { data, error } = id
      ? await supabase
          .from("site_content")
          .update(content)
          .eq("id", id)
          .select("id")
          .maybeSingle()
      : await supabase.from("site_content").insert(content).select("id").maybeSingle();

    if (error) {
      if (uploadedFilePath) {
        const { error: cleanupError } = await supabase.storage
          .from("site-media")
          .remove([uploadedFilePath]);
        if (cleanupError) {
          return failed(
            `Could not save content: ${error.message}. Uploaded image cleanup also failed: ${cleanupError.message}`,
          );
        }
      }
      return failed(`Could not save content: ${error.message}`);
    }

    if (!data) {
      if (uploadedFilePath) {
        const { error: cleanupError } = await supabase.storage
          .from("site-media")
          .remove([uploadedFilePath]);
        if (cleanupError) {
          return failed(
            `Content was not found or could not be saved. Uploaded image cleanup also failed: ${cleanupError.message}`,
          );
        }
      }
      return failed(
        id
          ? "Content was not found or could not be saved."
          : "Content could not be saved.",
      );
    }

    revalidatePath("/", "layout");
    return { message: "Content saved.", success: true };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not save content.",
    );
  }
}

export async function saveSeoMetadata(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    const supabase = await requireAdmin();
    const pagePath = String(formData.get("page_path") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const keywords = [
      ...new Set(
        String(formData.get("keywords") ?? "")
          .split(/[,\n]/)
          .map((keyword) => keyword.trim())
          .filter(Boolean),
      ),
    ];
    const robotsIndex =
      String(formData.get("robots_index") ?? "index") === "index";
    const isWebsitePage = allWebsitePageItems.some(
      (page) => page.path === pagePath,
    );
    const blogSlug = pagePath.match(
      /^\/ueber-uns\/blog\/detail\/([a-z0-9]+(?:-[a-z0-9]+)*)$/,
    )?.[1];
    const jobSlug = isWebsitePage
      ? undefined
      : pagePath.match(
          /^\/ueber-uns\/stellenanzeigen\/(?:detail\/)?([a-z0-9]+(?:-[a-z0-9]+)*)$/,
        )?.[1];

    if (!isWebsitePage && !blogSlug && !jobSlug) {
      return failed(
        "Choose a registered website page, blog article, or job posting.",
      );
    }

    if (blogSlug) {
      const { data: post, error: postError } = await supabase
        .from("blog_posts")
        .select("slug")
        .eq("slug", blogSlug)
        .maybeSingle();

      if (postError) {
        return failed(`Could not verify blog article: ${postError.message}`);
      }

      if (!post) {
        return failed("The blog article was not found.");
      }
    }

    if (jobSlug) {
      const { data: job, error: jobError } = await supabase
        .from("job_posts")
        .select("slug")
        .eq("slug", getJobPostLookupSlug(jobSlug))
        .maybeSingle();

      if (jobError) {
        return failed(`Could not verify job posting: ${jobError.message}`);
      }

      if (!job) {
        return failed("The job posting was not found.");
      }
    }

    if (!title || title.length > 200) {
      return failed("Enter an SEO title between 1 and 200 characters.");
    }

    if (!description || description.length > 500) {
      return failed("Enter an SEO description between 1 and 500 characters.");
    }

    if (keywords.some((keyword) => keyword.length > 100)) {
      return failed("Each SEO keyword must be 100 characters or fewer.");
    }

    const { error } = await supabase.from("site_seo_metadata").upsert(
      {
        page_path: pagePath,
        title,
        description,
        keywords,
        robots_index: robotsIndex,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "page_path" },
    );

    if (error) {
      return failed(`Could not save SEO metadata: ${error.message}`);
    }

    revalidatePath(pagePath);
    revalidatePath("/admin/seo");
    return { message: "SEO metadata saved.", success: true };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not save SEO metadata.",
    );
  }
}

function normalizePublicPagePath(value: string) {
  const trimmed = value.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    /[?#\\\s]/.test(trimmed)
  ) {
    return null;
  }

  const normalized = trimmed.replace(/\/+$/, "") || "/";
  if (
    normalized === "/" ||
    !/^\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(
      normalized,
    )
  ) {
    return null;
  }

  return normalized;
}

export async function saveSitePageUrl(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    const supabase = await requireAdmin();
    const pageId = String(formData.get("page_id") ?? "").trim();
    const requestedPath = String(formData.get("current_path") ?? "");
    const page = allWebsitePageItems.find((item) => item.id === pageId);

    if (!page || page.path === "/") {
      return failed("This website page URL cannot be changed.");
    }

    const defaultRobots = findSeoMetadata(page.path)?.robots;
    if (
      defaultRobots &&
      typeof defaultRobots === "object" &&
      "index" in defaultRobots &&
      defaultRobots.index === false
    ) {
      return failed("This website page URL cannot be changed.");
    }

    const currentPath = normalizePublicPagePath(requestedPath);
    if (!currentPath) {
      return failed(
        "Enter a relative URL using lowercase letters, numbers, and hyphens.",
      );
    }

    const reservedPrefixes = [
      "/admin",
      "/api",
      "/_next",
      "/en",
      "/ueber-uns/blog",
      "/ueber-uns/stellenanzeigen",
    ];
    if (
      reservedPrefixes.some(
        (prefix) => currentPath === prefix || currentPath.startsWith(`${prefix}/`),
      )
    ) {
      return failed("That URL is reserved for another part of the website.");
    }

    if (
      allWebsitePageItems.some(
        (item) => item.id !== page.id && item.path === currentPath,
      )
    ) {
      return failed("That URL is already assigned to another website page.");
    }

    const { data: routes, error: routesError } = await supabase
      .from("site_page_urls")
      .select("page_id, source_path, current_path, previous_paths");

    if (routesError) {
      return failed(`Could not load website URLs: ${routesError.message}`);
    }

    const routeRows = routes ?? [];
    const existing = routeRows.find((route) => route.page_id === page.id);
    const conflictingRoute = routeRows.find(
      (route) =>
        route.page_id !== page.id &&
        (route.current_path === currentPath ||
          route.source_path === currentPath ||
          (route.previous_paths ?? []).includes(currentPath)),
    );

    if (conflictingRoute) {
      return failed("That URL is already assigned to another website page.");
    }

    const sourcePath = page.path;
    const previousPaths = new Set<string>(existing?.previous_paths ?? []);
    const previousCurrentPath = existing?.current_path ?? sourcePath;
    if (previousCurrentPath !== currentPath) {
      previousPaths.add(previousCurrentPath);
    }

    const { error } = await supabase.from("site_page_urls").upsert(
      {
        page_id: page.id,
        source_path: sourcePath,
        current_path: currentPath,
        previous_paths: Array.from(previousPaths),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "page_id" },
    );

    if (error) {
      return failed(`Could not save website URL: ${error.message}`);
    }

    revalidatePath(sourcePath);
    revalidatePath(previousCurrentPath);
    revalidatePath(currentPath);
    revalidatePath("/admin/seo");
    revalidatePath("/sitemap.xml");
    return {
      message: "Website URL saved. Previous URLs redirect automatically.",
      success: true,
    };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not save website URL.",
    );
  }
}

export async function deleteContent(formData: FormData) {
  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    throw new Error("A content item ID is required.");
  }

  const supabase = await requireAdmin();
  const { error } = await supabase.from("site_content").delete().eq("id", id);

  if (error) {
    throw new Error(`Could not delete content: ${error.message}`);
  }

  revalidatePath("/", "layout");
}

export async function setPagePublicationStatus(formData: FormData) {
  const pageId = String(formData.get("page_id") ?? "").trim();
  const status = String(formData.get("status") ?? "");
  const page = allWebsitePageItems.find((item) => item.id === pageId);

  if (!page) {
    throw new Error("The page ID is invalid.");
  }

  if (page.id === "home") {
    throw new Error("The homepage must remain published.");
  }

  if (status !== "published" && status !== "draft") {
    throw new Error("Choose a valid page publication status.");
  }

  const supabase = await requireAdmin();
  const { data, error } = await supabase
    .from("site_pages")
    .update({ is_published: status === "published" })
    .eq("page_id", page.id)
    .select("page_id")
    .maybeSingle();

  if (error) {
    throw new Error(`Could not update page status: ${error.message}`);
  }

  if (!data) {
    throw new Error(
      "The page status record is missing. Apply the site pages migration and try again.",
    );
  }

  revalidatePath("/admin");
  revalidatePath("/admin/pages");
  revalidatePath(`/admin/pages/${page.id}`);
}

function isValidJobImageUrl(value: string) {
  if (!value) {
    return true;
  }

  if (value.startsWith("/") && !value.startsWith("//")) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidJobApplicationUrl(value: string) {
  if (!value) {
    return true;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidDate(value: string) {
  if (!value) {
    return true;
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  return (
    Number.isFinite(parsedDate.getTime()) &&
    parsedDate.toISOString().slice(0, 10) === value
  );
}

function isValidDateTime(value: string) {
  return (
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value) &&
    berlinLocalDateTimeToIso(value) !== ""
  );
}

const employmentTypes = [
  "FULL_TIME",
  "PART_TIME",
  "CONTRACTOR",
  "TEMPORARY",
  "INTERN",
  "VOLUNTEER",
  "PER_DIEM",
  "OTHER",
];

export async function saveJobPost(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    const supabase = await requireAdmin();
    const id = String(formData.get("id") ?? "").trim();
    const slug = String(formData.get("slug") ?? "").trim();
    const title = String(formData.get("title") ?? "").trim();
    const descriptionDocument = parseBlogContent(
      String(formData.get("description") ?? ""),
    );
    const description = JSON.stringify(descriptionDocument);
    let imageUrl =
      String(formData.get("image_url") ?? "").trim() ||
      "/img/Focused%20Office%20Discussion.png";
    const jobLocation = String(formData.get("job_location") ?? "").trim();
    const jobPostalCode = String(formData.get("job_postal_code") ?? "").trim();
    const jobRegion = String(formData.get("job_region") ?? "").trim();
    const jobCountry = String(formData.get("job_country") ?? "")
      .trim()
      .toUpperCase();
    const datePosted = String(formData.get("date_posted") ?? "").trim();
    const validThrough = String(formData.get("valid_through") ?? "").trim();
    const employmentType = String(formData.get("employment_type") ?? "").trim();
    const applicationUrl = String(formData.get("application_url") ?? "").trim();
    const upload = formData.get("image_file");
    const sortOrder = Number(formData.get("sort_order") ?? 0);
    const isPublished = formData.get("is_published") === "on";

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return failed("Use a lowercase URL slug with letters, numbers, and hyphens.");
    }

    if (!title || !hasBlogContent(descriptionDocument)) {
      return failed("Add both a job title and a job description.");
    }

    if (
      !(upload instanceof File && upload.size > 0) &&
      !isValidJobImageUrl(imageUrl)
    ) {
      return failed("Use a site image path or a valid http/https image URL.");
    }

    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      return failed("Sort order must be a non-negative whole number.");
    }

    if (!isValidDate(datePosted)) {
      return failed("Enter a valid original publication date.");
    }

    if (!isValidDate(validThrough)) {
      return failed("Enter a valid application deadline.");
    }

    if (!isValidJobApplicationUrl(applicationUrl)) {
      return failed("Enter a valid http/https application URL.");
    }

    if (datePosted && validThrough && validThrough <= datePosted) {
      return failed("The application deadline must be later than the publication date.");
    }

    if (jobCountry && !/^[A-Z]{2}$/.test(jobCountry)) {
      return failed("Enter a two-letter country code, such as DE.");
    }

    if (employmentType && !employmentTypes.includes(employmentType)) {
      return failed("Choose a valid employment type.");
    }

    let uploadedFilePath = "";
    if (upload instanceof File && upload.size > 0) {
      if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(upload.type)) {
        return failed("Use a JPG, PNG, WebP, or GIF image.");
      }

      if (upload.size > 5 * 1024 * 1024) {
        return failed("Images must be 5 MB or smaller.");
      }

      const extensionByType: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif",
      };
      uploadedFilePath = `jobs/${randomUUID()}.${extensionByType[upload.type]}`;
      const { error: uploadError } = await supabase.storage
        .from("site-media")
        .upload(uploadedFilePath, upload, {
          contentType: upload.type,
          upsert: false,
        });

      if (uploadError) {
        return failed(`Image upload failed: ${uploadError.message}`);
      }

      imageUrl = supabase.storage
        .from("site-media")
        .getPublicUrl(uploadedFilePath).data.publicUrl;
    }

    const jobPost = {
      slug,
      title,
      description,
      image_url: imageUrl,
      job_location: jobLocation,
      job_postal_code: jobPostalCode,
      job_region: jobRegion,
      job_country: jobCountry,
      date_posted: datePosted || null,
      valid_through: validThrough || null,
      employment_type: employmentType,
      application_url: applicationUrl,
      is_published: isPublished,
      sort_order: sortOrder,
    };

    const { data, error } = id
      ? await supabase
          .from("job_posts")
          .update(jobPost)
          .eq("id", id)
          .select("id")
          .maybeSingle()
      : await supabase.from("job_posts").insert(jobPost).select("id").maybeSingle();

    if (error) {
      if (uploadedFilePath) {
        const { error: cleanupError } = await supabase.storage
          .from("site-media")
          .remove([uploadedFilePath]);
        if (cleanupError) {
          return failed(
            `Could not save job post: ${error.message}. Uploaded image cleanup also failed: ${cleanupError.message}`,
          );
        }
      }
      return failed(`Could not save job post: ${error.message}`);
    }

    if (!data) {
      if (uploadedFilePath) {
        const { error: cleanupError } = await supabase.storage
          .from("site-media")
          .remove([uploadedFilePath]);
        if (cleanupError) {
          return failed(
            `The job post was not found or could not be saved. Uploaded image cleanup also failed: ${cleanupError.message}`,
          );
        }
      }
      return failed("The job post was not found or could not be saved.");
    }

    revalidatePath("/admin/jobs");
    revalidatePath("/ueber-uns/stellenanzeigen");
    revalidatePath("/ueber-uns/stellenanzeigen/[slug]", "page");
    revalidatePath("/ueber-uns/stellenanzeigen/detail/[slug]", "page");
    return { message: "Job post saved.", success: true };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not save job post.",
    );
  }
}

export async function deleteJobPost(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    const id = String(formData.get("id") ?? "").trim();

    if (!id) {
      return failed("A job post ID is required.");
    }

    const supabase = await requireAdmin();
    const { data: deletedPost, error } = await supabase
      .from("job_posts")
      .delete()
      .eq("id", id)
      .select("id")
      .maybeSingle();

    if (error) {
      return failed(`Could not delete job post: ${error.message}`);
    }

    if (!deletedPost) {
      return failed("Job post was not found or could not be deleted.");
    }

    revalidatePath("/admin/jobs");
    revalidatePath("/ueber-uns/stellenanzeigen");
    revalidatePath("/ueber-uns/stellenanzeigen/[slug]", "page");
    revalidatePath("/ueber-uns/stellenanzeigen/detail/[slug]", "page");
    return { message: "Job post deleted.", success: true };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not delete job post.",
    );
  }
}

export async function saveBlogPost(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  try {
    const supabase = await requireAdmin();
    const id = String(formData.get("id") ?? "").trim();
    const slug = normalizeBlogPostSlug(
      String(formData.get("slug") ?? ""),
    );
    const title = String(formData.get("title") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim();
    const excerpt = String(formData.get("excerpt") ?? "").trim();
    const body = JSON.stringify(
      parseBlogContent(String(formData.get("body") ?? "")),
    );
    const coverImageAlt = String(formData.get("cover_image_alt") ?? "").trim();
    const publishedAt = String(formData.get("published_at") ?? "").trim();
    const sortOrder = Number(formData.get("sort_order") ?? 0);
    const publishStatus = String(formData.get("publish_status") ?? "");
    let coverImage = String(formData.get("cover_image") ?? "").trim();
    const upload = formData.get("image_file");

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return failed(
        "Use a URL such as /detail/article-name/ with lowercase letters, numbers, and hyphens.",
      );
    }

    if (!title) {
      return failed("Add a title.");
    }

    if (!isValidDateTime(publishedAt)) {
      return failed("Choose a valid publication date and time.");
    }

    if (!["draft", "published", "scheduled"].includes(publishStatus)) {
      return failed("Choose a valid publication status.");
    }

    const publishedAtIso = berlinLocalDateTimeToIso(publishedAt);
    const nowIso = new Date().toISOString();
    if (publishStatus === "published" && publishedAtIso > nowIso) {
      return failed("Choose the current time or an earlier time to publish now.");
    }

    if (publishStatus === "scheduled" && publishedAtIso <= nowIso) {
      return failed("Choose a future date and time to schedule this article.");
    }

    if (!Number.isInteger(sortOrder) || sortOrder < 0) {
      return failed("Sort order must be a non-negative whole number.");
    }

    let uploadedFilePath = "";
    if (upload instanceof File && upload.size > 0) {
      if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(upload.type)) {
        return failed("Use a JPG, PNG, WebP, or GIF image.");
      }

      if (upload.size > 5 * 1024 * 1024) {
        return failed("Images must be 5 MB or smaller.");
      }

      const extensionByType: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
        "image/gif": "gif",
      };
      uploadedFilePath = `blog/${randomUUID()}.${extensionByType[upload.type]}`;
      const { error: uploadError } = await supabase.storage
        .from("site-media")
        .upload(uploadedFilePath, upload, {
          contentType: upload.type,
          upsert: false,
        });

      if (uploadError) {
        return failed(`Image upload failed: ${uploadError.message}`);
      }

      coverImage = supabase.storage
        .from("site-media")
        .getPublicUrl(uploadedFilePath).data.publicUrl;
    }

    const post = {
      slug,
      title,
      category,
      excerpt,
      body,
      cover_image: coverImage,
      cover_image_alt: coverImageAlt,
      published_at: publishedAtIso,
      sort_order: sortOrder,
      is_published: publishStatus !== "draft",
    };

    const { data, error } = id
      ? await supabase
          .from("blog_posts")
          .update(post)
          .eq("id", id)
          .select("id")
          .maybeSingle()
      : await supabase.from("blog_posts").insert(post).select("id").maybeSingle();

    if (error) {
      if (uploadedFilePath) {
        const { error: cleanupError } = await supabase.storage
          .from("site-media")
          .remove([uploadedFilePath]);
        if (cleanupError) {
          return failed(
            `Could not save blog post: ${error.message}. Uploaded image cleanup also failed: ${cleanupError.message}`,
          );
        }
      }
      return failed(`Could not save blog post: ${error.message}`);
    }

    if (!data) {
      if (uploadedFilePath) {
        const { error: cleanupError } = await supabase.storage
          .from("site-media")
          .remove([uploadedFilePath]);
        if (cleanupError) {
          return failed(
            `The blog post was not found or could not be saved. Uploaded image cleanup also failed: ${cleanupError.message}`,
          );
        }
      }
      return failed("The blog post was not found or could not be saved.");
    }

    revalidatePath("/ueber-uns/blog");
    revalidatePath(`/ueber-uns/blog/${slug}`);
    revalidatePath(`/ueber-uns/blog/detail/${slug}`);
    revalidatePath("/admin/blog");
    revalidatePath("/", "layout");
    return { message: "Blog post saved.", success: true };
  } catch (error) {
    return failed(
      error instanceof Error ? error.message : "Could not save blog post.",
    );
  }
}

export async function deleteBlogPost(
  _previousState: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    return failed("A blog post ID is required.");
  }

  const supabase = await requireAdmin();
  const { data: deletedPost, error } = await supabase
    .from("blog_posts")
    .delete()
    .eq("id", id)
    .select("id, slug")
    .maybeSingle();

  if (error) {
    return failed(`Could not delete blog post: ${error.message}`);
  }

  if (!deletedPost) {
    return failed("Blog post was not found or could not be deleted.");
  }

  revalidatePath("/admin/blog");
  revalidatePath("/ueber-uns/blog");
  revalidatePath(`/ueber-uns/blog/${deletedPost.slug}`);
  revalidatePath(`/ueber-uns/blog/detail/${deletedPost.slug}`);
  revalidatePath("/", "layout");
  redirect("/admin/blog");
}
