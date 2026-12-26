// What the MCP server knows without a database round-trip: the registries of
// topics, dictionary terms, physicists and equations, the formulas inside
// the articles (./formulas.ts) and the live figures (./figures.ts). Pure, so the tests run it as is.

import { locales } from "@/i18n/config";
import { getBranch, getLiveBranches } from "@/lib/content/branches";
import { EQUATIONS } from "@/lib/content/equations";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { titleFromSlug } from "@/lib/search/build-index";
import { prepareEntries, search, type SearchCategory, type SearchEntry } from "@/lib/search/match";
import { SITE } from "@/lib/seo/config";
import { toTitleCase } from "@/lib/seo/title";
import { searchFigures } from "./figures";
import { formulaName, searchFormulas } from "./formulas";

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

function entries(): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const branch of getLiveBranches()) {
    for (const topic of branch.topics) {
      if (topic.status !== "live") continue;
      out.push({
        id: `topic:${branch.slug}/${topic.slug}`,
        category: "topic",
        title: toTitleCase(topic.title),
        subtitle: topic.subtitle,
        keywords: toTitleCase(branch.title),
        href: `/${branch.slug}/${topic.slug}`,
      });
    }
  }
  for (const term of GLOSSARY) {
    out.push({
      id: `dictionary:${term.slug}`,
      category: "dictionary",
      title: titleFromSlug(term.slug),
      subtitle: `Dictionary ${term.category}`,
      href: `/dictionary/${term.slug}`,
    });
  }
  for (const person of PHYSICISTS) {
    out.push({
      id: `physicist:${person.slug}`,
      category: "physicist",
      title: titleFromSlug(person.slug),
      subtitle: `${person.nationality} physicist, ${person.born}–${person.died}`,
      href: `/physicists/${person.slug}`,
    });
  }
  for (const equation of EQUATIONS) {
    out.push({
      // The site's search has no category for equations; the kind is read
      // back from the id, so "topic" here only picks a bucket.
      id: `equation:${equation.slug}`,
      category: "topic",
      title: titleFromSlug(equation.slug),
      subtitle: `Equation: ${equation.latex}`,
      keywords: equation.relatedTopicSlugs.map(titleFromSlug).join(" "),
      href: `/equations/${equation.slug}`,
    });
  }
  return out;
}

const kindOf = (id: string) => id.slice(0, id.indexOf(":")) as CatalogKind;

let index: ReturnType<typeof prepareEntries> | undefined;

/**
 * Search titles and one-line summaries across the site, best match first.
 * Live figures have an index of their own and are returned only when asked
 * for by kind: there are several hundred, and they would crowd out the pages.
 */
export function searchCatalog(query: string, kind?: CatalogKind, limit = 8): CatalogHit[] {
  if (kind === "figure") {
    return searchFigures(query, limit).map((figure) => ({
      kind: "figure",
      id: figure.id,
      title: figure.title,
      summary: figure.caption,
      path: figure.id,
      // The page a reader would open: the article the figure is in, or the playground.
      url: SITE.buildUrl(figure.pagePath),
    }));
  }
  index ??= prepareEntries(entries());
  const categories: SearchCategory[] = !kind
    ? ["topic", "dictionary", "physicist"]
    : kind === "equation"
      ? ["topic"]
      : [kind];
  // Topics and equations share a bucket and the equations are many, so ask
  // for far more than the limit before sorting the hits out by kind.
  const { groups } = search(index, query, { categories, limit: BUCKET_LIMIT });
  const pages = groups
    .flatMap((group) => group.hits)
    .filter(({ entry }) => !kind || kindOf(entry.id) === kind)
    .map(({ entry, score }) => ({
      score,
      hit: {
        kind: kindOf(entry.id),
        id: (entry.href ?? "/").slice(1),
        title: entry.title,
        summary: entry.subtitle,
        path: entry.id.slice(entry.id.indexOf(":") + 1),
        url: SITE.buildUrl(entry.href ?? "/"),
      } satisfies CatalogHit,
    }));
  // Asked for equations: the formulas inside the articles as well, by the
  // same score. An index equation wins a tie, since it can also be evaluated.
  const formulas =
    kind === "equation"
      ? searchFormulas(query, limit).map(({ formula, score }) => ({
          score: score - 1,
          hit: {
            kind: "equation",
            id: formula.id,
            title: formulaName(formula),
            summary: `Formula: ${formula.tex}`,
            path: formula.id,
            url: SITE.buildUrl(formula.pagePath),
          } satisfies CatalogHit,
        }))
      : [];
  const ranked = [...pages, ...formulas].sort((a, b) => b.score - a.score);
  return (kind ? ranked.slice(0, limit) : withShares(ranked, limit)).map(({ hit }) => hit);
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
