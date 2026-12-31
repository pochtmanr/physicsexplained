// The live figures and playgrounds the connector can show in a chat, each at
// a chrome-free page of this site (app/[locale]/embed/). Pure: registries
// only, no React, no database.
//
// What is offered:
//   - a figure: a scene in GENERATED_SCENE_META that an article uses
//     (`topicSlug` set) and whose article is published. Its title and caption
//     are the article's, in full (./display). Scenes no article uses have
//     neither a caption nor a page to cite, and are left out.
//   - a playground: every entry of /play.
// A figure runs with the props its article gives it. The few scenes with a
// schema in SCENE_CATALOG also take settings chosen by the assistant, checked
// against that schema here and again in the page (lib/embed/figure-params.ts).

import { defaultLocale, type Locale } from "@/i18n/config";
import { SCENE_CATALOG } from "@/lib/ask/scene-catalog";
import {
  figureParamSpecs,
  withFigureParams,
  type FigureParams,
  type FigureParamSpec,
} from "@/lib/embed/figure-params";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { getBranch, getTopic } from "@/lib/content/branches";
import { prepareEntries, type SearchEntry } from "@/lib/search/match";
import { SITE } from "@/lib/seo/config";
import { isPublished } from "@/lib/seo/published";
import { toTitleCase } from "@/lib/seo/title";
import homeHe from "@/messages/he/home.json";
import playEn from "@/messages/en/play.json";
import playHe from "@/messages/he/play.json";
import { captionParts, figureText } from "./display";
import { findEntries, subjectWords } from "./query";
import { FIGURE_CAPTIONS_HE } from "./figure-captions-he";

/** The Hebrew titles the site's own topic lists use, by topic slug. */
const HEBREW_TOPIC_TITLES: Record<string, { title?: string } | undefined> = homeHe.topics.items;

export type FigureKind = "figure" | "playground";

/**
 * The playgrounds of /play. Mirrors PLAYGROUND_SLUGS in
 * app/[locale]/play/_components/playground-meta.ts, which is not imported
 * here because it carries the loaders of the playground components
 * (tests/mcp/figures.test.ts checks the two lists agree).
 */
export const EMBED_PLAYGROUND_SLUGS = [
  "orbital-mechanics",
  "spacecraft",
  "black-hole",
  "quantum-light-lab",
  "matter-wave-lab",
  "motion-lab",
  "electric-field-lab",
  "relativity-lab",
  "gas-lab",
  "phase-lab",
  "wormhole",
] as const;

export interface FigureEntry {
  /** What `search` returns and `fetch` and `show_figure` take: "figures/{sceneId}" or "play/{slug}". */
  id: string;
  kind: FigureKind;
  /** The scene id, or the playground's slug: the last part of the embed address. */
  key: string;
  title: string;
  /** What the title leaves out; empty when the title says it all. */
  caption: string;
  /** The title and caption in Hebrew, written by hand (./figure-captions-he); null where there are none yet. */
  titleHe: string | null;
  captionHe: string | null;
  /** Site path of the page the figure belongs to: its article, or the playground. */
  pagePath: string;
  /** The article's title; null for a playground. */
  articleTitle: string | null;
  /** The article's Hebrew title, where the site has one; null otherwise. */
  articleTitleHe: string | null;
  /** Site path of the chrome-free page, without a locale. */
  embedPath: string;
  /** Searched, never shown. */
  keywords: string;
}

type PlayStrings = Record<string, { title?: string; subtitle?: string; aiPrompt?: string } | string | undefined>;
const PLAY: Record<Locale, PlayStrings> = {
  en: playEn as unknown as PlayStrings,
  he: playHe as unknown as PlayStrings,
};

function playText(slug: string, locale: Locale) {
  const own = PLAY[locale]?.[slug];
  const english = PLAY[defaultLocale][slug];
  const pick = (field: "title" | "subtitle" | "aiPrompt") =>
    (typeof own === "object" && own[field]) || (typeof english === "object" && english[field]) || "";
  return { title: pick("title"), subtitle: pick("subtitle"), about: pick("aiPrompt") };
}

/**
 * "AbrahamLorentzPhaseScene" → "Abraham Lorentz Phase". The capitals stay:
 * many of the words are names.
 */
export function sceneName(id: string): string {
  return id
    .replace(/Scene$/, "")
    .replace(/^U1PhaseRotation$/, "U(1) Phase Rotation")
    .replace(/([a-z])(1[89]\d{2})/g, "$1 $2")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
}

