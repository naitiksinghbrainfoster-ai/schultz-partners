import Link from "next/link";
import { requireAdminPage } from "@/lib/admin-auth";
import type { BlogPost } from "@/lib/blog";
import AdminShell from "../AdminShell";
import BlogPostsSection from "../BlogPostsSection";
import { getAdminLanguage } from "@/lib/admin-language-server";
import { translateAdminText } from "@/lib/admin-language";

export const dynamic = "force-dynamic";

export default async function AdminBlogPage() {
  const language = await getAdminLanguage();
  const { supabase, user } = await requireAdminPage();
  const { data, error } = await supabase
    .from("blog_posts")
    .select(
      "id, slug, title, category, excerpt, body, cover_image, cover_image_alt, published_at, is_published, sort_order",
    )
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false });

  return (
    <AdminShell blogActive section="Blog articles" userEmail={user.email}>
      <div className="space-y-7">
        <div>
          <Link className="text-xs font-medium text-brand-muted hover:text-brand-navy" href="/admin">
            ← {translateAdminText(language, "Admin overview")}
          </Link>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            {translateAdminText(language, "Editorial workspace")}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            {translateAdminText(language, "Blog articles")}
          </h1>
          <p className="mt-2 text-sm leading-6 text-brand-muted">
            {translateAdminText(language, "Create, edit and publish articles independently from website pages.")}
          </p>
        </div>
        <BlogPostsSection
          error={error?.message ?? null}
          language={language}
          posts={(data ?? []) as BlogPost[]}
        />
      </div>
    </AdminShell>
  );
}
