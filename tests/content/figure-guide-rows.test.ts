import { describe, expect, it } from "vitest";
import en from "@/messages/en/scenes.json";
import he from "@/messages/he/scenes.json";
import { figureGuideComponents, getFigureGuide, type FigureGuide } from "@/lib/content/figure-guides";
import { colorToken, guideStrings, guideStructure } from "@/lib/content/figure-guide-rows";

const guide: FigureGuide = {
  namespace: "demo",
  prose: { before: 1, after: 2 },
  readouts: [{ key: "speed", color: "var(--color-cyan)" }],
  controls: [{ key: "angle" }],
  formulas: [{ key: "law", tex: "v = at" }],
  trySteps: 2,
  terms: ["velocity"],
  physicists: [],
  equations: ["velocity-time-relation"],
  problems: [],
};

const wording = {
  demo: {
    aria: "not part of the guide",
    guide: {
      items: {
        speed: { label: "Speed", text: "How fast." },
        angle: { label: "Angle", text: "The tilt." },
        unused: { label: "Old", text: "No longer in the structure." },
      },
      formulas: { law: "Speed grows with time." },
      try: { "1": "First.", "2": "Second." },
      limits: "No drag.",
    },
  },
};

describe("published guide rows", () => {
  it("turns brand colour variables into tokens", () => {
    expect(colorToken("var(--color-amber)")).toBe("amber");
    expect(colorToken(undefined)).toBeNull();
    expect(() => colorToken("#ff0000")).toThrow();
  });

  it("publishes the structure without the scenes.json namespace or step count", () => {
    expect(guideStructure(guide)).toEqual({
      prose: { before: 1, after: 2 },
      readouts: [{ key: "speed", color: "cyan" }],
      controls: [{ key: "angle", color: null }],
      formulas: [{ key: "law", tex: "v = at" }],
      terms: ["velocity"],
      physicists: [],
      equations: ["velocity-time-relation"],
      problems: [],
    });
  });

  it("publishes exactly the strings the structure names, steps in order", () => {
    expect(guideStrings(guide, wording)).toEqual({
      items: {
        speed: { label: "Speed", text: "How fast." },
        angle: { label: "Angle", text: "The tilt." },
      },
      formulas: { law: "Speed grows with time." },
      try: ["First.", "Second."],
      limits: "No drag.",
    });
  });

  it("returns null for a locale with no guide, and throws for an incomplete one", () => {
    expect(guideStrings(guide, {})).toBeNull();
    expect(guideStrings(guide, { demo: { aria: "x" } })).toBeNull();
    const broken = structuredClone(wording) as { demo: { guide: { try: Record<string, string> } } };
    delete broken.demo.guide.try["2"];
    expect(() => guideStrings(guide, broken)).toThrow("demo.guide.try.2");
  });

  it("builds every registered guide in English and Hebrew", () => {
    for (const id of figureGuideComponents()) {
      const g = getFigureGuide(id)!;
      expect(() => guideStructure(g), id).not.toThrow();
      expect(guideStrings(g, en as Record<string, unknown>), `${id} en`).not.toBeNull();
      expect(guideStrings(g, he as Record<string, unknown>), `${id} he`).not.toBeNull();
    }
  });
});
