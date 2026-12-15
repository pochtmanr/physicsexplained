import { defaultLocale, type Locale } from "@/i18n/config";
import { isLocale } from "@/lib/present/locale";
import { contentMarkdown } from "@/lib/present/markdown";

export const revalidate = 86400;

// Markdown mirrors of content pages, addressable as /{page-path}.md via the
// rewrites in next.config.mjs (advertised in /llms.txt for AI crawlers).
//   /md/{branch}/{topic}     → topic essay
//   /md/dictionary/{slug}    → glossary term
//   /md/physicists/{slug}    → physicist biography
// A translation is at /md/{locale}/…, i.e. /{locale}/{page-path}.md. English
// has no prefix, like its pages.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await params;
  const translated = path.length === 3;
  if (translated && (!isLocale(path[0]) || path[0] === defaultLocale)) {
    return new Response("Not found", { status: 404 });
  }
  const locale: Locale = translated ? (path[0] as Locale) : defaultLocale;

  const markdown = await contentMarkdown(translated ? path.slice(1) : path, locale);
  if (markdown === null) return new Response("Not found", { status: 404 });

  return new Response(markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
