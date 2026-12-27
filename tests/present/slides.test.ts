import { describe, expect, it } from "vitest";
import type { Block } from "@/lib/content/blocks";
import { resolveContentPath } from "@/lib/present/path";
import { buildSlides, inlineText } from "@/lib/present/slides";
import { slidesToOutline } from "@/lib/present/outline";

const para = (text: string): Block => ({ type: "paragraph", inlines: [text] });
const eq = (tex: string): Block => ({ type: "equation", tex });
const sim: Block = {
  type: "figure",
  caption: "FIG.1 — A pendulum",
  content: { kind: "simulation", component: "PendulumScene" },
};

const source = (blocks: Block[]) => ({ title: "The pendulum", subtitle: "A swing", blocks });

describe("resolveContentPath", () => {
  it("names topics, terms and physicists", () => {
    expect(resolveContentPath(["relativity", "time-dilation"])).toEqual({
      kind: "topic",
      slug: "relativity/time-dilation",
      pagePath: "/relativity/time-dilation",
    });
    expect(resolveContentPath(["dictionary", "entropy"])?.kind).toBe("glossary");
    expect(resolveContentPath(["physicists", "isaac-newton"])?.kind).toBe("physicist");
  });

  it("refuses other shapes", () => {
    expect(resolveContentPath(["one"])).toBeNull();
    expect(resolveContentPath(["a", "b", "c"])).toBeNull();
    expect(resolveContentPath(["a", "../b"])).toBeNull();
    expect(resolveContentPath(["A", "b"])).toBeNull();
  });
});

describe("buildSlides", () => {
  it("opens with a title slide and closes with an end slide", () => {
    const slides = buildSlides(source([para("Hello.")]));
    expect(slides[0]).toMatchObject({ kind: "title", title: "The pendulum", subtitle: "A swing" });
    expect(slides.at(-1)?.kind).toBe("end");
  });

  it("gives each section a slide, then its content under the section's title", () => {
    const slides = buildSlides(
      source([{ type: "section", index: 2, title: "Period", children: [para("Short.")] }]),
    );
    expect(slides.map((s) => s.kind)).toEqual(["title", "section", "content", "end"]);
    expect(slides[1]).toMatchObject({ title: "Period", eyebrow: "02" });
    expect(slides[2].title).toBe("Period");
  });

  it("packs paragraphs up to the budget and no further", () => {
    const slides = buildSlides(source([para("a".repeat(60)), para("b".repeat(60)), para("c".repeat(60))]), {
      budget: 130,
    });
    const content = slides.filter((s) => s.kind === "content");
    expect(content.map((s) => s.blocks.length)).toEqual([2, 1]);
  });

  it("keeps a paragraph longer than the budget whole", () => {
    const slides = buildSlides(source([para("a".repeat(500))]), { budget: 100 });
    expect(slides.filter((s) => s.kind === "content")).toHaveLength(1);
  });

  it("puts a figure alone on its slide", () => {
    const slides = buildSlides(source([para("Before."), sim, para("After.")]));
    expect(slides.map((s) => s.kind)).toEqual(["title", "content", "figure", "content", "end"]);
    expect(slides[2].blocks).toEqual([sim]);
  });

  it("takes the short paragraph before an equation as its lead-in", () => {
    const slides = buildSlides(source([para("First."), para("The period is"), eq("T = 2\\pi")]));
    expect(slides.map((s) => s.kind)).toEqual(["title", "content", "equation", "end"]);
    expect(slides[1].blocks).toEqual([para("First.")]);
    expect(slides[2].blocks).toEqual([para("The period is"), eq("T = 2\\pi")]);
  });

  it("keeps up to three equations in a row on one slide", () => {
    const slides = buildSlides(source([eq("a"), eq("b"), eq("c"), eq("d")]));
    const equations = slides.filter((s) => s.kind === "equation");
    expect(equations.map((s) => s.blocks.length)).toEqual([3, 1]);
  });

  it("turns a paragraph holding one formula into an equation slide", () => {
    const slides = buildSlides(
      source([{ type: "paragraph", inlines: [{ kind: "formula", tex: "E = mc^2" }] }]),
    );
    expect(slides[1].kind).toBe("equation");
  });

  it("starts a new slide at a subheading and names it", () => {
    const slides = buildSlides(
      source([
        {
          type: "section",
          index: 1,
          title: "Motion",
          children: [para("One."), { type: "heading", level: 3, text: "Small angles" }, para("Two.")],
        },
      ]),
    );
    const content = slides.filter((s) => s.kind === "content");
    expect(content.map((s) => [s.title, s.eyebrow])).toEqual([
      ["Motion", undefined],
      ["Small angles", "Motion"],
    ]);
  });

  it("gives long lists, tables and callouts their own slides", () => {
    const list: Block = { type: "list", ordered: false, items: Array.from({ length: 6 }, () => ["x"]) };
    const table: Block = { type: "table", rows: [[["1"]]] };
    const callout: Block = { type: "callout", variant: "note", children: [para("Mind this.")] };
    const slides = buildSlides(source([para("Intro."), list, table, callout]));
    expect(slides.filter((s) => s.kind === "content").map((s) => s.blocks[0].type)).toEqual([
      "paragraph",
      "list",
      "table",
      "callout",
    ]);
  });

  it("shows each question before its answer", () => {
    const slides = buildSlides({
      ...source([]),
      questions: [{ question: "Why?", answer: ["Because."] }],
    });
    expect(slides.map((s) => s.kind)).toEqual(["title", "question", "answer", "end"]);
    expect(slides[1].blocks).toEqual([]);
    expect(slides[2].blocks).toEqual([para("Because.")]);
  });
});

describe("inlineText", () => {
  it("reads through emphasis, links and terms", () => {
    expect(
      inlineText([
        "A ",
        { kind: "em", inlines: ["small"] },
        " ",
        { kind: "term", slug: "restoring-force" },
        " and ",
        { kind: "link", href: "/x", text: "more" },
      ]),
    ).toBe("A small restoring force and more");
  });
});

describe("slidesToOutline", () => {
  const opts = {
    baseUrl: "https://physics.it.com",
    url: "https://physics.it.com/classical-mechanics/the-simple-pendulum",
    presentUrl: "https://physics.it.com/present/classical-mechanics/the-simple-pendulum",
  };

  it("lists every slide with its key points", () => {
    const slides = buildSlides(
      source([para("The period is $T = 2.0$ s. It does not depend on mass."), eq("T = 2\\pi"), sim]),
    );
    const outline = slidesToOutline(slides, opts);
    expect(outline).toContain("# Lesson outline: The pendulum");
    expect(outline).toContain(opts.presentUrl);
    expect(outline).toContain("- The period is $T = 2.0$ s.");
    // A first sentence too short to say much takes the next one along.
    expect(outline).toContain("It does not depend on mass.");
    expect(outline).toContain("- Equation: $$T = 2\\pi$$");
    expect(outline).toContain("Live interactive figure: FIG.1 — A pendulum");
    expect(outline).toMatch(/## 1\. The pendulum \(title\)/);
  });
});
