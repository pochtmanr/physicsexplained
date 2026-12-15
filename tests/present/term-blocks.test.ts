import { describe, expect, it } from "vitest";
import type { Block } from "@/lib/content/blocks";
import { getTermArticle, termArticleSlugs } from "@/lib/content/term-articles";
import { buildSlides } from "@/lib/present/slides";
import { shortTermToBlocks, termArticleToBlocks } from "@/lib/present/term-blocks";

const labels = {
  definition: "Definition",
  history: "History",
  formulas: "In formulas",
  timeline: "Timeline",
};

describe("termArticleToBlocks", () => {
  it("turns every full article into numbered sections, in both languages", () => {
    for (const slug of termArticleSlugs()) {
      const article = getTermArticle(slug)!;
      for (const locale of ["en", "he"] as const) {
        const { blocks, questions } = termArticleToBlocks(article, locale, ["/a.png", "/b.png", "/c.png"], labels);
        expect(blocks.every((b) => b.type === "section"), slug).toBe(true);
        expect(blocks.map((b) => (b.type === "section" ? b.index : 0))).toEqual(
          blocks.map((_, i) => i + 1),
        );
        expect(blocks[0]).toMatchObject({ title: "Definition" });
        expect(questions).toHaveLength(article.questions.length);
        // And the slides build from it without losing the questions.
        const slides = buildSlides({ title: slug, subtitle: null, blocks, questions });
        expect(slides.filter((s) => s.kind === "question")).toHaveLength(article.questions.length);
      }
    }
  });

  it("carries the formulas, the table and the timeline", () => {
    const article = getTermArticle("entropy")!;
    const { blocks } = termArticleToBlocks(article, "en", [], labels);
    const children = blocks.flatMap((b) => (b.type === "section" ? b.children : []));
    expect(children.filter((b) => b.type === "equation")).toHaveLength(article.formulas.length);
    expect(children.filter((b) => b.type === "table")).toHaveLength(1);
    const timeline = blocks.find((b) => b.type === "section" && b.title === "Timeline");
    expect(timeline && timeline.type === "section" && timeline.children[0]).toMatchObject({
      type: "list",
      items: { length: article.timeline.length },
    });
  });

  it("leaves out a picture the term does not have", () => {
    const article = getTermArticle("entropy")!;
    const figures = (pictures: string[]) =>
      termArticleToBlocks(article, "en", pictures, labels)
        .blocks.flatMap((b) => (b.type === "section" ? b.children : []))
        .filter((b) => b.type === "figure" && b.content.kind === "image");
    expect(figures([])).toHaveLength(0);
  });
});

describe("shortTermToBlocks", () => {
  it("reads subheadings and picture markers", () => {
    const blocks = shortTermToBlocks(
      ["A *short* definition.", "[[image:0]]", "## Use", "[[image:4]]"],
      ["Long ago."],
      [{ src: "/a.png", caption: "A thing" }],
      "Illustration",
      labels,
    );
    expect(blocks.map((b) => (b.type === "section" ? b.title : ""))).toEqual(["Definition", "History"]);
    const first = (blocks[0] as Extract<Block, { type: "section" }>).children;
    expect(first.map((b) => b.type)).toEqual(["paragraph", "figure", "heading"]);
    expect(first[0]).toEqual({
      type: "paragraph",
      inlines: ["A ", { kind: "em", inlines: ["short"] }, " definition."],
    });
  });

  it("has no section for text that is missing", () => {
    expect(shortTermToBlocks([], [], [], "x", labels)).toEqual([]);
  });
});
