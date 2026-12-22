import { headers } from "next/headers";
import { PAGE_PREVIEW_HEADER } from "@/lib/page-preview";

export default async function DraftPreviewBanner() {
  const isEnabled =
    (await headers()).get(PAGE_PREVIEW_HEADER) === "true";

  if (!isEnabled) return null;

  return (
    <aside className="relative z-[60] flex flex-wrap items-center justify-between gap-2 bg-amber-300 px-4 py-2 text-sm font-medium text-brand-navy">
      <span>Vorschau-Modus aktiv – Entwurfsinhalte sind nur für Sie sichtbar.</span>
      <a
        className="font-semibold underline underline-offset-2"
        href="/admin/preview/exit"
      >
        Vorschau beenden
      </a>
    </aside>
  );
}
