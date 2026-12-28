import { getTranslations } from "next-intl/server";
import { locales } from "@/i18n/config";
import { getBlogAuthor } from "@/lib/blog/authors";
import { buildRssFeed, FEED_SIZE } from "@/lib/blog/feed";
import { listPosts } from "@/lib/blog/queries";

// The blog's RSS feed. Readers ask for /blog/feed.xml and /he/blog/feed.xml;
// next.config.mjs sends those here.
export const revalidate = 600;

export async function GET(_req: Request, { params }: { params: Promise<{ locale: string }> }): Promise<Response> {
  const { locale } = await params;
  if (!(locales as readonly string[]).includes(locale)) return new Response("Not found", { status: 404 });

  const [t, list] = await Promise.all([
    getTranslations({ locale, namespace: "blog" }),
    listPosts(locale, { limit: FEED_SIZE }),
  ]);
  const body = buildRssFeed(list.cards, locale, {
    title: t("feedTitle"),
    description: t("metaDescription"),
    category: (card) => t(`categories.${card.category}.label`),
    author: (card) => getBlogAuthor(card.author)?.name ?? null,
  });
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
