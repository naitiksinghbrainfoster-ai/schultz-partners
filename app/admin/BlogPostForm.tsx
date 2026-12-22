"use client";

import { useActionState, useState } from "react";
import { deleteBlogPost, saveBlogPost, type AdminActionState } from "./actions";
import type { BlogPost } from "@/lib/blog";
import {
  createEmptyBlogDocument,
  parseBlogContent,
  type BlogDocument,
} from "@/lib/blog-content";
import {
  getBerlinDateTime,
  publishedAtForDateTimeInput,
} from "@/lib/blog-date";
import { normalizeBlogPostSlug, slugify } from "@/lib/slugify";
import BlogRichTextEditor from "./BlogRichTextEditor";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

const initialState: AdminActionState = { message: "", success: false };

function today() {
  return getBerlinDateTime();
}

function getInitialPublishStatus(post?: BlogPost) {
  if (!post?.is_published) {
    return "draft";
  }

  return new Date(post.published_at).getTime() > Date.now() ? "scheduled" : "published";
}

export default function BlogPostForm({
  post,
  language = "de",
}: {
  post?: BlogPost;
  language?: AdminLanguage;
}) {
  const [state, action, pending] = useActionState(saveBlogPost, initialState);
  const [deleteState, deleteAction, deletePending] = useActionState(
    deleteBlogPost,
    initialState,
  );
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(`/detail/${post?.slug ?? ""}/`);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
  const [initialContent] = useState<BlogDocument>(() =>
    post ? parseBlogContent(post.body) : createEmptyBlogDocument(),
  );

  return (
    <>
      <form
        action={action}
        className="grid gap-4 rounded-sm border border-brand-border bg-white p-5 md:grid-cols-2"
      >
      <input name="id" type="hidden" value={post?.id ?? ""} />
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-title-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Article title")}
        </label>
        <input
          className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          id={`blog-title-${post?.id ?? "new"}`}
          name="title"
          onChange={(event) => {
            const nextTitle = event.target.value;
            setTitle(nextTitle);
            if (!slugManuallyEdited) {
              setSlug(`/detail/${slugify(nextTitle)}/`);
            }
          }}
          required
          value={title}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-slug-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Article URL")}
        </label>
        <input
          className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          id={`blog-slug-${post?.id ?? "new"}`}
          name="slug"
          onChange={(event) => {
            setSlug(event.target.value);
            setSlugManuallyEdited(true);
          }}
          placeholder="/detail/article-url/"
          required
          value={slug}
        />
        <p className="mt-1 text-xs text-brand-muted">
          {translateAdminText(language, "Edit this URL and save the article to apply the change.")}
        </p>
        <p className="mt-1 break-all text-xs text-brand-muted">
          {translateAdminText(language, "Article address:")}{" "}
          <code>
            /ueber-uns/blog/detail/{normalizeBlogPostSlug(slug) || "article-url"}/
          </code>
        </p>
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-category-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Category (optional)")}
        </label>
        <input
          className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          defaultValue={post?.category ?? ""}
          id={`blog-category-${post?.id ?? "new"}`}
          name="category"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-date-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Publication date and time")}
        </label>
        <input
          className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          defaultValue={post ? publishedAtForDateTimeInput(post.published_at) : today()}
          id={`blog-date-${post?.id ?? "new"}`}
          name="published_at"
          required
          type="datetime-local"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-status-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Publication status")}
        </label>
        <select
          className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          defaultValue={getInitialPublishStatus(post)}
          id={`blog-status-${post?.id ?? "new"}`}
          name="publish_status"
        >
          <option value="draft">{translateAdminText(language, "Draft")}</option>
          <option value="published">{translateAdminText(language, "Publish now")}</option>
          <option value="scheduled">{translateAdminText(language, "Schedule for a future date")}</option>
        </select>
        <p className="mt-1 text-xs text-brand-muted">
          {translateAdminText(language, "Scheduled articles go live at the selected time in Europe/Berlin.")}
        </p>
      </div>
      <div className="md:col-span-2">
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-excerpt-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Short description")}
        </label>
        <textarea
          className="min-h-20 w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          defaultValue={post?.excerpt ?? ""}
          id={`blog-excerpt-${post?.id ?? "new"}`}
          name="excerpt"
          rows={2}
        />
      </div>
      <div className="md:col-span-2">
        <p className="mb-2 block text-xs font-semibold text-[#44474c]">
          {translateAdminText(language, "Article content")}
        </p>
        <BlogRichTextEditor initialContent={initialContent} language={language} />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-image-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Cover image URL")}
        </label>
        <input
          className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          defaultValue={post?.cover_image ?? ""}
          id={`blog-image-${post?.id ?? "new"}`}
          name="cover_image"
          placeholder={translateAdminText(language, "/img/example.png or https://...")}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-upload-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Upload cover image (optional, max 5 MB)")}
        </label>
        <input
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="block w-full text-sm text-brand-muted file:mr-3 file:rounded-sm file:border-0 file:bg-brand-offwhite file:px-3 file:py-2 file:text-xs file:font-semibold file:text-brand-navy"
          id={`blog-upload-${post?.id ?? "new"}`}
          name="image_file"
          type="file"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-[#44474c]" htmlFor={`blog-image-alt-${post?.id ?? "new"}`}>
          {translateAdminText(language, "Cover image alt text")}
        </label>
        <input
          className="w-full rounded-sm border border-brand-border bg-brand-cream px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-gold focus:ring-2 focus:ring-brand-gold/20"
          defaultValue={post?.cover_image_alt ?? ""}
          id={`blog-image-alt-${post?.id ?? "new"}`}
          name="cover_image_alt"
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-[#44474c]">
        {translateAdminText(language, "Sort order")}
        <input
          className="w-24 rounded-sm border border-brand-border px-2 py-1.5"
          defaultValue={post?.sort_order ?? 0}
          min={0}
          name="sort_order"
          type="number"
        />
      </label>
      {state.message && (
        <p
          aria-live="polite"
          className={`rounded-sm px-3 py-2 text-sm md:col-span-2 ${
            state.success ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"
          }`}
          role={state.success ? "status" : "alert"}
        >
          {translateAdminText(language, state.message)}
        </p>
      )}
      <div className="flex flex-wrap gap-3 md:col-span-2">
        <button
          className="rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-brand-slate disabled:opacity-60"
          disabled={pending}
          type="submit"
        >
          {pending ? translateAdminText(language, "Saving...") : post ? translateAdminText(language, "Save article") : translateAdminText(language, "Add article")}
        </button>
        {post && (
          <>
            <a
              className="self-center text-xs font-medium text-brand-muted underline underline-offset-4 hover:text-brand-navy"
              href={`/ueber-uns/blog/detail/${post.slug}/`}
              rel="noreferrer"
              target="_blank"
            >
              {translateAdminText(language, "Preview")}
            </a>
            <button
              className="ml-auto self-center text-xs font-semibold text-red-700 underline underline-offset-4"
              disabled={deletePending}
              form={`delete-blog-${post.id}`}
              formNoValidate
              type="submit"
            >
              {deletePending ? translateAdminText(language, "Deleting...") : translateAdminText(language, "Delete")}
            </button>
          </>
        )}
      </div>
      </form>
      {post && (
        <>
          <form action={deleteAction} className="hidden" id={`delete-blog-${post.id}`}>
            <input name="id" type="hidden" value={post.id} />
          </form>
          {deleteState.message && (
            <p
              aria-live="polite"
              className={`mt-3 rounded-sm px-3 py-2 text-sm ${
                deleteState.success
                  ? "bg-green-50 text-green-800"
                  : "bg-red-50 text-red-800"
              }`}
              role={deleteState.success ? "status" : "alert"}
            >
              {translateAdminText(language, deleteState.message)}
            </p>
          )}
        </>
      )}
    </>
  );
}
