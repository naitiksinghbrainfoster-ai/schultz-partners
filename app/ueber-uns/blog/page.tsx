import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import PageInteractions from "@/app/page-interactions";
import { formatBlogDateTime, getBlogPosts, type BlogPost } from "@/lib/blog";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getHreflangAlternates } from "@/lib/hreflang";
import { getSeoMetadata } from "@/lib/seo-metadata";
import { getPageSeoMetadata } from "@/lib/seo-settings";

export const dynamic = "force-dynamic";

const postsPerPage = 9;
const blogDescription =
  "Aktuelle Beiträge zu Personalberatung, Führungsfragen, Karriereentwicklung, Restrukturierung und Unternehmertum.";

type BlogPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

function parsePageNumber(value: string | string[] | undefined) {
  const pageValue = Array.isArray(value) ? value[0] : value;
  if (!pageValue || !/^[1-9]\d*$/.test(pageValue)) return 1;

  const page = Number(pageValue);
  return Number.isSafeInteger(page) ? page : 1;
}

function getBlogPageHref(page: number) {
  return page === 1 ? "/ueber-uns/blog" : `/ueber-uns/blog?page=${page}`;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const page = parsePageNumber((await searchParams).page);
  const blogMetadata = getSeoMetadata("/ueber-uns/blog");

  const fallbackMetadata: Metadata = {
    ...blogMetadata,
    title:
      page === 1
        ? blogMetadata.title
        : `Blog – Seite ${page} | Schultz & Partner`,
    description: blogMetadata.description ?? blogDescription,
    alternates: getHreflangAlternates(
      page === 1 ? "/ueber-uns/blog" : `/ueber-uns/blog?page=${page}`,
    ),
  };
  return getPageSeoMetadata("/ueber-uns/blog", fallbackMetadata);
}

