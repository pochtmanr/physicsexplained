import { describe, expect, it } from "vitest";
import {
  DIMER, RESET, bathWork, bitsLearnt, bitsOf, cellFrame, cellsAfter, dimerConstant, dimerEquilibrium, dimerGibbs,
  dimerMixtureGibbs, erasureHeat, momentumOf, noisyWork, oscillatorAt, resetHeat, splitRectangle,
  wallFreeEnergy, wallPressures, wallRest,
} from "@/lib/physics/thermodynamics/dictionary-m6-2";
import { landauerLimit } from "@/lib/physics/thermodynamics/free-energy";
import { szilardWorkWithError } from "@/lib/physics/thermodynamics/szilard-cycle";

const slope = (f: (x: number) => number, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);

describe("Helmholtz", () => {
  it("gives the charter's 2286 J from 10 to 25 L, and less against less resistance", () => {
    expect(bathWork(25, 1).work).toBeCloseTo(2285.5, 0);
    expect(bathWork(25, 0)).toMatchObject({ work: 0 });
    const half = bathWork(40, 0.5);
    expect(half.work + half.wasted).toBeCloseTo(half.limit, 9);
  });
  it("puts the wall at rest where the pressures are equal", () => {
    for (const nB of [0.5, 1, 3]) {
      const x = wallRest(nB);
      const p = wallPressures(x, nB);
      expect(p.a).toBeCloseTo(p.b, 9);
      expect(wallFreeEnergy(x, nB)).toBeCloseTo(0, 9);
      expect(slope((y) => wallFreeEnergy(y, nB), x)).toBeCloseTo(0, 2);
      expect(wallFreeEnergy(x * 0.7, nB)).toBeGreaterThan(0);
    }
    expect(wallPressures(0.5, 1).a).toBeCloseTo(0.998, 3);
    // The slope of F is the net push on the wall: dF/dx = (P_B − P_A) V.
    const p = wallPressures(0.3, 1);
    expect(slope((y) => wallFreeEnergy(y, 1), 0.3)).toBeCloseTo((p.b - p.a) * 1e5 * 0.05, 1);
  });
});

describe("Gibbs, N₂O₄ and NO₂", () => {
  it("has the tabulated ΔH, ΔS and ΔG at 298.15 K", () => {
    expect(DIMER.dH).toBeCloseTo(57120, 6);
    expect(DIMER.dS).toBeCloseTo(175.7, 6);
    expect(dimerGibbs(298.15)).toBeCloseTo(4735, 0);
    expect(dimerConstant(298.15)).toBeCloseTo(0.148, 3);
    expect(dimerEquilibrium(298.15)).toBeCloseTo(0.189, 3);
  });
  it("is lowest at the equilibrium share", () => {
    for (const T of [280, 325, 390]) {
      const x = dimerEquilibrium(T);
      expect(slope((y) => dimerMixtureGibbs(y, T), x)).toBeCloseTo(0, 2);
      expect(dimerMixtureGibbs(x, T)).toBeLessThan(Math.min(0, dimerGibbs(T)));
    }
    expect(dimerMixtureGibbs(1, 300)).toBeCloseTo(dimerGibbs(300), 9);
    expect(dimerMixtureGibbs(0, 300)).toBeCloseTo(0, 12);
  });
});

describe("Legendre", () => {
  it("has T as the slope of U(S), F as the foot of the tangent and −S as the slope of F(T)", () => {
    for (const t of [0.3, 1, 2]) {
      const h = 1e-5;
      const [a, b] = [oscillatorAt(t - h), oscillatorAt(t + h)];
      expect((b.u - a.u) / (b.s - a.s)).toBeCloseTo(t, 4);
      expect((b.f - a.f) / (2 * h)).toBeCloseTo(-oscillatorAt(t).s, 4);
      const { u, s, f } = oscillatorAt(t);
      expect(u - t * s).toBeCloseTo(f, 9);
      expect(s).toBeCloseTo((1 + u) * Math.log(1 + u) - u * Math.log(u), 9);
    }
    expect(oscillatorAt(1).u).toBeCloseTo(0.582, 3);
    expect(oscillatorAt(1).f).toBeCloseTo(-0.4587, 4);
    expect(oscillatorAt(1).s).toBeCloseTo(1.0407, 4);
  });
  it("splits p·v into L and H = (γ − 1)", () => {
    expect(splitRectangle(0.6, "newton")).toMatchObject({ L: 0.18, H: 0.18 });
    const fast = splitRectangle(0.6, "einstein");
    expect(fast.H).toBeCloseTo(0.25, 9);
    expect(fast.L).toBeCloseTo(0.2, 9);
    for (const law of ["newton", "einstein"] as const) {
      expect(slope((b) => splitRectangle(b, law).L, 0.7)).toBeCloseTo(momentumOf(0.7, law), 6);
    }
  });
});

describe("Landauer", () => {
  it("resets every pattern to zero and keeps patterns apart in a flip", () => {
    expect(bitsOf(178)).toEqual([1, 0, 1, 1, 0, 0, 1, 0]);
    expect(new Set(Array.from({ length: 256 }, (_, n) => cellsAfter(n, "reset"))).size).toBe(1);
    expect(new Set(Array.from({ length: 256 }, (_, n) => cellsAfter(n, "flip"))).size).toBe(256);
  });
  it("gives off k_BT ln 2 per cell, and keeps the molecule in its room", () => {
    expect(resetHeat(RESET.end, 300, "reset")).toBeCloseTo(8 * landauerLimit(300), 28);
    expect(resetHeat(RESET.end, 300, "reset") * 1e21).toBeCloseTo(22.97, 2);
    expect(resetHeat(RESET.end, 300, "flip")).toBe(0);
    for (const action of ["reset", "flip"] as const)
      for (let cell = 0; cell < 8; cell++)
        for (let t = 0; t <= RESET.end; t += 0.1) {
          const f = cellFrame(cell, cell % 2, action, t);
          expect(f.molecule).toBeGreaterThan(f.from);
          expect(f.molecule).toBeLessThan(f.to);
        }
    expect(cellFrame(3, 1, "reset", RESET.end).to).toBe(0.5);
  });
  it("comes down to ln 2 for slow erasing", () => {
    expect(erasureHeat(10)).toBeCloseTo(1.508, 3);
    expect(erasureHeat(40)).toBeCloseTo(0.897, 3);
    expect(erasureHeat(1e9)).toBeCloseTo(Math.LN2, 6);
  });
});

describe("Szilárd with errors", () => {
  it("does best at v = 1 − e, where it agrees with szilardWorkWithError", () => {
    const kT = landauerLimit(300) / Math.LN2;
    for (const e of [0.05, 0.1, 0.3]) {
      expect(slope((v) => noisyWork(v, e).mean, 1 - e)).toBeCloseTo(0, 5);
      expect(noisyWork(1 - e, e).mean * kT * 1e21).toBeCloseTo(szilardWorkWithError(300, e) * 1e21, 9);
    }
    // The numbers of the topic's challenge problem.
    expect(noisyWork(0.9, 0.1).right * kT * 1e21).toBeCloseTo(2.43, 2);
    expect(noisyWork(0.9, 0.1).wrong * kT * 1e21).toBeCloseTo(-6.67, 2);
    expect(noisyWork(0.9, 0.1).mean * kT * 1e21).toBeCloseTo(1.52, 2);
    expect(bitsLearnt(0)).toBeCloseTo(1, 9);
    expect(bitsLearnt(0.5)).toBeCloseTo(0, 9);
    expect(bitsLearnt(0.1)).toBeCloseTo(0.531, 3);
  });
});
