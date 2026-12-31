import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { z } from "zod";
import { PLAYGROUND_SLUGS } from "@/app/[locale]/play/_components/playground-meta";
import { blackHoleSchema } from "@/components/playgrounds/black-hole/schema";
import { electricFieldLabSchema } from "@/components/playgrounds/electric-field-lab/schema";
import { gasLabSchema } from "@/components/playgrounds/gas-lab/schema";
import { matterWaveLabSchema } from "@/components/playgrounds/matter-wave-lab/schema";
import { motionLabSchema } from "@/components/playgrounds/motion-lab/schema";
import { orbitalSchema } from "@/components/playgrounds/orbital-mechanics/schema";
import { phaseLabSchema } from "@/components/playgrounds/phase-lab/schema";
import { quantumLightLabSchema } from "@/components/playgrounds/quantum-light-lab/schema";
import { relativityLabSchema } from "@/components/playgrounds/relativity-lab/schema";
import { spacecraftSchema } from "@/components/playgrounds/spacecraft-globe/schema";
import { wormholeSchema } from "@/components/playgrounds/wormhole/schema";
import { PLAYGROUND_PAGES } from "@/lib/content/playground-pages";
import { FEATURED_PLAYGROUNDS, PLAYGROUND_LIST, sortPlaygrounds, type SortableCard } from "@/lib/content/playgrounds";
import { isPublished } from "@/lib/seo/published";

const SCHEMAS: Record<string, z.ZodObject<z.ZodRawShape>> = {
  "black-hole": blackHoleSchema,
  "electric-field-lab": electricFieldLabSchema,
  "gas-lab": gasLabSchema,
  "matter-wave-lab": matterWaveLabSchema,
  "motion-lab": motionLabSchema,
  "orbital-mechanics": orbitalSchema,
  "phase-lab": phaseLabSchema,
  "quantum-light-lab": quantumLightLabSchema,
  "relativity-lab": relativityLabSchema,
  spacecraft: spacecraftSchema,
  wormhole: wormholeSchema,
} as never;

/** Every { en, he } pair in a page. */
function texts(value: unknown, at = ""): { at: string; en: string; he: string }[] {
  if (!value || typeof value !== "object") return [];
  if ("en" in value && "he" in value) return [{ at, ...(value as { en: string; he: string }) }];
  return Object.entries(value).flatMap(([k, v]) => (k === "state" ? [] : texts(v, `${at}.${k}`)));
}

it("covers every registered playground, and no other", () => {
  const slugs = [...PLAYGROUND_SLUGS].sort();
  expect(PLAYGROUND_LIST.map((p) => p.slug).sort()).toEqual(slugs);
  expect(Object.keys(PLAYGROUND_PAGES).sort()).toEqual(slugs);
  expect(FEATURED_PLAYGROUNDS).toHaveLength(3);
});

describe.each(PLAYGROUND_LIST.map((p) => [p.slug, p] as const))("%s", (slug, info) => {
  const page = PLAYGROUND_PAGES[slug];

  it("has its pictures", () => {
    expect(existsSync(`public${info.image}`)).toBe(true);
    expect(existsSync(`lib/seo/og-templates/play/${slug}.jpg`)).toBe(true);
  });

  it("links to published pages only", () => {
    expect(info.topics.length).toBeGreaterThan(0);
    for (const ref of info.topics) expect([ref, isPublished("topic", `${ref.branch}/${ref.topic}`)]).toEqual([ref, true]);
    for (const ref of info.terms) expect([ref.slug, isPublished("glossary", ref.slug)]).toEqual([ref.slug, true]);
  });

  it("is written in both languages", () => {
    for (const text of texts({ ...page })) {
      expect(text.en.trim(), text.at).not.toBe("");
      expect(text.he, text.at).toMatch(/[\u0590-\u05FF]/);
    }
  });

  it("fits search results and small cards", () => {
    for (const locale of ["en", "he"] as const) {
      expect(page.seoTitle[locale].length, page.seoTitle[locale]).toBeLessThanOrEqual(60);
      expect(page.seoDescription[locale].length, page.seoDescription[locale]).toBeLessThanOrEqual(158);
    }
    expect(page.seoDescription.en.length, page.seoDescription.en).toBeGreaterThanOrEqual(120);
    expect(page.line.en.length, page.line.en).toBeLessThanOrEqual(40);
  });

  it("starts its experiments in states the simulation accepts", () => {
    const schema = SCHEMAS[slug];
    expect(new Set(page.tries.map((t) => t.id)).size).toBe(page.tries.length);
    for (const item of page.tries) {
      const result = schema.safeParse(item.state);
      expect([item.id, result.success ? null : result.error.issues]).toEqual([item.id, null]);
      // A misspelt field would be dropped without a word.
      expect(Object.keys(item.state).filter((k) => !(k in schema.shape))).toEqual([]);
      expect(result.data).toMatchObject(item.state);
    }
  });
});

describe("sortPlaygrounds", () => {
  const card = (slug: string, rest: Partial<SortableCard> = {}): SortableCard =>
    ({ slug, title: slug, branch: "m", is3D: false, added: "2026-01-01", rating: null, ...rest }) as SortableCard;
  const cards = [
    card("c", { featured: 1, is3D: true, branch: "z" }),
    card("b", { added: "2026-03-01", rating: 4 }),
    card("a", { rating: 4.5 }),
  ];
  const order = (sort: Parameters<typeof sortPlaygrounds>[1]) => sortPlaygrounds(cards, sort, "en").map((c) => c.slug);

  it("leaves the carousel's out of the featured order only", () => {
    expect(order("featured")).toEqual(["b", "a"]);
    expect(order("name")).toEqual(["a", "b", "c"]);
  });
  it("sorts by rating, date, dimension and branch", () => {
    expect(order("rating")).toEqual(["a", "b", "c"]);
    expect(order("newest")[0]).toBe("b");
    expect(order("threeD")[0]).toBe("c");
    expect(order("branch")).toEqual(["c", "b", "a"]);
  });
});
