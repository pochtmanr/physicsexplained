import { describe, expect, it } from "vitest";
import { DEFAULT_BLOG_AUTHOR } from "@/lib/blog/authors";
import { failedChecks, MIN_WORDS, runPublishChecks, type PostDraft } from "@/lib/blog/publish-checks";

const words = (count: number) => Array.from({ length: count }, (_, i) => `word${i}`).join(" ");

function draft(over: Partial<PostDraft> = {}): PostDraft {
  return {
    slug: "light-bends-twice",
    title: "Light bends twice near a spinning black hole",
    seoTitle: "Light Bends Twice Near a Spinning Black Hole",
    seoDescription:
      "A new measurement shows light bending twice near a spinning black hole. Here is the physics behind it, with a live figure.",
    summary: "A new measurement, and the physics behind it.",
    blocks: [
      { type: "paragraph", inlines: [words(MIN_WORDS), { kind: "term", slug: "black-hole" }] },
      { type: "paragraph", inlines: [{ kind: "link", href: "/relativity/time-dilation", text: "time dilation" }] },
    ],
    cover: { src: "blog/light.jpg", alt: "A black hole", width: 1600, height: 900 },
    category: "news",
    branch: "relativity",
    tags: ["black-holes"],
    sources: [{ title: "The paper", url: "https://arxiv.org/abs/2601.00001" }],
    related: { topics: [], terms: [], physicists: [], playgrounds: [] },
    author: DEFAULT_BLOG_AUTHOR,
    ...over,
  };
}

describe("publish checks", () => {
  it("passes a complete post", () => {
    expect(failedChecks(draft())).toEqual([]);
    expect(runPublishChecks(draft()).every((check) => check.ok)).toBe(true);
  });

  it("refuses a thin post", () => {
    expect(failedChecks(draft({ blocks: [{ type: "paragraph", inlines: [words(50)] }] }))).toEqual([
      "internalLinks",
      "words",
    ]);
  });

  it("wants a search title of at most 60 characters and a description of 105 to 160", () => {
    expect(failedChecks(draft({ seoTitle: "x".repeat(61) }))).toEqual(["seoTitle"]);
    expect(failedChecks(draft({ seoTitle: null }))).toEqual(["seoTitle"]);
    expect(failedChecks(draft({ seoDescription: "Too short." }))).toEqual(["seoDescription"]);
    expect(failedChecks(draft({ seoDescription: "x".repeat(161) }))).toEqual(["seoDescription"]);
  });

  it("wants a wide cover with alt text", () => {
    expect(failedChecks(draft({ cover: null }))).toEqual(["cover"]);
    expect(failedChecks(draft({ cover: { src: "a.jpg", alt: "A", width: 800, height: 450 } }))).toEqual(["cover"]);
    expect(failedChecks(draft({ cover: { src: "a.jpg", alt: " ", width: 1600, height: 900 } }))).toEqual(["cover"]);
  });

  it("wants a description on every picture in the text", () => {
    const picture = (alt: string) => ({
      type: "figure" as const,
      content: { kind: "image" as const, src: "blog/a.jpg", alt },
    });
    const blocks = draft().blocks;
    expect(failedChecks(draft({ blocks: [...blocks, picture("A lens")] }))).toEqual([]);
    expect(
      failedChecks(draft({ blocks: [...blocks, { type: "callout", variant: "note", children: [picture(" ")] }] })),
    ).toEqual(["imageAlt"]);
  });

  it("wants a source for news, and none for other kinds", () => {
    expect(failedChecks(draft({ sources: [] }))).toEqual(["sources"]);
    expect(failedChecks(draft({ sources: [], category: "explained" }))).toEqual([]);
    expect(failedChecks(draft({ sources: [{ title: "Bad", url: "javascript:alert(1)" }] }))).toEqual(["sources"]);
  });

  it("counts related pages as links into the site", () => {
    const related = { topics: ["relativity/time-dilation"], terms: ["black-hole"], physicists: [], playgrounds: [] };
    expect(failedChecks(draft({ blocks: [{ type: "paragraph", inlines: [words(MIN_WORDS)] }], related }))).toEqual([]);
  });

  it("refuses unknown categories, branches and authors, bad slugs and too many tags", () => {
    expect(failedChecks(draft({ category: "gossip" }))).toEqual(["category"]);
    expect(failedChecks(draft({ branch: "alchemy" }))).toEqual(["branch"]);
    expect(failedChecks(draft({ branch: null }))).toEqual([]);
    expect(failedChecks(draft({ author: "nobody" }))).toEqual(["author"]);
    expect(failedChecks(draft({ slug: "Not A Slug" }))).toEqual(["slug"]);
    expect(failedChecks(draft({ tags: ["a", "b", "c", "d", "e", "f"] }))).toEqual(["tags"]);
    expect(failedChecks(draft({ tags: ["Has Space"] }))).toEqual(["tags"]);
  });
});
