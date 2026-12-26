// The live figures and playgrounds the connector can show in a chat, each at
// a chrome-free page of this site (app/[locale]/embed/). Pure: registries
// only, no React, no database.
//
// What is offered:
//   - a figure: a scene in GENERATED_SCENE_META that an article uses
//     (`topicSlug` set), whose article is published, and whose caption says
//     more than the scene's name. Scenes no article uses have neither a
//     caption nor a page to cite, and are left out.
//   - a playground: every entry of /play.
// A figure runs with the props its article gives it. The few scenes with a
// schema in SCENE_CATALOG also take settings chosen by the assistant, checked
// against that schema here and again in the page (lib/embed/figure-params.ts).

import { defaultLocale, type Locale } from "@/i18n/config";
import { SCENE_CATALOG } from "@/lib/ask/scene-catalog";
import {
  describeFigureParam,
  figureParamSpecs,
  withFigureParams,
  type FigureParams,
  type FigureParamSpec,
} from "@/lib/embed/figure-params";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { getBranch, getTopic } from "@/lib/content/branches";
import { fold, prepareEntries, search, type SearchEntry } from "@/lib/search/match";
import { SITE } from "@/lib/seo/config";
import { isPublished } from "@/lib/seo/published";
import { toTitleCase } from "@/lib/seo/title";
import homeHe from "@/messages/he/home.json";
import playEn from "@/messages/en/play.json";
import playHe from "@/messages/he/play.json";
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
] as const;

export interface FigureEntry {
  /** What `search` returns and `fetch` and `show_figure` take: "figures/{sceneId}" or "play/{slug}". */
  id: string;
  kind: FigureKind;
  /** The scene id, or the playground's slug: the last part of the embed address. */
  key: string;
  title: string;
  /** "FIG.03c" as printed in the article, when the figure is numbered. */
  figLabel: string | null;
  caption: string;
  /** The caption in Hebrew, written by hand (./figure-captions-he); null where there is none yet. */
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
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
}

/** The stored caption without the escapes and the "FIG.03 —" some carry in front. */
function cleanCaption(raw: string): string {
  const text = raw
    .replace(/\\u2014/g, "—")
    .replace(/^FIG\.\s?\S+\s+—\s+/i, "")
    .trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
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
      figLabel: null,
      caption: subtitle,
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
    const caption = cleanCaption(meta.caption);
    if (caption.length < 20 || fold(caption) === fold(name)) continue;
    const captionHe = Object.hasOwn(FIGURE_CAPTIONS_HE, sceneId) ? FIGURE_CAPTIONS_HE[sceneId] : null;
    const [branchSlug, topicSlug] = meta.topicSlug.split("/");
    const topic = getTopic(branchSlug, topicSlug);
    out.push({
      id: `figures/${sceneId}`,
      kind: "figure",
      key: sceneId,
      title: entry?.label ?? name,
      figLabel: meta.figLabel,
      caption,
      captionHe,
      pagePath: `/${meta.topicSlug}`,
      articleTitle: topic ? toTitleCase(topic.title) : null,
      articleTitleHe: HEBREW_TOPIC_TITLES[meta.topicSlug.split("/")[1] ?? ""]?.title ?? null,
      embedPath: `/embed/figure/${sceneId}`,
      keywords: [
        name,
        entry?.description,
        entry?.tags.join(" "),
        topic?.title,
        getBranch(branchSlug)?.title,
        "figure simulation interactive",
        // Hebrew words find a figure too.
        captionHe,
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
  const { groups } = search(index, query, { categories: ["topic"], limit });
  return groups.flatMap((g) => g.hits).flatMap(({ entry }) => getFigure(entry.id) ?? []);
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
  const words = input.split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2);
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
  figLabel: string | null;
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
  const embedUrl = SITE.localizedUrl(figure.embedPath, locale);
  return {
    id: figure.id,
    kind: figure.kind,
    title: play?.title || figure.title,
    figLabel: figure.figLabel,
    caption: play?.subtitle || (locale === "he" && figure.captionHe) || figure.caption,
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
    playRuns: "It runs in the browser: the reader changes the settings and the simulation responds.",
    figureRuns: "It runs in the browser: the reader can play and pause it and move its controls where it has them.",
    live: "Open it live",
    playPage: "Playground page",
    article: "Article",
    source: "Source",
    settings: "Settings that can be chosen with `params`",
    applied: "Shown with",
  },
  he: {
    playground: "מעבדה אינטראקטיבית",
    figure: "איור אינטראקטיבי",
    on: "באתר",
    playRuns: "המעבדה פועלת בדפדפן: הקורא משנה את ההגדרות וההדמיה מגיבה.",
    figureRuns: "האיור פועל בדפדפן: אפשר להפעיל ולעצור אותו, ולהזיז את הפקדים שיש בו.",
    live: "לפתיחה חיה",
    playPage: "עמוד המעבדה",
    article: "המאמר",
    source: "מקור",
    settings: "הגדרות שאפשר לבחור ב־`params`",
    applied: "מוצג עם",
  },
} as const satisfies Record<Locale, Record<string, string>>;

/** The figure as Markdown: complete without the widget, with both addresses. */
export function figureMarkdown(card: FigureCard, locale: Locale = defaultLocale): string {
  const isPlay = card.kind === "playground";
  const w = WORDS[locale] ?? WORDS.en;
  return [
    `# ${card.title}`,
    `${isPlay ? w.playground : `${w.figure}${card.figLabel ? ` (${card.figLabel})` : ""}`} ${w.on} ${SITE.name}.`,
    card.caption,
    isPlay ? w.playRuns : w.figureRuns,
    card.applied
      ? `${w.applied}: ${Object.entries(card.applied)
          .map(([name, value]) => `${name} = ${value}`)
          .join(", ")}`
      : "",
    // The names and ranges are the schema's own, in English.
    card.params.length > 0 ? `${w.settings}:\n${card.params.map((spec) => `- ${describeFigureParam(spec)}`).join("\n")}` : "",
    [
      `${w.live}: ${card.embedUrl}`,
      isPlay ? `${w.playPage}: ${card.url}` : `${w.article}${card.articleTitle ? ` (${card.articleTitle})` : ""}: ${card.url}`,
    ].join("\n"),
    `${w.source}: ${card.url}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
