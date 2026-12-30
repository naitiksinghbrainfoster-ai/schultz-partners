import Link from "next/link";
import { redirect } from "next/navigation";
import AdminShell from "../AdminShell";
import EbookManagement from "../EbookManagement";
import { requireAdminPage } from "@/lib/admin-auth";
import { type Ebook } from "@/lib/ebooks";

export const dynamic = "force-dynamic";

const ebooksPerPage = 10;
function parsePage(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw && /^[1-9]\d*$/.test(raw) && Number.isSafeInteger(Number(raw))
    ? Number(raw)
    : 1;
}

export default async function AdminEbooksPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const ebookPage = parsePage(params.page);
  const { supabase, user } = await requireAdminPage();
  const ebooksResult = await supabase
    .from("ebooks")
    .select(
      "id, slug, title, short_description, full_description, price_cents, cover_image, button_text, checkout_url, is_published, sort_order, created_at",
      { count: "exact" },
    )
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false })
    .range((ebookPage - 1) * ebooksPerPage, ebookPage * ebooksPerPage - 1);

  const error = ebooksResult.error?.message ?? null;
  const ebookPageCount = Math.max(
    1,
    Math.ceil((ebooksResult.count ?? 0) / ebooksPerPage),
  );
  if (!error && ebookPage > ebookPageCount) {
    redirect(`/admin/ebooks?page=${ebookPageCount}`);
  }

  return (
    <AdminShell
      ebookActive
      section="E-Book Management"
      userEmail={user.email}
    >
      <div className="space-y-7">
        <div>
          <Link
            className="text-xs font-medium text-brand-muted hover:text-brand-navy"
            href="/admin"
          >
            ← Admin-Übersicht
          </Link>
          <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            Digitaler Vertrieb
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            E-Book-Verwaltung
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-brand-muted">
            Verwalten Sie E-Book-Inhalte und veröffentlichen Sie Kaufbuttons,
            die direkt zum Digistore24-Checkout führen. Zahlungen werden
            ausschließlich dort abgewickelt.
          </p>
        </div>
        {error && (
          <p
            className="rounded-sm border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800"
            role="alert"
          >
            E-Book-Datenbank konnte nicht geladen werden: {error}. Wenden Sie
            die E-Book-Migrationen im Supabase SQL Editor an, einschließlich{" "}
            <code>supabase/migrations/20261230_add_ebook_digistore_checkout.sql</code>{" "}
            und <code>20261230_simplify_ebook_sales.sql</code>.
          </p>
        )}
        <EbookManagement
          ebookPage={ebookPage}
          ebookPageCount={ebookPageCount}
          ebooks={(ebooksResult.data ?? []) as Ebook[]}
          error={error}
        />
      </div>
    </AdminShell>
  );
}