const fallbackPosts: BlogPost[] = [
  { id: "1", slug: "fachkraftemangel-mittelstand-ursachen-strategien", title: "Fachkräftemangel & Mittelstand: Ursachen & Strategien", published_at: "2026-10-26", category: "Personalberatung", cover_image: "/img/Collaborative%20Office%20Document%20Review.png" },
  { id: "2", slug: "fuhrungsstile-im-uberblick", title: "Führungsstile im Überblick: Welcher Führungsstil passt zu Ihrem Unternehmen?", published_at: "2026-10-19", category: "Führung", cover_image: "/img/Professional%20Portrait%20by%20a%20Bright%20Window.png" },
  { id: "3", slug: "was-kostet-ein-headhunter", title: "Was kostet ein Headhunter? Honorarmodelle und Kosten transparent erklärt", published_at: "2026-10-12", category: "Executive Search", cover_image: "/img/Creative%20Collaboration%20at%20the%20Idea%20Board.png" },
  { id: "4", slug: "anforderungsprofil-erstellen", title: "Anforderungsprofil erstellen: So definieren Sie die ideale Besetzung", published_at: "2026-10-05", category: "Personalberatung", cover_image: "/img/Modern%20Office%20Presentation%20Around%20the%20Table%20(1).png" },
  { id: "5", slug: "mitarbeiterbindung-massnahmen-strategien", title: "Mitarbeiterbindung: Maßnahmen und Strategien gegen Fluktuation", published_at: "2026-09-28", category: "HR-Management", cover_image: "/img/Waterfront%20Office%20Meeting%20Dialogue.png" },
  { id: "6", slug: "mitarbeitergesprache-leitfaden", title: "Mitarbeitergespräche: Leitfaden für schwierige Fragen und Vorlagen", published_at: "2026-09-22", category: "Führung", cover_image: "/img/Focused%20Office%20Discussion.png" },
  { id: "7", slug: "onboarding-prozess", title: "Onboarding-Prozess: Neue Mitarbeiter vom ersten Tag an erfolgreich einarbeiten", published_at: "2026-09-15", category: "HR-Management", cover_image: "/img/Waterfront%20Office%20Meeting%20Dialogue2.png" },
  { id: "8", slug: "interim-management-wann-und-warum", title: "Interim Management: Wann und warum Unternehmen auf Führungskräfte setzen", published_at: "2026-09-01", category: "Unternehmensberatung", cover_image: "/img/Executive%20Boardroom%20Discussion.png" },
  { id: "9", slug: "change-management-erfolgreich-durch-wandel", title: "Change Management: Unternehmen erfolgreich durch den Wandel führen", published_at: "2026-09-18", category: "Transformation", cover_image: "/img/Warm%20Minimalist%20Consultation%20Around%20Table.png" },
  { id: "10", slug: "unternehmensnachfolge-im-mittelstand", title: "Unternehmensnachfolge im Mittelstand: So gelingt der Generationswechsel", published_at: "2026-09-04", category: "Nachfolge", cover_image: "/img/Dusk%20Waterfront%20Executive%20Meeting.png" },
].map((post) => ({
  ...post,
  excerpt: "",
  body: "",
  cover_image_alt: "",
  is_published: true,
  sort_order: Number(post.id) * 10,
}));

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const requestedPage = parsePageNumber((await searchParams).page);
  let posts: BlogPost[];
  let totalPosts: number;

  if (isSupabaseConfigured()) {
    const result = await getBlogPosts(requestedPage, postsPerPage);
    posts = result.posts;
    totalPosts = result.total;
  } else {
    const visiblePosts = fallbackPosts.filter(
      (post) => new Date(post.published_at).getTime() <= Date.now(),
    );
    totalPosts = visiblePosts.length;
    const start = (requestedPage - 1) * postsPerPage;
    posts = visiblePosts.slice(start, start + postsPerPage);
  }

  const totalPages = Math.max(1, Math.ceil(totalPosts / postsPerPage));
  if (requestedPage > totalPages) {
    redirect(getBlogPageHref(totalPages));
  }

  return (
    <PageInteractions>
      <div id="page-content">
        <Header />
        <main className="w-full bg-white text-brand-slate">
          <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#0e1c2f] pt-36 text-white sm:min-h-[430px] sm:pt-40 lg:min-h-[470px]">
            <Image
              alt=""
              className="object-cover object-center opacity-35"
              fill
              priority
              sizes="100vw"
              src="/img/Dusk%20Waterfront%20Executive%20Meeting.png"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/95 via-[#0b192c]/80 to-[#0b192c]/40" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
                Erkenntnisse &amp; Perspektiven
              </p>
              <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Unser Unternehmens- und Personalberatung Blog
              </h1>
              <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200 sm:text-base">
                Ihr Erfolg ist unser Ziel!
              </p>
            </div>
          </section>

          <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-10 flex items-end justify-between gap-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                    Aktuelle Beiträge
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                    Blog
                  </h2>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden h-px flex-1 bg-brand-border sm:block"
                />
              </div>

              {posts.length ? (
                <>
                  <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                      <article
                        className="group flex flex-col border-b border-brand-border pb-6"
                        key={post.id}
                      >
                        <div className="relative h-[210px] overflow-hidden bg-brand-offwhite sm:h-[220px]">
                          {post.cover_image && (
                            <Image
                              alt={post.cover_image_alt}
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                              fill
                              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                              src={post.cover_image}
                            />
                          )}
                          {post.category && (
                            <span className="absolute left-4 top-4 rounded bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#775a19] shadow-sm">
                              {post.category}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-5 font-serif text-xl font-semibold leading-[1.28] text-brand-navy sm:text-2xl">
                          {post.title}
                        </h3>
                        {post.excerpt && (
                          <p className="mt-3 min-h-12 line-clamp-2 text-sm leading-relaxed text-brand-muted">
                            {post.excerpt}
                          </p>
                        )}
                        <p className="mt-4 text-xs font-medium text-brand-muted">
                          {formatBlogDateTime(post.published_at)}
                        </p>
                        <div className="mt-5">
                          <a
                            className="inline-flex min-h-10 items-center justify-center border border-brand-border px-4 text-[10px] font-bold uppercase tracking-wider text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                            href={`/ueber-uns/blog/detail/${post.slug}/`}
                          >
                            Mehr lesen
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                  {totalPages > 1 && (
                    <nav
                      aria-label="Blogseiten"
                      className="mt-12 flex items-center justify-between gap-4 border-t border-brand-border pt-6"
                    >
                      <div>
                        {requestedPage > 1 && (
                          <Link
                            className="inline-flex min-h-10 items-center justify-center border border-brand-border px-4 text-xs font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                            href={getBlogPageHref(requestedPage - 1)}
                            rel="prev"
                          >
                            Vorherige Seite
                          </Link>
                        )}
                      </div>
                      <p
                        aria-current="page"
                        className="text-xs font-semibold text-brand-muted"
                      >
                        Seite {requestedPage} von {totalPages}
                      </p>
                      <div>
                        {requestedPage < totalPages && (
                          <Link
                            className="inline-flex min-h-10 items-center justify-center border border-brand-navy bg-brand-navy px-4 text-xs font-semibold text-white transition-colors hover:bg-brand-slate"
                            href={getBlogPageHref(requestedPage + 1)}
                            rel="next"
                          >
                            Nächste Seite
                          </Link>
                        )}
                      </div>
                    </nav>
                  )}
                </>
              ) : (
                <p className="rounded border border-brand-border bg-brand-offwhite p-6 text-sm text-brand-muted">
                  Aktuell sind keine Blogbeiträge veröffentlicht.
                </p>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </PageInteractions>
  );
}
