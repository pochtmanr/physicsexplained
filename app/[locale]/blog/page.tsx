import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { BlogListView } from "@/components/blog/list-view";
import { JsonLd } from "@/components/seo/jsonld";
import { blogListMetadata } from "@/lib/blog/metadata";
import { BLOG_PATH, blogPath } from "@/lib/blog/paths";
import { getPinnedPost, listPosts } from "@/lib/blog/queries";
import { BLOG_PAGE_SIZE } from "@/lib/blog/types";
import { SITE } from "@/lib/seo/config";
import { buildBlogJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

// Built once and refreshed every ten minutes; publishing a post refreshes it
// at once (lib/business-os/blog).
export const revalidate = 600;

interface PageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return blogListMetadata({
    path: BLOG_PATH,
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, pinned, first] = await Promise.all([
    getTranslations("blog"),
    getPinnedPost(locale),
    listPosts(locale, { limit: BLOG_PAGE_SIZE }),
  ]);
  const lead = pinned ?? first.cards[0] ?? null;
  const pages = Math.max(1, Math.ceil(first.total / BLOG_PAGE_SIZE));

  return (
    <>
      <JsonLd
        data={buildBlogJsonLd({
          url: SITE.localizedUrl(BLOG_PATH, locale),
          name: t("feedTitle"),
          description: t("metaDescription"),
          locale,
          posts: first.cards.map((card) => ({
            headline: card.title,
            url: SITE.localizedUrl(blogPath.post(card.slug), card.locale),
            datePublished: card.publishedAt,
          })),
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t("post.breadcrumbHome"), url: SITE.localizedUrl("/", locale) },
          { name: t("title") },
        ])}
      />
      <BlogListView
        locale={locale}
        title={t("title")}
        intro={t("subtitle")}
        active="all"
        lead={lead}
        cards={first.cards}
        total={first.total}
        listTitle={t("latest")}
        pagination={{ page: 1, pages }}
      />
    </>
  );
}
