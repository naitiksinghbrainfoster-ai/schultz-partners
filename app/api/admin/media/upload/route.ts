import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getStorageAssetKey,
  getUsageForStoragePaths,
  isSafeStoragePath,
  isValidMediaFolderPath,
} from "@/lib/media-gallery";
import {
  isMediaBucket,
  MEDIA_BUCKETS,
  WEBSITE_MEDIA_BUCKET,
  type MediaBucket,
} from "@/lib/media-buckets";
import {
  uploadMediaAsset,
  type UploadedMediaAsset,
} from "@/lib/media-upload";
import { MAX_MEDIA_FILE_SIZE } from "@/lib/media-validation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

const MAX_REQUEST_SIZE = MAX_MEDIA_FILE_SIZE + 64 * 1024;

function getUploadErrorStatus(message: string) {
  return message.startsWith("Images must") ||
    message.startsWith("Upload a") ||
    message.startsWith("The selected file") ||
    message.startsWith("SVG files") ||
    message.startsWith("Invalid SVG")
    ? 400
    : 502;
}

async function findStorageFile(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
  bucket: MediaBucket,
  path: string,
) {
  const separator = path.lastIndexOf("/");
  const folder = separator < 0 ? "" : path.slice(0, separator);
  const fileName = path.slice(separator + 1);
  const { data, error } = await supabase.storage
    .from(bucket)
    .list(folder, { limit: 100, search: fileName });

  if (error) {
    throw new Error(`Could not verify the selected image: ${error.message}`);
  }

  return data?.find((entry) => entry.id && entry.name === fileName) ?? null;
}

export async function POST(request: Request) {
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

  if (Number(request.headers.get("content-length") ?? 0) > MAX_REQUEST_SIZE) {
    return NextResponse.json(
      { error: "Images must be 10 MB or smaller." },
      { status: 413 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "The image upload could not be read. Please try again." },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "Choose an image to upload." },
      { status: 400 },
    );
  }

  const replacePath = String(formData.get("replacePath") ?? "");
  const bucketValue = String(
    formData.get("replaceBucket") ?? WEBSITE_MEDIA_BUCKET,
  );
  const bucket = isMediaBucket(bucketValue) ? bucketValue : null;
  const folder = String(formData.get("folder") ?? "");
  let replacementUsages: Awaited<
    ReturnType<typeof getUsageForStoragePaths>
  > | null = null;
  let uploaded: UploadedMediaAsset;

  if (replacePath) {
    if (!bucket || !isSafeStoragePath(replacePath)) {
      return NextResponse.json(
        { error: "Choose a valid storage image to replace." },
        { status: 400 },
      );
    }

    const extension = replacePath.slice(replacePath.lastIndexOf(".")).toLowerCase();
    const fileExtension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
    if (extension !== fileExtension) {
      return NextResponse.json(
        { error: "Choose a replacement image with the same file format." },
        { status: 400 },
      );
    }

    if (!(await findStorageFile(supabase, bucket, replacePath))) {
      return NextResponse.json(
        { error: "The selected storage image no longer exists." },
        { status: 404 },
      );
    }

    replacementUsages = await getUsageForStoragePaths(supabase, [
      { bucket, path: replacePath },
    ]);
    try {
      uploaded = await uploadMediaAsset(supabase, file, {
        bucket,
        path: replacePath,
        createdBy: user.id,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "The image could not be replaced.";
      return NextResponse.json(
        { error: message },
        { status: getUploadErrorStatus(message) },
      );
    }
  } else {
    if (bucketValue !== WEBSITE_MEDIA_BUCKET) {
      return NextResponse.json(
        { error: "New uploads must use the website-media bucket." },
        { status: 400 },
      );
    }
    if (folder && !isValidMediaFolderPath(folder)) {
      return NextResponse.json(
        { error: "Choose a valid destination folder." },
        { status: 400 },
      );
    }

    if (folder) {
      const { data: knownFolder, error: folderError } = await supabase
        .from("media_folders")
        .select("path")
        .eq("path", folder)
        .maybeSingle();
      if (folderError) {
        return NextResponse.json(
          { error: `Could not verify the destination folder: ${folderError.message}` },
          { status: 500 },
        );
      }

      const folderChecks = await Promise.all(
        MEDIA_BUCKETS.map((storageBucket) =>
          supabase.storage.from(storageBucket).list(folder, { limit: 1 }),
        ),
      );
      const storageFolderError = folderChecks.find((result) => result.error)?.error;
      if (storageFolderError) {
        return NextResponse.json(
          { error: `Could not verify the destination folder: ${storageFolderError.message}` },
          { status: 500 },
        );
      }
      if (
        !knownFolder &&
        !folderChecks.some((result) => (result.data?.length ?? 0) > 0)
      ) {
        return NextResponse.json(
          { error: "The destination folder no longer exists." },
          { status: 404 },
        );
      }
    }

    try {
      uploaded = await uploadMediaAsset(supabase, file, {
        folder,
        createdBy: user.id,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "The image could not be uploaded.";
      return NextResponse.json(
        { error: message },
        { status: getUploadErrorStatus(message) },
      );
    }
  }

  revalidatePath("/admin/media");
  revalidatePath("/admin/blog");
  revalidatePath("/admin/jobs");
  revalidatePath("/", "layout");
  if (replacePath && bucket) {
    for (
      const usage of
      replacementUsages?.get(getStorageAssetKey({ bucket, path: replacePath })) ?? []
    ) {
      revalidatePath(usage.href);
    }
  }

  return NextResponse.json({
    success: true,
    id: `storage:${uploaded.bucket}:${uploaded.path}`,
    bucket: uploaded.bucket,
    path: uploaded.path,
    url: uploaded.url,
    fileName: uploaded.fileName,
  });
}
