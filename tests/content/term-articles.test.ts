import { vi } from "vitest";

vi.hoisted(() => {
  process.env.NEXT_PUBLIC_SUPABASE_URL ??= "https://example.supabase.co";
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??= "anon-test-key";
});

import { describe, expect, it } from "vitest";
import katex from "katex";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { resolveTopics } from "@/lib/content/branches";
import { splitCaption } from "@/lib/content/figure-caption";
import { getFigureGuide } from "@/lib/content/figure-guides";
import { SIMULATION_REGISTRY } from "@/lib/content/simulation-registry";
import { termArticleMarkdown } from "@/lib/content/term-article-markdown";
import { termBody } from "@/lib/content/term-article-blocks";
import { termArticleSource, termArticleSlugs } from "@/lib/content/term-articles";
import type { TermBlock } from "@/lib/content/term-articles/types";
import { parseInlines } from "@/lib/content/term-markup";
import { guidedScene } from "@/lib/content/visualization-scenes";
import type { Inline } from "@/lib/content/blocks";

const terms = new Set(GLOSSARY.map((t) => t.slug));
const people = new Set(PHYSICISTS.map((p) => p.slug));

/** Every `{ en, he }` pair inside a value, with the path to it. */
function localized(value: unknown, path = ""): [string, { en: string; he: string }][] {
  if (typeof value !== "object" || value === null) return [];
  if (typeof (value as { en?: unknown }).en === "string") {
    return [[path, value as { en: string; he: string }]];
  }
  return Object.entries(value).flatMap(([key, v]) => localized(v, `${path}.${key}`));
}

function checkInlines(inlines: Inline[], where: string) {
  for (const node of inlines) {
    if (typeof node === "string") {
      // Markup that did not parse would be shown to the reader.
      expect(node, where).not.toMatch(/\[\[|\]\]|\$|\*/);
      continue;
    }
    if (node.kind === "term") expect(terms.has(node.slug), `${where}: ${node.slug}`).toBe(true);
    if (node.kind === "physicist") expect(people.has(node.slug), `${where}: ${node.slug}`).toBe(true);
    if (node.kind === "formula") katex.renderToString(node.tex, { throwOnError: true });
    if (node.kind === "em" || node.kind === "strong") checkInlines(node.inlines, where);
  }
}

describe("dictionary markup", () => {
  it("turns markup into inline nodes", () => {
    expect(
      parseInlines("A *small* [[term:ellipse|oval]] by [[person:johannes-kepler|Kepler]], $e<1$, see [[/play|play]]."),
    ).toEqual([
      "A ",
      { kind: "em", inlines: ["small"] },
      " ",
      { kind: "term", slug: "ellipse", text: "oval" },
      " by ",
      { kind: "physicist", slug: "johannes-kepler", text: "Kepler" },
      ", ",
      { kind: "formula", tex: "e<1" },
      ", see ",
      { kind: "link", href: "/play", text: "play" },
      ".",
    ]);
  });
});

describe("visualization scenes", () => {
  it("point at scenes that have a guide", () => {
    const keys = GLOSSARY.flatMap((t) => (t.visualization ? [t.visualization] : []));
    const guided = keys.flatMap((key) => guidedScene(key) ?? []);
    expect(guided.length).toBeGreaterThan(0);
    for (const scene of guided) expect(getFigureGuide(scene), scene).toBeDefined();
  });
});

describe.each(termArticleSlugs())("article: %s", (slug) => {
  const article = termArticleSource(slug)!;
  const term = GLOSSARY.find((t) => t.slug === slug);
  const blocks: TermBlock[] = [
    ...article.definition,
    ...article.sections.flatMap((s) => [...s.blocks]),
  ];

  it("belongs to a dictionary term and has every part", () => {
    expect(term).toBeDefined();
    expect(article.timeline.length).toBeGreaterThanOrEqual(4);
    expect(article.questions.length).toBeGreaterThanOrEqual(3);
    expect(article.links.length).toBeGreaterThanOrEqual(2);
    expect(blocks.filter((b) => "scene" in b).length).toBeGreaterThanOrEqual(2);
  });

  it("is written in every language", () => {
    for (const [path, text] of localized(article)) {
      if (text.en === "") continue;
      expect(text.he.trim(), `${path}: ${text.en.slice(0, 60)}`).not.toBe("");
    }
  });

  it("has markup and links that work, in every language", () => {
    const rich = [
      ...blocks.filter((b) => "en" in b),
      ...article.timeline.flatMap((e) => [e.title, e.text]),
      ...article.questions.map((q) => q.answer),
    ];
    for (const text of rich) {
      checkInlines(parseInlines(text.en), text.en.slice(0, 60));
      checkInlines(parseInlines(text.he), text.he.slice(0, 60));
    }
    for (const s of article.related) expect(terms.has(s), s).toBe(true);
    expect(article.related).not.toContain(slug);
    for (const link of article.links) expect(link.url).toMatch(/^https:\/\//);
  });

  it("shows guided scenes and the term's own pictures", () => {
    const pictures = (term?.illustration ? 1 : 0) + (term?.images?.length ?? 0);
    for (const block of blocks) {
      if ("scene" in block) {
        expect(SIMULATION_REGISTRY[block.scene], block.scene).toBeDefined();
        expect(getFigureGuide(block.scene), block.scene).toBeDefined();
        for (const locale of ["en", "he"] as const) {
          const { title, text } = splitCaption(block.caption[locale]);
          expect(title.length, title).toBeLessThanOrEqual(72);
          expect(text, title).not.toBe("");
        }
      }
      if ("picture" in block) {
        expect(block.picture).toBeLessThan(pictures);
        // The card shows a title and a description, and links to a figure here.
        for (const locale of ["en", "he"] as const) {
          const { title, text } = splitCaption(block.caption[locale]);
          expect(title.length, title).toBeLessThanOrEqual(72);
          expect(text, title).not.toBe("");
        }
        if (block.works) expect(blocks.some((b) => "scene" in b && b.scene === block.works)).toBe(true);
      }
    }
    // Every picture the page had before is still on it.
    expect(blocks.filter((b) => "picture" in b)).toHaveLength(pictures);
  });

  it("has formulas that render and a table with full rows", () => {
    for (const f of article.formulas) {
      katex.renderToString(f.tex, { throwOnError: true, displayMode: true });
      if (f.topic) expect(resolveTopics([f.topic])).toHaveLength(1);
    }
    for (const row of article.table.rows) expect(row).toHaveLength(article.table.header.length);
  });

  it("has a title and description that fit a search result", () => {
    for (const locale of ["en", "he"] as const) {
      expect(article.seo.title[locale].length).toBeLessThanOrEqual(60);
      expect(article.seo.description[locale].length).toBeLessThanOrEqual(155);
    }
  });

  it("numbers its figures in reading order and exports as Markdown", () => {
    const body = termBody(article, "en");
    const captions = [...body.definition, ...body.sections.flatMap((s) => s.parts)]
      .flatMap((p) => (p.kind === "blocks" ? p.blocks : []))
      .flatMap((b) => (b.type === "figure" ? [splitCaption(b.caption!).tag] : []));
    expect(captions).toEqual(captions.map((_, i) => `FIG.${i + 1}`));
    const markdown = termArticleMarkdown(article, { baseUrl: "https://physics.it.com" }).join("\n\n");
    expect(markdown).toContain("## Timeline");
    expect(markdown).not.toMatch(/\[\[|undefined/);
  });
});
