// The checklist a post must pass before it is published. The editor in
// Business OS shows it while the post is written; the publish endpoint runs
// it again and refuses a post that fails.

import type { Block } from "@/lib/content/blocks";
import { getBranch } from "@/lib/content/branches";
import { MAX_TITLE_LENGTH } from "@/lib/seo/title";
import { getBlogAuthor } from "./authors";
import { countWords, internalLinks } from "./text";
import { BLOG_SLUG, isBlogCategory, type BlogCover, type BlogRelated, type BlogSource } from "./types";

export const MIN_WORDS = 300;
export const MIN_INTERNAL_LINKS = 2;
export const MIN_COVER_WIDTH = 1200;
export const SEO_DESCRIPTION_MIN = 105;
export const SEO_DESCRIPTION_MAX = 160;
export const MAX_TAGS = 5;

export interface PostDraft {
  slug: string;
  title: string;
  seoTitle: string | null;
  seoDescription: string | null;
  summary: string | null;
  blocks: Block[];
  cover: BlogCover | null;
  category: string;
  branch: string | null;
  tags: string[];
  sources: BlogSource[];
  related: BlogRelated;
  author: string;
}

export const PUBLISH_CHECKS = [
  "title",
  "seoTitle",
  "seoDescription",
  "slug",
  "summary",
  "cover",
  "imageAlt",
  "category",
  "branch",
  "tags",
  "author",
  "sources",
  "internalLinks",
  "words",
] as const;
export type PublishCheckId = (typeof PUBLISH_CHECKS)[number];

export interface PublishCheck {
  id: PublishCheckId;
  ok: boolean;
  /** The number the check looked at, where it has one (words, links, characters). */
  value?: number;
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/** Every link into the site: those in the text, and the related pages picked beside it. */
export function countInternalLinks(draft: Pick<PostDraft, "blocks" | "related">): number {
  const related = draft.related;
  return (
    internalLinks(draft.blocks).length +
    related.topics.length +
    related.terms.length +
    related.physicists.length +
    related.playgrounds.length
  );
}

/** How many pictures in the text have no description for readers who cannot see them. */
function picturesWithoutAlt(blocks: readonly Block[]): number {
  let count = 0;
  for (const block of blocks) {
    if (block.type === "section" || block.type === "callout") count += picturesWithoutAlt(block.children);
    else if (block.type === "figure" && block.content.kind === "image" && !block.content.alt.trim()) count += 1;
  }
  return count;
}

export function runPublishChecks(draft: PostDraft): PublishCheck[] {
  const words = countWords(draft.blocks);
  const links = countInternalLinks(draft);
  const seoTitle = draft.seoTitle?.trim() ?? "";
  const seoDescription = draft.seoDescription?.trim() ?? "";
  const summary = draft.summary?.trim() ?? "";
  const cover = draft.cover;
  const missingAlt = picturesWithoutAlt(draft.blocks);

  const result: Record<PublishCheckId, Omit<PublishCheck, "id">> = {
    title: { ok: draft.title.trim().length > 0 },
    seoTitle: { ok: seoTitle.length > 0 && seoTitle.length <= MAX_TITLE_LENGTH, value: seoTitle.length },
    seoDescription: {
      ok: seoDescription.length >= SEO_DESCRIPTION_MIN && seoDescription.length <= SEO_DESCRIPTION_MAX,
      value: seoDescription.length,
    },
    slug: { ok: BLOG_SLUG.test(draft.slug) && draft.slug.length <= 80 },
    summary: { ok: summary.length > 0 && summary.length <= 320, value: summary.length },
    cover: {
      ok: Boolean(cover && cover.src && cover.alt.trim() && cover.width >= MIN_COVER_WIDTH && cover.height > 0),
      value: cover?.width,
    },
    imageAlt: { ok: missingAlt === 0, value: missingAlt },
    category: { ok: isBlogCategory(draft.category) },
    // A post need not belong to a branch; one it names must be live.
    branch: { ok: draft.branch === null || getBranch(draft.branch)?.status === "live" },
    tags: {
      ok: draft.tags.length <= MAX_TAGS && draft.tags.every((tag) => BLOG_SLUG.test(tag)),
      value: draft.tags.length,
    },
    author: { ok: getBlogAuthor(draft.author) !== undefined },
    // News stands on its sources; other kinds may have none.
    sources: {
      ok:
        draft.sources.every((s) => s.title.trim().length > 0 && isHttpUrl(s.url)) &&
        (draft.category !== "news" || draft.sources.length > 0),
      value: draft.sources.length,
    },
    internalLinks: { ok: links >= MIN_INTERNAL_LINKS, value: links },
    words: { ok: words >= MIN_WORDS, value: words },
  };
  return PUBLISH_CHECKS.map((id) => ({ id, ...result[id] }));
}

export function failedChecks(draft: PostDraft): PublishCheckId[] {
  return runPublishChecks(draft)
    .filter((check) => !check.ok)
    .map((check) => check.id);
}
