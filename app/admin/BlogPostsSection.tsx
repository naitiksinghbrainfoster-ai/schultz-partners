"use client";

import { formatBlogDateTime, type BlogPost } from "@/lib/blog-shared";
import { useMemo, useState } from "react";
import BlogPostForm from "./BlogPostForm";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

export default function BlogPostsSection({
  posts,
  error,
  language,
}: {
  posts: BlogPost[];
  error: string | null;
  language: AdminLanguage;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredPosts = useMemo(
    () =>
      posts.filter((post) => {
        const matchesQuery =
          !normalizedQuery ||
          [post.title, post.category, post.slug, post.excerpt]
            .some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
        if (!matchesQuery) return false;

        const status = !post.is_published
          ? "draft"
          : new Date(post.published_at).getTime() > Date.now()
            ? "scheduled"
            : "published";
        return statusFilter === "all" || status === statusFilter;
      }),
    [normalizedQuery, posts, statusFilter],
  );

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Editorial")}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-brand-navy sm:text-3xl">
            {translateAdminText(language, "Blog articles")}
          </h2>
          <p className="mt-1 text-sm text-brand-muted">
            {translateAdminText(language, "Managed independently from standard website content.")}
          </p>
        </div>
        <span className="rounded-full border border-brand-border bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
          {filteredPosts.length === posts.length
            ? posts.length
            : `${filteredPosts.length} / ${posts.length}`}{" "}
          {translateAdminText(language, posts.length === 1 ? "article" : "articles")}
        </span>
      </div>
      {error ? (
        <p className="rounded-sm border border-red-200 bg-red-50 p-5 text-sm text-red-800">
          {translateAdminText(language, "Could not load blog articles:")} {error}
        </p>
      ) : (
        <div className="space-y-3">
          <details className="group rounded-sm border border-brand-border bg-white shadow-[0_2px_8px_rgba(10,25,47,0.03)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:hidden">
              <span>
                <span className="block font-serif text-lg font-semibold text-brand-navy">
                  {translateAdminText(language, "Create a new article")}
                </span>
                <span className="mt-0.5 block text-xs text-brand-muted">
                  {translateAdminText(language, "Add a title, article content, cover image and publication details")}
                </span>
              </span>
              <span aria-hidden="true" className="material-symbols-outlined text-xl text-brand-gold transition-transform group-open:rotate-45">
                add
              </span>
            </summary>
            <div className="border-t border-brand-border p-4 sm:p-5">
              <BlogPostForm language={language} />
            </div>
          </details>
          <div className="grid gap-3 rounded-sm border border-brand-border bg-white p-4 sm:grid-cols-[minmax(0,1fr)_220px]">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-brand-slate">
                {translateAdminText(language, "Search articles")}
              </span>
              <input
                autoComplete="off"
                className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-navy"
                onChange={(event) => setQuery(event.target.value)}
                placeholder={translateAdminText(
                  language,
                  "Search title, category or URL",
                )}
                type="search"
                value={query}
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-brand-slate">
                {translateAdminText(language, "Filter by status")}
              </span>
              <select
                className="w-full rounded-sm border border-brand-border bg-white px-3 py-2.5 text-sm text-brand-slate outline-none focus:border-brand-navy"
                onChange={(event) => setStatusFilter(event.target.value)}
                value={statusFilter}
              >
                <option value="all">{translateAdminText(language, "All statuses")}</option>
                <option value="published">{translateAdminText(language, "Published")}</option>
                <option value="scheduled">{translateAdminText(language, "Scheduled")}</option>
                <option value="draft">{translateAdminText(language, "Draft")}</option>
              </select>
            </label>
          </div>
          {filteredPosts.length === 0 ? (
            <p className="rounded-sm border border-dashed border-brand-border bg-white px-5 py-8 text-center text-sm text-brand-muted">
              {translateAdminText(language, "No articles match your search or filter.")}
            </p>
          ) : filteredPosts.map((post) => (
            <details className="group rounded-sm border border-brand-border bg-white shadow-[0_2px_8px_rgba(10,25,47,0.03)]" key={post.id}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 marker:hidden">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-brand-navy">
                    {post.title}
                  </span>
                  <span className="mt-1 block text-xs text-brand-muted">
                    {post.category && `${post.category} · `}
                    {formatBlogDateTime(post.published_at)}
                  </span>
                </span>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  !post.is_published
                    ? "bg-amber-50 text-amber-800"
                    : new Date(post.published_at).getTime() > Date.now()
                      ? "bg-blue-50 text-blue-800"
                      : "bg-emerald-50 text-emerald-800"
                }`}>
                  {!post.is_published
                    ? translateAdminText(language, "Draft")
                    : new Date(post.published_at).getTime() > Date.now()
                      ? translateAdminText(language, "Scheduled")
                      : translateAdminText(language, "Published")}
                </span>
              </summary>
              <div className="border-t border-brand-border p-4 sm:p-5">
                <BlogPostForm language={language} post={post} />
              </div>
            </details>
          ))}
        </div>
      )}
    </section>
  );
}
