import { describe, expect, it } from "vitest";
import {
  COUNT_EXAMPLES,
  ENERGY_MARKS,
  GAS_PAIRS,
  ICE_LEFTOVER,
  K_HISTORY,
  PATTERNS,
  SHEET,
  countDigits,
  exactWays,
  gasMixingGain,
  iceHeatedEntropy,
  iceHeatedEntropySpecific,
  iceWholeEntropy,
  kDeviation,
  nearCount,
  patternCounts,
  paulingWays,
  randomSheet,
  ruledSheet,
  speedLead,
  spinMixingGain,
  temperatureOfEnergy,
  thermalEnergy,
  toElectronvolts,
  waysPerMolecule,
  LIGHT_YEAR,
  writtenLength,
} from "@/lib/physics/thermodynamics/dictionary-m4-3";

const SITES = SHEET.columns * SHEET.rows;
const sites = Array.from({ length: SITES }, (_, i) => i);

describe("arrangements behind an entropy", () => {
  const of = (id: string) => COUNT_EXAMPLES.find((e) => e.id === id)!.entropy;
  it("gives the counts back", () => {
    expect(10 ** countDigits(of("coin"))).toBeCloseTo(2, 9);
    expect(10 ** countDigits(of("seven"))).toBeCloseTo(1716, 6);
    // 52! = 8.07 × 10⁶⁷
    expect(countDigits(of("cards"))).toBeCloseTo(67.9067, 3);
    // 1000! has 2568 digits
    expect(countDigits(of("books"))).toBeCloseTo(2567.6, 1);
  });
  it("agrees with the entropy article and the topic", () => {
    expect(of("books")).toBeCloseTo(8.16e-20, 22);
    expect(of("doubling")).toBeCloseTo(5.76, 2);
    expect(countDigits(of("doubling"))).toBeCloseTo(1.813e23, -20);
    expect(of("iceCube")).toBeCloseTo(36.8, 1);
    expect(of("argon")).toBeCloseTo(154.8, 1);
  });
  it("needs 38,000 light years of paper for one mole that doubles its volume", () => {
    expect(writtenLength(of("coin"))).toBeCloseTo(0.002, 9);
    expect(writtenLength(of("cards"))).toBeCloseTo(0.136, 9);
    expect(writtenLength(of("doubling")) / LIGHT_YEAR).toBeCloseTo(38300, -2);
  });
});

describe("energy and temperature", () => {
  it("is 4.14e-21 J or 0.0259 eV at 300 K", () => {
    expect(thermalEnergy(300)).toBeCloseTo(4.142e-21, 24);
    expect(toElectronvolts(thermalEnergy(300))).toBeCloseTo(0.02585, 5);
    expect(temperatureOfEnergy(1.602176634e-19)).toBeCloseTo(11604.5, 1);
  });
  it("puts water at 0.42 eV and hydrogen at 158,000 K", () => {
    const e = (id: string) => ENERGY_MARKS.find((m) => m.id === id)!.energy;
    expect(toElectronvolts(e("water"))).toBeCloseTo(0.421, 3);
    expect(toElectronvolts(e("helium")) * 1000).toBeCloseTo(0.859, 3);
    expect(temperatureOfEnergy(e("hydrogen"))).toBeCloseTo(157800, -2);
  });
});

describe("measurements of k", () => {
  const at = (year: number) => K_HISTORY.find((m) => m.year === year)!;
  it("has Planck 2.5 % and Perrin 15 % low, Millikan 0.7 %", () => {
    expect(kDeviation(at(1901).value)).toBeCloseTo(-0.0251, 4);
    expect(kDeviation(at(1909).value)).toBeCloseTo(-0.1458, 3);
    expect(kDeviation(at(1917).value)).toBeCloseTo(-0.0066, 4);
  });
  it("lies within twice the stated uncertainty from 1973 on, and not in 1917", () => {
    for (const m of K_HISTORY) {
      if (m.stated === null) continue;
      const sigmas = Math.abs(kDeviation(m.value)) / m.stated;
      if (m.year === 1917) expect(sigmas).toBeGreaterThan(3);
      else expect(sigmas).toBeLessThan(2);
    }
    expect(at(2017).stated).toBeCloseTo(3.7e-7, 8);
  });
});

