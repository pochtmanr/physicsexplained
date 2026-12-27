// What the MCP server knows without a database round-trip: the registries of
// topics, dictionary terms, physicists and equations, the formulas inside
// the articles (./formulas.ts) and the live figures (./figures.ts). Pure, so the tests run it as is.

import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { getBranch, getLiveBranches } from "@/lib/content/branches";
import { EQUATIONS } from "@/lib/content/equations";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { titleFromSlug } from "@/lib/search/build-index";
import { prepareEntries, type SearchCategory, type SearchEntry } from "@/lib/search/match";
import { SITE } from "@/lib/seo/config";
import { toTitleCase } from "@/lib/seo/title";
import homeHe from "@/messages/he/home.json";
import { figureCard, searchFigures, suggestFigures, type FigureEntry } from "./figures";
import { formulaName, searchFormulas } from "./formulas";
import { EQUATION_NAMES, HEBREW_TITLES } from "./names.generated";
import { findEntries, isHebrew, nearEntries } from "./query";

export type CatalogKind = "topic" | "dictionary" | "physicist" | "equation" | "figure";

export interface CatalogHit {
  kind: CatalogKind;
  /**
   * What `fetch` takes: the page's path on the site without the leading
   * slash, or for a live figure "figures/{sceneId}" or "play/{slug}".
   */
  id: string;
  title: string;
  summary: string;
  /** What the other tools take: "branch/topic", or a slug. */
  path: string;
  url: string;
}

const HEBREW_TOPICS: Record<string, { title?: string; subtitle?: string } | undefined> = homeHe.topics.items;
const HEBREW_BRANCHES: Record<string, { title?: string } | undefined> = homeHe.branches.items;

/** The Hebrew name of a page, where the site has one. */
function hebrewTitle(path: string): string | undefined {
  const [head, slug] = path.split("/");
  if (head === "equations") return EQUATION_NAMES[slug]?.he;
  return HEBREW_TITLES[path] ?? HEBREW_TOPICS[slug]?.title;
}

/**
 * Every page, titled in one language and searchable in both: the title in the
 * other language is a keyword. A page without a Hebrew title keeps its
 * English one.
 */
function entries(locale: Locale): SearchEntry[] {
  const he = locale === "he";
  const out: SearchEntry[] = [];
  const add = (id: string, category: SearchCategory, path: string, title: string, subtitle: string, keywords = "") => {
    const hebrew = hebrewTitle(path);
    out.push({
      id,
      category,
      title: (he && hebrew) || title,
      subtitle,
      keywords: [he ? title : hebrew, keywords].filter(Boolean).join(" "),
      href: `/${path}`,
    });
  };
  for (const branch of getLiveBranches()) {
    for (const topic of branch.topics) {
      if (topic.status !== "live") continue;
      const path = `${branch.slug}/${topic.slug}`;
      const subtitle = (he && HEBREW_TOPICS[topic.slug]?.subtitle) || topic.subtitle;
      const module = branch.modules.find((m) => m.slug === topic.module)?.title;
      add(`topic:${path}`, "topic", path, toTitleCase(topic.title), subtitle,
        [toTitleCase(branch.title), HEBREW_BRANCHES[branch.slug]?.title, module, he ? topic.subtitle : ""].filter(Boolean).join(" "));
    }
  }
  for (const term of GLOSSARY) {
    add(`dictionary:${term.slug}`, "dictionary", `dictionary/${term.slug}`, titleFromSlug(term.slug), he ? "ערך במילון" : `Dictionary term (${term.category})`);
  }
  for (const person of PHYSICISTS) {
    const years = [person.born, person.died].filter(Boolean).join("–");
    add(`physicist:${person.slug}`, "physicist", `physicists/${person.slug}`, titleFromSlug(person.slug), he ? `ביוגרפיה, ${years}` : `${person.nationality} physicist, ${years}`);
  }
  for (const equation of EQUATIONS) {
    // The site's search has no category for equations; the kind is read
    // back from the id, so "topic" here only picks a bucket.
    add(`equation:${equation.slug}`, "topic", `equations/${equation.slug}`,
      EQUATION_NAMES[equation.slug]?.en ?? titleFromSlug(equation.slug),
      `${he ? "משוואה" : "Equation"}: $${equation.latex}$`,
      [titleFromSlug(equation.slug), ...equation.relatedTopicSlugs.flatMap((slug) => [titleFromSlug(slug), HEBREW_TOPICS[slug]?.title])].filter(Boolean).join(" "));
  }
  return out;
}

const kindOf = (id: string) => id.slice(0, id.indexOf(":")) as CatalogKind;

const indexes = new Map<Locale, ReturnType<typeof prepareEntries>>();
function indexFor(locale: Locale) {
  let index = indexes.get(locale);
  if (!index) indexes.set(locale, (index = prepareEntries(entries(locale))));
  return index;
}

/** Hebrew words are answered in Hebrew unless a language is asked for. */
const languageOf = (query: string, locale?: Locale): Locale => locale ?? (isHebrew(query) ? "he" : defaultLocale);

const pageHit = (entry: SearchEntry, locale: Locale): CatalogHit => ({
  kind: kindOf(entry.id),
  id: (entry.href ?? "/").slice(1),
  title: entry.title,
  summary: entry.subtitle,
  path: entry.id.slice(entry.id.indexOf(":") + 1),
  url: SITE.localizedUrl(entry.href ?? "/", locale),
});

function figureHit(figure: FigureEntry, locale: Locale): CatalogHit {
  const card = figureCard(figure, locale);
  return {
    kind: "figure",
    id: figure.id,
    title: card.title,
    // A title that says it all leaves no caption: name the article instead.
    summary: card.caption || (locale === "he" ? `איור אינטראקטיבי מתוך ${card.articleTitle ?? card.title}` : `Interactive figure from the article ${card.articleTitle ?? card.title}`),
    path: figure.id,
    // The page a reader would open: the article the figure is in, or the playground.
    url: card.url,
  };
}

