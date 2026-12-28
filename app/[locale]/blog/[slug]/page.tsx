import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { defaultLocale, type Locale } from "@/i18n/config";
import { PostView } from "@/components/blog/post-view";
import { getBlogAuthor } from "@/lib/blog/authors";
import { LARGE_PREVIEW } from "@/lib/blog/metadata";
import { blogPath, tagLabel } from "@/lib/blog/paths";
import { getPost, getRedirectSlug } from "@/lib/blog/queries";
import { BLOG_SLUG, type BlogPost } from "@/lib/blog/types";
import { buildAlternates } from "@/lib/seo/alternates";
import { SITE } from "@/lib/seo/config";
import { ogLocale } from "@/lib/seo/page-metadata";

// Built when first asked for and refreshed every ten minutes; publishing or
// editing a post refreshes its page at once (lib/business-os/blog).
export const revalidate = 600;

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

export function generateStaticParams() {
  return [];
}

function description(post: BlogPost): string {
  return post.seoDescription ?? post.summary;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const page = BLOG_SLUG.test(slug) ? await getPost(slug, locale) : null;
  if (!page) return {};
  const { post, locales } = page;
  const t = await getTranslations({ locale, namespace: "blog" });
  const author = getBlogAuthor(post.author);
  const path = blogPath.post(post.slug);
  const alternates = buildAlternates(path, locale, locales);
  const title = post.seoTitle ?? `${post.title} — ${SITE.name}`;

  return {
    metadataBase: new URL(SITE.baseUrl),
    title: { absolute: title },
    description: description(post),
    authors: author ? [{ name: author.name, url: SITE.localizedUrl(blogPath.author(author.slug), locale) }] : undefined,
    alternates: {
      ...alternates,
      types: {
        "application/rss+xml": SITE.localizedUrl(blogPath.feed, locale),
        // English posts have a plain-Markdown mirror for AI agents.
        ...(locale === defaultLocale ? { "text/markdown": `${alternates.canonical}.md` } : {}),
      },
    },
    robots: { index: true, follow: true, ...LARGE_PREVIEW },
    // The picture comes from the colocated opengraph-image file.
    openGraph: {
      type: "article",
      url: alternates.canonical,
      siteName: SITE.name,
      locale: ogLocale(locale),
      title,
      description: description(post),
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: author ? [SITE.localizedUrl(blogPath.author(author.slug), locale)] : undefined,
      section: t(`categories.${post.category}.label`),
      tags: post.tags.map(tagLabel),
    },
    twitter: { card: "summary_large_image", title, description: description(post) },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!BLOG_SLUG.test(slug)) notFound();

  const page = await getPost(slug, locale);
  if (!page) {
    // A post that was renamed keeps its old address as a permanent redirect.
    const moved = await getRedirectSlug(slug);
    if (moved) permanentRedirect(SITE.localizedUrl(blogPath.post(moved), locale));
    notFound();
  }
  return <PostView post={page.post} locale={locale} />;
}
