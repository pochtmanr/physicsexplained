import { defaultLocale, type Locale } from "@/i18n/config";
import { isLocale } from "@/lib/present/locale";
import { contentMarkdown } from "@/lib/present/markdown";
import {
  dictionaryIndexMarkdown,
  equationMarkdown,
  equationsIndexMarkdown,
  physicistsIndexMarkdown,
} from "@/lib/present/equation-markdown";
import { hubMarkdown } from "@/lib/seo/hub-markdown";
import { SITE } from "@/lib/seo/config";
import { blogIndexMarkdown, blogPostMarkdown } from "@/lib/blog/markdown";

export const revalidate = 86400;

// Markdown mirrors of content pages, addressable as /{page-path}.md via the
// rewrites in next.config.mjs (advertised in /llms.txt for AI crawlers).
//   /md/{branch}/{topic}     → topic essay
//   /md/dictionary/{slug}    → glossary term
//   /md/physicists/{slug}    → physicist biography
//   /md/equations/{slug}     → one equation
//   /md/equations            → the list of equations
//   /md/dictionary           → the list of dictionary terms
//   /md/physicists           → the list of physicists
//   /md/blog, /md/blog/{slug} → the blog's list and one post (lib/blog/markdown.ts)
//   /md/{branch}, /md/play, /md/play/{slug}, /md/connect
//                            → list and guide pages (lib/seo/hub-markdown.ts)
// A translation is at /md/{locale}/…, i.e. /{locale}/{page-path}.md. English
// has no prefix, like its pages. Equations, lists and guides are English only.
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ path: string[] }> },
): Promise<Response> {
  const { path } = await params;

  // The blog: its list, and a post in English or in a translation.
  if (path.length === 1 && path[0] === "blog") return markdown(await blogIndexMarkdown(), "/blog");
  if (path.length === 2 && path[0] === "blog") {
    const body = await blogPostMarkdown(path[1], defaultLocale);
    return body === null ? notFound() : markdown(body, `/blog/${path[1]}`);
  }
  if (path.length === 3 && path[1] === "blog" && isLocale(path[0]) && path[0] !== defaultLocale) {
    const body = await blogPostMarkdown(path[2], path[0]);
    return body === null ? notFound() : markdown(body, `/blog/${path[2]}`, path[0]);
  }

  const hub = hubMarkdown(path);
  if (hub !== null) return markdown(hub, `/${path.join("/")}`);

  if (path.length === 1) {
    if (path[0] === "equations") return markdown(await equationsIndexMarkdown(), "/equations");
    if (path[0] === "dictionary") return markdown(await dictionaryIndexMarkdown(), "/dictionary");
    if (path[0] === "physicists") return markdown(await physicistsIndexMarkdown(), "/physicists");
    return notFound();
  }
  if (path.length === 2 && path[0] === "equations") {
    const body = await equationMarkdown(path[1]);
    return body === null ? notFound() : markdown(body, `/equations/${path[1]}`);
  }

  const translated = path.length === 3;
  if (translated && (!isLocale(path[0]) || path[0] === defaultLocale)) return notFound();
  const locale: Locale = translated ? (path[0] as Locale) : defaultLocale;
  const pagePath = translated ? path.slice(1) : path;

  // The mirrors of biographies are English only, as before.
  if (translated && pagePath[0] === "physicists") return notFound();
  const body = await contentMarkdown(pagePath, locale);
  return body === null ? notFound() : markdown(body, `/${pagePath.join("/")}`, locale);
}

function notFound(): Response {
  return new Response("Not found", { status: 404 });
}

/**
 * The mirror names the HTML page as its canonical, so a search engine that
 * finds the `.md` address credits the page and does not index a second copy.
 */
function markdown(body: string, pagePath: string, locale: Locale = defaultLocale): Response {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${SITE.localizedUrl(pagePath, locale)}>; rel="canonical"`,
    },
  });
}
