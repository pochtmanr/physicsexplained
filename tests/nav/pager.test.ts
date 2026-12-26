import { describe, expect, it } from "vitest";
import { BRANCHES } from "@/lib/content/branches";
import { pageWindow, topicPager } from "@/lib/nav/pager";
import { buildNavTree } from "@/lib/nav/tree";

describe("pageWindow", () => {
  it("shows a short run in full", () => {
    expect(pageWindow(2, 3)).toEqual([1, 2, 3]);
    expect(pageWindow(1, 1)).toEqual([1]);
  });

  it("keeps the current page in the middle of a long run", () => {
    expect(pageWindow(6, 12)).toEqual([4, 5, 6, 7, 8]);
  });

  it("stays inside the run at both ends", () => {
    expect(pageWindow(1, 12)).toEqual([1, 2, 3, 4, 5]);
    expect(pageWindow(2, 12)).toEqual([1, 2, 3, 4, 5]);
    expect(pageWindow(12, 12)).toEqual([8, 9, 10, 11, 12]);
  });

  it("is empty for nothing", () => {
    expect(pageWindow(1, 0)).toEqual([]);
  });
});

describe("topicPager", () => {
  const tree = buildNavTree(BRANCHES);
  const live = tree.flatMap((b) =>
    b.modules.flatMap((m) => m.topics.filter((t) => t.live).map((t) => ({ b, m, t }))),
  );

  it("is null for an unknown topic", () => {
    expect(topicPager(tree, "quantum", "no-such-topic")).toBeNull();
  });

  it("walks every live topic in order and marks one current page", () => {
    live.forEach(({ b, m, t }, i) => {
      const pager = topicPager(tree, b.slug, t.slug);
      expect(pager).not.toBeNull();
      expect(pager!.prev?.topic.href ?? null).toBe(live[i - 1]?.t.href ?? null);
      expect(pager!.next?.topic.href ?? null).toBe(live[i + 1]?.t.href ?? null);
      expect(pager!.total).toBe(m.liveCount);
      expect(pager!.pages.length).toBe(Math.min(5, m.liveCount));
      const current = pager!.pages.filter((p) => p.current);
      expect(current).toHaveLength(1);
      expect(current[0].topic.slug).toBe(t.slug);
      expect(current[0].number).toBe(pager!.position);
    });
  });
});
