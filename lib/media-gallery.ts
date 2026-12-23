import "server-only";

import type { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  MEDIA_BUCKETS,
  isMediaBucket,
  type MediaBucket,
} from "@/lib/media-buckets";
import staticWebsiteFiles from "@/lib/media-assets.generated.json";

const PAGE_SIZE = 100;
const MEDIA_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".svg",
  ".gif",
  ".mp4",
  ".webm",
  ".mov",
  ".m4v",
  ".ogv",
]);

type SupabaseClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

export type MediaUsage = {
  label: string;
  href: string;
  kind: "Page" | "Blog article" | "Job posting";
  section: string;
  recordId: string;
  component?: string;
  published: boolean;
};

export type MediaAsset = {
  id: string;
  path: string;
  legacyPaths?: string[];
  bucket?: MediaBucket;
  fileName: string;
  url: string;
  folder: string;
  size: number;
  mimeType: string;
  updatedAt: string | null;
  source: "website" | "storage";
  usedIn: MediaUsage[];
};

export type MediaGalleryData = {
  assets: MediaAsset[];
  folders: string[];
  storageFolders: string[];
};

type MediaReference = {
  values: string[];
  usage: MediaUsage;
};

export type StorageMediaPath = {
  bucket: MediaBucket;
  path: string;
};

type MediaAssetMetadata = {
  bucket_id: MediaBucket;
  object_path: string;
  public_url: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  created_at: string;
};

export function getStorageAssetKey({ bucket, path }: StorageMediaPath) {
  return `${bucket}:${path}`;
}

function getExtension(path: string) {
  const index = path.lastIndexOf(".");
  return index < 0 ? "" : path.slice(index).toLowerCase();
}

function getMimeType(path: string) {
  switch (getExtension(path)) {
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".png":
      return "image/png";
    case ".webp":
      return "image/webp";
    case ".svg":
      return "image/svg+xml";
    case ".gif":
      return "image/gif";
    case ".mp4":
    case ".m4v":
      return "video/mp4";
    case ".webm":
      return "video/webm";
    case ".mov":
      return "video/quicktime";
    case ".ogv":
      return "video/ogg";
    default:
      return "application/octet-stream";
  }
}

function encodePath(path: string) {
  return path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
}

async function getAllRows<T>(
  readPage: (
    from: number,
    to: number,
  ) => PromiseLike<{
    data: T[] | null;
    error: { message: string } | null;
  }>,
  label: string,
) {
  const rows: T[] = [];

  for (let offset = 0; ; offset += PAGE_SIZE) {
    const { data, error } = await readPage(offset, offset + PAGE_SIZE - 1);
    if (error) {
      throw new Error(`Could not load ${label}: ${error.message}`);
    }

    rows.push(...(data ?? []));
    if (!data || data.length < PAGE_SIZE) return rows;
  }
}

function getStaticAssets(): MediaAsset[] {
  return staticWebsiteFiles.map(({ path, size, updatedAt, legacyPaths }) => {
    const fileName = path.slice(path.lastIndexOf("/") + 1);
    const folder = path.includes("/")
      ? `Website / ${path.slice(0, path.lastIndexOf("/"))}`
      : "Website";

    return {
      id: `website:${path}`,
      path,
      legacyPaths,
      fileName,
      url: `/${encodePath(path)}`,
      folder,
      size,
      mimeType: getMimeType(path),
      updatedAt,
      source: "website",
      usedIn: [],
    };
  });
}

