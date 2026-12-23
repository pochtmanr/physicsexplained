import { describe, expect, it } from "vitest";
import { pathPhase } from "@/lib/physics/quantum/two-path";
import {
  BENCHES,
  BINS,
  PARTICLE_IDS,
  RULER_SIZES,
  TARGET_IDS,
  beamReadings,
  benchOf,
  contrastEstimator,
  darkBand,
  foilRings,
  landHits,
  makeDraws,
  meanGap,
  multiplicity,
  normaliseState,
  particlePatch,
  roundUp,
  rulerFraction,
  screenModel,
  slitSetup,
  targetPatch,
} from "./physics";
import { matterWaveLabSchema, type MatterWaveLabState } from "./schema";

const bench = (patch: Partial<MatterWaveLabState> = {}) => matterWaveLabSchema.parse(patch);

describe("beam readings", () => {
  it("gives a 50 kV electron 5.36 pm and 41 % of the speed of light", () => {
    const r = beamReadings("electron", 50_000);
    expect(r.lambda * 1e12).toBeCloseTo(5.355, 2);
    expect(r.beta).toBeCloseTo(0.4127, 3);
    expect(r.kineticEv).toBeCloseTo(50_000, 4);
  });

  it("gives the wavelengths the experiments report", () => {
    expect(beamReadings("neutron", 214).lambda * 1e9).toBeCloseTo(1.848, 2);
    expect(beamReadings("helium", 968).lambda * 1e10).toBeCloseTo(1.03, 2);
    expect(beamReadings("c60", 200).lambda * 1e12).toBeCloseTo(2.77, 2);
  });

  it("keeps the kinetic energy of slow heavy particles exact (½mv²)", () => {
    // ½ · 1.1956e-24 kg · (200 m/s)² = 0.1492 eV
    expect(beamReadings("c60", 200).kineticEv).toBeCloseTo(0.1492, 3);
  });

  it("spaces 1000 electrons a second about 124 km apart", () => {
    expect(meanGap(beamReadings("electron", 50_000).speed, 1000) / 1000).toBeCloseTo(123.7, 0);
  });
});

describe("the bench's ranges", () => {
  it("contain their own defaults, and fit inside the schema", () => {
    for (const particle of PARTICLE_IDS) {
      for (const target of TARGET_IDS) {
        const state = matterWaveLabSchema.parse(particlePatch(particle, target));
        expect(normaliseState(state)).toEqual(state);
        const { drive, distance } = benchOf(particle, state.target);
        for (const patch of [
          { drive: drive[0], distance: distance[0] },
          { drive: drive[1], distance: distance[1] },
        ]) {
          expect(matterWaveLabSchema.safeParse({ ...state, ...patch }).success).toBe(true);
        }
      }
      const { a, d } = BENCHES[particle].slits;
      expect(matterWaveLabSchema.safeParse({ a: a[0], d: d[0] }).success).toBe(true);
      expect(matterWaveLabSchema.safeParse({ a: a[1], d: d[1] }).success).toBe(true);
      expect(d[1]).toBeGreaterThanOrEqual(1.25 * a[1]);
    }
  });

  it("send atoms and molecules to the slits when the foil is asked for", () => {
    expect(particlePatch("c60", "foil").target).toBe("two");
    expect(normaliseState(bench({ particle: "helium", target: "foil" })).target).toBe("two");
    expect(normaliseState(bench({ particle: "neutron", target: "foil" })).target).toBe("foil");
  });

  it("never let the slits run into each other", () => {
    const s = normaliseState(bench({ a: 1000, d: 200 }));
    expect(s.d).toBe(1250);
  });

  it("keep the settings between one slit and two, and change them for the foil", () => {
    expect(targetPatch("electron", "one", "two")).toEqual({ target: "two" });
    expect(targetPatch("electron", "two", "foil")).toEqual({ target: "foil", drive: 39_400, distance: 0.325 });
  });
});

describe("the screen", () => {
  it("steps through round windows", () => {
    expect(roundUp(1)).toBe(1);
    expect(roundUp(3.4e-6)).toBeCloseTo(5e-6, 12);
    expect(roundUp(8e-3)).toBeCloseTo(1e-2, 12);
  });

  it("is dark at λL/a behind one slit", () => {
    const state = bench({ target: "one" });
    const { density, half } = screenModel(state);
    const edge = darkBand(slitSetup(state));
    expect(density(0)).toBe(1);
    expect(density(edge)).toBeLessThan(1e-6);
    expect(half).toBeGreaterThan(2 * edge);
  });

  it("has fringes without a record and none with a certain one", () => {
    const open = bench();
    const s = slitSetup(open);
    const darkFringe = (s.lambda * s.L) / s.d / 2;
    expect(screenModel(open).density(darkFringe)).toBeLessThan(1e-6);
    const known = screenModel(bench({ which: 1 }));
    expect(known.density(darkFringe) / known.density(0)).toBeGreaterThan(0.9);
  });
});

