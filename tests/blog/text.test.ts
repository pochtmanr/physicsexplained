import { describe, expect, it } from "vitest";
import type { Block } from "@/lib/content/blocks";
import { blocksText, countWords, internalLinks, isInternalHref, readingMinutes } from "@/lib/blog/text";
import { SITE } from "@/lib/seo/config";

const blocks: Block[] = [
  { type: "paragraph", inlines: ["Light bends near ", { kind: "term", slug: "black-hole", text: "a black hole" }, "."] },
  {
    type: "section",
    index: 1,
    title: "What was measured",
    children: [
      {
        type: "paragraph",
        inlines: [
          { kind: "strong", inlines: ["Einstein"] },
          " said so; see ",
          { kind: "link", href: "/relativity/time-dilation", text: "time dilation" },
          " and ",
          { kind: "link", href: "https://arxiv.org/abs/1", text: "the paper" },
          { kind: "formula", tex: "E=mc^2" },
        ],
      },
      { type: "list", ordered: false, items: [["one two"], [{ kind: "physicist", slug: "albert-einstein" }]] },
      { type: "figure", caption: "A lens", content: { kind: "simulation", component: "LensScene" } },
      { type: "quote", inlines: ["It moves."], cite: "Galileo" },
    ],
  },
];

describe("blog text", () => {
  it("reads the words in order and leaves formulas out", () => {
    const text = blocksText(blocks);
    expect(text).toContain("Light bends near a black hole.");
    expect(text).toContain("What was measured");
    expect(text).toContain("albert einstein");
    expect(text).not.toContain("E=mc");
  });

  it("counts words", () => {
    expect(countWords([])).toBe(0);
    expect(countWords([{ type: "paragraph", inlines: ["one two  three"] }])).toBe(3);
  });

  it("gives at least one minute", () => {
    expect(readingMinutes(0)).toBe(1);
    expect(readingMinutes(660)).toBe(3);
  });

  it("tells the site's own addresses from others", () => {
    expect(isInternalHref("/dictionary/entropy")).toBe(true);
    expect(isInternalHref(`${SITE.baseUrl}/play`)).toBe(true);
    expect(isInternalHref("//evil.example/x")).toBe(false);
    expect(isInternalHref("https://arxiv.org/abs/1")).toBe(false);
  });

  it("lists each page of the site a post links to, once", () => {
    expect(internalLinks(blocks).sort()).toEqual(
      ["/dictionary/black-hole", "/physicists/albert-einstein", "/relativity/time-dilation", "figure:LensScene"].sort(),
    );
    expect(internalLinks([...blocks, ...blocks])).toHaveLength(4);
  });
});
