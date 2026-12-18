import { describe, expect, it } from "vitest";
import { topicPathBySlug } from "@/lib/content/branches";
import { EQUATIONS } from "@/lib/content/equations";
import { PROBLEMS, problemBranch } from "@/lib/content/problems";

describe("topicPathBySlug", () => {
  it("places a topic under its own branch", () => {
    expect(topicPathBySlug("coulombs-law")).toBe("/electromagnetism/coulombs-law");
    expect(topicPathBySlug("circular-motion")).toBe("/classical-mechanics/circular-motion");
  });

  it("returns null for a slug no branch has", () => {
    expect(topicPathBySlug("no-such-topic")).toBeNull();
  });

  it("finds a page for every topic an equation names", () => {
    for (const eq of EQUATIONS) {
      for (const topic of eq.relatedTopicSlugs) expect(topicPathBySlug(topic), `${eq.slug} → ${topic}`).not.toBeNull();
    }
  });

  it("agrees with the branch each problem is filed under", () => {
    for (const p of PROBLEMS) {
      expect(topicPathBySlug(p.primaryTopicSlug), p.id).toBe(`/${problemBranch(p)}/${p.primaryTopicSlug}`);
    }
  });
});
