import type { MetadataRoute } from "next";
import { BRANCHES } from "@/lib/content/branches";
import { supabase } from "@/lib/supabase";
import { locales, defaultLocale } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { isPublished } from "@/lib/seo/published";
import { EQUATIONS } from "@/lib/content/equations";
import { PLAYGROUND_SLUGS } from "@/app/[locale]/play/_components/playground-meta";
import { PROBLEMS, problemPath } from "@/lib/content/problems";
import { buildAlternates } from "@/lib/seo/alternates";
import { termArticleLocales } from "@/lib/seo/term-locales";
import { termArticleSlugs } from "@/lib/content/term-articles";
import { getBlogIndex } from "@/lib/blog/queries";
import { blogPath } from "@/lib/blog/paths";
import { countBy } from "@/lib/blog/related";
import { BLOG_AUTHORS } from "@/lib/blog/authors";
import { BLOG_PAGE_SIZE, BLOG_TAG_INDEX_MIN } from "@/lib/blog/types";

type ChangeFreq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

interface RealEntry {
  kind: "topic" | "glossary" | "physicist";
  slug: string;
  locale: string;
  updated_at: string | null;
}

function pathFor(kind: RealEntry["kind"], slug: string): string {
  if (kind === "topic") return `/${slug}`;
  if (kind === "glossary") return `/dictionary/${slug}`;
  return `/physicists/${slug}`;
}

function entry(
  path: string,
  locale: string,
  realLocaleSet: Iterable<string>,
  lastModified: string,
  changeFrequency: ChangeFreq,
  priority: number,
): MetadataRoute.Sitemap[number] {
  // Same self-referencing hreflang set (plus x-default) the page itself emits.
  const { canonical, languages } = buildAlternates(path, locale, realLocaleSet);
  return {
    url: canonical,
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages },
  };
}

// The DB is the source of truth for content dates; static pages only change
// with a release, so they carry the date of the last one rather than "now"
// (a lastmod that moves on every build teaches crawlers to ignore it).
const STATIC_LAST_MODIFIED = "2026-12-26T00:00:00.000Z";
const EN_ONLY: readonly string[] = [defaultLocale];
/** Rows per database call; the API's own ceiling. */
const DB_PAGE = 1000;

// Re-read the database hourly so newly published content shows up without a
// rebuild.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date().toISOString();

  // [path, changefreq, priority, locales the page is really translated into]
  type StaticPath = [string, ChangeFreq, number, readonly string[]];
  const staticPaths: StaticPath[] = [
    ["/", "weekly", 1.0, locales],
    ["/about", "monthly", 0.6, locales],
    ["/app", "monthly", 0.7, locales],
    ["/teach", "monthly", 0.6, locales],
    ["/connect", "monthly", 0.6, locales],
    ["/support", "monthly", 0.5, locales],
    ["/physicists", "monthly", 0.7, locales],
    ["/dictionary", "monthly", 0.7, locales],
    ["/branches", "monthly", 0.8, locales],
    ["/equations", "monthly", 0.7, EN_ONLY],
    ["/train", "monthly", 0.7, locales],
    ["/library", "monthly", 0.6, locales],
    ["/play", "weekly", 0.8, locales],
    ...EQUATIONS.map((e): StaticPath => [
      `/equations/${e.slug}`,
      "monthly",
      0.6,
      EN_ONLY,
    ]),
    ...PLAYGROUND_SLUGS.map((slug): StaticPath => [
      `/play/${slug}`,
      "monthly",
      0.8,
      locales,
    ]),
    ...PROBLEMS.filter((p) => p.primaryTopicSlug).map((p): StaticPath => [
      problemPath(p),
      "monthly",
      0.4,
      EN_ONLY,
    ]),
    ["/privacy", "yearly", 0.3, locales],
    ["/terms", "yearly", 0.3, locales],
    ["/cookies", "yearly", 0.3, locales],
    ...BRANCHES.filter((b) => b.status === "live").map((b): StaticPath => [
      `/${b.slug}`,
      "monthly",
      0.8,
      locales,
    ]),
  ];
  const staticPages: MetadataRoute.Sitemap = staticPaths.flatMap(
    ([p, freq, prio, real]) =>
      real.map((l) => entry(p, l, real, STATIC_LAST_MODIFIED, freq, prio)),
  );

  // Pull all real rows for all locales, a page at a time: the API returns at
  // most 1,000 rows a call, and one unpaged call silently dropped the rest.
  const data: RealEntry[] = [];
  for (let from = 0; ; from += DB_PAGE) {
    const { data: page, error } = await supabase
      .from("content_entries")
      .select("kind, slug, locale, updated_at")
      .in("kind", ["topic", "glossary", "physicist"])
      .order("kind")
      .order("slug")
      .order("locale")
      .range(from, from + DB_PAGE - 1);
    if (error) throw error;
    data.push(...((page ?? []) as RealEntry[]));
    if (!page || page.length < DB_PAGE) break;
  }

  // Drop rows whose registry entry isn't live — the DB can hold drafts ahead
  // of launch — and rows in locales the site does not route (they would 404).
  const routed = new Set<string>(locales);
  const rows: RealEntry[] = data.filter(
    (r) => routed.has(r.locale) && isPublished(r.kind, r.slug),
  );

  // A dictionary term whose full article is written in a language is
  // translated there even before its row in that language is published; the
  // page takes its date from the English row.
  const have = new Set(rows.map((r) => `${r.kind}::${r.slug}::${r.locale}`));
  for (const slug of termArticleSlugs()) {
    const english = rows.find((r) => r.kind === "glossary" && r.slug === slug && r.locale === defaultLocale);
    if (!english) continue;
    for (const locale of termArticleLocales(slug)) {
      if (!routed.has(locale) || have.has(`glossary::${slug}::${locale}`)) continue;
      rows.push({ ...english, locale });
    }
  }

  // Group locales per (kind, slug) so we can emit hreflang alternates correctly.
  const realLocalesBySlug = new Map<string, Set<string>>();
  for (const r of rows) {
    const key = `${r.kind}::${r.slug}`;
    if (!realLocalesBySlug.has(key)) realLocalesBySlug.set(key, new Set());
    realLocalesBySlug.get(key)!.add(r.locale);
  }

  const dynamicPages: MetadataRoute.Sitemap = rows.map((r) => {
    const key = `${r.kind}::${r.slug}`;
    const realSet = realLocalesBySlug.get(key) ?? new Set([r.locale]);
    const path = pathFor(r.kind, r.slug);
    const priority = r.kind === "topic" ? 0.9 : r.kind === "physicist" ? 0.6 : 0.5;
    return entry(path, r.locale, realSet, r.updated_at ?? now, "monthly", priority);
  });

  return [...staticPages, ...dynamicPages, ...(await blogPages(now))];
}

