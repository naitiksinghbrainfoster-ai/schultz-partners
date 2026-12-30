import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import { formatEbookPrice } from "@/lib/ebook-price.mjs";
import {
  getPublishedEbook,
} from "@/lib/ebooks";
import { shouldOptimizeImage } from "@/lib/image-optimization";

export const dynamic = "force-dynamic";

type EbookPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: EbookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { ebook, error } = await getPublishedEbook(slug);

  if (error) {
    console.error(`Could not load ebook metadata for ${slug}: ${error}`);
  }
  if (!ebook) {
    return { title: "E-Book nicht gefunden | Schultz & Partner" };
  }

  return {
    title: `${ebook.title} | Schultz & Partner`,
    description: ebook.short_description,
    alternates: {
      canonical: `https://www.schultz-partners.de/ebooks/${encodeURIComponent(ebook.slug)}/`,
    },
    openGraph: {
      title: ebook.title,
      description: ebook.short_description,
      images: [ebook.cover_image],
      type: "website",
    },
  };
}

export default async function EbookDetailPage({ params }: EbookPageProps) {
  const { slug } = await params;
  const { ebook, error } = await getPublishedEbook(slug);

  if (error) {
    console.error(`Could not load ebook ${slug}: ${error}`);
  }
  if (!ebook) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pb-16 pt-36 text-brand-slate sm:pt-40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#775a19] hover:text-brand-navy"
            href="/ebooks"
          >
            ← Zurück zu den E-Books
          </Link>
          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div className="relative mx-auto w-full max-w-[500px] overflow-hidden bg-brand-offwhite shadow-[0_20px_55px_rgba(10,25,47,0.16)]">
              <div className="relative aspect-[3/4]">
                <Image
                  alt={ebook.title}
                  className="object-contain"
                  fill
                  priority
                  sizes="(max-width: 1023px) 90vw, 500px"
                  src={ebook.cover_image}
                  unoptimized={!shouldOptimizeImage(ebook.cover_image)}
                />
              </div>
            </div>
            <section>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#775a19]">
                E-Book von Schultz &amp; Partner
              </p>
              <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
                {ebook.title}
              </h1>
              <p className="mt-5 border-l-2 border-brand-gold pl-5 font-serif text-lg leading-relaxed text-brand-navy">
                {ebook.short_description}
              </p>
              <div className="mt-8 whitespace-pre-line text-sm leading-7 text-brand-darkmuted sm:text-base">
                {ebook.full_description}
              </div>
              <p className="mt-6 text-xl font-semibold text-brand-navy sm:text-2xl">
                {formatEbookPrice(ebook.price_cents)}
              </p>
              <div className="mt-9 border-t border-brand-border pt-6">
                {ebook.checkout_url && (
                  <a
                    className="mt-5 inline-flex min-h-12 items-center justify-center rounded-sm bg-brand-navy px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-brand-slate"
                    href={ebook.checkout_url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {ebook.button_text || "Jetzt kaufen"}
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
