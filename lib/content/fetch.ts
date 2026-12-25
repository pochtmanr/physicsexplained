import "server-only";
import { cache } from "react";
import { supabase } from "@/lib/supabase";
import type { Block } from "@/lib/content/blocks";
import type { SeedRow } from "@/lib/content/seed-rows";

export type ContentKind = "topic" | "physicist" | "glossary";

export interface ContentEntry {
  kind: ContentKind;
  slug: string;
  locale: string;
  title: string;
  subtitle: string | null;
  blocks: Block[];
  asideBlocks: Block[];
  meta: Record<string, unknown>;
  sourceHash: string | null;
  updatedAt: string | null;
  localeFallback: boolean;
}

async function fetchOne(
  kind: ContentKind,
  slug: string,
  locale: string,
): Promise<Omit<ContentEntry, "localeFallback"> | null> {
  const { data, error } = await supabase
    .from("content_entries")
    .select("*")
    .eq("kind", kind)
    .eq("slug", slug)
    .eq("locale", locale)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const entry = {
    kind: data.kind as ContentKind,
    slug: data.slug,
    locale: data.locale,
    title: data.title,
    subtitle: data.subtitle,
    blocks: (data.blocks ?? []) as Block[],
    asideBlocks: (data.aside_blocks ?? []) as Block[],
    meta: (data.meta ?? {}) as Record<string, unknown>,
    sourceHash: data.source_hash,
    updatedAt: data.updated_at ?? null,
  };

  // Local preview of unpublished articles: `CONTENT_FROM_MDX=1 pnpm dev` reads a
  // topic's MDX from the working tree in place of its published blocks. The
  // conditions stay written out around the import: that is how webpack drops it
  // from production and from the edge routes, which have no file system.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_RUNTIME !== "edge" &&
    process.env.CONTENT_FROM_MDX === "1" &&
    kind === "topic"
  ) {
    const { loadTopicPreview } = await import("./mdx-preview");
    const parsed = await loadTopicPreview(slug, locale);
    if (parsed) {
      return {
        ...entry,
        title: parsed.title,
        subtitle: parsed.subtitle || null,
        blocks: parsed.blocks,
        meta: { ...entry.meta, eyebrow: parsed.eyebrow, aside: parsed.aside },
      };
    }
  }
  return entry;
}

export const getContentEntry = cache(
  async (
    kind: ContentKind,
    slug: string,
    locale: string,
  ): Promise<ContentEntry | null> => {
    const primary = await fetchOne(kind, slug, locale);
    if (primary) return { ...primary, localeFallback: false };

    if (locale !== "en") {
      const fallback = await fetchOne(kind, slug, "en");
      if (fallback) {
        // Local preview of a translation that is written but not published:
        // there is no row for it yet, so take the English row's fields and the
        // translated MDX from the working tree. Same conditions as in fetchOne.
        if (
          process.env.NODE_ENV === "development" &&
          process.env.NEXT_RUNTIME !== "edge" &&
          process.env.CONTENT_FROM_MDX === "1" &&
          kind === "topic"
        ) {
          const { loadTopicPreview } = await import("./mdx-preview");
          const parsed = await loadTopicPreview(slug, locale);
          if (parsed) {
            return {
              ...fallback,
              locale,
              title: parsed.title,
              subtitle: parsed.subtitle || null,
              blocks: parsed.blocks,
              meta: { ...fallback.meta, eyebrow: parsed.eyebrow, aside: parsed.aside },
              localeFallback: false,
            };
          }
        }
        return { ...fallback, localeFallback: true };
      }
    }
    // Local preview of an entry that has never been published: it has no row in
    // any language, so take all of it from the working tree. Same conditions.
    if (
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_RUNTIME !== "edge" &&
      process.env.CONTENT_FROM_MDX === "1"
    ) {
      return unpublishedEntry(kind, slug, locale);
    }
    return null;
  },
);

async function unpublishedEntry(
  kind: ContentKind,
  slug: string,
  locale: string,
): Promise<ContentEntry | null> {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_RUNTIME !== "edge" &&
    process.env.CONTENT_FROM_MDX === "1"
  ) {
    const { loadTopicPreview, loadSeedPreviews } = await import("./mdx-preview");
    for (const from of locale === "en" ? ["en"] : [locale, "en"]) {
      const localeFallback = from !== locale;
      if (kind === "topic") {
        const parsed = await loadTopicPreview(slug, from);
        if (!parsed) continue;
        return {
          kind,
          slug,
          locale: from,
          title: parsed.title,
          subtitle: parsed.subtitle || null,
          blocks: parsed.blocks,
          asideBlocks: parsed.asideBlocks,
          meta: { eyebrow: parsed.eyebrow, aside: parsed.aside },
          sourceHash: null,
          updatedAt: null,
          localeFallback,
        };
      }
      const row = (await loadSeedPreviews(kind, from)).find((r) => r.slug === slug);
      if (row) return { ...seedEntry(row), localeFallback };
    }
  }
  return null;
}

