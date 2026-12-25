export const MAX_DESCRIPTION_LENGTH = 155;
/** A subtitle is cut only when it would be cut in the results anyway. */
export const MAX_AUTO_DESCRIPTION_LENGTH = 160;

interface DescriptionEntry {
  subtitle: string | null;
  blocks: Array<{ type: string; inlines?: unknown[] }>;
  meta?: { seoDescription?: unknown };
}

function stripMarkdown(s: string): string {
  return s
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/_(.+?)_/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(/\$\$(.+?)\$\$/g, "")
    .replace(/\$(.+?)\$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function truncateDescription(
  s: string,
  max: number = MAX_DESCRIPTION_LENGTH,
): string {
  if (s.length <= max) return s;
  const sliced = s.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  const cutAt = lastSpace > max * 0.6 ? lastSpace : max - 1;
  return `${sliced.slice(0, cutAt).trimEnd()}…`;
}

export function extractDescription(entry: DescriptionEntry): string {
  const override = entry.meta?.seoDescription;
  if (typeof override === "string" && override.trim().length > 0) {
    return override.trim();
  }
  if (entry.subtitle && entry.subtitle.trim().length > 0) {
    // Some one-line definitions run to 300 characters; search engines cut at
    // about 160 wherever the limit falls, so cut at a word instead.
    return truncateDescription(entry.subtitle.trim(), MAX_AUTO_DESCRIPTION_LENGTH);
  }
  for (const block of entry.blocks) {
    if (block.type !== "paragraph") continue;
    const first = block.inlines?.[0];
    if (typeof first !== "string") continue;
    const cleaned = stripMarkdown(first);
    if (cleaned.length === 0) continue;
    return truncateDescription(cleaned);
  }
  return "";
}
