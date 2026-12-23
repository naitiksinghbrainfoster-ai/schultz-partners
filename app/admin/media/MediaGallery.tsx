"use client";

import Image from "next/image";
import {
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import type { MediaAsset } from "@/lib/media-gallery";
import type { MediaBucket } from "@/lib/media-buckets";
import {
  MAX_MEDIA_FILE_SIZE,
  MEDIA_TYPES,
} from "@/lib/media-validation";
import {
  createMediaFolder,
  deleteMediaAssets,
  deleteMediaFolder,
  moveMediaAssets,
  renameMediaAsset,
} from "../media-actions";

type ViewMode = "grid" | "list";
type UsageFilter = "all" | "used" | "unused";
type UploadItem = {
  id: string;
  name: string;
  progress: number;
  error?: string;
};
type MediaGalleryProps = {
  assets: MediaAsset[];
  folders: string[];
  storageFolders: string[];
};

const acceptedUploadTypes = Object.values(MEDIA_TYPES)
  .map((type) => type.mimeType)
  .join(",");

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("de-DE", {
        dateStyle: "medium",
      }).format(date);
}

function getFileType(asset: MediaAsset) {
  const extension = asset.fileName.slice(asset.fileName.lastIndexOf(".") + 1);
  return extension.toUpperCase();
}

function checkUpload(file: File) {
  const extension = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const type = MEDIA_TYPES[extension];

  if (!type || type.mimeType !== file.type) {
    return "Upload a JPG, JPEG, PNG, WebP, GIF, or SVG image.";
  }
  if (file.size === 0 || file.size > MAX_MEDIA_FILE_SIZE) {
    return "Images must be between 1 byte and 10 MB.";
  }
  return null;
}

function isStorageAsset(
  asset: MediaAsset,
): asset is MediaAsset & { bucket: MediaBucket } {
  return asset.source === "storage" && Boolean(asset.bucket);
}

function isVideoAsset(asset: MediaAsset) {
  return asset.mimeType.startsWith("video/");
}

function getServerError(body: string, status: number) {
  try {
    const response = JSON.parse(body) as { error?: string };
    return response.error || `Upload failed (HTTP ${status}).`;
  } catch {
    return `Upload failed (HTTP ${status}).`;
  }
}