describe("rings", () => {
  it("counts the equivalent planes of a cube", () => {
    expect(multiplicity([1, 1, 1])).toBe(8);
    expect(multiplicity([2, 0, 0])).toBe(6);
    expect(multiplicity([2, 2, 0])).toBe(12);
    expect(multiplicity([3, 1, 1])).toBe(24);
  });

  it("puts gold's rings in the ratios √3 : √4 : √8 : √11 : √12 for fast electrons", () => {
    const rings = foilRings(beamReadings("electron", 39_400).lambda, "gold", 0.325, "electron");
    expect(rings.map((r) => r.label)).toEqual(["111", "200", "220", "311", "222"]);
    // λL/d = 6.06 pm × 325 mm / 235.4 pm = 8.37 mm
    expect(rings[0].radius * 1e3).toBeCloseTo(8.37, 1);
    [3, 4, 8, 11, 12].forEach((n, i) => {
      expect(rings[i].radius / rings[0].radius).toBeCloseTo(Math.sqrt(n / 3), 2);
    });
    expect(rings.reduce((sum, r) => sum + r.share, 0)).toBeCloseTo(1, 9);
  });

  it("shows at least the first ring everywhere in the foil's ranges", () => {
    for (const particle of ["electron", "neutron"] as const) {
      const { drive } = benchOf(particle, "foil");
      for (const metal of ["gold", "aluminium"] as const) {
        for (const v of drive) {
          const { rings, half } = screenModel(normaliseState(bench({ particle, target: "foil", drive: v, metal })));
          expect(rings[0].radius).toBeLessThan(half);
        }
      }
    }
  });
});

describe("hits", () => {
  const draws = makeDraws(20_000);

  it("follow the prediction bin by bin", () => {
    for (const target of TARGET_IDS) {
      const landings = landHits(normaliseState(bench({ ...particlePatch("electron", target), which: 0.5 })), draws);
      expect(landings.shares.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9);
      const counts = new Array<number>(BINS).fill(0);
      landings.bin.forEach((b) => counts[b]++);
      let chi2 = 0;
      let cells = 0;
      counts.forEach((c, b) => {
        const expected = landings.shares[b] * 20_000;
        if (expected < 10) return;
        chi2 += (c - expected) ** 2 / expected;
        cells++;
      });
      expect(cells).toBeGreaterThan(10);
      // χ² per cell is 1 ± √(2/cells) for a fair draw.
      expect(chi2 / cells).toBeLessThan(1 + 4 * Math.sqrt(2 / cells));
    }
  });

  it("stay on the screen, and inside the circle for the foil", () => {
    const slits = landHits(bench(), draws);
    const foil = landHits(normaliseState(bench(particlePatch("electron", "foil"))), draws);
    for (let i = 0; i < 20_000; i++) {
      expect(Math.abs(slits.x[i])).toBeLessThanOrEqual(1);
      expect(Math.hypot(foil.x[i], foil.y[i])).toBeLessThanOrEqual(1 + 1e-6);
    }
  });

  it("tell the contrast on their own, within their error", () => {
    for (const which of [0, 0.6, 0.8, 1]) {
      const state = bench({ which });
      const setup = slitSetup(state);
      const { screen, x } = landHits(state, draws);
      let sum = 0;
      for (const v of x) sum += Math.cos(pathPhase(v * screen.half, setup));
      const { value, error } = contrastEstimator(setup, screen.half)(sum / x.length, x.length);
      expect(error).toBeLessThan(0.03);
      expect(Math.abs(value - Math.sqrt(1 - which ** 2))).toBeLessThan(4 * error);
    }
  });
});

describe("ruler", () => {
  it("rises by equal steps for equal factors and holds every size", () => {
    expect(rulerFraction(1e-12)).toBe(0);
    expect(rulerFraction(1e-8)).toBeCloseTo(0.5, 9);
    expect(rulerFraction(1e-4)).toBe(1);
    for (const { length } of RULER_SIZES) {
      expect(rulerFraction(length)).toBeGreaterThan(0);
      expect(rulerFraction(length)).toBeLessThan(1);
    }
  });
});