/**
 * The blog: every post in each language it is published in, and the lists
 * that hold at least one post. A list takes the date of its newest post.
 */
async function blogPages(now: string): Promise<MetadataRoute.Sitemap> {
  const index = await getBlogIndex();
  const english = index.filter((row) => row.locale === defaultLocale);
  if (english.length === 0) return [];

  const localesById = new Map<string, Set<string>>();
  for (const row of index) {
    if (!localesById.has(row.id)) localesById.set(row.id, new Set());
    localesById.get(row.id)!.add(row.locale);
  }
  const posts = index.map((row) =>
    entry(blogPath.post(row.slug), row.locale, localesById.get(row.id)!, row.updatedAt, "weekly", 0.7),
  );

  const newest = (rows: typeof english) =>
    rows.reduce((latest, row) => (row.updatedAt > latest ? row.updatedAt : latest), rows[0]?.updatedAt ?? now);
  const pages = Math.ceil(english.length / BLOG_PAGE_SIZE);
  const lists: [string, string][] = [
    [blogPath.page(1), newest(english)],
    ...Array.from({ length: Math.max(0, pages - 1) }, (_, i): [string, string] => [blogPath.page(i + 2), newest(english)]),
    ...countBy(index, "category").map(({ value }): [string, string] => [
      blogPath.category(value),
      newest(english.filter((row) => row.category === value)),
    ]),
    ...countBy(index, "branch")
      .filter(({ value }) => BRANCHES.some((b) => b.slug === value && b.status === "live"))
      .map(({ value }): [string, string] => [blogPath.branch(value), newest(english.filter((row) => row.branch === value))]),
    // A tag's page is kept out of search until the tag has enough posts.
    ...countBy(index, "tags")
      .filter(({ count }) => count >= BLOG_TAG_INDEX_MIN)
      .map(({ value }): [string, string] => [blogPath.tag(value), newest(english.filter((row) => row.tags.includes(value)))]),
    ...countBy(index, "author")
      .filter(({ value }) => BLOG_AUTHORS.some((a) => a.slug === value))
      .map(({ value }): [string, string] => [blogPath.author(value), newest(english.filter((row) => row.author === value))]),
  ];
  return [
    ...lists.flatMap(([path, lastModified]) =>
      locales.map((l) => entry(path, l, locales, lastModified, "daily", path === blogPath.page(1) ? 0.8 : 0.5)),
    ),
    ...posts,
  ];
}
