import { getContentEntry, type ContentKind } from "@/lib/content/fetch";
import { entryToMarkdown } from "@/lib/content/markdown";
import { physicistMarkdown } from "@/lib/content/physicist-markdown";
import { termArticleMarkdown } from "@/lib/content/term-article-markdown";
import { getTermArticle } from "@/lib/content/term-articles";
import { isPublished } from "@/lib/seo/published";
import { SITE } from "@/lib/seo/config";

export const revalidate = 86400;

// Markdown mirrors of content pages, addressable as /{page-path}.md via the
// rewrite in next.config.mjs (advertised in /llms.txt for AI crawlers).
//   /md/{branch}/{topic}     → topic essay
//   /md/dictionary/{slug}    → glossary term
//   /md/physicists/{slug}    → physicist biography
function resolve(path: string[]): { kind: ContentKind; slug: string; pagePath: string } | null {
  if (path.length !== 2) return null;
  const [head, tail] = path;
  if (head === "dictionary") {
    return { kind: "glossary", slug: tail, pagePath: `/dictionary/${tail}` };
  }
  if (head === "physicists") {
    return { kind: "physicist", slug: tail, pagePath: `/physicists/${tail}` };
  }
  return { kind: "topic", slug: `${head}/${tail}`, pagePath: `/${head}/${tail}` };
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await params;
  const target = resolve(path);
  if (!target || !isPublished(target.kind, target.slug)) {
    return new Response("Not found", { status: 404 });
  }

  const entry = await getContentEntry(target.kind, target.slug, "en");
  if (!entry) return new Response("Not found", { status: 404 });

  // A full article takes the place of the term's stored text, as on the page.
  const article = target.kind === "glossary" ? getTermArticle(target.slug) : undefined;

  const markdown = entryToMarkdown(article ? { ...entry, blocks: [] } : entry, {
    baseUrl: SITE.baseUrl,
    url: SITE.buildUrl(target.pagePath),
    sections: article
      ? termArticleMarkdown(article, { baseUrl: SITE.baseUrl })
      : target.kind === "physicist"
        ? physicistMarkdown(target.slug, entry.meta, SITE.baseUrl)
        : [],
  });

  return new Response(markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
