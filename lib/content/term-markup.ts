import type { Inline } from "./blocks";

const TOKEN =
  /\$([^$]+)\$|\[\[(term|person):([a-z0-9-]+)\|([^\]]+)\]\]|\[\[(\/[^|\]]+)\|([^\]]+)\]\]|\*\*(.+?)\*\*|\*(.+?)\*/g;

/** Turn the light markup of a dictionary article into inline nodes. */
export function parseInlines(text: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    if (match.index > last) out.push(text.slice(last, match.index));
    last = match.index + match[0].length;
    const [, tex, kind, slug, label, href, hrefLabel, strong, em] = match;
    if (tex !== undefined) out.push({ kind: "formula", tex });
    else if (kind === "term") out.push({ kind: "term", slug, text: label });
    else if (kind === "person") out.push({ kind: "physicist", slug, text: label });
    else if (href !== undefined) out.push({ kind: "link", href, text: hrefLabel });
    else if (strong !== undefined) out.push({ kind: "strong", inlines: parseInlines(strong) });
    else out.push({ kind: "em", inlines: parseInlines(em) });
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
