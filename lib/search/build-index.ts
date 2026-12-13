import type { Branch, GlossaryTerm, Physicist } from "@/lib/content/types";
import type { NavBranch, NavLocation, NavModule } from "@/lib/nav/tree";
import type { SearchEntry } from "./match";

/**
 * Builds the search dialog's index from the nav tree (already in the reader's
 * language) and the two registries that have no localised names on the
 * client: physicists and dictionary terms, whose titles come from their slugs.
 */

export interface SearchIndexLabels {
  /** Nationality as written in the registry → localised. */
  nationalities?: Record<string, string | undefined>;
  /** Glossary category → localised, singular. */
  glossaryCategories?: Record<string, string | undefined>;
}

export interface SearchIndexSources {
  /** The localised tree, from `buildNavTree`. */
  tree: readonly NavBranch[];
  /**
   * The registry the tree was built from. Its English titles become hidden
   * keywords, so "pendulum" still finds the topic on the Hebrew site.
   */
  registry?: readonly Branch[];
  physicists?: readonly Physicist[];
  glossary?: readonly GlossaryTerm[];
  labels?: SearchIndexLabels;
}

/** "isaac-newton" → "Isaac Newton". */
export function titleFromSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

/** A hidden keyword, unless it only repeats what is already shown. */
const alias = (shown: string, other: string | undefined) =>
  other && other.toLowerCase() !== shown.toLowerCase() ? other : undefined;

export function branchEntry(branch: NavBranch, englishTitle?: string): SearchEntry {
  return {
    id: `branch:${branch.slug}`,
    category: "branch",
    title: branch.title,
    subtitle: branch.subtitle,
    keywords: alias(branch.title, englishTitle),
    href: branch.href,
  };
}

export function moduleEntry(
  branch: NavBranch,
  mod: NavModule,
  englishTitle?: string,
): SearchEntry {
  return {
    id: `module:${branch.slug}/${mod.slug}`,
    category: "module",
    title: mod.title,
    subtitle: branch.title,
    crumbs: [branch.title],
    keywords: alias(mod.title, englishTitle),
    href: mod.href,
  };
}

/** A topic with its branch and module as the trail. Not a link until it is live. */
export function topicEntry(
  { branch, module: mod, topic }: NavLocation,
  englishTitle?: string,
): SearchEntry {
  return {
    id: `topic:${branch.slug}/${topic.slug}`,
    category: "topic",
    title: topic.title,
    subtitle: `${branch.title} ${mod.title}`,
    crumbs: [branch.title, mod.title],
    keywords: alias(topic.title, englishTitle),
    href: topic.live ? topic.href : null,
    minutes: topic.minutes,
  };
}

export function buildSearchIndex({
  tree,
  registry = [],
  physicists = [],
  glossary = [],
  labels = {},
}: SearchIndexSources): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const branch of tree) {
    const source = registry.find((b) => b.slug === branch.slug);
    entries.push(branchEntry(branch, source?.title));
    for (const mod of branch.modules) {
      entries.push(
        moduleEntry(branch, mod, source?.modules.find((m) => m.slug === mod.slug)?.title),
      );
      for (const topic of mod.topics) {
        entries.push(
          topicEntry(
            { branch, module: mod, topic },
            source?.topics.find((t) => t.slug === topic.slug)?.title,
          ),
        );
      }
    }
  }

  for (const physicist of physicists) {
    const nationality =
      labels.nationalities?.[physicist.nationality] ?? physicist.nationality;
    // Isolated as left-to-right, so the years keep their order in Hebrew.
    const span = [physicist.born, physicist.died].filter(Boolean).join("–");
    const years = span ? `\u2066${span}\u2069` : "";
    entries.push({
      id: `physicist:${physicist.slug}`,
      category: "physicist",
      title: titleFromSlug(physicist.slug),
      subtitle: [years, nationality].filter(Boolean).join(" · "),
      href: `/physicists/${physicist.slug}`,
    });
  }

  for (const term of glossary) {
    entries.push({
      id: `dictionary:${term.slug}`,
      category: "dictionary",
      title: titleFromSlug(term.slug),
      subtitle: labels.glossaryCategories?.[term.category] ?? term.category,
      href: `/dictionary/${term.slug}`,
    });
  }

  return entries;
}
