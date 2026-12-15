import { describe, expect, it, vi } from "vitest";
import { copyLater } from "@/lib/export/copy";
import { assistantLinks, exportLinks } from "@/lib/export/links";
import { lessonPromptWithLink, lessonPromptWithText } from "@/lib/export/prompts";

describe("exportLinks", () => {
  it("gives a topic its slides, sheet and Markdown", () => {
    expect(exportLinks("/classical-mechanics/the-simple-pendulum", "en")).toEqual({
      present: "/present/classical-mechanics/the-simple-pendulum",
      handout: "/handout/classical-mechanics/the-simple-pendulum",
      markdown: "/classical-mechanics/the-simple-pendulum.md",
      filename: "the-simple-pendulum.md",
    });
  });

  it("puts the locale on the Markdown address only", () => {
    expect(exportLinks("/dictionary/entropy", "he")).toEqual({
      present: "/present/dictionary/entropy",
      handout: "/handout/dictionary/entropy",
      markdown: "/he/dictionary/entropy.md",
      filename: "entropy.md",
    });
  });

  it("has nothing for other pages", () => {
    expect(exportLinks("/physicists/isaac-newton", "en")).toBeNull();
    expect(exportLinks("/equations/newtons-second-law", "en")).toBeNull();
    expect(exportLinks("/dictionary", "en")).toBeNull();
    expect(exportLinks("/", "en")).toBeNull();
  });
});

describe("lesson prompts", () => {
  it("names where the article is", () => {
    expect(lessonPromptWithLink("en", "https://physics.it.com/x/y.md")).toContain(
      "the article at https://physics.it.com/x/y.md",
    );
    const pasted = lessonPromptWithText("en", "# Title\n");
    expect(pasted).toContain("the article below");
    expect(pasted.endsWith("---\n\n# Title\n")).toBe(true);
  });

  it("is written in Hebrew too, with no placeholder left", () => {
    for (const text of [lessonPromptWithLink("he", "https://x/y.md"), lessonPromptWithText("he", "#")]) {
      expect(text).toMatch(/[֐-׿]/);
      expect(text).not.toContain("{source}");
    }
  });

  it("fits in an assistant's address", () => {
    const links = assistantLinks("he", "https://physics.it.com/he/dictionary/entropy.md");
    expect(links.claude.startsWith("https://claude.ai/new?q=")).toBe(true);
    expect(links.chatgpt.startsWith("https://chatgpt.com/?q=")).toBe(true);
    expect(links.claude.length).toBeLessThan(6000);
  });
});

describe("copyLater", () => {
  it("writes the text once it arrives", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    expect(await copyLater(Promise.resolve("hello"), { writeText }, undefined)).toBe(true);
    expect(writeText).toHaveBeenCalledWith("hello");
  });

  it("falls back to a plain write when the item write is refused", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const write = vi.fn().mockRejectedValue(new Error("no"));
    class Item {
      constructor(public data: Record<string, unknown>) {}
    }
    const ok = await copyLater(
      Promise.resolve("hello"),
      { writeText, write },
      Item as unknown as typeof ClipboardItem,
    );
    expect(ok).toBe(true);
    expect(write).toHaveBeenCalledOnce();
    expect(writeText).toHaveBeenCalledWith("hello");
  });

  it("reports a failed fetch or a missing clipboard", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    expect(await copyLater(Promise.reject(new Error("offline")), { writeText }, undefined)).toBe(false);
    expect(await copyLater(Promise.resolve("x"), undefined, undefined)).toBe(false);
  });
});
