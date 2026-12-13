import { describe, expect, it } from "vitest";
import type { Branch } from "@/lib/content/types";
import { BRANCHES } from "@/lib/content/branches";
import {
  buildNavTree,
  figNumber,
  findTopic,
  locateBranch,
  locateTopic,
  nextLiveTopic,
} from "@/lib/nav/tree";

const topic = (slug: string, fig: number, module: string, status = "live") => ({
  slug,
  title: slug.toUpperCase(),
  eyebrow: `FIG.${fig} · X`,
  subtitle: "",
  readingMinutes: 5,
  status: status as "live" | "draft" | "coming-soon",
  module,
});

const SAMPLE: Branch[] = [
  {
    slug: "classical-mechanics",
    index: 1,
    title: "CLASSICAL MECHANICS",
    eyebrow: "§ 01",
    subtitle: "sub",
    description: "",
    status: "live",
    modules: [
      { slug: "waves", title: "Waves", index: 2 },
      { slug: "motion", title: "Motion", index: 1 },
      { slug: "empty", title: "Empty", index: 3 },
      { slug: "later", title: "Later", index: 4 },
    ],
    topics: [
      topic("kepler", 9, "motion"),
      topic("straight-line", 1, "motion"),
      topic("hidden", 2, "motion", "draft"),
      topic("standing", 12, "waves"),
      topic("someday", 30, "later", "coming-soon"),
    ],
  },
  {
    slug: "quantum",
    index: 5,
    title: "QUANTUM",
    eyebrow: "§ 05",
    subtitle: "",
    description: "",
    status: "coming-soon",
    modules: [],
    topics: [],
  },
];

describe("figNumber", () => {
  it("reads the figure number from an eyebrow", () => {
    expect(figNumber("FIG.16 · OSCILLATIONS")).toBe(16);
    expect(figNumber("§ 01")).toBeNull();
  });
});

describe("buildNavTree", () => {
  const tree = buildNavTree(SAMPLE, {
    branches: { "classical-mechanics": { title: "מכניקה" } },
    modules: { motion: "תנועה" },
    topics: { kepler: { title: "קפלר" } },
  });
  const [cm, quantum] = tree;

  it("orders modules by index and drops modules with no topics", () => {
    expect(cm.modules.map((m) => m.slug)).toEqual(["motion", "waves", "later"]);
  });

  it("orders a module's topics by figure number and leaves drafts out", () => {
    expect(cm.modules[0].topics.map((t) => t.slug)).toEqual(["straight-line", "kepler"]);
  });

  it("uses the message title when there is one and the registry title otherwise", () => {
    expect(cm.title).toBe("מכניקה");
    expect(cm.modules[0].title).toBe("תנועה");
    expect(cm.modules[1].title).toBe("Waves");
    expect(cm.modules[0].topics[1].title).toBe("קפלר");
    expect(cm.modules[0].topics[0].title).toBe("STRAIGHT-LINE");
  });

  it("counts live topics and links only modules that have one", () => {
    expect(cm.liveCount).toBe(3);
    expect(cm.modules[0].href).toBe("/classical-mechanics#module-motion");
    expect(cm.modules[2].liveCount).toBe(0);
    expect(cm.modules[2].href).toBeNull();
    expect(cm.modules[2].topics[0].live).toBe(false);
  });

  it("keeps a coming-soon branch, with nothing inside", () => {
    expect(quantum.live).toBe(false);
    expect(quantum.modules).toEqual([]);
  });

  it("finds where a pathname sits", () => {
    expect(locateTopic(tree, "/classical-mechanics/kepler")?.module.slug).toBe("motion");
    expect(locateTopic(tree, "/classical-mechanics/kepler/problems/3")?.topic.slug).toBe("kepler");
    expect(locateTopic(tree, "/classical-mechanics")).toBeNull();
    expect(locateTopic(tree, "/physicists/isaac-newton")).toBeNull();
    expect(locateBranch(tree, "/quantum")?.slug).toBe("quantum");
    expect(locateBranch(tree, "/dictionary")).toBeNull();
    expect(findTopic(tree, "classical-mechanics", "nope")).toBeNull();
  });
});

describe("the real registry", () => {
  const tree = buildNavTree(BRANCHES);

  it("reaches every live topic exactly once", () => {
    const inTree = tree.flatMap((b) =>
      b.modules.flatMap((m) => m.topics.filter((t) => t.live).map((t) => t.href)),
    );
    const live = BRANCHES.flatMap((b) =>
      b.topics.filter((t) => t.status === "live").map((t) => `/${b.slug}/${t.slug}`),
    );
    expect([...inTree].sort()).toEqual([...live].sort());
    expect(new Set(inTree).size).toBe(inTree.length);
  });
});

describe("nextLiveTopic", () => {
  const tree = buildNavTree(SAMPLE);
  const at = (slug: string) => findTopic(tree, "classical-mechanics", slug)!;

  it("follows the menu's order, across modules, skipping topics that are not live", () => {
    expect(nextLiveTopic(tree, at("straight-line"))?.topic.slug).toBe("kepler");
    expect(nextLiveTopic(tree, at("kepler"))?.topic.slug).toBe("standing");
    expect(nextLiveTopic(tree, at("standing"))).toBeNull();
  });
});
