// Kept apart from lib/supabase.ts so that content modules bundled into client
// code (glossary, physicists, search) do not pull in supabase-js.

const STORAGE_BUCKET = "images";

/**
 * Build the public URL for a file in the "images" storage bucket.
 * @param path - path within the bucket, e.g. "physicists/isaac-newton.avif"
 */
export function storageUrl(path: string): string {
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/${path}`;
}

/**
 * The address of a figure's picture: a path within the bucket, unless it is
 * already an address (a file under /public, or a full URL).
 */
export function figureImageUrl(src: string): string {
  return src.startsWith("/") || /^https?:\/\//.test(src) ? src : storageUrl(src);
}
