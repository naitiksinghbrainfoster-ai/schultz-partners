"use server";

import { revalidatePath } from "next/cache";
import {
  getMediaGalleryData,
  getStorageAssetKey,
  getUsageForStoragePaths,
  isSafeStoragePath,
  isValidMediaFolderPath,
  type StorageMediaPath,
} from "@/lib/media-gallery";
import { requireAdminPage } from "@/lib/admin-auth";
import {
  isMediaBucket,
  MEDIA_BUCKETS,
  WEBSITE_MEDIA_BUCKET,
  type MediaBucket,
} from "@/lib/media-buckets";

export type MediaActionResult = {
  success: boolean;
  message: string;
};

const failed = (message: string): MediaActionResult => ({
  success: false,
  message,
});

const succeeded = (message: string): MediaActionResult => ({
  success: true,
  message,
});

export async function loadMediaAssetsForPicker() {
  const { supabase } = await requireAdminPage();
  return getMediaGalleryData(supabase);
}

async function findStorageFile(
  supabase: Awaited<ReturnType<typeof requireAdminPage>>["supabase"],
  bucket: MediaBucket,
  path: string,
) {
  if (!isSafeStoragePath(path)) return null;

  const separator = path.lastIndexOf("/");
  const folder = separator < 0 ? "" : path.slice(0, separator);
  const fileName = path.slice(separator + 1);
  const { data, error } = await supabase.storage
    .from(bucket)
    .list(folder, { limit: 100, search: fileName });

  if (error) {
    throw new Error(`Could not verify the selected media file: ${error.message}`);
  }

  return data?.find((entry) => entry.id && entry.name === fileName) ?? null;
}

async function updateMediaAssetPath(
  supabase: Awaited<ReturnType<typeof requireAdminPage>>["supabase"],
  bucket: MediaBucket,
  oldPath: string,
  newPath: string,
) {
  const { data, error } = await supabase
    .from("media_assets")
    .update({
      object_path: newPath,
      public_url: supabase.storage.from(bucket).getPublicUrl(newPath).data.publicUrl,
      file_name: newPath.slice(newPath.lastIndexOf("/") + 1),
      updated_at: new Date().toISOString(),
    })
    .eq("bucket_id", bucket)
    .eq("object_path", oldPath)
    .select("id")
    .maybeSingle();

  if (error) {
    throw new Error(`Could not update media metadata: ${error.message}`);
  }
  if (bucket === WEBSITE_MEDIA_BUCKET && !data) {
    throw new Error("The media record is missing. Refresh the gallery and try again.");
  }
}

function isValidFileName(fileName: string) {
  return (
    fileName.length <= 120 &&
    /^[\p{L}\p{N}][\p{L}\p{N} ._()\-]*$/u.test(fileName) &&
    fileName !== "." &&
    fileName !== ".."
  );
}

export async function createMediaFolder(
  rawName: string,
): Promise<MediaActionResult> {
  const name = rawName.trim();
  if (!isValidMediaFolderPath(name) || name.includes("/")) {
    return failed("Use a folder name with letters, numbers, spaces, dashes, or underscores.");
  }

  const { supabase } = await requireAdminPage();
  const { error } = await supabase.from("media_folders").insert({ path: name });
  if (error) {
    return failed(`Could not create the folder: ${error.message}`);
  }

  revalidatePath("/admin/media");
  return succeeded("Folder created.");
}

export async function deleteMediaFolder(
  path: string,
): Promise<MediaActionResult> {
  if (!isValidMediaFolderPath(path)) {
    return failed("Choose a valid folder.");
  }

  const { supabase } = await requireAdminPage();
  const [storageContents, { data: children, error: childError }] =
    await Promise.all([
      Promise.all(
        MEDIA_BUCKETS.map((bucket) =>
          supabase.storage.from(bucket).list(path, { limit: 1 }),
        ),
      ),
      supabase
        .from("media_folders")
        .select("path")
        .like("path", `${path}/%`)
        .limit(1),
    ]);

  const storageError = storageContents.find((result) => result.error)?.error;
  if (storageError) {
    return failed(`Could not check the folder contents: ${storageError.message}`);
  }
  if (childError) {
    return failed(`Could not check nested folders: ${childError.message}`);
  }
  if (
    storageContents.some((result) => (result.data?.length ?? 0) > 0) ||
    (children?.length ?? 0) > 0
  ) {
    return failed("This folder is not empty. Move or delete its contents first.");
  }

  const { error } = await supabase
    .from("media_folders")
    .delete()
    .eq("path", path);
  if (error) {
    return failed(`Could not delete the folder: ${error.message}`);
  }

  revalidatePath("/admin/media");
  return succeeded("Folder deleted.");
}

