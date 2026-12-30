import { describe, expect, it } from "vitest";
import * as m from "@/lib/physics/thermodynamics/dictionary-m6-1";

const sum = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);

describe("two independent parts", () => {
  it("adds up to the product of the two sums", () => {
    const p = m.stateProduct(20, 30, 300);
    expect(p.pairs).toBeCloseTo(p.zA * p.zB, 12);
    expect(p.zA).toBeCloseTo(1 + Math.exp(-20 / 25.852), 4);
  });
  it("counts every state when hot and one when cold", () => {
    expect(m.stateProduct(1, 1, 1e6).pairs).toBeCloseTo(8, 2);
    expect(m.stateProduct(100, 100, 50).pairs).toBeCloseTo(1, 6);
  });
});

describe("three oscillators and a bath", () => {
  it("has exact shares that add up to 1 with a mean of 3 quanta", () => {
    for (const bath of m.BATH_SIZES) {
      const shares = Array.from({ length: bath + 4 }, (_, q) => m.finiteBathShare(bath, q));
      expect(sum(shares)).toBeCloseTo(1, 9);
      expect(sum(shares.map((p, q) => p * q))).toBeCloseTo(3, 8);
    }
    expect(m.canonicalShare(0)).toBeCloseTo(1 / 8, 12);
    expect(m.canonicalShare(2)).toBeCloseTo(6 / 32, 12);
  });
  it("tends to the canonical shares as the bath grows", () => {
    for (let q = 0; q < 9; q++) expect(Math.abs(m.finiteBathShare(300, q) - m.canonicalShare(q))).toBeLessThan(0.003);
    expect(m.finiteBathSpread(300)).toBeCloseTo(Math.sqrt(6), 1);
    expect(m.finiteBathSpread(3)).toBeLessThan(2);
  });
  it("is reproduced by the run", () => {
    for (const bath of m.BATH_SIZES) {
      const { shares, mean } = m.bathTally(m.bathRun(bath), m.BATH.samples);
      expect(Math.abs(mean - 3)).toBeLessThan(0.45);
      shares.forEach((p, q) => expect(Math.abs(p - m.finiteBathShare(bath, q))).toBeLessThan(0.05));
    }
  });
});

describe("the energy of a gas in a bath", () => {
  it("peaks where the product of states and Boltzmann factor does", () => {
    const top = m.likeliestPerAtom(10, 300);
    expect(m.energyPeak(10, 300, top).probability).toBeCloseTo(1, 12);
    expect(m.energyPeak(10, 300, top * 1.05).probability).toBeLessThan(1);
    expect(m.energyPeak(10, 300, top * 0.95).probability).toBeLessThan(1);
    const ratio = (x: number) => {
      const p = m.energyPeak(10, 300, x);
      return (p.states * p.factor) / p.probability;
    };
    expect(ratio(30) / ratio(50)).toBeCloseTo(1, 9);
  });
  it("agrees with the charter's relative spread", () => {
    expect(m.relativeEnergySpread(1e23)).toBeCloseTo(2.6e-12, 13);
    expect(m.meanPerAtom(300)).toBeCloseTo(38.8, 1);
  });
});

describe("molecules in a window", () => {
  it("keeps them in the box and counts near the mean", () => {
    const fliers = m.windowFliers(400);
    for (const f of fliers) {
      const p = m.flierAt(f, 17.3);
      expect(Math.min(p.x, p.y, 1 - p.x, 1 - p.y)).toBeGreaterThanOrEqual(0);
    }
    const { mean, spread } = m.countStats(m.windowRun(fliers, 0.05), m.WINDOW.samples);
    expect(Math.abs(mean - 20)).toBeLessThan(2);
    expect(Math.abs(spread - Math.sqrt(19))).toBeLessThan(1);
  });
  it("has a Poisson law that adds up to 1", () => {
    expect(sum(Array.from({ length: 80 }, (_, n) => m.poisson(n, 20)))).toBeCloseTo(1, 10);
  });
});

describe("one site", () => {
  it("is half full at its own pressure, where it wavers most", () => {
    expect(m.oxygenSite(3.7, 3.7)).toEqual({ full: 1, sum: 2, bound: 0.5, spread: 0.5 });
    expect(m.oxygenSite(0, 3.7).bound).toBe(0);
    expect(m.oxygenSite(40, 3.7).bound).toBeCloseTo(0.915, 3);
  });
});

describe("wavelengths", () => {
  it("gives the charter's argon", () => {
    const o = m.waveOverlap("argon", 298.15);
    expect(o.wavelength * 1e12).toBeCloseTo(16.0, 1);
    expect(o.spacing * 1e9).toBeCloseTo(3.45, 2);
    expect(1 / o.crowding / 1e7).toBeCloseTo(1.0, 1);
  });
  it("follows h/p at the rms speed", () => {
    const mass = m.PARTICLES.helium;
    const v = Math.sqrt((3 * 1.380649e-23 * 300) / mass);
    expect(m.wavelengthAtRmsSpeed(300, mass) / (6.62607015e-34 / (mass * v))).toBeCloseTo(1, 9);
  });
});

describe("two vessels", () => {
  it("settles where the potentials are equal", () => {
    for (const [volume, step] of [[1, 0], [2, 1], [0.5, 3]] as const) {
      const end = m.flowEnd(volume, step);
      const { a, b } = m.flowPotentials(end, volume, step);
      expect(a).toBeCloseTo(b, 10);
    }
    const { count } = m.flowRun(1, 0);
    expect(Math.abs(count[m.FLOW.samples] - 200)).toBeLessThan(30);
  });
});

describe("chemical potential of a gas", () => {
  it("is −0.41 eV for argon at 298.15 K and 1 bar", () => {
    expect(m.gasPotential("argon", 298.15, 1).mu).toBeCloseTo(-0.414, 3);
  });
  it("rises by k_BT ln 10 for ten times the pressure and falls with temperature", () => {
    const gain = m.gasPotential("argon", 300, 10).mu - m.gasPotential("argon", 300, 1).mu;
    expect(gain).toBeCloseTo(0.0595, 4);
    expect(m.gasPotential("argon", 400, 1).mu).toBeLessThan(m.gasPotential("argon", 300, 1).mu);
  });
});
