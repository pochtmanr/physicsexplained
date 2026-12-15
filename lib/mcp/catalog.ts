// What the MCP server knows without a database round-trip: the registries of
// topics, dictionary terms and physicists. Pure, so the tests run it as is.

import { locales } from "@/i18n/config";
import { getBranch, getLiveBranches } from "@/lib/content/branches";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { titleFromSlug } from "@/lib/search/build-index";
import { prepareEntries, search, type SearchCategory, type SearchEntry } from "@/lib/search/match";
import { SITE } from "@/lib/seo/config";
import { toTitleCase } from "@/lib/seo/title";

export type CatalogKind = "topic" | "dictionary" | "physicist";

export interface CatalogHit {
  kind: CatalogKind;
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
  return out;
}

let index: ReturnType<typeof prepareEntries> | undefined;

/** Search titles and one-line summaries across the site, best match first. */
export function searchCatalog(query: string, kind?: CatalogKind, limit = 8): CatalogHit[] {
  index ??= prepareEntries(entries());
  const categories: SearchCategory[] = kind ? [kind] : ["topic", "dictionary", "physicist"];
  const { groups } = search(index, query, { categories, limit });
  return groups
    .flatMap((group) => group.hits)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => ({
      kind: entry.category as CatalogKind,
      title: entry.title,
      summary: entry.subtitle,
      path: entry.id.slice(entry.id.indexOf(":") + 1),
      url: SITE.buildUrl(entry.href ?? "/"),
    }));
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