export async function renameMediaAsset(
  bucket: MediaBucket,
  path: string,
  requestedName: string,
): Promise<MediaActionResult> {
  if (!isMediaBucket(bucket)) return failed("Choose a supported media bucket.");
  const fileName = requestedName.trim();
  if (!isSafeStoragePath(path) || !isValidFileName(fileName)) {
    return failed("Enter a valid filename.");
  }

  const currentExtension = path.slice(path.lastIndexOf(".")).toLowerCase();
  if (fileName.slice(fileName.lastIndexOf(".")).toLowerCase() !== currentExtension) {
    return failed("Keep the existing file extension when renaming.");
  }

  const { supabase } = await requireAdminPage();
  const file = await findStorageFile(supabase, bucket, path);
  if (!file) return failed("The selected storage file no longer exists.");

  const usages = await getUsageForStoragePaths(supabase, [{ bucket, path }]);
  const references = usages.get(getStorageAssetKey({ bucket, path })) ?? [];
  if (references.length > 0) {
    return failed("This media file is in use. Remove its references before renaming it.");
  }

  const separator = path.lastIndexOf("/");
  const folder = separator < 0 ? "" : path.slice(0, separator);
  const newPath = folder ? `${folder}/${fileName}` : fileName;
  if (!isSafeStoragePath(newPath)) return failed("Enter a valid filename.");

  if (await findStorageFile(supabase, bucket, newPath)) {
    return failed("A media file with that filename already exists in this folder.");
  }

  const { error } = await supabase.storage.from(bucket).move(path, newPath);
  if (error) return failed(`Could not rename the media file: ${error.message}`);
  try {
    await updateMediaAssetPath(supabase, bucket, path, newPath);
  } catch (metadataError) {
    const { error: rollbackError } = await supabase.storage
      .from(bucket)
      .move(newPath, path);
    if (rollbackError) {
      return failed(
        `${metadataError instanceof Error ? metadataError.message : "Could not update media metadata."} The file rollback also failed: ${rollbackError.message}`,
      );
    }
    return failed(
      metadataError instanceof Error
        ? metadataError.message
        : "Could not update media metadata.",
    );
  }

  revalidatePath("/admin/media");
  return succeeded("Media file renamed.");
}

export async function deleteMediaAssets(
  files: StorageMediaPath[],
): Promise<MediaActionResult> {
  const uniqueFiles = [
    ...new Map(
      files.map((file) => [getStorageAssetKey(file), file] as const),
    ).values(),
  ];
  if (uniqueFiles.length === 0 || uniqueFiles.length > 100) {
    return failed("Select between 1 and 100 media files.");
  }
  if (
    uniqueFiles.some(
      ({ bucket, path }) => !isMediaBucket(bucket) || !isSafeStoragePath(path),
    )
  ) {
    return failed("One or more selected media files are invalid.");
  }

  const { supabase } = await requireAdminPage();
  const usages = await getUsageForStoragePaths(supabase, uniqueFiles);
  const protectedFiles = uniqueFiles.filter(
    (file) => (usages.get(getStorageAssetKey(file))?.length ?? 0) > 0,
  );
  if (protectedFiles.length > 0) {
    return failed(
      `${protectedFiles.length} selected media file(s) are in use on website pages, blog articles, or job postings and cannot be deleted.`,
    );
  }

  for (const file of uniqueFiles) {
    if (!(await findStorageFile(supabase, file.bucket, file.path))) {
      return failed("A selected media file no longer exists. Refresh the gallery and try again.");
    }
  }

  for (const bucket of MEDIA_BUCKETS) {
    const bucketPaths = uniqueFiles
      .filter((file) => file.bucket === bucket)
      .map((file) => file.path);
    if (bucketPaths.length === 0) continue;

    const { error: storageError } = await supabase.storage
      .from(bucket)
      .remove(bucketPaths);
    if (storageError) {
      return failed(`Could not delete selected media files: ${storageError.message}`);
    }

    const { error: metadataError } = await supabase
      .from("media_assets")
      .delete()
      .eq("bucket_id", bucket)
      .in("object_path", bucketPaths);
    if (metadataError) {
      return failed(
        `Media files were removed from storage, but their metadata could not be deleted: ${metadataError.message}`,
      );
    }
  }

  revalidatePath("/admin/media");
  return succeeded(
    uniqueFiles.length === 1
      ? "Media file deleted."
      : `${uniqueFiles.length} media files deleted.`,
  );
}

