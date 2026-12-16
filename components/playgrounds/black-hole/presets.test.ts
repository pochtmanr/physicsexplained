import { describe, expect, it } from "vitest";
import {
  AU_KM,
  PRESETS,
  SCALE_REFS,
  compareHorizon,
  horizonDiameterKm,
  scaleLayout,
} from "./presets";

describe("horizon scale comparison", () => {
  it("holds Cygnus X-1 (about 125 km across) against a city", () => {
    const c = compareHorizon(horizonDiameterKm(PRESETS["cyg-x1"]));
    expect(c.horizonKm).toBeCloseTo(125.2, 0);
    expect(c.ref.id).toBe("city");
    expect(c.ratio).toBeCloseTo(8.35, 1);
  });

  it("holds Sgr A* against the Sun, about 18 times smaller", () => {
    const c = compareHorizon(horizonDiameterKm(PRESETS["sgr-a"]));
    expect(c.ref.id).toBe("sun");
    expect(c.ratio).toBeGreaterThan(18);
    expect(c.ratio).toBeLessThan(18.5);
  });

  it("holds M87* against Neptune's orbit, which fits inside about 4 times", () => {
    const c = compareHorizon(horizonDiameterKm(PRESETS.m87));
    expect(c.ref.id).toBe("neptuneOrbit");
    expect(c.horizonKm / AU_KM).toBeCloseTo(256.7, 0);
    expect(c.ratio).toBeCloseTo(4.27, 1);
  });

  it("picks the largest reference that fits, so the ratio is at least 1", () => {
    for (const km of [20, 500, 13_000, 2e6, 4e8, 1e10, 1e12]) {
      const c = compareHorizon(km);
      expect(c.ratio).toBeGreaterThanOrEqual(1);
      const bigger = Object.values(SCALE_REFS).filter((r) => r.diameterKm > c.ref.diameterKm);
      for (const r of bigger) expect(r.diameterKm).toBeGreaterThan(km);
    }
  });

  it("falls back to the smallest reference for a horizon smaller than a city", () => {
    const c = compareHorizon(3);
    expect(c.ref.id).toBe("city");
    expect(c.ratio).toBeCloseTo(0.2, 5);
  });
});

describe("scale drawing layout", () => {
  it("draws both circles to the same scale, the larger at full size", () => {
    const layout = scaleLayout(18.2);
    expect(layout.horizon.r).toBeCloseTo(layout.size / 2, 6);
    expect(layout.horizon.r / layout.ref.r).toBeCloseTo(18.2, 6);
    const flipped = scaleLayout(0.25);
    expect(flipped.ref.r).toBeCloseTo(flipped.size / 2, 6);
    expect(flipped.ref.r / flipped.horizon.r).toBeCloseTo(4, 6);
  });

  it("stands both on the baseline, side by side inside the frame", () => {
    for (const ratio of [1, 4.3, 18, 300]) {
      const { horizon, ref, width, baseline } = scaleLayout(ratio);
      expect(horizon.cy + horizon.r).toBeCloseTo(baseline, 6);
      expect(ref.cy + ref.r).toBeCloseTo(baseline, 6);
      expect(horizon.cx - horizon.r).toBeGreaterThanOrEqual(0);
      expect(ref.cx + ref.r).toBeLessThanOrEqual(width);
      expect(ref.cx - ref.r).toBeGreaterThan(horizon.cx + horizon.r);
    }
  });
});
