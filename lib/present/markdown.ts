import "server-only";
import { getTranslations } from "next-intl/server";
import { defaultLocale, type Locale } from "@/i18n/config";
import type { Block } from "@/lib/content/blocks";
import { getContentEntry } from "@/lib/content/fetch";
import { entryToMarkdown } from "@/lib/content/markdown";
import { physicistMarkdown } from "@/lib/content/physicist-markdown";
import { termArticleMarkdown } from "@/lib/content/term-article-markdown";
import { getTermArticle } from "@/lib/content/term-articles";
import { isPublished } from "@/lib/seo/published";
import { SITE } from "@/lib/seo/config";
import { resolveContentPath } from "./path";

export interface ContentMarkdownOptions {
  /** Changes an entry's title and blocks before they are printed, e.g. for reading away from the page. */
  prepare?: (
    entry: { title: string; subtitle: string | null; blocks: Block[] },
    path: string,
    locale: Locale,
  ) => { title: string; subtitle: string | null; blocks: Block[] };
}

/**
 * A content page as a Markdown document, or null when the path names nothing
 * published. Serves the `.md` mirrors and the MCP server.
 *   {branch}/{topic}  ·  dictionary/{slug}  ·  physicists/{slug}
 * A physicist with no biography in the locale asked for comes back in
 * English, at the English address.
 */
export async function contentMarkdown(
  path: readonly string[],
  locale: Locale = defaultLocale,
  options: ContentMarkdownOptions = {},
): Promise<string | null> {
  const translated = locale !== defaultLocale;
  const target = resolveContentPath(path);
  if (!target || !isPublished(target.kind, target.slug)) return null;

  const stored = await getContentEntry(target.kind, target.slug, locale);
  if (!stored) return null;
  const entry = options.prepare ? { ...stored, ...options.prepare(stored, target.pagePath.slice(1), locale) } : stored;
  const figureLabel = locale === "he" ? "איור אינטראקטיבי" : undefined;

  if (target.kind === "physicist") {
    if (translated && entry.localeFallback) return contentMarkdown(path, defaultLocale, options);
    let sections: string[];
    if (translated) {
      const t = await getTranslations({ locale, namespace: "common.pages.physicists" });
      sections = physicistMarkdown(target.slug, entry.meta, SITE.baseUrl, locale, {
        pictures: t("sectionPictures"),
        formulas: t("sectionFormulas"),
        contributions: t("sectionContributions"),
        majorWorks: t("sectionMajorWorks"),
        elsewhere: t("sectionElsewhere"),
      });
    } else {
      sections = physicistMarkdown(target.slug, entry.meta, SITE.baseUrl);
    }
    return entryToMarkdown(entry, {
      baseUrl: SITE.baseUrl,
      figureLabel,
      url: SITE.localizedUrl(target.pagePath, locale),
      sections,
    });
  }

  // A full article takes the place of the term's stored text, as on the page.
  const article = target.kind === "glossary" ? getTermArticle(target.slug) : undefined;

  let articleSections: string[] | undefined;
  if (article && translated) {
    const [t, tPeople] = await Promise.all([
      getTranslations({ locale, namespace: "common.pages.dictionary" }),
      getTranslations({ locale, namespace: "common.pages.physicists" }),
    ]);
    articleSections = termArticleMarkdown(article, { baseUrl: SITE.baseUrl }, locale, {
      definition: t("sectionDefinition"),
      formulas: t("sectionFormulas"),
      timeline: t("sectionTimeline"),
      questions: t("sectionQuestions"),
      elsewhere: tPeople("sectionElsewhere"),
    });
  } else if (article) {
    articleSections = termArticleMarkdown(article, { baseUrl: SITE.baseUrl });
  }

  return entryToMarkdown(article ? { ...entry, blocks: [] } : entry, {
    baseUrl: SITE.baseUrl,
    figureLabel,
    url: SITE.localizedUrl(target.pagePath, locale),
    sections: articleSections ?? [],
  });
}
