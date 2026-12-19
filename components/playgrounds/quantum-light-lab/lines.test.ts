import { describe, expect, it } from "vitest";
import { visibleLineColor } from "@/lib/physics/quantum/bohr";
import { LAMPS, LAMP_IDS, strongestLineIndex } from "./lines";
import { bohrAirNm } from "./physics";

describe("lamp line tables", () => {
  it("lists every lamp's lines in increasing wavelength, with positive intensities", () => {
    for (const id of LAMP_IDS) {
      const lines = LAMPS[id].lines;
      expect(lines.length).toBeGreaterThan(3);
      for (let i = 1; i < lines.length; i++) expect(lines[i].nm).toBeGreaterThan(lines[i - 1].nm);
      for (const l of lines) {
        expect(l.intensity).toBeGreaterThan(0);
        // Air wavelengths are tabulated above 200 nm only.
        expect(l.nm).toBeGreaterThan(200);
        expect(l.nm).toBeLessThan(1000);
      }
    }
  });

  it("agrees with Bohr's hydrogen within the fine structure (< 0.02 nm)", () => {
    for (const l of LAMPS.h.lines) {
      expect(l.n).toBeDefined();
      expect(Math.abs(bohrAirNm(l.n!.upper, l.n!.lower) - l.nm)).toBeLessThan(0.02);
    }
  });

  it("has the textbook anchors: Hα 656.28, Na D 589.0/589.6, Hg 253.65 and 546.07, He 587.56", () => {
    const has = (id: keyof typeof LAMPS, nm: number) =>
      LAMPS[id].lines.some((l) => Math.abs(l.nm - nm) < 0.01);
    expect(has("h", 656.28)).toBe(true);
    expect(has("na", 589.0)).toBe(true);
    expect(has("na", 589.59)).toBe(true);
    expect(has("hg", 253.65)).toBe(true);
    expect(has("hg", 546.07)).toBe(true);
    expect(has("he", 587.56)).toBe(true);
  });

  it("picks Hα, Na D₂ and the mercury resonance line as the strongest", () => {
    expect(LAMPS.h.lines[strongestLineIndex("h")].name).toBe("Hα");
    expect(LAMPS.na.lines[strongestLineIndex("na")].name).toBe("D₂");
    expect(LAMPS.hg.lines[strongestLineIndex("hg")].nm).toBeCloseTo(253.65, 2);
  });

  it("picks the brightest line inside a range when asked (mercury's visible lines)", () => {
    const i = strongestLineIndex("hg", [380, 750]);
    expect(LAMPS.hg.lines[i].nm).toBeGreaterThan(380);
    expect(LAMPS.hg.lines[i].intensity).toBe(12000);
  });

  it("colours visible lines and leaves ultraviolet and infrared uncoloured", () => {
    expect(visibleLineColor(656.279)).not.toBeNull();
    expect(visibleLineColor(253.6521)).toBeNull();
    expect(visibleLineColor(954.62)).toBeNull();
  });
});
