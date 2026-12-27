// The formulas inside the articles, beside the equations index: the numbered
// equations of every published topic article (EQ.01, …, collected from the
// MDX into topic-formulas.generated.ts) and the formulas of every full
// dictionary article. Pure: registries only, no React, no database.
//
// An index equation has symbols, units and rearrangements, and can be
// evaluated. These have the formula, the words the article puts with it and
// the page it is on.

import { localTitle, termName } from "./titles";
import { defaultLocale, type Locale } from "@/i18n/config";
import { getTopic } from "@/lib/content/branches";
import { EQUATIONS } from "@/lib/content/equations";
import { getTerm } from "@/lib/content/glossary";
import { getTermArticle, termArticleSlugs } from "@/lib/content/term-articles";
import { parseInlines } from "@/lib/content/term-markup";
import { inlineText } from "@/lib/present/slides";
import { titleFromSlug } from "@/lib/search/build-index";
import { prepareEntries, type SearchEntry } from "@/lib/search/match";
import { SITE } from "@/lib/seo/config";
import { isPublished } from "@/lib/seo/published";
import { toTitleCase } from "@/lib/seo/title";
import { resolveReferences } from "./references";
import type { EquationCard } from "./equation-card";
import { findEntries } from "./query";
import { TOPIC_FORMULAS } from "./topic-formulas.generated";

export const FORMULA_ID_PREFIX = "formulas/";

export interface FormulaEntry {
  /**
   * What `search` returns and `fetch` and `show_equation` take:
   * "formulas/{branch}/{topic}/EQ.03" or "formulas/dictionary/{slug}/2".
   */
  id: string;
  source: "topic" | "dictionary";
  tex: string;
  /** "EQ.03" as the article prints it; null for a dictionary formula. */
  number: string | null;
  /** Site path of the article the formula is in. */
  pagePath: string;
  /** The article's title, in English. */
  pageTitle: string;
  /** The section of a topic article the formula is in, where known. */
  section: Partial<Record<Locale, string>>;
  /** The words the article puts with the formula. English always; Hebrew where written. */
  text: Partial<Record<Locale, string>>;
  /** The topic article a dictionary formula is derived in. */
  derivedIn: string | null;
}

/** Article text without the site's link markup: "[[term:x|Name]]" reads "Name". */
const plain = (value: string): string => inlineText(parseInlines(value));

/**
 * A formula's TeX with what does not change its meaning taken out: white
 * space and the spacing commands (\\, \\; \\: \\! \\quad \\qquad). Nothing cleverer:
 * two spellings that differ in any other way count as two formulas.
 */
export function texKey(tex: string): string {
  return tex.replace(/\\(?:[,;:! ]|qquad\b|quad\b)/g, "").replace(/\s+/g, "");
}

/** The TeX of the indexed equations, by topic slug (the index names a topic without its branch). Read from EQUATIONS each time the list is built. */
function indexedTex(): Map<string, Set<string>> {
  const byTopic = new Map<string, Set<string>>();
  for (const equation of EQUATIONS) {
    for (const topic of equation.relatedTopicSlugs) {
      const slug = topic.split("/").at(-1) ?? topic;
      let keys = byTopic.get(slug);
      if (!keys) byTopic.set(slug, (keys = new Set()));
      keys.add(texKey(equation.latex));
    }
  }
  return byTopic;
}

function build(): FormulaEntry[] {
  const out: FormulaEntry[] = [];
  const indexed = indexedTex();
  for (const formula of TOPIC_FORMULAS) {
    if (!isPublished("topic", formula.topic)) continue;
    // Already an equation of the index for this topic: that entry is the one to show.
    if (indexed.get(formula.topic.split("/")[1] ?? "")?.has(texKey(formula.tex))) continue;
    const [branchSlug, topicSlug] = formula.topic.split("/");
    const topic = getTopic(branchSlug, topicSlug);
    out.push({
      id: `${FORMULA_ID_PREFIX}${formula.topic}/${formula.id}`,
      source: "topic",
      tex: formula.tex,
      number: formula.id,
      pagePath: `/${formula.topic}`,
      pageTitle: topic ? toTitleCase(topic.title) : titleFromSlug(topicSlug),
      section: { en: formula.en.section, ...(formula.he ? { he: formula.he.section } : {}) },
      text: { en: formula.en.lead, ...(formula.he ? { he: formula.he.lead } : {}) },
      derivedIn: null,
    });
  }
  for (const slug of termArticleSlugs()) {
    if (!getTerm(slug)) continue;
    const article = getTermArticle(slug);
    article?.formulas.forEach((formula, i) => {
      const derived = formula.topic ? `${formula.topic.branchSlug}/${formula.topic.topicSlug}` : null;
      out.push({
        id: `${FORMULA_ID_PREFIX}dictionary/${slug}/${i + 1}`,
        source: "dictionary",
        tex: formula.tex,
        number: null,
        pagePath: `/dictionary/${slug}`,
        pageTitle: termName(slug),
        section: {},
        text: { en: plain(formula.text.en), he: plain(formula.text.he) },
        derivedIn: derived && isPublished("topic", derived) ? derived : null,
      });
    });
  }
  return out;
}