export async function moveMediaAssets(
  files: StorageMediaPath[],
  destination: string,
): Promise<MediaActionResult> {
  const uniqueFiles = [
    ...new Map(
      files.map((file) => [getStorageAssetKey(file), file] as const),
    ).values(),
  ];
  if (uniqueFiles.length === 0 || uniqueFiles.length > 100) {
    return failed("Select between 1 and 100 media files.");
  }
  if (
    uniqueFiles.some(
      ({ bucket, path }) => !isMediaBucket(bucket) || !isSafeStoragePath(path),
    ) ||
    (destination !== "" && !isValidMediaFolderPath(destination))
  ) {
    return failed("Choose valid media files and a destination folder.");
  }

  const { supabase } = await requireAdminPage();
  if (destination) {
    const { data: folder, error: folderError } = await supabase
      .from("media_folders")
      .select("path")
      .eq("path", destination)
      .maybeSingle();
    if (folderError) {
      return failed(`Could not verify the destination folder: ${folderError.message}`);
    }
    if (!folder) return failed("The destination folder no longer exists.");
  }

  const usages = await getUsageForStoragePaths(supabase, uniqueFiles);
  const protectedFiles = uniqueFiles.filter(
    (file) => (usages.get(getStorageAssetKey(file))?.length ?? 0) > 0,
  );
  if (protectedFiles.length > 0) {
    return failed(
      `${protectedFiles.length} selected media file(s) are in use. Move only files that are not referenced by website content.`,
    );
  }

  const moves: Array<StorageMediaPath & { destination: string }> = [];
  for (const file of uniqueFiles) {
    if (!(await findStorageFile(supabase, file.bucket, file.path))) {
      return failed("A selected media file no longer exists. Refresh the gallery and try again.");
    }

    const fileName = file.path.slice(file.path.lastIndexOf("/") + 1);
    const newPath = destination ? `${destination}/${fileName}` : fileName;
    if (newPath === file.path) continue;
    if (await findStorageFile(supabase, file.bucket, newPath)) {
      return failed(`A media file named "${fileName}" already exists in the destination folder.`);
    }
    moves.push({ ...file, destination: newPath });
  }

  let moved = 0;
  for (const move of moves) {
    const { error } = await supabase.storage
      .from(move.bucket)
      .move(move.path, move.destination);
    if (error) {
      return failed(
        moved > 0
          ? `${moved} media file(s) moved before an error: ${error.message}. Refresh the gallery.`
          : `Could not move the media files: ${error.message}`,
      );
    }

    try {
      await updateMediaAssetPath(
        supabase,
        move.bucket,
        move.path,
        move.destination,
      );
    } catch (metadataError) {
      const { error: rollbackError } = await supabase.storage
        .from(move.bucket)
        .move(move.destination, move.path);
      const detail =
        metadataError instanceof Error
          ? metadataError.message
          : "Could not update media metadata.";
      return failed(
        moved > 0
          ? `${moved} media file(s) moved before metadata could be updated: ${detail}. Refresh the gallery.`
          : rollbackError
            ? `${detail} File rollback also failed: ${rollbackError.message}`
            : detail,
      );
    }
    moved += 1;
  }

  revalidatePath("/admin/media");
  return succeeded(`${moved} media file(s) moved.`);
}
