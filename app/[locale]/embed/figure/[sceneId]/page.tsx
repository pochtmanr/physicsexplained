import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EmbedFigure } from "@/components/embed/embed-figure";
import { EmbedFrame } from "@/components/embed/embed-frame";
import { routing } from "@/i18n/routing";
import { GENERATED_SCENE_META, type GeneratedSceneMeta } from "@/lib/ask/scene-meta.generated";
import { captionParts, figureText, type CaptionParts } from "@/lib/mcp/display";
import { figureParamSpecs } from "@/lib/embed/figure-params";
import { FIGURE_CAPTIONS_HE } from "@/lib/mcp/figure-captions-he";
import { SITE } from "@/lib/seo/config";

// Built on first request and kept for a day, like class mode: there are too
// many figures to prebuild in every locale.
export const revalidate = 86400;

type Params = Promise<{ locale: string; sceneId: string }>;

function findScene(locale: string, sceneId: string): GeneratedSceneMeta | null {
  if (!(routing.locales as readonly string[]).includes(locale)) return null;
  return Object.hasOwn(GENERATED_SCENE_META, sceneId) ? GENERATED_SCENE_META[sceneId] : null;
}

/** The title and caption in the page's language; English where a figure has no Hebrew one. */
function captionOf(meta: GeneratedSceneMeta, locale: string, sceneId: string): CaptionParts {
  if (locale === "he" && Object.hasOwn(FIGURE_CAPTIONS_HE, sceneId)) return captionParts(FIGURE_CAPTIONS_HE[sceneId]);
  return figureText(sceneId) ?? captionParts(meta.caption, sceneId);
}

/** The two as one caption, the way the figure's card takes it. */
const joined = ({ title, text }: CaptionParts): string => [/[.!?]$/.test(title) || !text ? title : `${title}.`, text].filter(Boolean).join(" ");

/** The article the figure belongs to; the home page for a figure with none. */
function sourceUrl(meta: GeneratedSceneMeta, locale: string): string {
  return SITE.localizedUrl(meta.topicSlug ? `/${meta.topicSlug}` : "/", locale);
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, sceneId } = await params;
  const meta = findScene(locale, sceneId);
  // Here as well as in the page: thrown before any HTML is sent, it is a real 404.
  if (!meta) notFound();
  return {
    title: captionOf(meta, locale, sceneId).title || sceneId,
    // The figure is part of an article; search engines should keep to the article.
    robots: { index: false, follow: true },
    alternates: { canonical: sourceUrl(meta, locale) },
  };
}

/** One figure, with the props its article gives it, for a frame in an assistant's chat. */
export default async function EmbedFigurePage({ params }: { params: Params }) {
  const { locale, sceneId } = await params;
  const meta = findScene(locale, sceneId);
  if (!meta) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("common.embed");

  return (
    <EmbedFrame openHref={sourceUrl(meta, locale)} openLabel={t("open")}>
      <EmbedFigure
        id={sceneId}
        caption={joined(captionOf(meta, locale, sceneId))}
        params={meta.defaultProps ?? {}}
        failedText={t("failed")}
        // Settings from `?p=` are read and checked in the browser, for these scenes only.
        acceptsParams={figureParamSpecs(sceneId).length > 0}
      />
    </EmbedFrame>
  );
}