async function getStorageAssets(
  supabase: SupabaseClient,
  bucket: MediaBucket,
  metadataByKey: Map<string, MediaAssetMetadata>,
) {
  const assets: MediaAsset[] = [];
  const folders = new Set<string>();

  const walk = async (prefix: string, depth: number): Promise<void> => {
    if (depth > 8) return;

    for (let offset = 0; ; offset += PAGE_SIZE) {
      const { data, error } = await supabase.storage
        .from(bucket)
        .list(prefix, {
          limit: PAGE_SIZE,
          offset,
          sortBy: { column: "name", order: "asc" },
        });

      if (error) {
        throw new Error(`Could not load media from ${bucket}: ${error.message}`);
      }

      for (const entry of data ?? []) {
        const path = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (entry.id === null) {
          folders.add(path);
          await walk(path, depth + 1);
          continue;
        }

        if (!MEDIA_EXTENSIONS.has(getExtension(entry.name))) continue;

        const metadata = metadataByKey.get(getStorageAssetKey({ bucket, path }));
        assets.push({
          id: `storage:${bucket}:${path}`,
          path,
          bucket,
          fileName: metadata?.file_name ?? entry.name,
          url:
            metadata?.public_url ??
            supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl,
          folder: prefix,
          size: Number(metadata?.size_bytes ?? entry.metadata?.size ?? 0),
          mimeType: metadata?.mime_type ?? entry.metadata?.mimetype ?? getMimeType(path),
          updatedAt: metadata?.created_at ?? entry.updated_at,
          source: "storage",
          usedIn: [],
        });
      }

      if (!data || data.length < PAGE_SIZE) return;
    }
  };

  await walk("", 0);
  return { assets, folders: [...folders] };
}

function decodeReferences(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value.replace(/%([0-9a-f]{2})/gi, (_match, byte: string) =>
      String.fromCharCode(Number.parseInt(byte, 16)),
    );
  }
}

function referenceContainsAsset(value: string, asset: MediaAsset) {
  const normalizedValue = decodeReferences(value).replace(/\\/g, "/");
  const candidates =
    asset.source === "storage"
      ? [
          asset.path,
          `/storage/v1/object/public/${asset.bucket}/${asset.path}`,
        ]
      : [
          asset.path,
          `/${asset.path}`,
          ...(asset.legacyPaths ?? []).flatMap((legacyPath) => [
            legacyPath,
            `/${legacyPath}`,
          ]),
        ];

  return candidates.some((candidate) =>
    normalizedValue.toLowerCase().includes(candidate.toLowerCase()),
  );
}

async function getMediaReferences(supabase: SupabaseClient) {
  const [pageRows, blogRows, jobRows] = await Promise.all([
    getAllRows(
      (from, to) =>
        supabase
          .from("site_content")
          .select("id, page_path, content_key, section_name, label, content_value, is_published")
          .range(from, to),
      "website image references",
    ),
    getAllRows(
      (from, to) =>
        supabase
          .from("blog_posts")
          .select("id, slug, title, cover_image, body, is_published")
          .range(from, to),
      "blog image references",
    ),
    getAllRows(
      (from, to) =>
        supabase
          .from("job_posts")
          .select("id, slug, title, image_url, description, is_published")
          .range(from, to),
      "job image references",
    ),
  ]);

  const references: MediaReference[] = [];

  for (const row of pageRows) {
    const page = row as {
      page_path: string;
      id: string;
      content_key: string;
      section_name: string;
      label: string;
      content_value: string;
      is_published: boolean;
    };
    references.push({
      values: [page.content_value],
      usage: {
        label: page.label || page.page_path,
        href: page.page_path,
        kind: "Page",
        section: page.section_name,
        recordId: page.id,
        component: page.content_key,
        published: page.is_published,
      },
    });
  }

  for (const row of blogRows) {
    const post = row as {
      id: string;
      slug: string;
      title: string;
      cover_image: string;
      body: string;
      is_published: boolean;
    };
    references.push({
      values: [post.cover_image, post.body],
      usage: {
        label: post.title,
        href: `/ueber-uns/blog/detail/${post.slug}/`,
        kind: "Blog article",
        section: "Blog",
        recordId: post.id,
        published: post.is_published,
      },
    });
  }

  for (const row of jobRows) {
    const job = row as {
      id: string;
      slug: string;
      title: string;
      image_url: string;
      description: string;
      is_published: boolean;
    };
    references.push({
      values: [job.image_url, job.description],
      usage: {
        label: job.title,
        href: `/ueber-uns/stellenanzeigen/${job.slug}/`,
        kind: "Job posting",
        section: "Careers",
        recordId: job.id,
        published: job.is_published,
      },
    });
  }

  return references;
}

export function getAssetUsage(
  asset: MediaAsset,
  references: MediaReference[],
) {
  return references
    .filter((reference) =>
      reference.values.some((value) => referenceContainsAsset(value, asset)),
    )
    .map((reference) => reference.usage);
}