function seedEntry(row: SeedRow): Omit<ContentEntry, "localeFallback"> {
  return {
    kind: row.kind,
    slug: row.slug,
    locale: row.locale,
    title: row.title,
    subtitle: row.subtitle,
    blocks: row.blocks,
    asideBlocks: row.aside_blocks,
    meta: row.meta,
    sourceHash: null,
    updatedAt: null,
  };
}

/** Rows per database call; the API's own ceiling. */
const DB_PAGE = 1000;

async function fetchMany(
  kind: ContentKind,
  locale: string,
  includeBlocks: boolean,
  slugs?: readonly string[],
): Promise<Omit<ContentEntry, "localeFallback">[]> {
  const columns = includeBlocks
    ? "*"
    : "kind, slug, locale, title, subtitle, meta, source_hash, updated_at";
  const read = () => {
    const query = supabase
      .from("content_entries")
      .select(columns)
      .eq("kind", kind)
      .eq("locale", locale);
    return slugs ? query.in("slug", [...slugs]) : query;
  };

  // The API returns at most 1,000 rows a call. One call is enough today, and
  // its order (the table's own) is what the home page previews show, so it is
  // kept. A full page means there may be more: read again in a fixed order, a
  // page at a time.
  const first = await read();
  if (first.error) throw first.error;
  let data: unknown[] = first.data ?? [];
  if (data.length >= DB_PAGE) {
    data = [];
    for (let from = 0; ; from += DB_PAGE) {
      const { data: page, error } = await read().order("slug").range(from, from + DB_PAGE - 1);
      if (error) throw error;
      data.push(...(page ?? []));
      if (!page || page.length < DB_PAGE) break;
    }
  }

  const entries = (data as unknown as Array<Record<string, unknown>>).map((row) => ({
    kind: row.kind as ContentKind,
    slug: row.slug as string,
    locale: row.locale as string,
    title: row.title as string,
    subtitle: (row.subtitle as string | null) ?? null,
    blocks: (includeBlocks ? (row.blocks ?? []) : []) as Block[],
    asideBlocks: (includeBlocks ? (row.aside_blocks ?? []) : []) as Block[],
    meta: (row.meta ?? {}) as Record<string, unknown>,
    sourceHash: (row.source_hash as string | null) ?? null,
    updatedAt: (row.updated_at as string | null) ?? null,
  }));

  // Local preview: lists and link cards also show seed entries not yet published.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_RUNTIME !== "edge" &&
    process.env.CONTENT_FROM_MDX === "1" &&
    kind !== "topic"
  ) {
    const { loadSeedPreviews } = await import("./mdx-preview");
    const known = new Set(entries.map((e) => e.slug));
    for (const row of await loadSeedPreviews(kind, locale)) {
      if (known.has(row.slug) || (slugs && !slugs.includes(row.slug))) continue;
      entries.push(seedEntry(row));
    }
  }
  return entries;
}

/**
 * Fetch all entries of a given kind for a given locale, falling back to the
 * English row for any slug that lacks a translation. Listing pages (index
 * grids) never read block JSON — pass `includeBlocks: false` (the default) to
 * skip those columns and keep RSC payload small.
 */
export const getContentEntriesByKind = cache(
  async (
    kind: ContentKind,
    locale: string,
    includeBlocks = false,
  ): Promise<ContentEntry[]> => {
    if (locale === "en") {
      const primary = await fetchMany(kind, locale, includeBlocks);
      return primary.map((e) => ({ ...e, localeFallback: false }));
    }

    const [primary, english] = await Promise.all([
      fetchMany(kind, locale, includeBlocks),
      fetchMany(kind, "en", includeBlocks),
    ]);
    const primaryBySlug = new Map(primary.map((e) => [e.slug, e]));

    const merged: ContentEntry[] = [];
    for (const enEntry of english) {
      const localized = primaryBySlug.get(enEntry.slug);
      if (localized) {
        merged.push({ ...localized, localeFallback: false });
      } else {
        merged.push({ ...enEntry, localeFallback: true });
      }
    }
    return merged;
  },
);

/**
 * Titles and meta (no blocks) for a few entries, in the order asked for, with
 * the English row standing in for a missing translation.
 */
export async function getContentEntriesBySlug(
  kind: ContentKind,
  slugs: readonly string[],
  locale: string,
): Promise<ContentEntry[]> {
  if (slugs.length === 0) return [];
  const [primary, english] = await Promise.all([
    fetchMany(kind, locale, false, slugs),
    locale === "en" ? [] : fetchMany(kind, "en", false, slugs),
  ]);
  return slugs.flatMap((slug): ContentEntry[] => {
    const own = primary.find((e) => e.slug === slug);
    if (own) return [{ ...own, localeFallback: false }];
    const fallback = english.find((e) => e.slug === slug);
    return fallback ? [{ ...fallback, localeFallback: true }] : [];
  });
}
