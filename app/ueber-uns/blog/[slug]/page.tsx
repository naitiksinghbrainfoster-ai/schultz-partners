import type { Metadata } from "next";
import Image from "next/image";
import { shouldOptimizeImage } from "@/lib/image-optimization";
import { notFound } from "next/navigation";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import PageInteractions from "@/app/page-interactions";
import { formatBlogDateTime, getBlogPost } from "@/lib/blog";
import {
  hasBlogContent,
  parseBlogContent,
} from "@/lib/blog-content";
import RichTextContent from "@/components/RichTextContent";
import { withHreflang } from "@/lib/hreflang";
import { findSeoMetadata } from "@/lib/seo-metadata";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return { title: "Beitrag nicht gefunden | Schultz & Partner" };
  }

  const seoMetadata = findSeoMetadata(`/ueber-uns/blog/detail/${slug}`);
  const canonicalPath = `/ueber-uns/blog/detail/${encodeURIComponent(slug)}/`;
  const pagePath = `/ueber-uns/blog/detail/${slug}`;

  return getPageSeoMetadata(
    pagePath,
    withHreflang(
      canonicalPath,
      seoMetadata ?? {
        title: `${post.title} | Schultz & Partner`,
        description: post.excerpt || post.title,
        keywords: [
          post.category,
          post.title,
          "Schultz & Partner",
          "Unternehmensberatung",
          "Personalberatung",
          "Headhunting",
        ].filter((keyword): keyword is string =>
          Boolean(keyword?.trim()),
        ),
      },
    ),
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const contentDocument = parseBlogContent(post.body);

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="min-h-screen bg-white text-brand-slate">
          <article className="mx-auto max-w-4xl px-5 pb-20 pt-36 sm:px-8 sm:pt-40">
            <a
              className="text-xs font-semibold uppercase tracking-wider text-[#775a19] hover:text-brand-navy"
              href="/ueber-uns/blog"
            >
              ← Zurück zum Blog
            </a>
            {post.category && (
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                {post.category}
              </p>
            )}
            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-brand-muted">
              {formatBlogDateTime(post.published_at)}
            </p>
            {post.cover_image && (
              <div className="relative mt-8 aspect-[16/9] overflow-hidden bg-brand-offwhite">
                <Image
                  alt={post.cover_image_alt}
                  className="object-cover"
                  fill
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  src={post.cover_image}
                  unoptimized={!shouldOptimizeImage(post.cover_image)}
                />
              </div>
            )}
            {post.excerpt && (
              <p className="mt-8 border-l-2 border-[#c5a869] pl-5 font-serif text-lg leading-relaxed text-brand-navy sm:text-xl">
                {post.excerpt}
              </p>
            )}
            {hasBlogContent(contentDocument) ? (
              <RichTextContent document={contentDocument} />
            ) : (
              <div className="mt-8 space-y-5 text-base leading-8 text-brand-darkmuted">
                <p>Der vollständige Beitrag wird in Kürze ergänzt.</p>
              </div>
            )}
          </article>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