const curated = new Map(SCENE_CATALOG.map((entry) => [entry.id, entry]));

function build(): FigureEntry[] {
  const out: FigureEntry[] = [];
  for (const slug of EMBED_PLAYGROUND_SLUGS) {
    const { title, subtitle, about } = playText(slug, defaultLocale);
    out.push({
      id: `play/${slug}`,
      kind: "playground",
      key: slug,
      title,
      caption: subtitle,
      titleHe: playText(slug, "he").title || null,
      captionHe: playText(slug, "he").subtitle || null,
      pagePath: `/play/${slug}`,
      articleTitle: null,
      articleTitleHe: null,
      embedPath: `/embed/play/${slug}`,
      keywords: `playground lab simulation ${slug.replace(/-/g, " ")} ${about} ${playText(slug, "he").title} ${playText(slug, "he").subtitle}`,
    });
  }
  for (const [sceneId, meta] of Object.entries(GENERATED_SCENE_META)) {
    // A playground's scene is offered as the playground.
    if (!meta.topicSlug || sceneId.endsWith("Playground")) continue;
    if (!isPublished("topic", meta.topicSlug)) continue;
    const name = sceneName(sceneId);
    const entry = curated.get(sceneId);
    // A curated scene may belong to an article that does not show it: its caption is the catalogue's.
    const text = figureText(sceneId) ?? (meta.caption.length >= 20 ? captionParts(meta.caption, sceneId) : null);
    if (!text) continue;
    const hebrew = Object.hasOwn(FIGURE_CAPTIONS_HE, sceneId) ? captionParts(FIGURE_CAPTIONS_HE[sceneId]) : null;
    const [branchSlug, topicSlug] = meta.topicSlug.split("/");
    const topic = getTopic(branchSlug, topicSlug);
    out.push({
      id: `figures/${sceneId}`,
      kind: "figure",
      key: sceneId,
      title: text.title,
      caption: text.text,
      titleHe: hebrew?.title ?? null,
      captionHe: hebrew?.text ?? null,
      pagePath: `/${meta.topicSlug}`,
      articleTitle: topic ? toTitleCase(topic.title) : null,
      articleTitleHe: HEBREW_TOPIC_TITLES[meta.topicSlug.split("/")[1] ?? ""]?.title ?? null,
      embedPath: `/embed/figure/${sceneId}`,
      keywords: [
        name,
        entry?.label,
        entry?.description,
        entry?.tags.join(" "),
        topic?.title,
        getBranch(branchSlug)?.title,
        "figure simulation interactive",
        // Hebrew words find a figure too.
        FIGURE_CAPTIONS_HE[sceneId],
        HEBREW_TOPIC_TITLES[topicSlug]?.title,
        "איור הדמיה סימולציה",
      ]
        .filter(Boolean)
        .join(" "),
    });
  }
  return out;
}

let all: FigureEntry[] | undefined;
let byId: Map<string, FigureEntry> | undefined;
let index: ReturnType<typeof prepareEntries> | undefined;

/** Every figure and playground on offer, playgrounds first. */
export function embeddableFigures(): readonly FigureEntry[] {
  return (all ??= build());
}

export function getFigure(id: string): FigureEntry | undefined {
  byId ??= new Map(embeddableFigures().map((f) => [f.id.toLowerCase(), f]));
  return byId.get(id.toLowerCase());
}

/** Figures by words in the name, the caption, the article's title or the tags. Best first. */
export function searchFigures(query: string, limit = 8): FigureEntry[] {
  index ??= prepareEntries(
    embeddableFigures().map(
      (f): SearchEntry => ({
        id: f.id,
        category: "topic",
        title: f.title,
        subtitle: f.caption,
        keywords: f.keywords,
        href: f.pagePath,
      }),
    ),
  );
  return findEntries(index, query, { categories: ["topic"], limit }).flatMap(({ entry }) => getFigure(entry.id) ?? []);
}

/**
 * The figure an argument names: an id ("figures/DampedPendulumScene",
 * "play/black-hole"), a scene id or playground slug alone, an embed or
 * playground address, or words to search with.
 */
