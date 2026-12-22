import { formatBlogDateTime, type BlogPost } from "@/lib/blog";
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
          {posts.length} {translateAdminText(language, posts.length === 1 ? "article" : "articles")}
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
          {posts.map((post) => (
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