describe("entropy of ice", () => {
  it("reproduces the check values of IAPWS R10-06 (Table 6)", () => {
    // Triple point: s = −1220.69433940 J/(kg·K) with s0 = −3327.33756492.
    // Its first column is at the triple-point pressure, the second at normal pressure, which is ours.
    expect(iceHeatedEntropySpecific(273.16) - 3327.33756492).toBeCloseTo(-1220.694, 1);
    expect(iceHeatedEntropySpecific(273.152519) - 3327.33756492).toBeCloseTo(-1220.76932549, 3);
  });
  it("keeps 3.41 J/(mol·K) at zero, 1.507 ways per molecule", () => {
    expect(ICE_LEFTOVER).toBeCloseTo(3.407, 3);
    expect(waysPerMolecule(ICE_LEFTOVER)).toBeCloseTo(1.507, 3);
    expect(iceHeatedEntropy(0)).toBeCloseTo(0, 12);
    // With 22.0 J/(mol·K) for melting this leads to the tabulated 63.3 of water at 0 °C.
    expect(iceWholeEntropy(273.15) + 6010 / 273.15).toBeCloseTo(63.3, 0);
  });
});

describe("ice rule", () => {
  it("keeps two protons near every oxygen, whatever loops are turned", () => {
    for (let step = 0; step <= 40; step++) {
      const sheet = ruledSheet(step);
      expect(sites.every((s) => nearCount(sheet, s) === 2)).toBe(true);
      if (step > 0) expect(sheet.changed.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("is broken by most random placements, at about ten oxygens in sixteen", () => {
    let kept = 0;
    for (let step = 0; step < 400; step++) kept += sites.filter((s) => nearCount(randomSheet(step), s) === 2).length;
    expect(kept / (400 * SITES)).toBeCloseTo(6 / 16, 1);
  });
  it("lists six allowed patterns first", () => {
    expect(PATTERNS.map((p) => p.filter(Boolean).length)).toEqual([2, 2, 2, 2, 2, 2, 1, 1, 3, 1, 3, 1, 3, 3, 0, 4].map((n, i) => (i < 6 ? n : expect.any(Number))));
    expect(patternCounts(ruledSheet(20)).slice(6).every((n) => n === 0)).toBe(true);
    expect(patternCounts(randomSheet(3)).reduce((a, b) => a + b, 0)).toBe(SITES);
  });
  it("counts small closed sheets exactly", () => {
    expect(exactWays(2, 2)).toBe(18);
    expect(exactWays(4, 4)).toBe(2970);
    expect(paulingWays(24)).toBeCloseTo(16834.1, 1);
  });
});

describe("Gibbs paradox", () => {
  it("jumps from 11.5 J/K to nothing", () => {
    expect(gasMixingGain(0)).toBe(0);
    for (const p of GAS_PAIRS.slice(1)) expect(gasMixingGain(p.difference)).toBeCloseTo(11.526, 3);
  });
  it("orders the pairs by how much they differ", () => {
    for (let i = 1; i < GAS_PAIRS.length; i++) expect(GAS_PAIRS[i].difference).toBeGreaterThan(GAS_PAIRS[i - 1].difference);
    expect(GAS_PAIRS[1].difference).toBeCloseTo(7.8e-12, 13);
    expect(speedLead(GAS_PAIRS[3].difference)).toBeCloseTo(0.0043, 4);
    expect(speedLead(GAS_PAIRS[5].difference)).toBeCloseTo(0.4137, 3);
  });
  it("goes smoothly to zero for spins that turn towards each other", () => {
    expect(spinMixingGain(Math.PI)).toBeCloseTo(11.526, 3);
    expect(spinMixingGain(Math.PI / 2)).toBeCloseTo(6.93, 2);
    expect(spinMixingGain(0)).toBe(0);
    expect(spinMixingGain(0.01)).toBeLessThan(0.01);
  });
});
