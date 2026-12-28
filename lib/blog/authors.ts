// The people who write the blog. Few enough to live in code: a post stores an
// author's slug, and the author's page is /blog/author/<slug>.

import type { Locale } from "@/i18n/config";

export interface BlogAuthor {
  slug: string;
  name: string;
  role: Record<Locale, string>;
  bio: Record<Locale, string>;
  /** Public profiles, emitted as schema.org sameAs. */
  sameAs: readonly string[];
  /** A file under /public, when there is a photo. */
  image?: string;
}

export const BLOG_AUTHORS: readonly BlogAuthor[] = [
  {
    slug: "roman-pochtman",
    name: "Roman Pochtman",
    role: {
      en: "Editor, Physics.explained",
      he: "עורך, Physics.explained",
    },
    bio: {
      en: "Writes and edits Physics.explained at Simnetiq.",
      he: "כותב ועורך את Physics.explained ב-Simnetiq.",
    },
    sameAs: ["https://www.linkedin.com/in/romanpochtman/", "https://x.com/RPochtman"],
  },
];

export const DEFAULT_BLOG_AUTHOR = BLOG_AUTHORS[0].slug;

export function getBlogAuthor(slug: string): BlogAuthor | undefined {
  return BLOG_AUTHORS.find((a) => a.slug === slug);
}
