import { describe, expect, it } from "vitest";
import { pathParts, searchCatalog, topicList } from "@/lib/mcp/catalog";

describe("searchCatalog", () => {
  it("finds topics, terms and physicists with the path the tools take", () => {
    const hits = searchCatalog("pendulum");
    expect(hits.length).toBeGreaterThan(1);
    const topic = hits.find((h) => h.path === "classical-mechanics/the-simple-pendulum");
    expect(topic).toMatchObject({
      kind: "topic",
      title: "The Simple Pendulum",
      url: "https://physics.it.com/classical-mechanics/the-simple-pendulum",
    });
    expect(searchCatalog("newton", "physicist")[0]).toMatchObject({
      kind: "physicist",
      path: "isaac-newton",
    });
  });

  it("keeps a place for every kind that matched, however many equations match", () => {
    const hits = searchCatalog("pendulum");
    expect(hits.length).toBeLessThanOrEqual(8);
    const kinds = new Set(hits.map((h) => h.kind));
    expect(kinds.has("topic")).toBe(true);
    expect(kinds.has("equation")).toBe(true);
  });

  it("keeps to one kind and to the limit", () => {
    const hits = searchCatalog("e", "dictionary", 3);
    expect(hits.length).toBeLessThanOrEqual(3);
    expect(hits.every((h) => h.kind === "dictionary")).toBe(true);
  });

  it("returns nothing for nonsense", () => {
    expect(searchCatalog("zzzqqqxxx")).toEqual([]);
  });
});

describe("topicList", () => {
  it("lists one branch by module, with paths", () => {
    const list = topicList("classical-mechanics")!;
    expect(list).toContain("# Classical Mechanics (classical-mechanics)");
    expect(list).toContain("path: classical-mechanics/the-simple-pendulum");
    expect(list).not.toContain("path: relativity/");
  });

  it("lists every live branch when none is named", () => {
    expect(topicList()).toContain("path: relativity/time-dilation");
  });

  it("is null for a branch that does not exist", () => {
    expect(topicList("alchemy")).toBeNull();
  });
});

describe("pathParts", () => {
  it("reads what a person would paste", () => {
    const want = ["relativity", "time-dilation"];
    expect(pathParts("relativity/time-dilation")).toEqual(want);
    expect(pathParts("/relativity/time-dilation/")).toEqual(want);
    expect(pathParts("https://physics.it.com/he/relativity/time-dilation.md?x=1#fig-01")).toEqual(want);
    expect(pathParts("/present/relativity/time-dilation")).toEqual(want);
    expect(pathParts("/he/dictionary/entropy")).toEqual(["dictionary", "entropy"]);
    expect(pathParts("entropy")).toEqual(["entropy"]);
  });
});
