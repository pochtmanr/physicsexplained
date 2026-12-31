import { describe, expect, it } from "vitest";
import { fitFluid } from "@/lib/physics/thermodynamics/critical-figures";
import {
  CO2_ISOBARS,
  LATTICES,
  LATTICE_TC,
  XENON,
  co2SaturatedDensities,
  isobarDensity,
  isobarJump,
  latticeMagnetization,
  latticeSlope,
  sealedTube,
  transmittedShare,
  xenonCurve,
} from "@/lib/physics/thermodynamics/dictionary-m7-2";

describe("sealed tube of carbon dioxide", () => {
  it("interpolates the NIST saturation table", () => {
    // Values of the full table that are not among the points used.
    for (const [T, liquid, vapour] of [[292.995, 775.04, 193.1], [300.007, 679.1, 268.8], [303.033, 598.5, 339]] as const) {
      const rho = co2SaturatedDensities(T)!;
      expect(Math.abs(rho.liquid - liquid)).toBeLessThan(4);
      expect(Math.abs(rho.vapour - vapour)).toBeLessThan(4);
    }
    expect(co2SaturatedDensities(304.2)).toBeNull();
  });
  it("conserves the mass and ends in three different ways", () => {
    for (const mean of [330, 467.6, 600]) {
      const tube = sealedTube(290, mean);
      const rho = co2SaturatedDensities(290)!;
      expect(tube.liquidShare * rho.liquid + (1 - tube.liquidShare) * rho.vapour).toBeCloseTo(mean, 6);
    }
    expect(sealedTube(303.7, 600).state).toBe("liquid");
    expect(sealedTube(303.7, 330).state).toBe("vapour");
    expect(sealedTube(304.1, 467.6).state).toBe("two");
    expect(sealedTube(304.1, 467.6).liquidShare).toBeCloseTo(0.5, 1);
    expect(sealedTube(305, 467.6).state).toBe("one");
  });
});

describe("isobars of carbon dioxide", () => {
  it("jump below the critical pressure only, and less and less", () => {
    const jumps = CO2_ISOBARS.map(isobarJump).filter((j) => j !== null);
    expect(jumps).toHaveLength(3);
    const falls = jumps.map((j) => j.liquid - j.vapour);
    expect(falls[0]).toBeGreaterThan(falls[1]);
    expect(falls[1]).toBeGreaterThan(falls[2]);
  });
  it("fall with the temperature and rise with the pressure", () => {
    for (let T = 281; T <= 330; T++) {
      for (const [i, isobar] of CO2_ISOBARS.entries()) {
        expect(isobarDensity(isobar, T)).toBeLessThan(isobarDensity(isobar, T - 1));
        if (i > 0) expect(isobarDensity(isobar, T)).toBeGreaterThan(isobarDensity(CO2_ISOBARS[i - 1], T));
      }
    }
  });
});

describe("power law through the xenon points", () => {
  it("is best at the slope that FIG.26b fits", () => {
    const { exponent, amplitude } = fitFluid(XENON);
    const best = xenonCurve(exponent);
    expect(best.amplitude).toBeCloseTo(amplitude, 6);
    expect(best.miss).toBeLessThan(xenonCurve(exponent + 0.01).miss);
    expect(best.miss).toBeLessThan(xenonCurve(exponent - 0.01).miss);
    expect(xenonCurve(0.5).miss).toBeGreaterThan(0.15);
  });
});

describe("light through carbon dioxide", () => {
  it("loses short waves first, by the fourth power far from the critical point", () => {
    const loss = (light: "blue" | "red") => -Math.log(transmittedShare(10, light, 0.01));
    expect(loss("blue") / loss("red")).toBeCloseTo((650 / 450) ** 4, 1);
    for (const K of [1, 0.1, 0.01]) {
      expect(transmittedShare(K, "red", 0.01)).toBeGreaterThan(transmittedShare(K, "green", 0.01));
      expect(transmittedShare(K, "green", 0.01)).toBeGreaterThan(transmittedShare(K, "blue", 0.01));
    }
  });
});

describe("Ising magnetisation on three lattices", () => {
  it("starts at 1, vanishes at the exact critical temperature", () => {
    expect(LATTICE_TC.honeycomb).toBeCloseTo(1.5187, 4);
    expect(LATTICE_TC.square).toBeCloseTo(2.2692, 4);
    expect(LATTICE_TC.triangular).toBeCloseTo(3.641, 3);
    for (const l of LATTICES) {
      expect(latticeMagnetization(l, 0.2)).toBeCloseTo(1, 6);
      expect(latticeMagnetization(l, LATTICE_TC[l] * (1 - 1e-9))).toBeLessThan(0.1);
      expect(latticeMagnetization(l, LATTICE_TC[l])).toBe(0);
    }
  });
  it("agrees with one flipped spin at low temperature: m = 1 − 2e^(−2zJ/k_BT)", () => {
    for (const [l, z] of [["honeycomb", 3], ["square", 4], ["triangular", 6]] as const) {
      const T = LATTICE_TC[l] / 4;
      expect((1 - latticeMagnetization(l, T)) / (2 * Math.exp((-2 * z) / T))).toBeCloseTo(1, 1);
    }
  });
  it("has the exponent 1/8 on all three", () => {
    for (const l of LATTICES) expect(latticeSlope(l, 1e-4)).toBeCloseTo(0.125, 3);
  });
});
