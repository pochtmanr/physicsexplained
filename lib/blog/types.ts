// The blog's shapes, shared by the pages, the feeds and the Business OS
// endpoints. Rows are in supabase/migrations/0036_blog.sql.

import type { Block } from "@/lib/content/blocks";

export const BLOG_CATEGORIES = ["news", "explained", "history", "study", "updates"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export function isBlogCategory(value: string): value is BlogCategory {
  return (BLOG_CATEGORIES as readonly string[]).includes(value);
}

/** Posts on one page of the main list, and the most a category, branch, tag or author page shows. */
export const BLOG_PAGE_SIZE = 12;
export const BLOG_LIST_LIMIT = 60;
/** A tag's page is kept out of search until the tag has this many posts. */
export const BLOG_TAG_INDEX_MIN = 3;

export const BLOG_SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export interface BlogCover {
  /** A path in the images bucket, a file under /public, or a full address. */
  src: string;
  alt: string;
  credit?: string;
  width: number;
  height: number;
}

export interface BlogSource {
  title: string;
  url: string;
  publisher?: string;
}

/** Pages of the site a post is about. Topics are "branch/topic". */
export interface BlogRelated {
  topics: string[];
  terms: string[];
  physicists: string[];
  playgrounds: string[];
}

/** What a card in a list shows. */
export interface BlogCard {
  id: string;
  locale: string;
  slug: string;
  title: string;
  summary: string;
  cover: BlogCover | null;
  category: BlogCategory;
  branch: string | null;
  tags: string[];
  author: string;
  pinned: boolean;
  wordCount: number;
  publishedAt: string;
  updatedAt: string;
}

/** A whole post. */
export interface BlogPost extends BlogCard {
  seoTitle: string | null;
  seoDescription: string | null;
  blocks: Block[];
  sources: BlogSource[];
  related: BlogRelated;
  correction: string | null;
}

/** One line of the index of every published post: enough for sitemaps and counts. */
export interface BlogIndexRow {
  id: string;
  locale: string;
  slug: string;
  title: string;
  category: BlogCategory;
  branch: string | null;
  tags: string[];
  author: string;
  publishedAt: string;
  updatedAt: string;
}
