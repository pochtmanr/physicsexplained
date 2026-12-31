import { describe, expect, it } from "vitest";
import {
  ENTROPY_BUDGET, SKY_FLOOR, FINAL_EXPANSION_RATE, ageAtSky, balanceMass, blackHoleEntropy, budgetTotal,
  contractingCloud, eraAt, evaporatedMass, expandedTemperature, holeEntropyRate, holeLedger, horizonEntropy,
  lifetimeYears, radiationEntropyDensity, scaleFactor, skyTemperature,
} from "@/lib/physics/thermodynamics/cosmic-entropy";
import { M_SUN, hawkingTemperature, netPowerVsCMB } from "@/lib/physics/relativity/hawking-radiation";

const K = 1.380649e-23;

describe("entropy budget", () => {
  it("adds up to the published totals", () => {
    expect(budgetTotal("observable") / 3.1e104).toBeCloseTo(1, 5);
    expect(budgetTotal("horizon") / 2.6e122).toBeCloseTo(1, 5);
    for (const rows of Object.values(ENTROPY_BUDGET)) for (const r of rows) expect(r.down).toBeLessThan(r.value);
  });
  it("gives the published entropy density of the background light, 1.478e9 k per cubic metre", () => {
    expect(radiationEntropyDensity(2.725) / K / 1.478e9).toBeCloseTo(1, 3);
  });
});

describe("black holes", () => {
  it("agree with the shared numbers for one solar mass", () => {
    expect(hawkingTemperature(M_SUN)).toBeCloseTo(6.17e-8, 10);
    expect(lifetimeYears(1) / 2.1e67).toBeCloseTo(1, 1);
    expect(blackHoleEntropy(M_SUN) / 1.049e77).toBeCloseTo(1, 2);
    expect(evaporatedMass(Math.log10(lifetimeYears(1)))).toBeCloseTo(1, 6);
  });
  it("balance a sky of 2.725 K at 4.5e22 kg", () => {
    expect(balanceMass(2.725) / 4.5e22).toBeCloseTo(1, 2);
    expect(netPowerVsCMB(balanceMass(2.725) * 0.9)).toBeGreaterThan(0);
    expect(netPowerVsCMB(balanceMass(2.725) * 1.1)).toBeLessThan(0);
  });
  it("never lower the total entropy, and leave it alone only in balance", () => {
    for (let x = 0; x < 3; x += 0.05) expect(holeLedger(x).total).toBeGreaterThan(-1e-12);
    expect(holeLedger(1).total).toBeCloseTo(0, 12);
    expect(holeLedger(0).total).toBeCloseTo(1 / 3, 12);
    expect(holeEntropyRate(M_SUN, 2.725)).toBeGreaterThan(0);
  });
});

describe("a contracting cloud", () => {
  it("loses entropy while the total rises", () => {
    const c = contractingCloud(1e57, 100, 200, 10);
    expect(c.cloud).toBeLessThan(0);
    expect(c.total).toBeGreaterThan(0);
    expect(c.heat).toBeCloseTo(1.5e57 * K * 100, -30);
    expect(contractingCloud(1, 100, 100.001, 100).total).toBeGreaterThan(0);
  });
});

describe("expansion", () => {
  it("gives today's age and size", () => {
    expect(scaleFactor(13.8e9)).toBeCloseTo(1, 2);
    expect(ageAtSky(2.725) / 1e9).toBeCloseTo(13.8, 1);
  });
  it("cools light as 1/a and a monatomic gas as 1/a²", () => {
    expect(expandedTemperature(8, 2, 4 / 3)).toBeCloseTo(4, 10);
    expect(expandedTemperature(8, 2, 5 / 3)).toBeCloseTo(2, 10);
  });
  it("makes a solar-mass hole warmer than the sky after about 3.2e11 years", () => {
    expect(ageAtSky(hawkingTemperature(M_SUN)) / 3.21e11).toBeCloseTo(1, 2);
  });
  it("ends at the temperature and entropy of the cosmic horizon", () => {
    expect(SKY_FLOOR).toBeCloseTo(2.2e-30, 31);
    expect(skyTemperature(1e100)).toBe(SKY_FLOOR);
    // Egan and Lineweaver give 2.88e122 with an older set of cosmological values.
    expect(horizonEntropy(FINAL_EXPANSION_RATE) / 3.31e122).toBeCloseTo(1, 2);
  });
});

it("orders the eras, with and without proton decay", () => {
  expect([10, 20, 60, 105].map((t) => eraAt(t, true))).toEqual(["stars", "remnants", "holes", "dark"]);
  expect([10, 20, 60, 105].map((t) => eraAt(t, false))).toEqual(["stars", "remnants", "remnants", "coldRemnants"]);
});
