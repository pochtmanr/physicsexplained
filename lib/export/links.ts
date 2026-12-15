import { defaultLocale, type Locale } from "@/i18n/config";
import { keyFromPathname, parseKey } from "@/lib/saved/keys";
import { lessonPromptWithLink } from "./prompts";

export interface ExportLinks {
  /** Class mode, without the locale (for the locale-aware Link). */
  present: string;
  /** The printable sheet, without the locale. */
  handout: string;
  /** The Markdown copy in the reader's language, from the site root. */
  markdown: string;
  /** A file name for the downloaded Markdown. */
  filename: string;
}

/**
 * The export addresses of the page at `pathname` (without its locale), or
 * null when the page has none: only topics and dictionary terms do.
 */
export function exportLinks(pathname: string, locale: Locale): ExportLinks | null {
  const key = keyFromPathname(pathname);
  const parsed = key ? parseKey(key) : null;
  if (!parsed || (parsed.kind !== "topic" && parsed.kind !== "dictionary")) return null;
  const path = parsed.kind === "topic" ? `/${parsed.id}` : `/dictionary/${parsed.id}`;
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return {
    present: `/present${path}`,
    handout: `/handout${path}`,
    markdown: `${prefix}${path}.md`,
    filename: `${parsed.id.split("/").pop()}.md`,
  };
}

/** Assistants that take a first message in their address. */
export function assistantLinks(locale: Locale, markdownUrl: string): { claude: string; chatgpt: string } {
  const q = encodeURIComponent(lessonPromptWithLink(locale, markdownUrl));
  return {
    claude: `https://claude.ai/new?q=${q}`,
    chatgpt: `https://chatgpt.com/?q=${q}`,
  };
}