export default function MediaGallery({
  assets: initialAssets,
  folders,
  storageFolders,
}: MediaGalleryProps) {
  const router = useRouter();
  const uploadInput = useRef<HTMLInputElement>(null);
  const replaceInput = useRef<HTMLInputElement>(null);
  const [assets, setAssets] = useState(initialAssets);
  const [query, setQuery] = useState("");
  const [folderFilter, setFolderFilter] = useState("");
  const [usageFilter, setUsageFilter] = useState<UsageFilter>("all");
  const [typeFilter, setTypeFilter] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialAssets[0]?.id ?? null,
  );
  const [dimensions, setDimensions] = useState<Record<string, string>>({});
  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [isDropActive, setIsDropActive] = useState(false);
  const [showFolderForm, setShowFolderForm] = useState(false);
  const [folderName, setFolderName] = useState("");
  const [moveFolder, setMoveFolder] = useState("");
  const [renameValue, setRenameValue] = useState("");
  const [isRenaming, setIsRenaming] = useState(false);
  const [notice, setNotice] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isPending, startTransition] = useTransition();
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    setAssets(initialAssets);
    setSelectedId((current) =>
      current && initialAssets.some((asset) => asset.id === current)
        ? current
        : (initialAssets[0]?.id ?? null),
    );
  }, [initialAssets]);

  const selectedAsset = assets.find((asset) => asset.id === selectedId) ?? null;
  const selectedAssets = assets.filter((asset) => selectedIds.includes(asset.id));
  const filteredAssets = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return assets.filter((asset) => {
      if (normalizedQuery && !asset.fileName.toLowerCase().includes(normalizedQuery)) {
        return false;
      }
      if (folderFilter && asset.folder !== folderFilter) return false;
      if (usageFilter === "used" && asset.usedIn.length === 0) return false;
      if (usageFilter === "unused" && asset.usedIn.length > 0) return false;
      if (typeFilter && getFileType(asset) !== typeFilter) return false;
      return true;
    });
  }, [assets, folderFilter, query, typeFilter, usageFilter]);

  const refreshGallery = () => {
    startTransition(() => router.refresh());
  };

  const updateUpload = (id: string, update: Partial<UploadItem>) => {
    setUploads((current) =>
      current.map((upload) =>
        upload.id === id ? { ...upload, ...update } : upload,
      ),
    );
  };

  const uploadOne = (
    file: File,
    replacePath = "",
    folder = "",
    replaceBucket: MediaBucket | null = null,
  ) =>
    new Promise<void>((resolve) => {
      const uploadId = `${file.name}-${crypto.randomUUID()}`;
      const validationError = checkUpload(file);
      setUploads((current) => [
        ...current,
        {
          id: uploadId,
          name: file.name,
          progress: 0,
          error: validationError ?? undefined,
        },
      ]);

      if (validationError) {
        resolve();
        return;
      }

      const formData = new FormData();
      formData.set("file", file);
      if (replacePath) formData.set("replacePath", replacePath);
      if (replaceBucket) formData.set("replaceBucket", replaceBucket);
      if (folder) formData.set("folder", folder);

      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/admin/media/upload");
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          updateUpload(uploadId, {
            progress: Math.round((event.loaded / event.total) * 100),
          });
        }
      };
      xhr.onerror = () => {
        updateUpload(uploadId, {
          error: "The upload could not reach the server. Check your connection.",
        });
        resolve();
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          updateUpload(uploadId, { progress: 100 });
          setNotice(`${file.name} uploaded successfully.`);
          refreshGallery();
        } else {
          updateUpload(uploadId, {
            error: getServerError(xhr.responseText, xhr.status),
          });
        }
        resolve();
      };
      xhr.send(formData);
    });

  const uploadFiles = async (files: FileList | File[], folder = "") => {
    setNotice("");
    setErrorMessage("");
    for (const file of Array.from(files)) {
      await uploadOne(file, "", folder);
    }
  };

  const handleUploadSelection = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      void uploadFiles(event.target.files, storageFolders.includes(folderFilter) ? folderFilter : "");
      event.target.value = "";
    }
  };

  const handleReplaceSelection = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && selectedAsset && isStorageAsset(selectedAsset)) {
      setUploads([]);
      setNotice("");
      setErrorMessage("");
      void uploadOne(
        file,
        selectedAsset.path,
        "",
        selectedAsset.bucket,
      );
    }
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault();
    setIsDropActive(false);
    if (event.dataTransfer.files.length > 0) {
      void uploadFiles(event.dataTransfer.files, storageFolders.includes(folderFilter) ? folderFilter : "");
    }
  };

  const copyUrls = async (items: MediaAsset[]) => {
    try {
      await navigator.clipboard.writeText(
        items
          .map((asset) => new URL(asset.url, window.location.origin).toString())
          .join("\n"),
      );
      setNotice(items.length === 1 ? "Media URL copied." : "Media URLs copied.");
      setErrorMessage("");
    } catch {
      setErrorMessage("Could not copy media URLs. Check clipboard permissions.");
    }
  };

  const downloadAsset = async (asset: MediaAsset) => {
    try {
      const response = await fetch(asset.url);
      if (!response.ok) throw new Error(`Download failed (HTTP ${response.status}).`);
      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = asset.fileName;
      link.click();
      URL.revokeObjectURL(objectUrl);
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not download the media file.",
      );
    }
  };

  const runAction = (
    action: () => Promise<{ success: boolean; message: string }>,
  ) => {
    setNotice("");
    setErrorMessage("");
    startTransition(async () => {
      try {
        const result = await action();
        if (result.success) {
          setNotice(result.message);
          setSelectedIds([]);
          setIsRenaming(false);
          router.refresh();
        } else {
          setErrorMessage(result.message);
        }
      } catch (error) {
        setErrorMessage(
          error instanceof Error ? error.message : "The action could not be completed.",
        );
      }
    });
  };

  const createFolder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = folderName.trim();
    if (!name) return;
    runAction(async () => {
      const result = await createMediaFolder(name);
      if (result.success) {
        setFolderName("");
        setShowFolderForm(false);
      }
      return result;
    });
  };

  const renameAsset = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedAsset || !isStorageAsset(selectedAsset)) return;
    runAction(() =>
      renameMediaAsset(selectedAsset.bucket, selectedAsset.path, renameValue),
    );
  };

  const deleteSelected = () => {
    const storageAssets = selectedAssets.filter(isStorageAsset);
    if (storageAssets.length === 0) {
      setErrorMessage("Only files stored in the media bucket can be deleted here.");
      return;
    }

    const inUse = storageAssets.filter((asset) => asset.usedIn.length > 0);
    if (inUse.length > 0) {
      setErrorMessage(
        `${inUse.length} selected file(s) are in use. Remove their website references before deleting.`,
      );
      return;
    }
    if (
      !window.confirm(
        `Delete ${storageAssets.length} unused media file(s) from storage? This cannot be undone.`,
      )
    ) {
      return;
    }

    runAction(() =>
      deleteMediaAssets(
        storageAssets.map(({ bucket, path }) => ({ bucket, path })),
      ),
    );
  };

  const moveSelected = () => {
    const storageAssets = selectedAssets.filter(isStorageAsset);
    if (storageAssets.length !== selectedAssets.length) {
      setErrorMessage("Only files stored in the media bucket can be moved.");
      return;
    }
    runAction(() =>
      moveMediaAssets(
        storageAssets.map(({ bucket, path }) => ({ bucket, path })),
        moveFolder,
      ),
    );
  };

  const selectAll = () => {
    const visibleIds = filteredAssets.map((asset) => asset.id);
    const allVisibleSelected = visibleIds.every((id) =>
      selectedIds.includes(id),
    );
    setSelectedIds((current) =>
      allVisibleSelected
        ? current.filter((id) => !visibleIds.includes(id))
        : [...new Set([...current, ...visibleIds])],
    );
  };

  const setAssetDimensions = (
    assetId: string,
    width: number,
    height: number,
  ) => {
    setDimensions((current) => {
      const next = `${width} × ${height}`;
      return current[assetId] === next
        ? current
        : { ...current, [assetId]: next };
    });
  };

  const imageCard = (asset: MediaAsset, compact = false) => (
    <article
      className={`group relative min-w-0 overflow-hidden rounded-sm border bg-white transition-shadow hover:shadow-md ${
        selectedId === asset.id
          ? "border-brand-gold ring-1 ring-brand-gold/40"
          : "border-brand-border"
      } ${compact ? "flex items-center gap-4 p-3" : ""}`}
      key={asset.id}
    >
      <label className="absolute left-3 top-3 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded border border-white/80 bg-white/95 shadow-sm">
        <input
          aria-label={`Select ${asset.fileName}`}
          checked={selectedIds.includes(asset.id)}
          className="h-4 w-4 rounded border-brand-border text-brand-navy focus:ring-brand-gold"
          onChange={() =>
            setSelectedIds((current) =>
              current.includes(asset.id)
                ? current.filter((id) => id !== asset.id)
                : [...current, asset.id],
            )
          }
          type="checkbox"
        />
      </label>
      <details className="absolute right-2 top-2 z-10">
        <summary
          aria-label={`Actions for ${asset.fileName}`}
          className="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-full bg-white/95 text-brand-slate shadow-sm hover:bg-white marker:hidden"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-lg">more_vert</span>
        </summary>
        <div className="absolute right-0 top-9 z-20 min-w-40 rounded-sm border border-brand-border bg-white py-1 shadow-lg">
          <button
            className="block w-full px-3 py-2 text-left text-xs hover:bg-brand-offwhite"
            onClick={() => void copyUrls([asset])}
            type="button"
          >
            Copy URL
          </button>
          <button
            className="block w-full px-3 py-2 text-left text-xs hover:bg-brand-offwhite"
            onClick={() => void downloadAsset(asset)}
            type="button"
          >
            Download
          </button>
          <button
            className="block w-full px-3 py-2 text-left text-xs hover:bg-brand-offwhite"
            onClick={() => {
              setSelectedId(asset.id);
              setRenameValue(asset.fileName);
              setIsRenaming(true);
            }}
            type="button"
          >
            Edit details
          </button>
        </div>
      </details>
      <button
        aria-label={`View details for ${asset.fileName}`}
        className={`block min-w-0 text-left ${compact ? "flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden bg-brand-offwhite" : "w-full"}`}
        onClick={() => setSelectedId(asset.id)}
        type="button"
      >
        {!compact && (
          <span className="relative block aspect-[4/3] overflow-hidden bg-brand-offwhite">
            {isVideoAsset(asset) ? (
              <>
                <video
                  aria-label={asset.fileName}
                  className="h-full w-full object-contain"
                  muted
                  onLoadedMetadata={(event) =>
                    setAssetDimensions(
                      asset.id,
                      event.currentTarget.videoWidth,
                      event.currentTarget.videoHeight,
                    )
                  }
                  preload="metadata"
                  src={asset.url}
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center text-white drop-shadow">
                  <span className="material-symbols-outlined text-4xl">play_circle</span>
                </span>
              </>
            ) : (
              <Image
                alt=""
                className="object-cover"
                fill
                onLoad={(event) =>
                  setAssetDimensions(
                    asset.id,
                    event.currentTarget.naturalWidth,
                    event.currentTarget.naturalHeight,
                  )
                }
                sizes="(max-width: 639px) 50vw, (max-width: 1279px) 33vw, 20vw"
                src={asset.url}
                unoptimized
              />
            )}
          </span>
        )}
        {compact && (
          isVideoAsset(asset) ? (
            <video
              aria-label={asset.fileName}
              className="h-full w-full object-contain"
              muted
              onLoadedMetadata={(event) =>
                setAssetDimensions(
                  asset.id,
                  event.currentTarget.videoWidth,
                  event.currentTarget.videoHeight,
                )
              }
              preload="metadata"
              src={asset.url}
            />
          ) : (
            <Image
              alt=""
              className="h-full w-full object-cover"
              height={64}
              onLoad={(event) =>
                setAssetDimensions(
                  asset.id,
                  event.currentTarget.naturalWidth,
                  event.currentTarget.naturalHeight,
                )
              }
              src={asset.url}
              unoptimized
              width={96}
            />
          )
        )}
        <span className={`block min-w-0 ${compact ? "flex-1" : "p-3"}`}>
          <span className="block truncate text-xs font-semibold text-brand-navy">
            {asset.fileName}
          </span>
          <span className="mt-1 flex flex-wrap gap-x-2 text-[10px] text-brand-muted">
            <span>{formatBytes(asset.size)}</span>
            <span>{dimensions[asset.id] ?? getFileType(asset)}</span>
          </span>
        </span>
      </button>
    </article>
  );

  return (
    <main
      className="space-y-6 pb-24"
      onDragEnter={(event) => {
        event.preventDefault();
        setIsDropActive(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsDropActive(false);
        }
      }}
      onDragOver={(event) => event.preventDefault()}
      onDrop={handleDrop}
    >
      <input
        accept={acceptedUploadTypes}
        className="hidden"
        multiple
        onChange={handleUploadSelection}
        ref={uploadInput}
        type="file"
      />
      <input
        accept={acceptedUploadTypes}
        className="hidden"
        onChange={handleReplaceSelection}
        ref={replaceInput}
        type="file"
      />

      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold">
            Website assets
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-brand-navy sm:text-4xl">
            Media Gallery
          </h1>
          <p className="mt-2 text-sm text-brand-muted">
            Browse public website media and files from both Supabase media buckets.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-sm border border-brand-border bg-white px-3 text-xs font-semibold text-brand-navy hover:border-brand-gold"
            onClick={() => setShowFolderForm((show) => !show)}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">create_new_folder</span>
            New folder
          </button>
          <button
            className="inline-flex min-h-10 items-center gap-2 rounded-sm bg-brand-navy px-4 text-xs font-semibold text-white hover:bg-brand-slate"
            onClick={() => uploadInput.current?.click()}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-base">upload</span>
            Upload images
          </button>
        </div>
      </header>

      {showFolderForm && (
        <form
          className="flex flex-col gap-3 rounded-sm border border-brand-border bg-white p-4 sm:flex-row"
          onSubmit={createFolder}
        >
          <label className="flex-1">
            <span className="mb-1 block text-xs font-semibold text-brand-navy">
              New folder name
            </span>
            <input
              autoFocus
              className="w-full rounded-sm border border-brand-border px-3 py-2 text-sm"
              maxLength={63}
              onChange={(event) => setFolderName(event.target.value)}
              placeholder="e.g. campaigns"
              value={folderName}
            />
          </label>
          <div className="flex items-end gap-2">
            <button
              className="min-h-10 rounded-sm bg-brand-navy px-4 text-xs font-semibold text-white disabled:opacity-50"
              disabled={isPending || !folderName.trim()}
              type="submit"
            >
              Create folder
            </button>
            <button
              className="min-h-10 rounded-sm border border-brand-border px-4 text-xs"
              onClick={() => setShowFolderForm(false)}
              type="button"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <section
        aria-label="Media filters and actions"
        className="space-y-3 rounded-sm border border-brand-border bg-white p-3 sm:p-4"
      >
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.5fr)_repeat(3,minmax(130px,1fr))_auto]">
          <label className="relative">
            <span className="sr-only">Search by filename</span>
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg text-brand-muted">search</span>
            <input
              className="h-10 w-full rounded-sm border border-brand-border pl-10 pr-3 text-xs"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search media…"
              type="search"
              value={query}
            />
          </label>
          <label>
            <span className="sr-only">Filter by folder</span>
            <select
              className="h-10 w-full rounded-sm border border-brand-border px-3 text-xs"
              onChange={(event) => setFolderFilter(event.target.value)}
              value={folderFilter}
            >
              <option value="">All folders</option>
              {folders.map((folder) => (
                <option key={folder} value={folder}>{folder}</option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by usage</span>
            <select
              className="h-10 w-full rounded-sm border border-brand-border px-3 text-xs"
              onChange={(event) => setUsageFilter(event.target.value as UsageFilter)}
              value={usageFilter}
            >
              <option value="all">All usage</option>
              <option value="used">Used</option>
              <option value="unused">Unused</option>
            </select>
          </label>
          <label>
            <span className="sr-only">Filter by file type</span>
            <select
              className="h-10 w-full rounded-sm border border-brand-border px-3 text-xs"
              onChange={(event) => setTypeFilter(event.target.value)}
              value={typeFilter}
            >
              <option value="">All types</option>
              {["JPG", "JPEG", "PNG", "WEBP", "SVG", "GIF", "MP4", "WEBM", "MOV", "M4V", "OGV"].map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>
          <div className="flex h-10 items-center justify-end rounded-sm border border-brand-border p-1 sm:col-span-2 xl:col-span-1">
            {(["grid", "list"] as const).map((mode) => (
              <button
                aria-label={`${mode === "grid" ? "Grid" : "List"} view`}
                aria-pressed={viewMode === mode}
                className={`flex h-8 w-9 items-center justify-center rounded-sm ${
                  viewMode === mode
                    ? "bg-brand-navy text-white"
                    : "text-brand-muted hover:bg-brand-offwhite"
                }`}
                key={mode}
                onClick={() => setViewMode(mode)}
                type="button"
              >
                <span aria-hidden="true" className="material-symbols-outlined text-lg">
                  {mode === "grid" ? "grid_view" : "view_list"}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-border pt-3">
          <label className="inline-flex min-h-9 cursor-pointer items-center gap-2 text-xs font-medium text-brand-slate">
            <input
              checked={filteredAssets.length > 0 && filteredAssets.every((asset) => selectedIds.includes(asset.id))}
              className="h-4 w-4 rounded border-brand-border text-brand-navy focus:ring-brand-gold"
              onChange={selectAll}
              type="checkbox"
            />
            Select multiple files
          </label>
          <div className="flex items-center gap-3 text-xs text-brand-muted">
            <span>{filteredAssets.length} of {assets.length} media files</span>
            {storageFolders.length > 0 && (
              <label className="hidden items-center gap-2 sm:flex">
                <span>Manage folders</span>
                <select
                  aria-label="Choose a folder to manage"
                  className="h-8 max-w-48 rounded-sm border border-brand-border px-2 text-xs"
                  onChange={(event) => {
                    if (!event.target.value) return;
                    if (
                      window.confirm(
                        `Delete the empty folder "${event.target.value}"?`,
                      )
                    ) {
                      runAction(() => deleteMediaFolder(event.target.value));
                    }
                    event.target.value = "";
                  }}
                  value=""
                >
                  <option value="">Delete empty folder…</option>
                  {storageFolders.map((folder) => (
                    <option key={folder} value={folder}>{folder}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>
      </section>

      {isDropActive && (
        <div className="fixed inset-4 z-40 flex items-center justify-center border-2 border-dashed border-brand-gold bg-white/95 text-center text-lg font-semibold text-brand-navy lg:left-[17rem]">
          Drop images here to upload
        </div>
      )}

      {notice && (
        <p aria-live="polite" className="rounded-sm border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800" role="status">
          {notice}
        </p>
      )}
      {errorMessage && (
        <p aria-live="assertive" className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800" role="alert">
          {errorMessage}
        </p>
      )}
      {isPending && (
        <p className="text-xs text-brand-muted" role="status">Saving media changes…</p>
      )}

      {uploads.length > 0 && (
        <section aria-label="Upload progress" className="space-y-2 rounded-sm border border-brand-border bg-white p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-brand-navy">Uploads</h2>
            <button className="text-xs text-brand-muted underline" onClick={() => setUploads([])} type="button">
              Clear
            </button>
          </div>
          {uploads.map((upload) => (
            <div className="space-y-1" key={upload.id}>
              <div className="flex justify-between gap-3 text-xs">
                <span className="truncate">{upload.name}</span>
                {upload.error ? (
                  <span className="shrink-0 text-red-700">{upload.error}</span>
                ) : (
                  <span className="shrink-0 text-brand-muted">{upload.progress}%</span>
                )}
              </div>
              <div className="h-1.5 overflow-hidden rounded bg-brand-offwhite">
                <div
                  className={`h-full transition-[width] ${
                    upload.error ? "bg-red-500" : "bg-brand-gold"
                  }`}
                  style={{ width: `${upload.progress}%` }}
                />
              </div>
            </div>
          ))}
        </section>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
        <section aria-label="Media gallery">
          {filteredAssets.length === 0 ? (
            <div className="rounded-sm border border-dashed border-brand-border bg-white px-6 py-16 text-center">
              <span aria-hidden="true" className="material-symbols-outlined text-4xl text-brand-gold">perm_media</span>
              <h2 className="mt-3 font-serif text-xl font-semibold text-brand-navy">
                {assets.length === 0 ? "No media found" : "No matching files"}
              </h2>
              <p className="mt-2 text-sm text-brand-muted">
                {assets.length === 0
                  ? "Images and videos from the website and Supabase media storage will appear here."
                  : "Change your search or filters to see more files."}
              </p>
              {assets.length === 0 && (
                <button
                  className="mt-5 rounded-sm bg-brand-navy px-4 py-2.5 text-xs font-semibold text-white"
                  onClick={() => uploadInput.current?.click()}
                  type="button"
                >
                  Upload images
                </button>
              )}
            </div>
          ) : (
            <div className={viewMode === "grid" ? "grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-4" : "space-y-2"}>
              {filteredAssets.map((asset) =>
                imageCard(asset, viewMode === "list"),
              )}
            </div>
          )}
        </section>

        <aside
          aria-label="Selected media details"
          className="overflow-hidden rounded-sm border border-brand-border bg-white xl:sticky xl:top-24"
        >
          {selectedAsset ? (
            <>
              <div className="flex items-center justify-between border-b border-brand-border px-4 py-3">
                <h2 className="text-sm font-semibold text-brand-navy">Media details</h2>
                <button
                  aria-label="Close image details"
                  className="flex h-8 w-8 items-center justify-center rounded-sm text-brand-muted hover:bg-brand-offwhite"
                  onClick={() => setSelectedId(null)}
                  type="button"
                >
                  <span aria-hidden="true" className="material-symbols-outlined text-lg">close</span>
                </button>
              </div>
              <div className="relative aspect-[4/3] bg-brand-offwhite">
                {isVideoAsset(selectedAsset) ? (
                  <video
                    aria-label={selectedAsset.fileName}
                    className="h-full w-full object-contain"
                    controls
                    onLoadedMetadata={(event) =>
                      setAssetDimensions(
                        selectedAsset.id,
                        event.currentTarget.videoWidth,
                        event.currentTarget.videoHeight,
                      )
                    }
                    playsInline
                    preload="metadata"
                    src={selectedAsset.url}
                  />
                ) : (
                  <Image
                    alt={selectedAsset.fileName}
                    className="object-contain"
                    fill
                    onLoad={(event) =>
                      setAssetDimensions(
                        selectedAsset.id,
                        event.currentTarget.naturalWidth,
                        event.currentTarget.naturalHeight,
                      )
                    }
                    sizes="330px"
                    src={selectedAsset.url}
                    unoptimized
                  />
                )}
              </div>
              <div className="space-y-4 p-4">
                {isRenaming ? (
                  <form className="space-y-2" onSubmit={renameAsset}>
                    <label className="block text-xs font-semibold text-brand-navy" htmlFor="media-file-name">
                      Filename
                    </label>
                    <input
                      autoFocus
                      className="w-full rounded-sm border border-brand-border px-3 py-2 text-xs"
                      id="media-file-name"
                      onChange={(event) => setRenameValue(event.target.value)}
                      value={renameValue}
                    />
                    <p className="text-[11px] leading-4 text-brand-muted">
                      Renaming is disabled while this file is referenced by website content.
                    </p>
                    <div className="flex gap-2">
                      <button
                        className="rounded-sm bg-brand-navy px-3 py-2 text-xs font-semibold text-white disabled:opacity-50"
                        disabled={isPending || !isStorageAsset(selectedAsset) || selectedAsset.usedIn.length > 0}
                        type="submit"
                      >
                        Save name
                      </button>
                      <button
                        className="rounded-sm border border-brand-border px-3 py-2 text-xs"
                        onClick={() => setIsRenaming(false)}
                        type="button"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex items-start justify-between gap-2">
                    <p className="break-all text-sm font-semibold text-brand-navy">
                      {selectedAsset.fileName}
                    </p>
                    <button
                      aria-label="Edit media details"
                      className="shrink-0 text-brand-muted hover:text-brand-navy"
                      onClick={() => {
                        setRenameValue(selectedAsset.fileName);
                        setIsRenaming(true);
                      }}
                      type="button"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-base">edit</span>
                    </button>
                  </div>
                )}

                <dl className="grid grid-cols-2 gap-x-3 gap-y-3 border-b border-brand-border pb-4 text-xs">
                  <div>
                    <dt className="text-brand-muted">File size</dt>
                    <dd className="mt-1 font-medium text-brand-slate">{formatBytes(selectedAsset.size)}</dd>
                  </div>
                  <div>
                    <dt className="text-brand-muted">Dimensions</dt>
                    <dd className="mt-1 font-medium text-brand-slate">
                      {dimensions[selectedAsset.id] ?? "Loading…"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-brand-muted">File type</dt>
                    <dd className="mt-1 font-medium text-brand-slate">{getFileType(selectedAsset)}</dd>
                  </div>
                  <div>
                    <dt className="text-brand-muted">Upload date</dt>
                    <dd className="mt-1 font-medium text-brand-slate">{formatDate(selectedAsset.updatedAt)}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-brand-muted">Folder</dt>
                    <dd className="mt-1 break-all font-medium text-brand-slate">
                      {selectedAsset.folder || "Root"}
                    </dd>
                  </div>
                  {selectedAsset.bucket && (
                    <div className="col-span-2">
                      <dt className="text-brand-muted">Storage bucket</dt>
                      <dd className="mt-1 break-all font-medium text-brand-slate">
                        {selectedAsset.bucket}
                      </dd>
                    </div>
                  )}
                </dl>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-brand-navy">
                      Where this media is used
                    </h3>
                    <span className="rounded-full bg-brand-offwhite px-2 py-0.5 text-[10px] text-brand-muted">
                      {selectedAsset.usedIn.length}
                    </span>
                  </div>
                  {selectedAsset.usedIn.length > 0 ? (
                    <ul className="max-h-36 space-y-2 overflow-auto">
                      {selectedAsset.usedIn.map((usage) => (
                        <li className="flex items-start justify-between gap-2 text-xs" key={`${usage.kind}-${usage.recordId}-${usage.href}`}>
                          <div className="min-w-0">
                            <a
                              className="block truncate text-brand-navy underline decoration-brand-gold/50 underline-offset-2"
                              href={usage.href}
                              rel="noreferrer"
                              target="_blank"
                            >
                              {usage.label}
                            </a>
                            <span className="mt-0.5 block text-[10px] text-brand-muted">
                              {usage.kind} · {usage.section}
                              {usage.component ? ` · ${usage.component}` : ""}
                            </span>
                            <span className="block truncate text-[10px] text-brand-muted">
                              Record ID: {usage.recordId}
                            </span>
                          </div>
                          <span className={usage.published ? "shrink-0 text-green-700" : "shrink-0 text-amber-700"}>
                            {usage.published ? "Live" : "Draft"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-brand-muted">
                      No CMS references found. Website deployment files cannot be changed here.
                    </p>
                  )}
                </div>

                <div className="space-y-2 border-t border-brand-border pt-3">
                  <label className="block text-xs font-semibold text-brand-navy" htmlFor="media-image-url">
                    Media URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      className="min-w-0 flex-1 rounded-sm border border-brand-border bg-brand-cream px-2 py-2 text-[10px]"
                      id="media-image-url"
                      readOnly
                      value={
                        origin
                          ? new URL(selectedAsset.url, origin).toString()
                          : selectedAsset.url
                      }
                    />
                    <button
                      aria-label="Copy media URL"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-brand-border text-brand-navy hover:border-brand-gold"
                      onClick={() => void copyUrls([selectedAsset])}
                      type="button"
                    >
                      <span aria-hidden="true" className="material-symbols-outlined text-base">content_copy</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t border-brand-border pt-3">
                  <button
                    className="inline-flex min-h-9 items-center justify-center gap-1 rounded-sm border border-brand-border px-2 text-[11px] font-semibold text-brand-navy hover:border-brand-gold disabled:cursor-not-allowed disabled:opacity-45"
                    disabled={!isStorageAsset(selectedAsset) || isVideoAsset(selectedAsset)}
                    onClick={() => replaceInput.current?.click()}
                    title={
                      !isStorageAsset(selectedAsset)
                        ? "Website files are deployed with the application and cannot be replaced here."
                        : isVideoAsset(selectedAsset)
                          ? "Video replacement is not supported here."
                          : undefined
                    }
                    type="button"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-base">sync</span>
                    Replace
                  </button>
                  <button
                    className="inline-flex min-h-9 items-center justify-center gap-1 rounded-sm border border-red-200 px-2 text-[11px] font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-45"
                    disabled={
                      !isStorageAsset(selectedAsset) ||
                      selectedAsset.usedIn.length > 0 ||
                      isPending
                    }
                    onClick={() => {
                      if (
                        window.confirm(
                          `Delete "${selectedAsset.fileName}" from ${selectedAsset.bucket ?? "storage"}? This cannot be undone.`,
                        )
                      ) {
                        if (isStorageAsset(selectedAsset)) {
                          runAction(() =>
                            deleteMediaAssets([
                              {
                                bucket: selectedAsset.bucket,
                                path: selectedAsset.path,
                              },
                            ]),
                          );
                        }
                      }
                    }}
                    title={selectedAsset.usedIn.length > 0 ? "This media file is in use and cannot be deleted." : undefined}
                    type="button"
                  >
                    <span aria-hidden="true" className="material-symbols-outlined text-base">delete</span>
                    Delete
                  </button>
                </div>
                {selectedAsset.usedIn.length > 0 && (
                  <p className="text-[11px] leading-4 text-amber-800">
                    This media file is referenced by website content. Deletion and moving are blocked to protect live pages.
                  </p>
                )}
                {selectedAsset.source === "website" && (
                  <p className="text-[11px] leading-4 text-brand-muted">
                    This file is deployed with the website and remains in the project public folder. New uploads use the centralized Supabase media bucket.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="px-5 py-14 text-center">
              <span aria-hidden="true" className="material-symbols-outlined text-3xl text-brand-gold">image_search</span>
              <p className="mt-3 text-sm font-semibold text-brand-navy">Select an image</p>
              <p className="mt-1 text-xs text-brand-muted">Media details will appear here.</p>
            </div>
          )}
        </aside>
      </div>

      {selectedIds.length > 0 && (
        <div className="fixed inset-x-4 bottom-4 z-30 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 rounded-sm border border-brand-border bg-white p-3 shadow-xl lg:left-[17rem]">
          <div className="text-xs font-semibold text-brand-navy">
            {selectedIds.length} selected
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              className="inline-flex min-h-9 items-center gap-1 rounded-sm border border-brand-border px-3 text-xs hover:border-brand-gold"
              onClick={() => void copyUrls(selectedAssets)}
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-base">content_copy</span>
              Copy URL
            </button>
            <label className="flex min-h-9 items-center gap-2">
              <span className="sr-only">Move selected media files to folder</span>
              <select
                className="h-9 max-w-40 rounded-sm border border-brand-border px-2 text-xs"
                onChange={(event) => setMoveFolder(event.target.value)}
                value={moveFolder}
              >
                <option value="">Root folder</option>
                {storageFolders.map((folder) => (
                  <option key={folder} value={folder}>{folder}</option>
                ))}
              </select>
            </label>
            <button
              className="min-h-9 rounded-sm border border-brand-border px-3 text-xs hover:border-brand-gold"
              onClick={moveSelected}
              type="button"
            >
              Move to folder
            </button>
            <button
              className="inline-flex min-h-9 items-center gap-1 rounded-sm border border-brand-border px-3 text-xs hover:border-brand-gold"
              onClick={async () => {
                for (const asset of selectedAssets) await downloadAsset(asset);
              }}
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-base">download</span>
              Download
            </button>
            <button
              className="inline-flex min-h-9 items-center gap-1 rounded-sm border border-red-200 px-3 text-xs text-red-700 hover:bg-red-50"
              onClick={deleteSelected}
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-base">delete</span>
              Delete selected
            </button>
            <button
              aria-label="Clear selection"
              className="flex h-9 w-9 items-center justify-center rounded-sm text-brand-muted hover:bg-brand-offwhite"
              onClick={() => setSelectedIds([])}
              type="button"
            >
              <span aria-hidden="true" className="material-symbols-outlined text-base">close</span>
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
