import "server-only";
import { cache } from "react";
import { defaultLocale, locales } from "@/i18n/config";
import { supabase } from "@/lib/supabase";
import { CARD_COLUMNS, INDEX_COLUMNS, POST_COLUMNS, toCard, toIndexRow, toPost, type Row } from "./rows";
import { BLOG_LIST_LIMIT, type BlogCard, type BlogCategory, type BlogIndexRow, type BlogPost } from "./types";

// Reads of published posts, as any visitor (row level security hides drafts).
//
// English is written first, so every list is a list of English rows; where a
// post has a row in the reader's language that row is shown in its place. A
// card's `locale` says which one it is, and so which address it links to.
//
// A failed read is logged and answered with nothing: the blog shows as empty
// and the rest of the site (the sitemap, the home page) is not taken down.

/** Rows per database call; the API's own ceiling. */
const DB_PAGE = 1000;

function failed(what: string, error: unknown): void {
  console.error(`[blog] ${what}:`, error);
}

/** Every published post in every language, newest first. For sitemaps, feeds and counts. */
export const getBlogIndex = cache(async (): Promise<BlogIndexRow[]> => {
  const out: BlogIndexRow[] = [];
  try {
    for (let from = 0; ; from += DB_PAGE) {
      const { data, error } = await supabase
        .from("blog_posts")
        .select(INDEX_COLUMNS)
        .eq("status", "published")
        .in("locale", [...locales])
        .order("published_at", { ascending: false })
        .order("id")
        .order("locale")
        .range(from, from + DB_PAGE - 1);
      if (error) throw error;
      const rows = (data ?? []) as unknown as Row[];
      out.push(...rows.flatMap((row) => toIndexRow(row) ?? []));
      if (rows.length < DB_PAGE) break;
    }
  } catch (error) {
    failed("index", error);
    return [];
  }
  return out;
});

/** The languages each post is published in, by post id. */
export const getBlogLocales = cache(async (): Promise<Map<string, Set<string>>> => {
  const map = new Map<string, Set<string>>();
  for (const row of await getBlogIndex()) {
    if (!map.has(row.id)) map.set(row.id, new Set());
    map.get(row.id)!.add(row.locale);
  }
  return map;
});

/** `cards` with each post's row in `locale` put in place of its English row, where there is one. */
async function inLocale(cards: BlogCard[], locale: string): Promise<BlogCard[]> {
  if (locale === defaultLocale || cards.length === 0) return cards;
  const { data, error } = await supabase
    .from("blog_posts")
    .select(CARD_COLUMNS)
    .eq("status", "published")
    .eq("locale", locale)
    .in("id", cards.map((c) => c.id));
  if (error) throw error;
  const translated = new Map(
    ((data ?? []) as unknown as Row[]).flatMap((row) => {
      const card = toCard(row);
      return card ? [[card.id, card] as const] : [];
    }),
  );
  return cards.map((card) => translated.get(card.id) ?? card);
}

export interface PostFilter {
  category?: BlogCategory;
  branch?: string;
  tag?: string;
  author?: string;
}

export interface PostList {
  cards: BlogCard[];
  /** How many posts match, on every page together. */
  total: number;
}

/** Published posts, newest first. */
export async function listPosts(
  locale: string,
  { filter = {}, limit = BLOG_LIST_LIMIT, offset = 0 }: { filter?: PostFilter; limit?: number; offset?: number } = {},
): Promise<PostList> {
  try {
    let query = supabase
      .from("blog_posts")
      .select(CARD_COLUMNS, { count: "exact" })
      .eq("status", "published")
      .eq("locale", defaultLocale);
    if (filter.category) query = query.eq("category", filter.category);
    if (filter.branch) query = query.eq("branch", filter.branch);
    if (filter.author) query = query.eq("author", filter.author);
    if (filter.tag) query = query.contains("tags", [filter.tag]);
    const { data, error, count } = await query
      .order("published_at", { ascending: false })
      .order("id")
      .range(offset, offset + limit - 1);
    if (error) throw error;
    const cards = ((data ?? []) as unknown as Row[]).flatMap((row) => toCard(row) ?? []);
    return { cards: await inLocale(cards, locale), total: count ?? cards.length };
  } catch (error) {
    failed("list", error);
    return { cards: [], total: 0 };
  }
}

/** The post the owner pinned as the lead story, if any. */
export async function getPinnedPost(locale: string): Promise<BlogCard | null> {
  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select(CARD_COLUMNS)
      .eq("status", "published")
      .eq("locale", defaultLocale)
      .eq("pinned", true)
      .order("published_at", { ascending: false })
      .limit(1);
    if (error) throw error;
    const cards = ((data ?? []) as unknown as Row[]).flatMap((row) => toCard(row) ?? []);
    return (await inLocale(cards, locale))[0] ?? null;
  } catch (error) {
    failed("pinned", error);
    return null;
  }
}

/** Published posts by id, in the order of `ids`. */
export async function getPostsById(ids: readonly string[], locale: string): Promise<BlogCard[]> {
  if (ids.length === 0) return [];
  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select(CARD_COLUMNS)
      .eq("status", "published")
      .eq("locale", defaultLocale)
      .in("id", [...ids]);
    if (error) throw error;
    const cards = await inLocale(((data ?? []) as unknown as Row[]).flatMap((row) => toCard(row) ?? []), locale);
    const byId = new Map(cards.map((card) => [card.id, card]));
    return ids.flatMap((id) => byId.get(id) ?? []);
  } catch (error) {
    failed("by id", error);
    return [];
  }
}

export interface PostPage {
  post: BlogPost;
  /** The languages the post is published in. */
  locales: Set<string>;
}

/**
 * One published post in one language, or null. A post that is not written in
 * `locale` has no page there: its English page is the only one.
 */
export const getPost = cache(async (slug: string, locale: string): Promise<PostPage | null> => {
  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select(POST_COLUMNS)
      .eq("status", "published")
      .eq("slug", slug)
      .eq("locale", locale)
      .maybeSingle();
    if (error) throw error;
    const post = data ? toPost(data as unknown as Row) : null;
    if (!post) return null;
    const { data: others, error: othersError } = await supabase
      .from("blog_posts")
      .select("locale")
      .eq("status", "published")
      .eq("id", post.id);
    if (othersError) throw othersError;
    return { post, locales: new Set([locale, ...(others ?? []).map((row) => String(row.locale))]) };
  } catch (error) {
    failed(`post ${slug}`, error);
    return null;
  }
});

/** Where a post that used to be at `slug` is now, or null. */
export async function getRedirectSlug(slug: string): Promise<string | null> {
  try {
    const { data, error } = await supabase
      .from("blog_redirects")
      .select("post_id")
      .eq("old_slug", slug)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    const { data: post, error: postError } = await supabase
      .from("blog_posts")
      .select("slug")
      .eq("status", "published")
      .eq("locale", defaultLocale)
      .eq("id", data.post_id)
      .maybeSingle();
    if (postError) throw postError;
    return post && post.slug !== slug ? String(post.slug) : null;
  } catch (error) {
    failed(`redirect ${slug}`, error);
    return null;
  }
}
