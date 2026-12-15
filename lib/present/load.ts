import "server-only";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/config";
import type { Block } from "@/lib/content/blocks";
import { getContentEntry } from "@/lib/content/fetch";
import { getTermArticle } from "@/lib/content/term-articles";
import { isPublished } from "@/lib/seo/published";
import { resolveContentPath } from "./path";
import {
  shortTermToBlocks,
  termArticleToBlocks,
  type TermLabels,
  type TermQuestionText,
} from "./term-blocks";

/** An article or dictionary term, ready for slides or a handout. */
export interface Exportable {
  kind: "topic" | "glossary";
  slug: string;
  /** The page's path on the site, without a locale. */
  pagePath: string;
  locale: Locale;
  title: string;
  subtitle: string | null;
  blocks: Block[];
  questions: TermQuestionText[];
  /** The text is English because no translation is stored yet. */
  localeFallback: boolean;
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((x): x is string => typeof x === "string") : [];
}

function imageSources(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((v) =>
    v && typeof v === "object" && typeof (v as { src?: unknown }).src === "string"
      ? [(v as { src: string }).src]
      : [],
  );
}

/**
 * Load what a two-part path names (`{branch}/{topic}` or `dictionary/{slug}`)
 * as content blocks. Null for anything unpublished, unknown, or of a kind
 * that is not built from blocks (physicists).
 */
export async function loadExportable(
  path: readonly string[],
  locale: Locale,
): Promise<Exportable | null> {
  const target = resolveContentPath(path);
  if (!target || target.kind === "physicist") return null;
  if (!isPublished(target.kind, target.slug)) return null;

  const entry = await getContentEntry(target.kind, target.slug, locale);
  if (!entry) return null;

  const base = {
    slug: target.slug,
    pagePath: target.pagePath,
    locale,
    title: entry.title,
    subtitle: entry.subtitle,
    localeFallback: entry.localeFallback,
  };

  if (target.kind === "topic") {
    return { ...base, kind: "topic", blocks: entry.blocks, questions: [] };
  }

  const t = await getTranslations({ locale, namespace: "common.pages.dictionary" });
  const labels: TermLabels = {
    definition: t("sectionDefinition"),
    history: t("sectionHistory"),
    formulas: t("sectionFormulas"),
    timeline: t("sectionTimeline"),
  };
  const illustration = typeof entry.meta.illustration === "string" ? entry.meta.illustration : null;
  const images = imageSources(entry.meta.images);

  const article = getTermArticle(target.slug);
  if (article) {
    // The article counts the drawing first, then the photographs, as the page does.
    const pictures = [...(illustration ? [illustration] : []), ...images];
    const doc = termArticleToBlocks(article, locale, pictures, labels);
    return { ...base, kind: "glossary", blocks: doc.blocks, questions: doc.questions };
  }

  const captions = strings(entry.meta.imageCaptions);
  const definition = entry.blocks.flatMap((b) =>
    b.type === "paragraph" && typeof b.inlines[0] === "string" && b.inlines[0] ? [b.inlines[0]] : [],
  );
  const history = typeof entry.meta.history === "string" ? entry.meta.history.split("\n\n") : [];
  return {
    ...base,
    kind: "glossary",
    blocks: shortTermToBlocks(
      definition,
      history,
      images.map((src, i) => ({ src, caption: captions[i] })),
      t("illustrationAlt", { term: entry.title }),
      labels,
    ),
    questions: [],
  };
}
