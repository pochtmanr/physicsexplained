// Which other posts to offer under a post, and how many posts each tag,
// category and branch holds. Worked out from the index of published posts.

import { defaultLocale } from "@/i18n/config";
import type { BlogIndexRow } from "./types";

const english = (index: readonly BlogIndexRow[]) => index.filter((row) => row.locale === defaultLocale);

/**
 * The ids of the posts closest to `post`: a shared tag counts most, then the
 * same branch, then the same category. Newer first among equals. A post that
 * shares nothing is not offered.
 */
export function relatedPostIds(post: BlogIndexRow, index: readonly BlogIndexRow[], limit = 3): string[] {
  const tags = new Set(post.tags);
  return english(index)
    .filter((other) => other.id !== post.id)
    .map((other) => ({
      id: other.id,
      publishedAt: other.publishedAt,
      score:
        3 * other.tags.filter((tag) => tags.has(tag)).length +
        (post.branch && other.branch === post.branch ? 2 : 0) +
        (other.category === post.category ? 1 : 0),
    }))
    .filter((other) => other.score > 1)
    .sort((a, b) => b.score - a.score || b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit)
    .map((other) => other.id);
}

/** How many posts carry each value of `key`, most used first. */
export function countBy(
  index: readonly BlogIndexRow[],
  key: "category" | "branch" | "author" | "tags",
): { value: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const row of english(index)) {
    const values = key === "tags" ? row.tags : [row[key]];
    for (const value of values) {
      if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return [...counts]
    .map(([value, count]) => ({ value, count }))
    .sort((a, b) => b.count - a.count || a.value.localeCompare(b.value));
}
