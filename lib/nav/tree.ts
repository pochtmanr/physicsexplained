import type { Branch } from "@/lib/content/types";

/**
 * The navbar's view of the content registry: branch → module → topic, with
 * localised titles and each module's topics in reading order. Pure data, so
 * the desktop menu, the phone sheet and the tests all build it the same way.
 */

export interface NavTopic {
  slug: string;
  title: string;
  /** Figure number from the eyebrow ("FIG.16 · OSCILLATIONS" → 16). */
  fig: number | null;
  minutes: number;
  live: boolean;
  href: string;
}

export interface NavModule {
  slug: string;
  title: string;
  index: number;
  topics: NavTopic[];
  liveCount: number;
  /** The module's section on its branch page, or null when nothing is live. */
  href: string | null;
}

export interface NavBranch {
  slug: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  live: boolean;
  modules: NavModule[];
  liveCount: number;
  href: string;
}

/** Message overrides, keyed by slug. Anything missing falls back to the registry. */
export interface NavLabels {
  branches?: Record<string, { title?: string; subtitle?: string } | undefined>;
  modules?: Record<string, string | undefined>;
  topics?: Record<string, { title?: string } | undefined>;
}

export function figNumber(eyebrow: string): number | null {
  const match = eyebrow.match(/FIG\.\s*(\d+)/i);
  return match ? parseInt(match[1], 10) : null;
}

export function buildNavTree(
  branches: readonly Branch[],
  labels: NavLabels = {},
): NavBranch[] {
  return branches.map((branch) => {
    const modules: NavModule[] = branch.modules
      .map((mod) => {
        const topics: NavTopic[] = branch.topics
          .map((topic, order) => ({ topic, order }))
          .filter(({ topic }) => topic.module === mod.slug && topic.status !== "draft")
          .map(({ topic, order }) => ({
            order,
            slug: topic.slug,
            title: labels.topics?.[topic.slug]?.title ?? topic.title,
            fig: figNumber(topic.eyebrow),
            minutes: topic.readingMinutes,
            live: topic.status === "live",
            href: `/${branch.slug}/${topic.slug}`,
          }))
          // Reading order is the figure number; the registry array is not sorted.
          .sort(
            (a, b) =>
              (a.fig ?? Number.MAX_SAFE_INTEGER) - (b.fig ?? Number.MAX_SAFE_INTEGER) ||
              a.order - b.order,
          )
          .map(({ order: _order, ...topic }) => topic);
        const liveCount = topics.filter((t) => t.live).length;
        return {
          slug: mod.slug,
          title: labels.modules?.[mod.slug] ?? mod.title,
          index: mod.index,
          topics,
          liveCount,
          href: liveCount > 0 ? `/${branch.slug}#module-${mod.slug}` : null,
        };
      })
      .filter((mod) => mod.topics.length > 0)
      .sort((a, b) => a.index - b.index);

    return {
      slug: branch.slug,
      title: labels.branches?.[branch.slug]?.title ?? branch.title,
      eyebrow: branch.eyebrow,
      subtitle: labels.branches?.[branch.slug]?.subtitle ?? branch.subtitle,
      live: branch.status === "live",
      modules,
      liveCount: modules.reduce((sum, mod) => sum + mod.liveCount, 0),
      href: `/${branch.slug}`,
    };
  });
}

export interface NavLocation {
  branch: NavBranch;
  module: NavModule;
  topic: NavTopic;
}

/** Find a topic in the tree by its two slugs. */
export function findTopic(
  tree: readonly NavBranch[],
  branchSlug: string,
  topicSlug: string,
): NavLocation | null {
  const branch = tree.find((b) => b.slug === branchSlug);
  if (!branch) return null;
  for (const mod of branch.modules) {
    const topic = mod.topics.find((t) => t.slug === topicSlug);
    if (topic) return { branch, module: mod, topic };
  }
  return null;
}

/**
 * Where a locale-free pathname sits in the tree: a topic page (or a page
 * under it, such as a problem) resolves to its topic, anything else to null.
 */
export function locateTopic(
  tree: readonly NavBranch[],
  pathname: string,
): NavLocation | null {
  const [branchSlug, topicSlug] = pathname.split("/").filter(Boolean);
  if (!branchSlug || !topicSlug) return null;
  return findTopic(tree, branchSlug, topicSlug);
}

/** The branch a pathname belongs to, for a branch page or a topic page. */
export function locateBranch(
  tree: readonly NavBranch[],
  pathname: string,
): NavBranch | null {
  const [branchSlug] = pathname.split("/").filter(Boolean);
  return tree.find((b) => b.slug === branchSlug) ?? null;
}

/**
 * The live topic that follows `from` in the order the menu shows: the rest of
 * its module, then the following modules, then the following branches.
 */
export function nextLiveTopic(
  tree: readonly NavBranch[],
  from: NavLocation,
): NavLocation | null {
  const all: NavLocation[] = tree.flatMap((branch) =>
    branch.modules.flatMap((mod) =>
      mod.topics.filter((t) => t.live).map((topic) => ({ branch, module: mod, topic })),
    ),
  );
  const at = all.findIndex((l) => l.topic.href === from.topic.href);
  return at === -1 ? null : (all[at + 1] ?? null);
}