export async function getMediaGalleryData(
  supabase: SupabaseClient,
): Promise<MediaGalleryData> {
  const [websiteAssets, mediaMetadata, folderResult, references] = await Promise.all([
    getStaticAssets(),
    getAllRows(
      (from, to) =>
        supabase
          .from("media_assets")
          .select("bucket_id, object_path, public_url, file_name, mime_type, size_bytes, created_at")
          .range(from, to),
      "media metadata",
    ),
    supabase.from("media_folders").select("path").order("path"),
    getMediaReferences(supabase),
  ]);

  const metadataByKey = new Map<string, MediaAssetMetadata>();
  for (const asset of mediaMetadata) {
    if (!isMediaBucket(asset.bucket_id)) continue;
    metadataByKey.set(
      getStorageAssetKey({
        bucket: asset.bucket_id,
        path: asset.object_path,
      }),
      {
        bucket_id: asset.bucket_id,
        object_path: asset.object_path,
        public_url: asset.public_url,
        file_name: asset.file_name,
        mime_type: asset.mime_type,
        size_bytes: Number(asset.size_bytes),
        created_at: asset.created_at,
      },
    );
  }
  const storageByBucket = await Promise.all(
    MEDIA_BUCKETS.map((bucket) =>
      getStorageAssets(supabase, bucket, metadataByKey),
    ),
  );
  const storageAssets = storageByBucket.flatMap((storage) => storage.assets);

  if (folderResult.error) {
    throw new Error(
      `Could not load media folders: ${folderResult.error.message}`,
    );
  }

  for (const asset of [...websiteAssets, ...storageAssets]) {
    asset.usedIn = getAssetUsage(asset, references);
  }

  const storageFolders = [
    ...new Set([
      ...(folderResult.data ?? []).map((folder) => folder.path),
      ...storageByBucket.flatMap((storage) => storage.folders),
    ]),
  ].sort((a, b) => a.localeCompare(b));

  const folders = [
    ...new Set([
      ...websiteAssets.map((asset) => asset.folder),
      ...storageFolders,
      ...storageAssets
        .map((asset) => asset.folder)
        .filter((folder) => folder.length > 0),
    ]),
  ].sort((a, b) => a.localeCompare(b));

  return {
    assets: [...websiteAssets, ...storageAssets].sort((a, b) => {
      if (a.source !== b.source) {
        return a.source === "storage" ? -1 : 1;
      }

      if (a.source === "storage" && b.source === "storage") {
        const aUploadedAt = Date.parse(a.updatedAt ?? "");
        const bUploadedAt = Date.parse(b.updatedAt ?? "");
        const uploadTimeDifference =
          (Number.isFinite(bUploadedAt) ? bUploadedAt : 0) -
          (Number.isFinite(aUploadedAt) ? aUploadedAt : 0);
        if (uploadTimeDifference !== 0) return uploadTimeDifference;
      }

      return a.fileName.localeCompare(b.fileName);
    }),
    folders,
    storageFolders,
  };
}

export async function getUsageForStoragePaths(
  supabase: SupabaseClient,
  files: StorageMediaPath[],
) {
  const references = await getMediaReferences(supabase);

  return new Map(
    files.map(({ bucket, path }) => {
      const asset: MediaAsset = {
        id: `storage:${bucket}:${path}`,
        path,
        bucket,
        fileName: path.slice(path.lastIndexOf("/") + 1),
        url: "",
        folder: "",
        size: 0,
        mimeType: getMimeType(path),
        updatedAt: null,
        source: "storage",
        usedIn: [],
      };
      return [
        getStorageAssetKey({ bucket, path }),
        getAssetUsage(asset, references),
      ] as const;
    }),
  );
}

export function isSafeStoragePath(path: string) {
  return (
    path.length > 0 &&
    path.length <= 512 &&
    !path.startsWith("/") &&
    !path.includes("\\") &&
    path.split("/").every((segment) => segment.length > 0 && segment !== "." && segment !== "..") &&
    MEDIA_EXTENSIONS.has(getExtension(path))
  );
}

export function isValidMediaFolderPath(path: string) {
  return (
    path.length > 0 &&
    path.length <= 255 &&
    path
      .split("/")
      .every((segment) => /^[a-zA-Z0-9][a-zA-Z0-9 _-]{0,62}$/.test(segment))
  );
}
