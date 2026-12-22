import "server-only";

import { randomUUID } from "node:crypto";
import type { createSupabaseServerClient } from "@/lib/supabase/server";
import { MEDIA_BUCKETS, WEBSITE_MEDIA_BUCKET, type MediaBucket } from "./media-buckets";
import { isSafeStoragePath, isValidMediaFolderPath } from "./media-gallery";
import { validateMediaUpload } from "./media-validation";

type SupabaseClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

export type UploadedMediaAsset = {
  bucket: MediaBucket;
  path: string;
  url: string;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
};

type UploadOptions = {
  folder?: string;
  bucket?: MediaBucket;
  path?: string;
  createdBy?: string | null;
};

export async function uploadMediaAsset(
  supabase: SupabaseClient,
  file: File,
  {
    folder = "",
    bucket = WEBSITE_MEDIA_BUCKET,
    path: requestedPath,
    createdBy,
  }: UploadOptions = {},
): Promise<UploadedMediaAsset> {
  if (!MEDIA_BUCKETS.includes(bucket)) {
    throw new Error("Choose a supported media bucket.");
  }
  if (!requestedPath && folder && !isValidMediaFolderPath(folder)) {
    throw new Error("Choose a valid media folder.");
  }
  if (requestedPath && !isSafeStoragePath(requestedPath)) {
    throw new Error("Choose a valid image to replace.");
  }

  const validated = await validateMediaUpload(file);
  let uploader = createdBy;
  if (uploader === undefined) {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
    if (userError || !user) {
      throw new Error("Your session has expired. Sign in again.");
    }
    uploader = user.id;
  }
  const objectPath = requestedPath
    ? requestedPath
    : `${folder ? `${folder}/` : ""}${randomUUID()}${validated.extension}`;
  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(objectPath, validated.content, {
      cacheControl: "3600",
      contentType: validated.mimeType,
      upsert: Boolean(requestedPath),
    });

  if (uploadError) {
    throw new Error(`Image upload failed: ${uploadError.message}`);
  }

  const publicUrl = supabase.storage
    .from(bucket)
    .getPublicUrl(objectPath).data.publicUrl;
  const { error: metadataError } = await supabase.from("media_assets").upsert(
    {
      bucket_id: bucket,
      object_path: objectPath,
      public_url: publicUrl,
      file_name: file.name,
      mime_type: validated.mimeType,
      size_bytes: validated.content.byteLength,
      created_by: uploader,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "bucket_id,object_path" },
  );

  if (metadataError) {
    if (requestedPath) {
      throw new Error(
        `Image was replaced, but its metadata could not be updated: ${metadataError.message}`,
      );
    }

    const { error: cleanupError } = await supabase.storage
      .from(bucket)
      .remove([objectPath]);
    if (cleanupError) {
      throw new Error(
        `Image metadata could not be saved: ${metadataError.message}. Uploaded file cleanup also failed: ${cleanupError.message}`,
      );
    }
    throw new Error(`Image metadata could not be saved: ${metadataError.message}`);
  }

  return {
    bucket,
    path: objectPath,
    url: publicUrl,
    fileName: file.name,
    mimeType: validated.mimeType,
    sizeBytes: validated.content.byteLength,
  };
}

export async function removeUploadedMediaAsset(
  supabase: SupabaseClient,
  asset: Pick<UploadedMediaAsset, "bucket" | "path">,
) {
  const { error: storageError } = await supabase.storage
    .from(asset.bucket)
    .remove([asset.path]);
  if (storageError) {
    throw new Error(`Could not remove uploaded image: ${storageError.message}`);
  }

  const { error: metadataError } = await supabase
    .from("media_assets")
    .delete()
    .eq("bucket_id", asset.bucket)
    .eq("object_path", asset.path);
  if (metadataError) {
    throw new Error(
      `Uploaded image was removed, but its metadata could not be removed: ${metadataError.message}`,
    );
  }
}