/**
 * Search titles and one-line summaries across the site, best match first.
 * Every subject word has to be found: an empty answer means there is no such
 * page, and `suggestCatalog` has the closest ones. Live figures have an index
 * of their own and are returned only when asked for by kind: there are
 * several hundred, and they would crowd out the pages.
 */
export function searchCatalog(query: string, kind?: CatalogKind, limit = 8, locale?: Locale): CatalogHit[] {
  const lang = languageOf(query, locale);
  if (kind === "figure") return searchFigures(query, limit).map((figure) => figureHit(figure, lang));
  const categories: SearchCategory[] = !kind
    ? ["topic", "dictionary", "physicist"]
    : kind === "equation"
      ? ["topic"]
      : [kind];
  // Topics and equations share a bucket and the equations are many, so ask
  // for far more than the limit before sorting the hits out by kind.
  const pages = findEntries(indexFor(lang), query, { categories, limit: BUCKET_LIMIT })
    .filter(({ entry }) => !kind || kindOf(entry.id) === kind)
    // Of pages that match equally well, the article comes before the entries about it.
    .map(({ entry, score }) => ({ score: kindOf(entry.id) === "topic" ? score + 2 : score, hit: pageHit(entry, lang) }));
  // Asked for equations: the formulas inside the articles as well, by the
  // same score. An index equation wins a tie, since it can also be evaluated.
  const formulas =
    kind === "equation"
      ? searchFormulas(query, limit).map(({ formula, score }) => ({
          score: score - 1,
          hit: {
            kind: "equation",
            id: formula.id,
            title: formulaName(formula, lang),
            summary: `${lang === "he" ? "נוסחה" : "Formula"}: $${formula.tex}$`,
            path: formula.id,
            url: SITE.localizedUrl(formula.pagePath, lang),
          } satisfies CatalogHit,
        }))
      : [];
  const ranked = [...pages, ...formulas].sort((a, b) => b.score - a.score);
  return (kind ? ranked.slice(0, limit) : withShares(ranked, limit)).map(({ hit }) => hit);
}

/** The closest pages to words that matched nothing as a whole; guesses, not answers. */
export function suggestCatalog(query: string, kind?: CatalogKind, limit = 5, locale?: Locale): CatalogHit[] {
  const lang = languageOf(query, locale);
  if (kind === "figure") return suggestFigures(query, limit).map((figure) => figureHit(figure, lang));
  const index = indexFor(lang).filter(({ entry }) => !kind || kindOf(entry.id) === kind);
  return nearEntries(index, query, limit).map(({ entry }) => pageHit(entry, lang));
}

/** How many hits to take from one bucket of the site search before sorting by kind. */
const BUCKET_LIMIT = 400;

/**
 * The best `limit` hits of a search across every kind, with a share kept for
 * each kind that matched: the best few of each first, the rest by score. The
 * equation index is large, and without this a word like "pendulum" returns
 * equations only and the article about it never shows.
 */
function withShares<T extends { score: number; hit: CatalogHit }>(ranked: readonly T[], limit: number): T[] {
  const kinds = [...new Set(ranked.map(({ hit }) => hit.kind))];
  if (kinds.length < 2) return ranked.slice(0, limit);
  const share = Math.max(1, Math.floor(limit / kinds.length));
  const kept = new Set<T>();
  for (const kind of kinds) {
    for (const item of ranked.filter(({ hit }) => hit.kind === kind).slice(0, share)) kept.add(item);
  }
  for (const item of ranked) {
    if (kept.size >= limit) break;
    kept.add(item);
  }
  return ranked.filter((item) => kept.has(item)).slice(0, limit);
}

/** The live topics as a Markdown list, by branch and module. Null: no such branch. */
export function topicList(branchSlug?: string): string | null {
  const branches = branchSlug
    ? [getBranch(branchSlug)].filter((b) => b !== undefined && b.status === "live")
    : getLiveBranches();
  if (branches.length === 0) return null;

  const lines: string[] = [];
  for (const branch of branches) {
    if (!branch) continue;
    lines.push(`# ${toTitleCase(branch.title)} (${branch.slug})`, "", branch.subtitle, "");
    for (const mod of [...branch.modules].sort((a, b) => a.index - b.index)) {
      const topics = branch.topics.filter((t) => t.module === mod.slug && t.status === "live");
      if (topics.length === 0) continue;
      lines.push(`## ${mod.title}`, "");
      for (const t of topics) {
        lines.push(
          `- ${toTitleCase(t.title)} — ${t.subtitle} (path: ${branch.slug}/${t.slug}, ${t.readingMinutes} min read)`,
        );
      }
      lines.push("");
    }
  }
  return lines.join("\n").trimEnd() + "\n";
}

/**
 * The two path parts a tool argument names. Accepts what a person would
 * paste: "relativity/time-dilation", "/he/dictionary/entropy", a full
 * address, with or without ".md".
 */
export function pathParts(input: string): string[] {
  let text = input.trim();
  try {
    if (/^https?:\/\//i.test(text)) text = new URL(text).pathname;
  } catch {
    // Not an address after all: read it as a path.
  }
  const parts = text
    .split(/[?#]/)[0]
    .replace(/\.md$/i, "")
    .split("/")
    .filter(Boolean);
  if (parts.length > 2 && (locales as readonly string[]).includes(parts[0])) parts.shift();
  if (parts.length > 2 && (parts[0] === "present" || parts[0] === "handout")) parts.shift();
  return parts;
}
