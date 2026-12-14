import { describe, expect, it } from "vitest";
import {
  BEST_HALO,
  CRASH_END,
  CRASH_START,
  LAST_RADIUS,
  MEASURED,
  crashAt,
  mapTop,
  massInside,
  massMap,
  radiusOfLight,
  smallPeak,
  speedsAt,
} from "@/lib/physics/dark-matter";

/** Mean square miss over the points, in units of their errors. */
const miss = (stars: number, halo: number) =>
  MEASURED.reduce((sum, p) => sum + ((p.v - speedsAt(p.r, stars, halo).total) / p.error) ** 2, 0) / MEASURED.length;

describe("rotation curve of NGC 3198", () => {
  it("holds the 43 published points, out to 44 kpc at 149 km/s", () => {
    expect(MEASURED).toHaveLength(43);
    expect(MEASURED.at(-1)).toEqual({ r: 44.08, v: 149, error: 3 });
  });

  it("falls to 65 km/s at the edge with stars and gas only", () => {
    const s = speedsAt(LAST_RADIUS, 1, 0);
    expect(s.starsGas).toBeCloseTo(64.7, 1);
    expect(s.total).toBe(s.starsGas);
    expect(s.haloShare).toBe(0);
  });

  it("drops like one over the square root once the light is left behind", () => {
    const a = speedsAt(30.08, 1, 0).starsGas ** 2 - 45.29 ** 2;
    const b = speedsAt(44.08, 1, 0).starsGas ** 2 - 47.84 ** 2;
    // A point mass would give 44.08 / 30.08 = 1.47; a flat disc falls a little faster.
    expect(a / b).toBeGreaterThan(1.46);
    expect(a / b).toBeLessThan(1.55);
  });

  it("meets the measurements with the halo, within a few km/s beyond 3 kpc", () => {
    const s = speedsAt(LAST_RADIUS, 1, 1);
    expect(s.total).toBeCloseTo(150.8, 1);
    expect(s.haloShare).toBeCloseTo(0.816, 2);
    for (const p of MEASURED.filter((q) => q.r > 3)) {
      expect(Math.abs(speedsAt(p.r, 1, 1).total - p.v)).toBeLessThan(6);
    }
  });

  it("has its best halo at 100%", () => {
    expect(miss(1, 1)).toBeLessThan(miss(1, 0.95));
    expect(miss(1, 1)).toBeLessThan(miss(1, 1.05));
    expect(miss(1, 1)).toBeLessThan(miss(2, 0) / 100);
  });

  it("cannot be saved by heavier stars", () => {
    expect(speedsAt(6.43, 2, 0).total).toBeCloseTo(142, 0);
    expect(speedsAt(LAST_RADIUS, 2, 0).total).toBeLessThan(80);
  });

  it("comes within 13% by Milgrom's rule between 4 kpc and the edge", () => {
    for (const p of MEASURED.filter((q) => q.r > 4)) {
      expect(Math.abs(speedsAt(p.r, 1, 0).mond / p.v - 1)).toBeLessThan(0.135);
    }
  });

  it("puts 230 billion Suns inside the last point", () => {
    expect(massInside(44.08, 149) / 1e9).toBeCloseTo(227.5, 0);
    // The Sun's orbit, as a check on the units: 8.2 kpc at 233 km/s.
    expect(massInside(8.2, 233) / 1e9).toBeCloseTo(103.5, 0);
    expect(BEST_HALO.core).toBe(2.7);
  });

  it("holds 90% of the starlight within 12.6 kpc", () => {
    expect(radiusOfLight(0.9)).toBeCloseTo(12.6, 1);
  });
});

describe("cluster crash", () => {
  const end = crashAt(CRASH_END);

  it("passes at time zero and ends 715 kpc apart, about 150 million years later", () => {
    const pass = crashAt(0);
    expect(Math.abs(pass.small - pass.big)).toBeLessThan(2);
    expect(end.small - end.big).toBeCloseTo(715, -1);
    expect(CRASH_END).toBeGreaterThan(140);
    expect(CRASH_END).toBeLessThan(160);
    expect(CRASH_START).toBeLessThan(-200);
  });

  it("keeps the centre of mass where it is", () => {
    for (const t of [CRASH_START, -50, 0, 80, CRASH_END]) {
      const s = crashAt(t);
      expect(10 * s.big + s.small).toBeCloseTo(0, 6);
    }
  });

  it("leaves both gas clouds some 190 kpc behind, between the galaxies", () => {
    expect(end.small - end.smallGas).toBeGreaterThan(180);
    expect(end.small - end.smallGas).toBeLessThan(205);
    expect(end.bigGas - end.big).toBeGreaterThan(180);
    expect(end.bigGas - end.big).toBeLessThan(205);
    expect(end.smallGas).toBeGreaterThan(end.bigGas);
  });

  it("peaks on the gas without dark matter and on the galaxies with it", () => {
    expect(end.small - smallPeak(end, 0)).toBeGreaterThan(170);
    expect(end.small - smallPeak(end, 5.4)).toBeLessThan(15);
  });

  it("measures in units of the middle of the big gas cloud, and never tops the scale", () => {
    expect(massMap(end.bigGas, 0, { ...end, small: 1e6, smallGas: 1e6 }, 0).gas).toBeCloseTo(1, 9);
    for (const ratio of [0, 5.4, 8]) {
      for (let t = CRASH_START; t <= CRASH_END; t += 10) {
        const s = crashAt(t);
        for (let x = -1000; x <= 800; x += 20) {
          expect(massMap(x, 0, s, ratio).total).toBeLessThanOrEqual(mapTop(ratio));
        }
      }
    }
  });
});