let all: FormulaEntry[] | undefined;
let byId: Map<string, FormulaEntry> | undefined;
let index: ReturnType<typeof prepareEntries> | undefined;

/** Every formula on offer: topic articles first, then the dictionary. */
export function articleFormulas(): readonly FormulaEntry[] {
  return (all ??= build());
}

/** By id, with or without the "formulas/" in front, from a path or a page address. */
export function getFormula(id: string): FormulaEntry | undefined {
  byId ??= new Map(articleFormulas().map((f) => [f.id.toLowerCase(), f]));
  const key = id.trim().replace(/^\/+/, "").toLowerCase();
  return byId.get(key) ?? byId.get(`${FORMULA_ID_PREFIX}${key}`);
}

/** The formulas of one page ("relativity/time-dilation", "dictionary/entropy"), in the article's order. */
export function formulasOfPage(path: string): FormulaEntry[] {
  const pagePath = `/${path.replace(/^\/+/, "")}`;
  return articleFormulas().filter((f) => f.pagePath === pagePath);
}

/** What the numbers in a formula's words refer to: its own article's figures, equations and sections. */
const referencesOf = (formula: FormulaEntry, locale: Locale) => ({
  topic: formula.source === "topic" ? formula.pagePath.slice(1) : null,
  locale,
});

/** What a formula is called in a list: the section and article, without internal numbering. */
export function formulaName(formula: FormulaEntry, locale: Locale = defaultLocale): string {
  const section = formula.section[locale] || formula.section[defaultLocale];
  const page = localTitle(formula.pagePath, formula.pageTitle, locale);
  const name = section && section !== formula.pageTitle && section !== page ? `${section} · ${page}` : page;
  return resolveReferences(name, referencesOf(formula, locale));
}

export interface FormulaHit {
  formula: FormulaEntry;
  score: number;
}

/**
 * Formulas by words in the article's title, the section and the text beside
 * the formula, in either language. Best first; the score is on the scale of
 * the site's search, so the hits can be merged with the equations index.
 */
export function searchFormulas(query: string, limit = 8): FormulaHit[] {
  index ??= prepareEntries(
    articleFormulas().map(
      (f): SearchEntry => ({
        id: f.id,
        category: "topic",
        title: f.section.en ? `${f.section.en} ${f.pageTitle}` : f.pageTitle,
        subtitle: f.text.en ?? "",
        keywords: [f.section.he, f.text.he, f.number].filter(Boolean).join(" "),
        href: f.pagePath,
      }),
    ),
  );
  return findEntries(index, query, { categories: ["topic"], limit }).flatMap(({ entry, score }) => {
      const formula = getFormula(entry.id);
      return formula ? [{ formula, score }] : [];
    });
}

/**
 * The formula as the card `show_equation` draws: the formula, the article's
 * words about it and the page it is on. It has no symbol table and cannot be
 * evaluated.
 */
export function formulaCard(formula: FormulaEntry, locale: Locale = defaultLocale): EquationCard {
  const url = SITE.localizedUrl(formula.pagePath, locale);
  // The page the formula is on is the card's own link; only other pages are listed.
  const topics: EquationCard["topics"] = [];
  if (formula.derivedIn) {
    const [branchSlug, topicSlug] = formula.derivedIn.split("/");
    const topic = getTopic(branchSlug, topicSlug);
    topics.push({
      title: localTitle(formula.derivedIn, topic ? toTitleCase(topic.title) : titleFromSlug(topicSlug), locale),
      url: SITE.localizedUrl(`/${formula.derivedIn}`, locale),
    });
  }
  return {
    slug: formula.id,
    locale: formula.text[locale] ? locale : defaultLocale,
    name: formulaName(formula, locale),
    kind: null,
    latex: formula.tex,
    whatItSolves: resolveReferences(formula.text[locale] || formula.text[defaultLocale] || "", referencesOf(formula, locale)),
    whenToUse: "",
    whenNotTo: "",
    commonMistakes: "",
    validity: null,
    symbols: [],
    forms: [],
    canSolveFor: [],
    topics,
    url,
  };
}
