import { describe, expect, it } from "vitest";
import { BRANCHES, getAdjacentTopics, getBranch } from "@/lib/content/branches";
import { isPublished } from "@/lib/seo/published";
import { buildLlmsTxt } from "@/lib/seo/llms";
import { topicList } from "@/lib/mcp/catalog";

// The quantum branch is announced as a full map: every module and topic is
// registered, but only live topics may reach crawlers, the reading order or
// the catalogue. Coming-soon topics are muted tiles on the branch page only.

const quantum = getBranch("quantum")!;
const unbuilt = quantum.topics.filter((t) => t.status === "coming-soon");

describe("quantum announced map", () => {
  it("registers 12 modules and 48 topics, every topic in a module", () => {
    expect(quantum.status).toBe("live");
    expect(quantum.modules).toHaveLength(12);
    expect(quantum.topics).toHaveLength(48);
    const modules = new Set(quantum.modules.map((m) => m.slug));
    for (const t of quantum.topics) expect(modules.has(t.module!)).toBe(true);
  });

  it("numbers the figures FIG.01 to FIG.48 in order", () => {
    quantum.topics.forEach((t, i) => {
      expect(t.eyebrow.startsWith(`FIG.${String(i + 1).padStart(2, "0")} · `)).toBe(true);
    });
  });

  it("keeps topic slugs unique across all branches", () => {
    const all = BRANCHES.flatMap((b) => b.topics.map((t) => t.slug));
    expect(new Set(all).size).toBe(all.length);
  });

  it("keeps coming-soon topics out of crawlers, reading order and catalogue", () => {
    const llms = buildLlmsTxt();
    const list = topicList("quantum") ?? "";
    for (const t of unbuilt) {
      expect(isPublished("topic", `quantum/${t.slug}`)).toBe(false);
      expect(getAdjacentTopics("quantum", t.slug)).toEqual({ prev: null, next: null });
      expect(llms).not.toContain(`/quantum/${t.slug}`);
      expect(list).not.toContain(t.slug);
    }
  });
});
