import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContentBlocks } from "@/components/content/content-blocks";
import { SceneMessages } from "@/components/i18n/scene-messages";
import { SlideDeck } from "@/components/present/slide-deck";
import { loadExportable } from "@/lib/present/load";
import { isLocale } from "@/lib/present/locale";
import { buildSlides } from "@/lib/present/slides";
import { SITE } from "@/lib/seo/config";

// Built on first request and kept for a day, like the Markdown mirrors.
export const revalidate = 86400;

type Params = Promise<{ locale: string; path: string[] }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, path } = await params;
  if (!isLocale(locale)) notFound();
  const doc = await loadExportable(path, locale);
  // Here as well as in the page: thrown before any HTML is sent, it is a real 404.
  if (!doc) notFound();
  const t = await getTranslations({ locale, namespace: "common.export.deck" });
  return {
    title: t("label", { title: doc.title }),
    // The slides repeat the article; search engines should keep to the article.
    robots: { index: false, follow: true },
    alternates: { canonical: SITE.localizedUrl(doc.pagePath, locale) },
  };
}

/** Class mode: an article or a dictionary term as slides. */
export default async function PresentPage({ params }: { params: Params }) {
  const { locale, path } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const doc = await loadExportable(path, locale);
  if (!doc) notFound();
  const t = await getTranslations("common.export.deck");

  const slides = buildSlides(doc).map((slide) => ({
    kind: slide.kind,
    title: slide.title,
    eyebrow: slide.eyebrow,
    subtitle: slide.subtitle,
    body: slide.blocks.length > 0 ? <ContentBlocks blocks={slide.blocks} /> : null,
  }));

  return (
    <SceneMessages>
      <SlideDeck
        title={doc.title}
        articleHref={doc.pagePath}
        articleUrl={SITE.localizedUrl(doc.pagePath, locale)}
        notice={doc.localeFallback ? t("translationPending") : undefined}
        slides={slides}
      />
    </SceneMessages>
  );
}
