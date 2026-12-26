import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import en from "@/messages/en/common.json";
import he from "@/messages/he/common.json";
import { getAllRoutes } from "@/lib/content/branches";

// The /connect page reads these keys by name; a card without its pop-up text
// would show a raw key. The lists mirror WHAT and ADD_STEPS in the page.
const CARDS = ["read", "equation", "solve", "plot", "timeline", "figure", "lesson"] as const;
const STEPS = ["open", "paste", "use"] as const;
const page = readFileSync("app/[locale]/connect/page.tsx", "utf8");

type Item = { title: string; text: string; more: { p1: string; p2: string; prompt: string; links: Record<string, string> } };

describe.each([
  ["en", en.pages.connect],
  ["he", he.pages.connect],
] as const)("connect page strings (%s)", (_locale, c) => {
  it("has a pop-up for every card, with a label for each of its links", () => {
    const items = c.what.items as Record<string, Item>;
    expect(Object.keys(items).sort()).toEqual([...CARDS].sort());
    for (const key of CARDS) {
      const { more } = items[key];
      for (const text of [more.p1, more.p2, more.prompt]) expect(text.length, key).toBeGreaterThan(10);
      // The page lists each card's links on the line that names its key.
      const hrefs = new RegExp(`key: "${key}",[^}]*?links: \\[([^\\]]*)\\]`, "s").exec(page)?.[1].match(/"[^"]+"/g) ?? [];
      expect(hrefs.length, key).toBeGreaterThan(0);
      expect(Object.keys(more.links).length, key).toBe(hrefs.length);
    }
  });

  it("explains each step of adding it, for both assistants", () => {
    for (const who of ["claude", "chatgpt"] as const) {
      for (const step of STEPS) {
        expect(c.add[who].steps[step].title).toBeTruthy();
        expect(c.add[who].steps[step].text).toBeTruthy();
      }
    }
    expect(c.add.agents.claudeCodeNote).toBeTruthy();
    expect(c.add.agents.configNote).toBeTruthy();
  });
});

describe("connect page", () => {
  it("links its pop-ups to topic pages that exist", () => {
    const routes = new Set(getAllRoutes().map((r) => (r.startsWith("/") ? r : `/${r}`)));
    const topicLinks = [...page.matchAll(/"(\/(?:classical-mechanics|relativity|electromagnetism|quantum|thermodynamics)\/[a-z-]+)"/g)].map((m) => m[1]);
    expect(topicLinks.length).toBeGreaterThan(0);
    for (const href of topicLinks) expect(routes.has(href), href).toBe(true);
  });

  it("keeps the same keys in both languages", () => {
    const keys = (value: unknown, path = ""): string[] =>
      typeof value === "object" && value !== null
        ? Object.entries(value).flatMap(([k, v]) => keys(v, `${path}.${k}`))
        : [path];
    expect(keys(he.pages.connect).sort()).toEqual(keys(en.pages.connect).sort());
  });

  it("never lets a grid or a code block widen the page", () => {
    // Every grid has a shrinkable base column, and commands scroll in their own box.
    expect(page).toContain('const GRID = "grid grid-cols-[minmax(0,1fr)]');
    expect(page).toMatch(/const CARD = clsx\(surface\.card, "min-w-0/);
    expect(page).toContain("break-all");
  });
});
