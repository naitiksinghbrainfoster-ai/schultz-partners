export const WEBSITE_MEDIA_BUCKET = "website-media";
export const LEGACY_MEDIA_BUCKET = "site-media";
export const MEDIA_BUCKETS = [
  WEBSITE_MEDIA_BUCKET,
  LEGACY_MEDIA_BUCKET,
] as const;

export type MediaBucket = (typeof MEDIA_BUCKETS)[number];

export function isMediaBucket(value: string): value is MediaBucket {
  return MEDIA_BUCKETS.some((bucket) => bucket === value);
}
