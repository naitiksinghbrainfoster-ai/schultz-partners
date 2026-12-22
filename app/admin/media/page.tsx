import { getMediaGalleryData } from "@/lib/media-gallery";
import { requireAdminPage } from "@/lib/admin-auth";
import { getAdminLanguage } from "@/lib/admin-language-server";
import { translateAdminText } from "@/lib/admin-language";
import AdminShell from "../AdminShell";
import MediaGallery from "./MediaGallery";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const language = await getAdminLanguage();
  const { supabase, user } = await requireAdminPage();

  try {
    const gallery = await getMediaGalleryData(supabase);

    return (
      <AdminShell mediaActive section="Media Gallery" userEmail={user.email}>
        <MediaGallery
          assets={gallery.assets}
          folders={gallery.folders}
          storageFolders={gallery.storageFolders}
        />
      </AdminShell>
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load the media gallery.";

    return (
      <AdminShell mediaActive section="Media Gallery" userEmail={user.email}>
        <div className="rounded-sm border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-800">
          <h1 className="font-semibold">{translateAdminText(language, "Media Gallery")}</h1>
          <p className="mt-2">{message}</p>
          {(message.includes("media_folders") ||
            message.includes("media_assets")) && (
            <p className="mt-2">
              {translateAdminText(language, "Apply the media gallery migrations:")}{" "}
              <code>supabase/migrations/20261218_add_media_gallery.sql</code>
              {" and "}
              <code>supabase/migrations/20261218_add_centralized_media.sql</code>
            </p>
          )}
        </div>
      </AdminShell>
    );
  }
}
