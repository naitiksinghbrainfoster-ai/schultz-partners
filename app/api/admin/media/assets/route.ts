import { NextResponse } from "next/server";
import { getMediaGalleryData } from "@/lib/media-gallery";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { error: "Your session has expired. Sign in again." },
      { status: 401 },
    );
  }

  const { data: admin, error: adminError } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError) {
    return NextResponse.json(
      { error: `Could not verify admin access: ${adminError.message}` },
      { status: 500 },
    );
  }
  if (!admin) {
    return NextResponse.json(
      { error: "This account is not authorized to manage site media." },
      { status: 403 },
    );
  }

  try {
    const { assets } = await getMediaGalleryData(supabase);
    return NextResponse.json({
      assets: assets
        .filter((asset) => asset.mimeType.startsWith("image/"))
        .map(({ id, url, fileName, mimeType }) => ({
          id,
          url,
          fileName,
          mimeType,
        })),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load Media Gallery.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
