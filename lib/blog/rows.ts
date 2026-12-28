// Database rows of blog_posts turned into the shapes the site uses. Values
// that are not what they should be are dropped here, so a page never has to
// doubt what it is given.

import { isBlock, type Block } from "@/lib/content/blocks";
import {
  isBlogCategory,
  type BlogCard,
  type BlogCover,
  type BlogIndexRow,
  type BlogPost,
  type BlogRelated,
  type BlogSource,
} from "./types";

export const INDEX_COLUMNS = "id, locale, slug, title, category, branch, tags, author, published_at, updated_at";
export const CARD_COLUMNS = `${INDEX_COLUMNS}, summary, cover, pinned, word_count`;
export const POST_COLUMNS = `${CARD_COLUMNS}, seo_title, seo_description, blocks, sources, related, correction`;

export type Row = Record<string, unknown>;

const text = (value: unknown): string => (typeof value === "string" ? value : "");
const textOrNull = (value: unknown): string | null => (typeof value === "string" && value ? value : null);
const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];

export function parseCover(value: unknown): BlogCover | null {
  if (typeof value !== "object" || value === null) return null;
  const v = value as Record<string, unknown>;
  if (typeof v.src !== "string" || !v.src) return null;
  const width = Number(v.width);
  const height = Number(v.height);
  if (!(width > 0) || !(height > 0)) return null;
  return {
    src: v.src,
    alt: text(v.alt),
    ...(typeof v.credit === "string" && v.credit ? { credit: v.credit } : {}),
    width,
    height,
  };
}

export function parseSources(value: unknown): BlogSource[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item): BlogSource[] => {
    if (typeof item !== "object" || item === null) return [];
    const v = item as Record<string, unknown>;
    if (typeof v.title !== "string" || typeof v.url !== "string" || !/^https?:\/\//.test(v.url)) return [];
    return [{ title: v.title, url: v.url, ...(typeof v.publisher === "string" && v.publisher ? { publisher: v.publisher } : {}) }];
  });
}

export function parseRelated(value: unknown): BlogRelated {
  const v = (typeof value === "object" && value !== null ? value : {}) as Record<string, unknown>;
  return {
    topics: strings(v.topics),
    terms: strings(v.terms),
    physicists: strings(v.physicists),
    playgrounds: strings(v.playgrounds),
  };
}

export function toIndexRow(row: Row): BlogIndexRow | null {
  const category = text(row.category);
  const publishedAt = text(row.published_at);
  if (!isBlogCategory(category) || !publishedAt || !text(row.id) || !text(row.slug)) return null;
  return {
    id: text(row.id),
    locale: text(row.locale),
    slug: text(row.slug),
    title: text(row.title),
    category,
    branch: textOrNull(row.branch),
    tags: strings(row.tags),
    author: text(row.author),
    publishedAt,
    updatedAt: text(row.updated_at) || publishedAt,
  };
}

export function toCard(row: Row): BlogCard | null {
  const index = toIndexRow(row);
  if (!index) return null;
  return {
    ...index,
    summary: text(row.summary),
    cover: parseCover(row.cover),
    pinned: row.pinned === true,
    wordCount: Number(row.word_count) || 0,
  };
}

export function toPost(row: Row): BlogPost | null {
  const card = toCard(row);
  if (!card) return null;
  return {
    ...card,
    seoTitle: textOrNull(row.seo_title),
    seoDescription: textOrNull(row.seo_description),
    blocks: Array.isArray(row.blocks) ? (row.blocks.filter(isBlock) as Block[]) : [],
    sources: parseSources(row.sources),
    related: parseRelated(row.related),
    correction: textOrNull(row.correction),
  };
}
