import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BlogListView } from "@/components/blog/list-view";
import { branchName } from "@/components/blog/labels";
import { JsonLd } from "@/components/seo/jsonld";
import { branchIcon } from "@/components/ui/branch-icons";
import { blogListMetadata } from "@/lib/blog/metadata";
import { BLOG_PATH, blogPath } from "@/lib/blog/paths";
import { listPosts } from "@/lib/blog/queries";
import { getBranch } from "@/lib/content/branches";
import { SITE } from "@/lib/seo/config";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 600;

interface PageProps {
  params: Promise<{ locale: string; branch: string }>;
}

export function generateStaticParams() {
  return [];
}

/** The branch's name, for a live branch only. */
async function liveBranchName(slug: string, locale: string): Promise<string | null> {
  return getBranch(slug)?.status === "live" ? branchName(slug, locale) : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, branch } = await params;
  const name = await liveBranchName(branch, locale);
  if (!name) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  return blogListMetadata({
    path: blogPath.branch(branch),
    locale,
    title: t("branch.title", { branch: name }),
    description: t("branch.description", { branch: name }),
  });
}

export default async function BlogBranchPage({ params }: PageProps) {
  const { locale, branch } = await params;
  setRequestLocale(locale);
  const name = await liveBranchName(branch, locale);
  if (!name) notFound();
  const [t, list] = await Promise.all([
    getTranslations("blog"),
    listPosts(locale, { filter: { branch } }),
  ]);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t("post.breadcrumbHome"), url: SITE.localizedUrl("/", locale) },
          { name: t("title"), url: SITE.localizedUrl(BLOG_PATH, locale) },
          { name },
        ])}
      />
      <BlogListView
        locale={locale}
        icon={branchIcon(branch)}
        title={t("branch.title", { branch: name })}
        intro={t("branch.description", { branch: name })}
        cards={list.cards}
        total={list.total}
        listTitle={t("latest")}
      />
    </>
  );
}