export function resolveFigure(input: string): FigureEntry | undefined {
  let text = input.trim();
  try {
    if (/^https?:\/\//i.test(text)) text = new URL(text).pathname;
  } catch {
    // Not an address: read it as written.
  }
  const parts = text.split(/[?#]/)[0].split("/").filter(Boolean);
  if (parts.at(-1) === "run" && parts.at(-3) === "play") parts.pop();
  const last = parts.at(-1) ?? "";
  const head = parts.at(-2);
  const named =
    head === "play"
      ? getFigure(`play/${last}`)
      : head === "figure" || head === "figures"
        ? getFigure(`figures/${last}`)
        : parts.length === 1
          ? (getFigure(`figures/${last}`) ?? getFigure(`figures/${last}Scene`) ?? getFigure(`play/${last}`))
          : undefined;
  return named ?? searchFigures(input, 1)[0];
}

/** The closest figures to words that matched nothing as a whole. */
export function suggestFigures(input: string, limit = 5): FigureEntry[] {
  const whole = searchFigures(input, limit);
  if (whole.length > 0) return whole;
  const seen = new Set<string>();
  const out: FigureEntry[] = [];
  const words = subjectWords(index ?? [], input).filter((w) => w.length > 2);
  for (const word of words.sort((a, b) => b.length - a.length)) {
    for (const hit of searchFigures(word, limit)) {
      if (seen.has(hit.id) || out.length >= limit) continue;
      seen.add(hit.id);
      out.push(hit);
    }
  }
  return out;
}

export interface FigureCard {
  id: string;
  kind: FigureKind;
  title: string;
  caption: string;
  /** The page to cite and open: the article, or the playground. */
  url: string;
  articleTitle: string | null;
  /** The chrome-free page the widget frames, with the chosen settings on it when there are any. */
  embedUrl: string;
  /** The settings this figure accepts; empty for most figures and for every playground. */
  params: FigureParamSpec[];
  /** The settings this card was asked to open with, already checked; null for the article's own. */
  applied: FigureParams | null;
}

/** A figure with its addresses in one language. A figure without a Hebrew caption keeps its English one. */
export function figureCard(
  figure: FigureEntry,
  locale: Locale = defaultLocale,
  /** Settings already checked with `checkFigureParams`; never raw input. */
  chosen: FigureParams | null = null,
): FigureCard {
  const play = figure.kind === "playground" ? playText(figure.key, locale) : null;
  const params = figure.kind === "figure" ? figureParamSpecs(figure.key) : [];
  const applied = chosen && params.length > 0 && Object.keys(chosen).length > 0 ? chosen : null;
  // Title and caption stay in one language: Hebrew only when both are there.
  const hebrew = locale === "he" && figure.titleHe !== null;
  const embedUrl = SITE.localizedUrl(figure.embedPath, locale);
  return {
    id: figure.id,
    kind: figure.kind,
    title: play?.title || (hebrew ? figure.titleHe! : figure.title),
    caption: play?.subtitle || (hebrew ? (figure.captionHe ?? "") : figure.caption),
    url: SITE.localizedUrl(figure.pagePath, locale),
    articleTitle: (locale === "he" && figure.articleTitleHe) || figure.articleTitle,
    embedUrl: applied ? withFigureParams(embedUrl, applied) : embedUrl,
    params,
    applied,
  };
}

const WORDS = {
  en: {
    playground: "Interactive playground",
    figure: "Interactive figure",
    on: "on",
    live: "Open it live",
    playPage: "Playground page",
    article: "Article",
    applied: "Shown with",
  },
  he: {
    playground: "מעבדה אינטראקטיבית",
    figure: "איור אינטראקטיבי",
    on: "באתר",
    live: "לפתיחה חיה",
    playPage: "עמוד המעבדה",
    article: "המאמר",
    applied: "מוצג עם",
  },
} as const satisfies Record<Locale, Record<string, string>>;

/** The figure as Markdown: complete without the widget, with both addresses. */
export function figureMarkdown(card: FigureCard, locale: Locale = defaultLocale): string {
  const isPlay = card.kind === "playground";
  const w = WORDS[locale] ?? WORDS.en;
  return [
    `# ${card.title}`,
    `${isPlay ? w.playground : w.figure} ${w.on} ${SITE.name}.`,
    card.caption,
    card.applied
      ? `${w.applied}: ${Object.entries(card.applied)
          .map(([name, value]) => `${name} = ${value}`)
          .join(", ")}`
      : "",
    [
      `${w.live}: ${card.embedUrl}`,
      isPlay ? `${w.playPage}: ${card.url}` : `${w.article}${card.articleTitle ? ` (${card.articleTitle})` : ""}: ${card.url}`,
    ].join("\n"),
  ]
    .filter(Boolean)
    .join("\n\n");
}
