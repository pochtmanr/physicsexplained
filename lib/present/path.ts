import type { ContentKind } from "@/lib/content/fetch";

export interface ContentPath {
  kind: ContentKind;
  /** The slug stored for the entry: "branch/topic" for a topic. */
  slug: string;
  /** The page's path on the site, without a locale. */
  pagePath: string;
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Which content entry a two-part path names. Shared by the Markdown mirror,
 * class mode, the handout and the MCP server.
 *   {branch}/{topic}     → topic essay
 *   dictionary/{slug}    → glossary term
 *   physicists/{slug}    → physicist biography
 */
export function resolveContentPath(path: readonly string[]): ContentPath | null {
  if (path.length !== 2) return null;
  const [head, tail] = path;
  if (!SLUG.test(head) || !SLUG.test(tail)) return null;
  if (head === "dictionary") {
    return { kind: "glossary", slug: tail, pagePath: `/dictionary/${tail}` };
  }
  if (head === "physicists") {
    return { kind: "physicist", slug: tail, pagePath: `/physicists/${tail}` };
  }
  return { kind: "topic", slug: `${head}/${tail}`, pagePath: `/${head}/${tail}` };
}
