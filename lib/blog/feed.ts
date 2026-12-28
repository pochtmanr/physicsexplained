// The blog as XML for machines: the RSS feed and Google's news sitemap.
// Pure builders; the routes read the posts and call them.

import { SITE } from "@/lib/seo/config";
import { blogPath } from "./paths";
import type { BlogCard, BlogIndexRow } from "./types";

/** Google reads a news sitemap for posts of the last two days only. */
export const NEWS_WINDOW_MS = 48 * 60 * 60 * 1000;
/** Posts in the feed. */
export const FEED_SIZE = 30;

export function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export interface FeedText {
  title: string;
  description: string;
  category: (card: BlogCard) => string;
  author: (card: BlogCard) => string | null;
}

/** RSS 2.0, newest first. Each item carries the post's summary, not its whole text. */
export function buildRssFeed(cards: readonly BlogCard[], locale: string, text: FeedText): string {
  const self = SITE.localizedUrl(blogPath.feed, locale);
  const items = cards.map((card) => {
    const url = SITE.localizedUrl(blogPath.post(card.slug), card.locale);
    const author = text.author(card);
    return [
      "    <item>",
      `      <title>${xmlEscape(card.title)}</title>`,
      `      <link>${xmlEscape(url)}</link>`,
      `      <guid isPermaLink="true">${xmlEscape(url)}</guid>`,
      `      <pubDate>${new Date(card.publishedAt).toUTCString()}</pubDate>`,
      `      <description>${xmlEscape(card.summary)}</description>`,
      `      <category>${xmlEscape(text.category(card))}</category>`,
      ...(author ? [`      <dc:creator>${xmlEscape(author)}</dc:creator>`] : []),
      "    </item>",
    ].join("\n");
  });
  const newest = cards[0]?.publishedAt;
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${xmlEscape(text.title)}</title>`,
    `    <link>${xmlEscape(SITE.localizedUrl("/blog", locale))}</link>`,
    `    <description>${xmlEscape(text.description)}</description>`,
    `    <language>${xmlEscape(locale)}</language>`,
    `    <atom:link href="${xmlEscape(self)}" rel="self" type="application/rss+xml" />`,
    ...(newest ? [`    <lastBuildDate>${new Date(newest).toUTCString()}</lastBuildDate>`] : []),
    ...items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}

/** Google News sitemap: every post published in the last 48 hours, in each language it has. */
export function buildNewsSitemap(index: readonly BlogIndexRow[], now: number): string {
  const recent = index.filter((row) => {
    if (row.category !== "news") return false;
    const age = now - new Date(row.publishedAt).getTime();
    return age >= 0 && age <= NEWS_WINDOW_MS;
  });
  const urls = recent.map((row) =>
    [
      "  <url>",
      `    <loc>${xmlEscape(SITE.localizedUrl(blogPath.post(row.slug), row.locale))}</loc>`,
      "    <news:news>",
      "      <news:publication>",
      `        <news:name>${xmlEscape(SITE.name)}</news:name>`,
      `        <news:language>${xmlEscape(row.locale)}</news:language>`,
      "      </news:publication>",
      `      <news:publication_date>${xmlEscape(new Date(row.publishedAt).toISOString())}</news:publication_date>`,
      `      <news:title>${xmlEscape(row.title)}</news:title>`,
      "    </news:news>",
      "  </url>",
    ].join("\n"),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}
