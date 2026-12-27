import "server-only";
import type { Metadata } from "next";
import { getContentEntry, type ContentKind } from "@/lib/content/fetch";
import { getTermArticle } from "@/lib/content/term-articles";
import { getTopicSeo } from "@/lib/content/topic-seo";
import { getTermSeo } from "@/lib/content/term-seo";
import type { Locale } from "@/i18n/config";
import { getBranch } from "@/lib/content/branches";
import { defaultLocale, isRtlLocale } from "@/i18n/config";
import { SITE } from "./config";
import { buildTitle, buildTermTitle, buildPhysicistTitle, buildBranchTitle, toTitleCase } from "./title";
import { getPhysicist } from "@/lib/content/physicists";
import { extractDescription } from "./description";
import { getRealLocaleSet } from "./locale-alternates";
import { buildAlternates } from "./alternates";
import { termArticleLocales } from "./term-locales";
import { ogLocale } from "./page-metadata";

function pathFor(kind: ContentKind, slug: string): string {
  if (kind === "topic") return `/${slug}`;
  if (kind === "glossary") return `/dictionary/${slug}`;
  return `/physicists/${slug}`;
}


function physicistTitle(slug: string, name: string, locale: string): string {
  const person = getPhysicist(slug);
  return buildPhysicistTitle(name, person?.born ?? "", person?.died ?? "", locale);
}

/** A hand-written search title and description win over what the entry holds. */
function withSeo<T extends object>(
  meta: T,
  { seoTitle, seoDescription }: { seoTitle?: string; seoDescription?: string },
): T {
  return {
    ...meta,
    ...(seoTitle ? { seoTitle } : {}),
    ...(seoDescription ? { seoDescription } : {}),
  };
}

export function makeTopicMetadata(kind: ContentKind, slug: string) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale } = await params;
    const entry = await getContentEntry(kind, slug, locale);
    if (!entry) return {};

    // A dictionary term whose full article is written in this language is a
    // translated page, even while its row here is still the English one.
    const articleLocales: string[] = kind === "glossary" ? termArticleLocales(slug) : [];
    const untranslated = entry.localeFallback && !articleLocales.includes(locale);

    const path = pathFor(kind, slug);
    const localeUrl = SITE.localizedUrl(path, locale);

    const branchTitle =
      kind === "topic"
        ? (() => {
            const branchSlug = slug.split("/")[0];
            return getBranch(branchSlug)?.title ?? null;
          })()
        : null;

    // A full dictionary article brings its own title and description.
    const seo = kind === "glossary" ? getTermArticle(slug)?.seo : undefined;
    const pageMeta = seo
      ? {
          ...entry.meta,
          seoTitle: seo.title[locale as Locale],
          seoDescription: seo.description[locale as Locale],
        }
      : untranslated
        ? entry.meta
        : kind === "topic"
          ? withSeo(entry.meta, getTopicSeo(slug, locale))
          : kind === "glossary"
            ? withSeo(entry.meta, {
                // A term with no article: hand-written if it has one, else the pattern.
                seoTitle: getTermSeo(slug, locale).seoTitle ?? buildTermTitle(entry.title, locale),
                seoDescription: getTermSeo(slug, locale).seoDescription,
              })
            : withSeo(entry.meta, { seoTitle: physicistTitle(slug, entry.title, locale) });

    const title = buildTitle(
      { title: entry.title, meta: pageMeta },
      branchTitle ? { title: branchTitle } : null,
    );

    const description = extractDescription({
      subtitle: entry.subtitle,
      blocks: entry.blocks as never,
      meta: pageMeta,
    });

    // Self-referencing hreflang set + x-default. A page served as an English
    // fallback is not in the real-locale set, so it canonicalises to English.
    const realLocales = new Set(await getRealLocaleSet(kind, slug));
    if (entry.localeFallback) realLocales.delete(locale);
    for (const l of articleLocales) realLocales.add(l);
    const alternates = buildAlternates(path, locale, realLocales);

    // Next.js auto-discovers og:image from the colocated `opengraph-image.tsx`
    // file in each segment and emits the (hash-suffixed) URL itself. Setting
    // `openGraph.images` / `twitter.images` here would override that with an
    // unhashed URL that 404s for static topic routes.
    const isProfile = kind === "physicist";

    const meta: Metadata = {
      metadataBase: new URL(SITE.baseUrl),
      title: { absolute: title },
      description,
      alternates: {
        ...alternates,
        // English pages have a plain-Markdown mirror for AI agents.
        ...(locale === defaultLocale
          ? { types: { "text/markdown": `${localeUrl}.md` } }
          : {}),
      },
      openGraph: {
        type: isProfile ? "profile" : "article",
        url: localeUrl,
        siteName: SITE.name,
        locale: ogLocale(locale),
        title,
        description,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
    };

    if (untranslated) {
      meta.robots = { index: false, follow: true };
    }

    return meta;
  };
}

// Convenience for branch index pages — they don't have a content_entries row.
export function makeBranchMetadata(branchSlug: string) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale } = await params;
    const branch = getBranch(branchSlug);
    if (!branch) return {};

    const path = `/${branchSlug}`;
    const localeUrl = SITE.localizedUrl(path, locale);
    const title = buildBranchTitle(toTitleCase(branch.title), locale);
    const description = branch.subtitle;

    // Branch index pages don't have a colocated opengraph-image.tsx — fall
    // back to the site's default OG image (root layout's openGraph would
    // otherwise be replaced wholesale by Next's metadata override semantics).
    const fallbackImage = { url: SITE.defaultOgImage, width: 1200, height: 630 };
    return {
      metadataBase: new URL(SITE.baseUrl),
      title: { absolute: title },
      description,
      alternates: {
        ...buildAlternates(path, locale),
        // The branch's Markdown list of articles, in English only.
        ...(branch.status === "live" && locale === "en" ? { types: { "text/markdown": `${localeUrl}.md` } } : {}),
      },
      // Coming-soon branches are a signup placeholder, not content.
      ...(branch.status !== "live"
        ? { robots: { index: false, follow: true } }
        : {}),
      openGraph: {
        type: "website",
        url: localeUrl,
        siteName: SITE.name,
        locale: ogLocale(locale),
        title,
        description,
        images: [fallbackImage],
      },
      twitter: { card: "summary_large_image", title, description, images: [SITE.defaultOgImage] },
    };
  };
}

export { ogLocale, isRtlLocale };
