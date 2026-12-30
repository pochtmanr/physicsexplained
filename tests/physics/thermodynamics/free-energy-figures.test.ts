import { describe, expect, it } from "vitest";
import {
  CP_ICE, CP_WATER, MELT_K, MOLAR_FUSION, S_ICE_MELT, S_WATER_MELT,
  freezingPoint, gibbsIce, gibbsWater, meltingLedger,
} from "@/lib/physics/thermodynamics/phase-free-energy";
import { demonLedger, ledgerAt } from "@/lib/physics/thermodynamics/demon-ledger";
import { SZILARD, moleculePath, pistonShare, szilardState, szilardWorkWithError } from "@/lib/physics/thermodynamics/szilard-cycle";

describe("Gibbs free energy of ice and water", () => {
  it("crosses at 273.15 K, ice lower below and water lower above", () => {
    expect(gibbsIce(MELT_K)).toBeCloseTo(0, 9);
    expect(gibbsWater(MELT_K)).toBeCloseTo(0, 9);
    expect(gibbsIce(263)).toBeLessThan(gibbsWater(263));
    expect(gibbsWater(283)).toBeLessThan(gibbsIce(283));
    expect(freezingPoint()).toBe(MELT_K);
  });
  it("has slope −S", () => {
    const slope = (g: (T: number) => number) => (g(MELT_K + 0.01) - g(MELT_K - 0.01)) / 0.02;
    expect(-slope(gibbsIce)).toBeCloseTo(S_ICE_MELT, 3);
    expect(-slope((T) => gibbsWater(T))).toBeCloseTo(S_WATER_MELT, 3);
    // Third-law entropies near 0 °C: about 63.3 and 41.3 J/(mol·K).
    expect(S_WATER_MELT).toBeCloseTo(63.3, 0);
    expect(S_ICE_MELT).toBeCloseTo(41.3, 0);
  });
  it("splits ΔG into ΔH and TΔS", () => {
    const at = meltingLedger(MELT_K);
    expect(at.dH).toBe(MOLAR_FUSION);
    expect(at.tdS).toBeCloseTo(MOLAR_FUSION, 6);
    const warm = meltingLedger(283.15);
    const dS = MOLAR_FUSION / MELT_K + (CP_WATER - CP_ICE) * Math.log(283.15 / MELT_K);
    expect(warm.tdS).toBeCloseTo(283.15 * dS, 6);
    expect(warm.dG).toBeLessThan(0);
  });
  it("freezes lower with something dissolved", () => {
    // Water has 55.5 mol/kg and a cryoscopic constant of 1.86 K·kg/mol.
    const x = 0.1 / (0.1 + 55.51);
    expect((MELT_K - freezingPoint(x)) / 0.1).toBeCloseTo(1.86, 1);
    expect(MELT_K - freezingPoint(0.02)).toBeCloseTo(2.1, 1);
    expect(MELT_K - freezingPoint(0.1)).toBeGreaterThan(9);
  });
});

describe("the demon's ledger", () => {
  it("writes one bit per molecule at the door", () => {
    const l = demonLedger(1, 256);
    const last = l.run.judged.length - 1;
    expect(l.notes.length).toBe(l.run.judged[last]);
    expect(l.notes.reduce((a, b) => a + b, 0)).toBe(l.run.passed[last]);
  });
  it("never lets the total fall below zero, whatever the memory and the limit", () => {
    for (const limit of [0.6, 0.8, 1, 1.2, 1.4]) {
      for (const capacity of [64, 256, 640]) {
        const l = demonLedger(limit, capacity);
        for (let i = 0; i < l.run.judged.length; i++) {
          const e = ledgerAt(l, i);
          expect(e.total).toBeGreaterThan(-1e-6);
          expect(e.used).toBeLessThan(capacity);
          expect(e.gas).toBeLessThan(1e-6);
        }
      }
    }
  });
  it("sends nothing to the surroundings while the memory has room", () => {
    const l = demonLedger(1, 640);
    const end = ledgerAt(l, l.run.judged.length - 1);
    expect(end.wipes).toBe(0);
    expect(end.surroundings).toBe(0);
    const small = ledgerAt(demonLedger(1, 64), l.run.judged.length - 1);
    expect(small.wipes).toBe(Math.floor(l.run.judged[l.run.judged.length - 1] / 64));
    expect(small.total).toBeCloseTo(end.total, 9);
  });
});

describe("Szilárd's cycle", () => {
  const path = moleculePath();
  it("keeps the molecule on its side of the partition", () => {
    path.forEach((x, i) => {
      const t = i / 240;
      expect(x).toBeGreaterThanOrEqual(SZILARD.radius - 1e-9);
      if (t >= SZILARD.drop && t < SZILARD.stop) expect(x).toBeLessThanOrEqual(pistonShare(t) - SZILARD.radius + 0.006);
    });
    // The free flight joins on without a jump.
    for (let i = 1; i < path.length; i++) expect(Math.abs(path[i] - path[i - 1])).toBeLessThan(0.02);
  });
  it("mirrors the two halves", () => {
    const a = szilardState(path, 4, "A", 300, 1);
    const b = szilardState(path, 4, "B", 300, 1);
    expect(a.molecule + b.molecule).toBeCloseTo(1, 12);
    expect(a.partition).toBeGreaterThan(0.5);
    expect(b.partition).toBeLessThan(0.5);
  });
  it("gives 2.87 zJ at 300 K and a net of zero at best", () => {
    const end = szilardState(path, SZILARD.end, "A", 300, 1);
    expect(end.work * 1e21).toBeCloseTo(2.871, 3);
    expect(end.net).toBeCloseTo(0, 30);
    expect(end.memory).toBeNull();
    for (const waste of [1, 1.5, 2]) expect(szilardState(path, SZILARD.end, "B", 400, waste).net).toBeLessThanOrEqual(1e-30);
  });
  it("puts the partition in before the demon looks", () => {
    expect(szilardState(path, SZILARD.shut, "A", 300, 1)).toMatchObject({ inserted: 1, memory: null, work: 0 });
    expect(szilardState(path, SZILARD.push - 0.1, "A", 300, 1).memory).toBe("A");
  });
  it("is worth less when the look can be wrong", () => {
    expect(szilardWorkWithError(300, 0)).toBeCloseTo(szilardState(path, SZILARD.end, "A", 300, 1).work, 30);
    expect(szilardWorkWithError(300, 0.5)).toBeCloseTo(0, 30);
  });
});
