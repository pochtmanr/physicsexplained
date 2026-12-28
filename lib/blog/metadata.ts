import "server-only";
import type { Metadata } from "next";
import { locales } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { blogPath } from "./paths";

/** Lets Google show a post's picture large in Discover and in results. */
export const LARGE_PREVIEW = { "max-image-preview": "large", "max-snippet": -1 } as const;

interface ListMetadata {
  path: string;
  locale: string;
  title: string;
  description: string;
  /** Keep the page out of search (a tag with too few posts) while its links are still followed. */
  noindex?: boolean;
}

/** Metadata of a page that lists posts: canonical, hreflang, Open Graph, and the feed. */
export function blogListMetadata({ path, locale, title, description, noindex = false }: ListMetadata): Metadata {
  const meta = buildPageMetadata({ path, locale, title, description, realLocales: locales });
  return {
    ...meta,
    alternates: {
      ...meta.alternates,
      types: { "application/rss+xml": SITE.localizedUrl(blogPath.feed, locale) },
    },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, ...LARGE_PREVIEW },
  };
}
