import { EMBED_SEGMENT, isEmbedPath } from "@/lib/embed/paths";

/** Query parameters that belong to the frame, not to the playground's state. */
const FRAME_ONLY_PARAMS = ["theme"];

/**
 * The address to share for the page at `href`. On a frame-only page
 * (`/embed/play/<slug>`, `/he/embed/play/<slug>`) it is the page a visitor can
 * open, `/play/<slug>/run`, with the same locale and the same playground state in
 * the query. Anywhere else it is `href` unchanged.
 */
export function shareUrl(href: string): string {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return href;
  }
  if (!isEmbedPath(url.pathname)) return href;

  const segments = url.pathname.split("/");
  // isEmbedPath has found it: the first segment, or the one after the locale.
  segments.splice(segments.indexOf(EMBED_SEGMENT), 1);
  url.pathname = `${segments.join("/").replace(/\/$/, "")}/run`;
  for (const name of FRAME_ONLY_PARAMS) url.searchParams.delete(name);
  return url.toString();
}
