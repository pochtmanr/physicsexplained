import "server-only";
import { getLocale } from "next-intl/server";
import { getContentEntry, type ContentKind } from "@/lib/content/fetch";
import { getTermArticle } from "@/lib/content/term-articles";
import type { Locale } from "@/i18n/config";
import { getBranch } from "@/lib/content/branches";
import { SITE } from "@/lib/seo/config";
import { extractDescription } from "@/lib/seo/description";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPersonJsonLd,
  buildDefinedTermJsonLd,
} from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";
import { DemandBeacon } from "@/components/demand/demand-beacon";

interface Props {
  kind: ContentKind;
  slug: string;
}

function pathFor(kind: ContentKind, slug: string): string {
  if (kind === "topic") return `/${slug}`;
  if (kind === "glossary") return `/dictionary/${slug}`;
  return `/physicists/${slug}`;
}

export async function TopicPageSeo({ kind, slug }: Props) {
  const locale = await getLocale();
  const entry = await getContentEntry(kind, slug, locale);
  if (!entry) return null;
  // No JSON-LD for noindex pages; count the visit as demand for a translation.
  if (entry.localeFallback) return <DemandBeacon kind="locale_fallback" locale={locale} />;

  const url = SITE.localizedUrl(pathFor(kind, slug), locale);
  // Dynamic [slug] OG routes (glossary, physicist) serve at the unhashed path.
  // Static topic routes get a Next-injected hash suffix we can't predict here,
  // so we omit JSON-LD image for topics and rely on og:image (which Next
  // auto-emits with the correct hash) for the social preview.
  const ogImage = kind === "topic" ? undefined : `${url}/opengraph-image`;
  const description = extractDescription({
    subtitle: entry.subtitle,
    blocks: entry.blocks as never,
    meta: entry.meta,
  });

  const breadcrumb: { name: string; url?: string }[] = [
    { name: SITE.name, url: SITE.baseUrl },
  ];

  let primary: unknown;

  if (kind === "topic") {
    const [branchSlug] = slug.split("/");
    const branch = getBranch(branchSlug);
    if (branch) {
      breadcrumb.push({ name: branch.title, url: SITE.localizedUrl(`/${branch.slug}`, locale) });
    }
    breadcrumb.push({ name: entry.title });

    const meta = entry.meta as { relatedTopics?: { topicSlug: string }[]; relatedGlossary?: { slug: string }[] };
    const about = [
      ...(branch ? [branch.title] : []),
      ...(meta.relatedGlossary?.map((g) => g.slug.replace(/-/g, " ")) ?? []),
    ];

    primary = buildArticleJsonLd({
      url,
      headline: entry.title,
      description,
      datePublished: typeof entry.meta.createdAt === "string" ? entry.meta.createdAt : undefined,
      dateModified:
        typeof entry.meta.updatedAt === "string"
          ? entry.meta.updatedAt
          : (entry.updatedAt ?? undefined),
      locale,
      image: ogImage,
      about: about.length > 0 ? about : undefined,
    });
  } else if (kind === "glossary") {
    breadcrumb.push({ name: "Dictionary", url: SITE.localizedUrl("/dictionary", locale) });
    breadcrumb.push({ name: entry.title });
    const term = buildDefinedTermJsonLd({
      url,
      name: entry.title,
      description,
      slug,
    });
    const seo = getTermArticle(slug)?.seo;
    // A full article is an Article about the term; a stub is just the term.
    primary = seo
      ? {
          ...buildArticleJsonLd({
            url,
            headline: seo.title[locale as Locale],
            description: seo.description[locale as Locale],
            dateModified: entry.updatedAt ?? undefined,
            locale,
            image: ogImage,
          }),
          about: term,
        }
      : term;
  } else {
    breadcrumb.push({ name: "Physicists", url: SITE.localizedUrl("/physicists", locale) });
    breadcrumb.push({ name: entry.title });
    const meta = entry.meta as {
      born?: string;
      died?: string;
      nationality?: string;
      sameAs?: string[];
      contributions?: string[];
    };
    primary = buildPersonJsonLd({
      url,
      name: entry.title,
      birthDate: meta.born,
      deathDate: meta.died,
      nationality: meta.nationality,
      description,
      image: ogImage,
      sameAs: meta.sameAs,
      knowsAbout: meta.contributions,
    });
  }

  return (
    <>
      <JsonLd data={primary} />
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumb)} />
    </>
  );
}
