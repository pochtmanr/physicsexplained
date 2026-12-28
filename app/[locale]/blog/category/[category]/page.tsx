import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales } from "@/i18n/config";
import { BlogListView } from "@/components/blog/list-view";
import { JsonLd } from "@/components/seo/jsonld";
import { blogListMetadata } from "@/lib/blog/metadata";
import { BLOG_PATH, blogPath } from "@/lib/blog/paths";
import { listPosts } from "@/lib/blog/queries";
import { BLOG_CATEGORIES, isBlogCategory } from "@/lib/blog/types";
import { SITE } from "@/lib/seo/config";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 600;

interface PageProps {
  params: Promise<{ locale: string; category: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((locale) => BLOG_CATEGORIES.map((category) => ({ locale, category })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, category } = await params;
  if (!isBlogCategory(category)) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  return blogListMetadata({
    path: blogPath.category(category),
    locale,
    title: t(`categories.${category}.title`),
    description: t(`categories.${category}.description`),
  });
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { locale, category } = await params;
  setRequestLocale(locale);
  if (!isBlogCategory(category)) notFound();
  const [t, list] = await Promise.all([
    getTranslations("blog"),
    listPosts(locale, { filter: { category } }),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t("post.breadcrumbHome"), url: SITE.localizedUrl("/", locale) },
          { name: t("title"), url: SITE.localizedUrl(BLOG_PATH, locale) },
          { name: t(`categories.${category}.label`) },
        ])}
      />
      <BlogListView
        locale={locale}
        title={t(`categories.${category}.title`)}
        intro={t(`categories.${category}.description`)}
        active={category}
        cards={list.cards}
        total={list.total}
        listTitle={t("latest")}
      />
    </>
  );
}
