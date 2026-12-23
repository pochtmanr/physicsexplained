import { describe, expect, it } from "vitest";
import { labLayout } from "./draw";

describe("labLayout", () => {
  // Stage sizes: phone upright, small phone, phone on its side, laptop with and without the card, large.
  const sizes = [[366, 620], [300, 430], [800, 190], [830, 560], [1240, 620], [1900, 860]];

  it("keeps every part on the canvas with room for the axis, and apart", () => {
    for (const [W, H] of sizes) {
      for (const foil of [false, true]) {
        const { bench, screen, plot } = labLayout(W, H, 1, foil);
        for (const box of [bench, screen, plot]) {
          expect(box.x).toBeGreaterThanOrEqual(0);
          expect(box.x + box.w).toBeLessThanOrEqual(W);
          expect(box.w).toBeGreaterThan(50);
          expect(box.h).toBeGreaterThanOrEqual(16);
        }
        expect(plot.y + plot.h).toBeLessThanOrEqual(H - 34);
        const clear = plot.y >= screen.y + screen.h + 20 || plot.x >= screen.x + screen.w + 40;
        expect(clear).toBe(true);
      }
    }
  });

  it("lines the histogram up with the strip for slits, and keeps the foil's screen square", () => {
    for (const [W, H] of sizes) {
      const slits = labLayout(W, H, 1, false);
      expect([slits.plot.x, slits.plot.w]).toEqual([slits.screen.x, slits.screen.w]);
      const { screen } = labLayout(W, H, 1, true);
      expect(screen.w).toBe(screen.h);
    }
  });
});
