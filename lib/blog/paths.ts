// The blog's addresses, without the locale prefix.

export const BLOG_PATH = "/blog";

export const blogPath = {
  post: (slug: string) => `/blog/${slug}`,
  /** Page 1 is /blog itself. */
  page: (page: number) => (page <= 1 ? BLOG_PATH : `/blog/page/${page}`),
  category: (category: string) => `/blog/category/${category}`,
  branch: (branch: string) => `/blog/branch/${branch}`,
  tag: (tag: string) => `/blog/tag/${tag}`,
  author: (author: string) => `/blog/author/${author}`,
  /** The RSS feed; next.config.mjs sends it to app/feeds/blog/[locale]. */
  feed: "/blog/feed.xml",
} as const;

/** "dark-matter" → "dark matter", for showing a tag. */
export function tagLabel(tag: string): string {
  return tag.replace(/-/g, " ");
}
