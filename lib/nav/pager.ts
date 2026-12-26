import type { NavBranch, NavLocation, NavTopic } from "@/lib/nav/tree";

/** How many numbered places the pager shows at most. */
export const PAGER_SIZE = 5;

/**
 * The page numbers to show: all of them when they fit, otherwise a window of
 * `size` that slides with the reader, the current page in its middle and the
 * window kept inside 1…total at both ends. Pages count from 1.
 */
export function pageWindow(current: number, total: number, size = PAGER_SIZE): number[] {
  if (total <= 0 || size <= 0) return [];
  const count = Math.min(size, total);
  const first = Math.min(Math.max(1, current - Math.floor(count / 2)), total - count + 1);
  return Array.from({ length: count }, (_, i) => first + i);
}

export interface PagerPage {
  /** The topic's place among the live topics of its module, from 1. */
  number: number;
  topic: NavTopic;
  current: boolean;
}

export interface TopicPagerModel {
  /** The live topic before and after this one, in the menu's reading order. */
  prev: NavLocation | null;
  next: NavLocation | null;
  /** The numbered places: live topics of this topic's module, windowed. */
  pages: PagerPage[];
  /** This topic's number and the module's count of live topics. */
  position: number;
  total: number;
}

/**
 * Everything the pager at the foot of a topic shows. Previous and Next walk
 * every live topic in the order of the menu (module by module, branch by
 * branch); the numbers count the live topics of the current module. Null for
 * a topic that is not live or not in the tree.
 */
export function topicPager(
  tree: readonly NavBranch[],
  branchSlug: string,
  topicSlug: string,
): TopicPagerModel | null {
  const all: NavLocation[] = tree.flatMap((branch) =>
    branch.modules.flatMap((mod) =>
      mod.topics.filter((t) => t.live).map((topic) => ({ branch, module: mod, topic })),
    ),
  );
  const at = all.findIndex((l) => l.branch.slug === branchSlug && l.topic.slug === topicSlug);
  if (at === -1) return null;

  const here = all[at];
  const live = here.module.topics.filter((t) => t.live);
  const position = live.findIndex((t) => t.slug === topicSlug) + 1;
  const pages = pageWindow(position, live.length).map((number) => ({
    number,
    topic: live[number - 1],
    current: number === position,
  }));

  return {
    prev: all[at - 1] ?? null,
    next: all[at + 1] ?? null,
    pages,
    position,
    total: live.length,
  };
}
