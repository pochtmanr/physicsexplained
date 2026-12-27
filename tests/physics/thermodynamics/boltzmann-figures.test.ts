import { describe, expect, it } from "vitest";
import {
  coinArrangements, coinFaces, growthExponent, homeShare, mixingCount, pairAt, pairLedger, powerOfTen,
  sameGasRemainder, startDiscs, stepDiscs,
} from "@/lib/physics/thermodynamics/boltzmann-figures";
import { BOLTZMANN_K } from "@/lib/physics/thermodynamics/boltzmann-entropy";
import { sackurTetrode } from "@/lib/physics/thermodynamics/partition-function";

const N_A = 6.02214076e23;

describe("two sets of coins", () => {
  it("multiplies counts and adds logarithms", () => {
    const l = pairLedger(3, 2);
    expect([l.omegaA, l.omegaB, l.omega]).toEqual([8, 4, 32]);
    expect(l.lnA + l.lnB).toBeCloseTo(l.ln, 12);
    expect(l.ln).toBeCloseTo(3.4657, 4);
    expect(l.entropy).toBeCloseTo(4.785e-23, 26);
    expect(() => coinArrangements(1.5)).toThrow();
  });
  it("names every pair once", () => {
    const seen = new Set(Array.from({ length: 32 }, (_, i) => JSON.stringify(pairAt(i, 8))));
    expect(seen.size).toBe(32);
    expect(pairAt(31, 8)).toEqual({ column: 7, row: 3 });
    expect(new Set(Array.from({ length: 8 }, (_, i) => coinFaces(i, 3).join())).size).toBe(8);
    expect(coinFaces(0, 3)).toEqual([true, true, true]);
  });
});

describe("two gases and a wall", () => {
  const run = (discs: ReturnType<typeof startDiscs>, seconds: number, open: boolean, fps = 60) => {
    for (let i = 0; i < seconds * fps; i++) discs = stepDiscs(discs, 1 / fps, open);
    return discs;
  };
  it("keeps the gases apart until the wall goes", () => {
    const shut = run(startDiscs(), 10, false);
    expect(homeShare(shut, "a")).toBe(1);
    expect(homeShare(shut, "b")).toBe(1);
  });
  it("mixes them, and the wall put back keeps them mixed", () => {
    const mixed = run(startDiscs(), 15, true);
    const share = homeShare(mixed, "a");
    expect(share).toBeGreaterThan(0.35);
    expect(share).toBeLessThan(0.65);
    expect(homeShare(run(mixed, 20, false), "a")).toBe(share);
  });
  it("does not depend on the frame rate", () => {
    const a = run(startDiscs(), 5, true, 60);
    const b = run(startDiscs(), 5, true, 25);
    a.forEach((d, i) => expect(d.x).toBeCloseTo(b[i].x, 6));
  });
  it("gives 11.5 J/K for two gases and nothing for one", () => {
    expect(mixingCount(1, 0.5, 0.5, false).change).toBeCloseTo(11.526, 3);
    const same = mixingCount(1, 0.5, 0.5, true);
    expect(same.room).toBeCloseTo(11.526, 3);
    expect(same.change).toBe(0);
    expect(mixingCount(1, 1, 1, false).change).toBe(0);
  });
  it("grows Ω by 10 to the 3.6 × 10²³", () => {
    expect(powerOfTen(growthExponent(mixingCount(1, 0.5, 0.5, false).change))).toBe("3.6 × 10²³");
  });
});

describe("one gas on both sides, counted exactly", () => {
  it("leaves ½ ln(πN)", () => {
    // N = 2: 2⁴/C(4,2) = 16/6.
    expect(sameGasRemainder(2)).toBeCloseTo(Math.log(16 / 6), 10);
    expect(sameGasRemainder(5000)).toBeCloseTo(0.5 * Math.log(Math.PI * 5000), 4);
    expect(sameGasRemainder(N_A)).toBeCloseTo(27.95, 2);
    expect(BOLTZMANN_K * sameGasRemainder(N_A)).toBeCloseTo(3.86e-22, 24);
  });
});

it("gives argon 154.8 J/(mol·K) at 298.15 K and 1 bar", () => {
  const V = (8.314462618 * 298.15) / 1e5;
  expect(sackurTetrode(298.15, 39.948 * 1.66053907e-27, V, N_A)).toBeCloseTo(154.8, 1);
});
