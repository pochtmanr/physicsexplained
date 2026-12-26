import { describe, expect, it } from "vitest";
import { visualOrder, wrapLines } from "@/lib/seo/og-templates/bidi";

describe("visualOrder", () => {
  it("mirrors a Hebrew line so that drawing it left to right reads right to left", () => {
    expect(visualOrder("שלום עולם")).toBe("םלוע םולש");
  });

  it("keeps Latin words and numbers readable inside Hebrew", () => {
    expect(visualOrder("חיבור ל-Claude ול-ChatGPT")).toBe("ChatGPT-לו Claude-ל רוביח");
    expect(visualOrder("בשנת 1905 איינשטיין")).toBe("ןייטשנייא 1905 תנשב");
    expect(visualOrder("האתר Physics.explained כאן")).toBe("ןאכ Physics.explained רתאה");
  });

  it("swaps brackets that sit in Hebrew text", () => {
    expect(visualOrder("חוק (ראשון)")).toBe("(ןושאר) קוח");
  });

  it("leaves a line with no Hebrew as it is", () => {
    expect(visualOrder("E = mc2")).toBe("E = mc2");
  });
});

describe("wrapLines", () => {
  it("breaks at spaces and keeps a long word whole", () => {
    expect(wrapLines("אחת שתיים שלוש ארבע", 10)).toEqual(["אחת שתיים", "שלוש ארבע"]);
    expect(wrapLines("supercalifragilistic word", 5)).toEqual(["supercalifragilistic", "word"]);
    expect(wrapLines("  ", 5)).toEqual([]);
  });
});
