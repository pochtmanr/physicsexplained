import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogListView } from "@/components/blog/list-view";
import { JsonLd } from "@/components/seo/jsonld";
import { blogListMetadata } from "@/lib/blog/metadata";
import { BLOG_PATH, blogPath, tagLabel } from "@/lib/blog/paths";
import { listPosts } from "@/lib/blog/queries";
import { BLOG_SLUG, BLOG_TAG_INDEX_MIN } from "@/lib/blog/types";
import { SITE } from "@/lib/seo/config";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 600;

interface PageProps {
  params: Promise<{ locale: string; tag: string }>;
}

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, tag } = await params;
  if (!BLOG_SLUG.test(tag)) return {};
  const [t, list] = await Promise.all([
    getTranslations({ locale, namespace: "blog" }),
    listPosts(locale, { filter: { tag }, limit: 1 }),
  ]);
  if (list.total === 0) return {};
  return blogListMetadata({
    path: blogPath.tag(tag),
    locale,
    title: t("tag.title", { tag: tagLabel(tag) }),
    description: t("tag.description", { tag: tagLabel(tag) }),
    // A page of one or two posts adds nothing to search that the posts do not.
    noindex: list.total < BLOG_TAG_INDEX_MIN,
  });
}

export default async function BlogTagPage({ params }: PageProps) {
  const { locale, tag } = await params;
  setRequestLocale(locale);
  if (!BLOG_SLUG.test(tag)) notFound();
  const [t, list] = await Promise.all([
    getTranslations("blog"),
    listPosts(locale, { filter: { tag } }),
  ]);
  if (list.total === 0) notFound();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t("post.breadcrumbHome"), url: SITE.localizedUrl("/", locale) },
          { name: t("title"), url: SITE.localizedUrl(BLOG_PATH, locale) },
          { name: tagLabel(tag) },
        ])}
      />
      <BlogListView
        locale={locale}
        title={t("tag.title", { tag: tagLabel(tag) })}
        intro={t("tag.description", { tag: tagLabel(tag) })}
        cards={list.cards}
        total={list.total}
        listTitle={t("latest")}
      />
    </>
  );
}
