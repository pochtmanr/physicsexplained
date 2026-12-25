import { locales, defaultLocale, type Locale } from "@/i18n/config";
import { termArticleSource } from "@/lib/content/term-articles";

/** True if any `{ en, <locale> }` pair in the article has English but no text in the locale. */
function lacksText(value: unknown, locale: Locale): boolean {
  if (Array.isArray(value)) return value.some((v) => lacksText(v, locale));
  if (value === null || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  if (typeof record.en === "string" && record.en !== "") {
    const text = record[locale];
    if (typeof text !== "string" || text.trim() === "") return true;
  }
  return Object.values(record).some((v) => lacksText(v, locale));
}

/**
 * The languages a dictionary term's full article is written in, English
 * first. A term counts as translated into each of them (robots, hreflang,
 * sitemap) whether or not its database row in that language exists yet.
 * Empty when the term has no article.
 */
export function termArticleLocales(slug: string): Locale[] {
  const article = termArticleSource(slug);
  if (!article) return [];
  return locales.filter((l) => l === defaultLocale || !lacksText(article, l));
}

export function termArticleHasLocale(slug: string, locale: string): boolean {
  return (termArticleLocales(slug) as string[]).includes(locale);
}
