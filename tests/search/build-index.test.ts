import { describe, expect, it } from "vitest";
import { BRANCHES } from "@/lib/content/branches";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import type { Branch } from "@/lib/content/types";
import { buildNavTree } from "@/lib/nav/tree";
import { buildSearchIndex, titleFromSlug } from "@/lib/search/build-index";
import { prepareEntries, search } from "@/lib/search/match";

const topic = (slug: string, fig: number, module: string, status = "live") => ({
  slug,
  title: slug.toUpperCase(),
  eyebrow: `FIG.${fig} · X`,
  subtitle: "",
  readingMinutes: fig + 4,
  status: status as "live" | "draft" | "coming-soon",
  module,
});

const SAMPLE: Branch[] = [
  {
    slug: "classical-mechanics",
    index: 1,
    title: "CLASSICAL MECHANICS",
    eyebrow: "§ 01",
    subtitle: "Cannonballs and planets.",
    description: "",
    status: "live",
    modules: [
      { slug: "motion", title: "Motion", index: 1 },
      { slug: "later", title: "Later", index: 2 },
    ],
    topics: [
      topic("kepler", 2, "motion"),
      topic("pendulum", 1, "motion"),
      topic("hidden", 3, "motion", "draft"),
      topic("chaos", 4, "later", "coming-soon"),
    ],
  },
];

const LABELS = {
  branches: { "classical-mechanics": { title: "מכניקה קלאסית", subtitle: "כדורי תותח" } },
  modules: { motion: "תנועה" },
  topics: { pendulum: { title: "המטוטלת" } },
};

const build = (labels = {}) =>
  buildSearchIndex({
    tree: buildNavTree(SAMPLE, labels),
    registry: SAMPLE,
    physicists: [
      { slug: "isaac-newton", born: "1642", died: "1727", nationality: "English", relatedTopics: [] },
    ],
    glossary: [{ slug: "pendulum-clock", category: "instrument" }],
    labels: {
      nationalities: { English: "אנגלי" },
      glossaryCategories: { instrument: "מכשיר" },
    },
  });

const byId = (entries: ReturnType<typeof build>, id: string) => {
  const found = entries.find((e) => e.id === id);
  if (!found) throw new Error(`no entry ${id}`);
  return found;
};

describe("titleFromSlug", () => {
  it("title-cases a slug", () => {
    expect(titleFromSlug("isaac-newton")).toBe("Isaac Newton");
    expect(titleFromSlug("x-ray")).toBe("X Ray");
  });
});

describe("buildSearchIndex", () => {
  it("gives a topic its branch and module as the trail, and its minutes", () => {
    const pendulum = byId(build(), "topic:classical-mechanics/pendulum");
    expect(pendulum).toMatchObject({
      category: "topic",
      title: "PENDULUM",
      crumbs: ["CLASSICAL MECHANICS", "Motion"],
      href: "/classical-mechanics/pendulum",
      minutes: 5,
    });
  });

  it("uses the reader's language and keeps the English title as a keyword", () => {
    const entries = build(LABELS);
    const pendulum = byId(entries, "topic:classical-mechanics/pendulum");
    expect(pendulum.title).toBe("המטוטלת");
    expect(pendulum.crumbs).toEqual(["מכניקה קלאסית", "תנועה"]);
    expect(pendulum.keywords).toBe("PENDULUM");
    expect(byId(entries, "branch:classical-mechanics")).toMatchObject({
      title: "מכניקה קלאסית",
      subtitle: "כדורי תותח",
      keywords: "CLASSICAL MECHANICS",
    });
    // Nothing to add when the title is already the registry's.
    expect(byId(entries, "topic:classical-mechanics/kepler").keywords).toBeUndefined();

    const res = search(prepareEntries(entries), "pendulum");
    expect(res.groups.find((g) => g.category === "topic")?.hits[0].entry.title).toBe("המטוטלת");
  });

  it("does not offer coming-soon topics or empty modules as links, and skips drafts", () => {
    const entries = build();
    expect(byId(entries, "topic:classical-mechanics/chaos").href).toBeNull();
    expect(byId(entries, "module:classical-mechanics/later").href).toBeNull();
    expect(entries.some((e) => e.id.endsWith("/hidden"))).toBe(false);
  });

  it("makes modules searchable, linking to their section of the branch page", () => {
    expect(byId(build(), "module:classical-mechanics/motion")).toMatchObject({
      category: "module",
      title: "Motion",
      subtitle: "CLASSICAL MECHANICS",
      href: "/classical-mechanics#module-motion",
    });
  });

  it("names physicists and terms from their slugs, with localised details", () => {
    const entries = build();
    expect(byId(entries, "physicist:isaac-newton")).toMatchObject({
      title: "Isaac Newton",
      subtitle: "⁦1642–1727⁩ · אנגלי",
      href: "/physicists/isaac-newton",
    });
    expect(byId(entries, "dictionary:pendulum-clock")).toMatchObject({
      title: "Pendulum Clock",
      subtitle: "מכשיר",
      href: "/dictionary/pendulum-clock",
    });
  });

  it("falls back to the registry's wording when a label is missing", () => {
    const entries = buildSearchIndex({
      tree: [],
      physicists: [
        { slug: "a-b", born: "1900", died: "", nationality: "Swiss", relatedTopics: [] },
      ],
      glossary: [{ slug: "c", category: "unit" }],
    });
    expect(entries.map((e) => e.subtitle)).toEqual(["⁦1900⁩ · Swiss", "unit"]);
  });
});

describe("the real registry", () => {
  const entries = buildSearchIndex({
    tree: buildNavTree(BRANCHES),
    registry: BRANCHES,
    physicists: PHYSICISTS,
    glossary: GLOSSARY,
  });

  it("has unique ids", () => {
    expect(new Set(entries.map((e) => e.id)).size).toBe(entries.length);
  });

  it("covers every physicist and term", () => {
    expect(entries.filter((e) => e.category === "physicist")).toHaveLength(PHYSICISTS.length);
    expect(entries.filter((e) => e.category === "dictionary")).toHaveLength(GLOSSARY.length);
  });

  it("only links topics that are live", () => {
    const live = new Set(
      BRANCHES.flatMap((b) =>
        b.topics.filter((t) => t.status === "live").map((t) => `/${b.slug}/${t.slug}`),
      ),
    );
    for (const e of entries.filter((e) => e.category === "topic" && e.href !== null)) {
      expect(live.has(e.href!)).toBe(true);
    }
  });

  it("finds the simple pendulum by two words in any order", () => {
    const res = search(prepareEntries(entries), "pendulum simple", { categories: ["topic"] });
    expect(res.groups[0].hits[0].entry.id).toBe("topic:classical-mechanics/the-simple-pendulum");
  });
});
