import "server-only";
import { getTranslations } from "next-intl/server";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getContentEntry } from "@/lib/content/fetch";
import { entryToMarkdown } from "@/lib/content/markdown";
import { physicistMarkdown } from "@/lib/content/physicist-markdown";
import { termArticleMarkdown } from "@/lib/content/term-article-markdown";
import { getTermArticle } from "@/lib/content/term-articles";
import { isPublished } from "@/lib/seo/published";
import { SITE } from "@/lib/seo/config";
import { resolveContentPath } from "./path";

/**
 * A content page as a Markdown document, or null when the path names nothing
 * published. Serves the `.md` mirrors and the MCP server.
 *   {branch}/{topic}  ·  dictionary/{slug}  ·  physicists/{slug}
 * A physicist's works and formulas are written out in English only, so a
 * translated physicist is null.
 */
export async function contentMarkdown(
  path: readonly string[],
  locale: Locale = defaultLocale,
): Promise<string | null> {
  const translated = locale !== defaultLocale;
  const target = resolveContentPath(path);
  if (!target || !isPublished(target.kind, target.slug)) return null;
  if (translated && target.kind === "physicist") return null;

  const entry = await getContentEntry(target.kind, target.slug, locale);
  if (!entry) return null;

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
    url: SITE.localizedUrl(target.pagePath, locale),
    sections:
      articleSections ??
      (target.kind === "physicist" ? physicistMarkdown(target.slug, entry.meta, SITE.baseUrl) : []),
  });
}
