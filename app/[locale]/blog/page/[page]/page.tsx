import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogListView } from "@/components/blog/list-view";
import { JsonLd } from "@/components/seo/jsonld";
import { blogListMetadata } from "@/lib/blog/metadata";
import { BLOG_PATH, blogPath } from "@/lib/blog/paths";
import { listPosts } from "@/lib/blog/queries";
import { BLOG_PAGE_SIZE } from "@/lib/blog/types";
import { SITE } from "@/lib/seo/config";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 600;

interface PageProps {
  params: Promise<{ locale: string; page: string }>;
}

// Pages are built when first asked for, then kept.
export function generateStaticParams() {
  return [];
}

/** The page number in the address, or null when it is not a whole number from 1. */
function pageNumber(value: string): number | null {
  return /^[1-9]\d{0,4}$/.test(value) ? Number(value) : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, page: raw } = await params;
  const page = pageNumber(raw);
  if (page === null || page < 2) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  return blogListMetadata({
    path: blogPath.page(page),
    locale,
    title: t("pageTitle", { page }),
    description: t("pageMetaDescription", { page }),
  });
}

export default async function BlogListPage({ params }: PageProps) {
  const { locale, page: raw } = await params;
  setRequestLocale(locale);
  const page = pageNumber(raw);
  if (page === null) notFound();
  // Page 1 has one address, /blog.
  if (page === 1) permanentRedirect(SITE.localizedUrl(BLOG_PATH, locale));

  const [t, list] = await Promise.all([
    getTranslations("blog"),
    listPosts(locale, { limit: BLOG_PAGE_SIZE, offset: (page - 1) * BLOG_PAGE_SIZE }),
  ]);
  const pages = Math.max(1, Math.ceil(list.total / BLOG_PAGE_SIZE));
  if (page > pages) notFound();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t("post.breadcrumbHome"), url: SITE.localizedUrl("/", locale) },
          { name: t("title"), url: SITE.localizedUrl(BLOG_PATH, locale) },
          { name: t("pagination.page", { page }) },
        ])}
      />
      <BlogListView
        locale={locale}
        title={t("pageTitle", { page })}
        intro={t("subtitle")}
        active="all"
        cards={list.cards}
        total={list.total}
        listTitle={t("pagination.status", { page, pages })}
        pagination={{ page, pages }}
      />
    </>
  );
}
