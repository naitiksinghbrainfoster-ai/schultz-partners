import { setPagePublicationStatus } from "./actions";
import {
  type AdminLanguage,
  translateAdminText,
} from "@/lib/admin-language";

export default function PageStatusForm({
  isPublished,
  language,
  pageId,
}: {
  isPublished: boolean;
  language: AdminLanguage;
  pageId: string;
}) {
  return (
    <form action={setPagePublicationStatus}>
      <input name="page_id" type="hidden" value={pageId} />
      <input
        name="status"
        type="hidden"
        value={isPublished ? "draft" : "published"}
      />
      <button
        className={`rounded-sm px-3 py-2 text-xs font-semibold transition-colors ${
          isPublished
            ? "border border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100"
            : "bg-brand-navy text-white hover:bg-brand-slate"
        }`}
        type="submit"
      >
        {translateAdminText(
          language,
          isPublished ? "Move to draft" : "Publish page",
        )}
      </button>
    </form>
  );
}
