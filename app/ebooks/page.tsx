import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { formatEbookPrice } from "@/lib/ebook-price.mjs";
import { getPublishedEbooks } from "@/lib/ebooks";
import { shouldOptimizeImage } from "@/lib/image-optimization";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "E-Books | Schultz & Partner",
  description:
    "Praxisorientierte E-Books von Schultz & Partner zu Führung, Personal und Unternehmensentwicklung.",
  alternates: {
    canonical: "https://www.schultz-partners.de/ebooks/",
  },
};

function parsePage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw && /^[1-9]\d*$/.test(raw) && Number.isSafeInteger(Number(raw))
    ? Number(raw)
    : 1;
}

export default async function EbooksPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const page = parsePage((await searchParams).page);
  const ebooksPerPage = 6;
  const { ebooks, count, error } = await getPublishedEbooks(
    page,
    ebooksPerPage,
  );
  const totalPages = Math.max(1, Math.ceil(count / ebooksPerPage));

  if (error) {
    console.error(`Could not load ebook listings: ${error}`);
  }
  if (!error && page > totalPages) {
    redirect(totalPages === 1 ? "/ebooks/" : `/ebooks/?page=${totalPages}`);
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white text-brand-slate">
        <section className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[#0e1c2f] pt-32 text-white sm:min-h-[420px] sm:pt-40">
          <Image
            alt=""
            className="object-cover object-center opacity-35"
            fill
            priority
            sizes="100vw"
            src="/img/dusk-waterfront-executive-meeting.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b192c]/95 via-[#0b192c]/80 to-[#0b192c]/45" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ffdea5]">
              Wissen für die Praxis
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              E-Books
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base">
              Fundierte Impulse und konkrete Orientierung für Führungskräfte,
              Unternehmen und Menschen in beruflichen Veränderungsprozessen.
            </p>
          </div>
        </section>

        <section className="px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                Schultz &amp; Partner
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
                Wissen, das weiterbringt
              </h2>
            </div>

            {error ? (
              <p
                className="rounded-sm border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
                role="alert"
              >
                Der E-Book-Katalog kann derzeit nicht geladen werden.
              </p>
            ) : ebooks.length ? (
              <div className="grid gap-6">
                {ebooks.map((ebook) => (
                  <article
                    className="group grid overflow-hidden border border-brand-border bg-white shadow-[0_8px_28px_rgba(10,25,47,0.06)] transition-shadow hover:shadow-[0_16px_38px_rgba(10,25,47,0.12)] md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)]"
                    key={ebook.id}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-brand-offwhite md:aspect-[3/4]">
                      <Image
                        alt={ebook.title}
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 240px, 280px"
                        src={ebook.cover_image}
                        unoptimized={!shouldOptimizeImage(ebook.cover_image)}
                      />
                    </div>
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#775a19]">
                          E-Book
                        </p>
                        <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-brand-navy sm:text-3xl">
                          {ebook.title}
                        </h2>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-brand-muted sm:text-base">
                          {ebook.short_description}
                        </p>
                        <p className="mt-5 text-lg font-semibold text-brand-navy sm:text-xl">
                          {formatEbookPrice(ebook.price_cents)}
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {ebook.checkout_url && (
                          <a
                            className="inline-flex min-h-11 items-center justify-center rounded-sm bg-brand-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-slate"
                            href={ebook.checkout_url}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {ebook.button_text || "Jetzt kaufen"}
                          </a>
                        )}
                        <Link
                          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-brand-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-brand-navy transition-colors hover:bg-brand-offwhite"
                          href={`/ebooks/${encodeURIComponent(ebook.slug)}`}
                        >
                          Details ansehen
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="border border-brand-border bg-brand-offwhite px-5 py-8 text-sm leading-6 text-brand-muted">
                Derzeit sind noch keine E-Books veröffentlicht. Neue Titel
                finden Sie hier, sobald sie verfügbar sind.
              </p>
            )}
            {!error && totalPages > 1 && (
              <nav
                aria-label="E-Book-Seiten"
                className="mt-10 flex items-center justify-center gap-3"
              >
                {page > 1 && (
                  <Link
                    className="rounded-sm border border-brand-border px-4 py-2 text-sm font-medium text-brand-navy hover:border-brand-gold"
                    href={page === 2 ? "/ebooks/" : `/ebooks/?page=${page - 1}`}
                  >
                    Zurück
                  </Link>
                )}
                <span className="text-sm text-brand-muted">
                  Seite {page} von {totalPages}
                </span>
                {page < totalPages && (
                  <Link
                    className="rounded-sm border border-brand-border px-4 py-2 text-sm font-medium text-brand-navy hover:border-brand-gold"
                    href={`/ebooks/?page=${page + 1}`}
                  >
                    Weiter
                  </Link>
                )}
              </nav>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
