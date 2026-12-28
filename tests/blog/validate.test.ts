import { describe, expect, it } from "vitest";
import { parsePostInput } from "@/lib/blog/validate";

export function validPost(over: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    slug: "light-bends-twice",
    title: "Light bends twice near a spinning black hole",
    seoTitle: "Light Bends Twice Near a Spinning Black Hole",
    seoDescription:
      "A new measurement shows light bending twice near a spinning black hole. Here is the physics behind it, with a live figure.",
    summary: "A new measurement, and the physics behind it.",
    blocks: [
      {
        type: "paragraph",
        inlines: [
          Array.from({ length: 320 }, (_, i) => `word${i}`).join(" "),
          { kind: "term", slug: "black-hole" },
          { kind: "link", href: "/relativity/time-dilation", text: "time dilation" },
        ],
      },
    ],
    cover: { src: "blog/2026/12/a.jpg", alt: "A black hole", width: 1600, height: 900 },
    category: "news",
    branch: "relativity",
    tags: ["black-holes"],
    sources: [{ title: "The paper", url: "https://arxiv.org/abs/2601.00001" }],
    related: { topics: [], terms: [], physicists: [], playgrounds: [] },
    author: "roman-pochtman",
    correction: null,
    ...over,
  };
}

const issues = (over: Record<string, unknown>) => {
  const result = parsePostInput(validPost(over));
  return result.ok ? [] : result.issues;
};
const para = (inline: unknown) => ({ blocks: [{ type: "paragraph", inlines: [inline] }] });

describe("a post from the editor", () => {
  it("is accepted when well formed", () => {
    expect(parsePostInput(validPost()).ok).toBe(true);
  });

  it("accepts every kind of block", () => {
    const blocks = [
      {
        type: "section",
        index: 1,
        title: "What was measured",
        children: [
          { type: "heading", level: 3, text: "The method" },
          { type: "equation", tex: "E = mc^2" },
          { type: "quote", inlines: ["It moves."], cite: "Galileo" },
          { type: "list", ordered: true, items: [["one"], ["two"]] },
          { type: "table", header: [["a"], ["b"]], rows: [[["1"], ["2"]]] },
          { type: "callout", variant: "note", children: [{ type: "paragraph", inlines: ["Careful."] }] },
          { type: "figure", caption: "A photo", content: { kind: "image", src: "blog/2026/12/b.png", alt: "A lens", credit: "ESO" } },
        ],
      },
    ];
    expect(issues({ blocks })).toEqual([]);
  });

  it("refuses links that are not web addresses", () => {
    expect(issues(para({ kind: "link", href: "javascript:alert(1)", text: "x" }))).toEqual(["blocks.0.inlines.0.href"]);
    expect(issues(para({ kind: "link", href: "//evil.example", text: "x" }))).toEqual(["blocks.0.inlines.0.href"]);
    expect(issues(para({ kind: "link", href: "https://arxiv.org/abs/1", text: "x" }))).toEqual([]);
    expect(issues({ sources: [{ title: "x", url: "data:text/html,hi" }] })).toEqual(["sources.0.url"]);
  });

  it("refuses unknown fields, so markup cannot ride along", () => {
    expect(issues(para({ kind: "em", inlines: ["x"], html: "<script>" })).length).toBe(1);
    expect(issues({ blocks: [{ type: "html", html: "<script>" }] }).length).toBe(1);
    expect(issues({ extra: 1 }).length).toBe(1);
  });

  it("refuses a formula KaTeX cannot set and a figure the site does not have", () => {
    expect(issues({ blocks: [{ type: "equation", tex: "\\frac{1}{" }] }).length).toBe(1);
    expect(
      issues({ blocks: [{ type: "figure", content: { kind: "simulation", component: "NoSuchScene" } }] }).length,
    ).toBe(1);
    expect(
      issues({ blocks: [{ type: "figure", content: { kind: "simulation", component: "ActionReactionScene" } }] }),
    ).toEqual([]);
  });

  it("refuses pictures from anywhere but the blog folder or the site", () => {
    expect(issues({ cover: { src: "https://evil.example/a.jpg", alt: "A", width: 1600, height: 900 } })).toEqual(["cover.src"]);
    expect(issues({ cover: { src: "blog/../secret.jpg", alt: "A", width: 1600, height: 900 } })).toEqual(["cover.src"]);
    expect(issues({ cover: { src: "//evil.example/a.jpg", alt: "A", width: 1600, height: 900 } })).toEqual(["cover.src"]);
  });

  it("refuses a slug that is a page of the blog, and a section inside a section", () => {
    expect(issues({ slug: "category" })).toEqual(["slug"]);
    expect(issues({ slug: "Bad Slug" })).toEqual(["slug"]);
    const section = { type: "section", index: 1, title: "A", children: [] as unknown[] };
    expect(issues({ blocks: [{ ...section, children: [section] }] }).length).toBe(1);
  });
});
