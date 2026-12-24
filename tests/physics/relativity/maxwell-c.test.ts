import { describe, expect, it } from "vitest";
import {
  FIZEAU_1849,
  FIZEAU_1849_RESULT,
  FOUCAULT_1862,
  HERTZ_1888_NODES,
  WEBER_CONSTANT_1856,
  cFromFizeau,
  cFromImageShift,
  cFromMuEpsilon,
  cFromFoucault,
  fizeauEclipse,
  fizeauReturn,
  fizeauRimShift,
  foucaultImageShift,
  foucaultRotation,
  hertzWavelength,
  mediumWaveSpeed,
  speedFromNodes,
  standingWaveEnvelope,
  standingWaveNodes,
  wheelOpen,
} from "@/lib/physics/relativity/maxwell-c";
import { EPSILON_0, MU_0, SPEED_OF_LIGHT } from "@/lib/physics/constants";

describe("cFromMuEpsilon", () => {
  it("recovers c = 299,792,458 m/s from modern μ₀ and ε₀", () => {
    const c = cFromMuEpsilon(MU_0, EPSILON_0);
    // The 2019 SI redefinition makes c exact, but rounding of μ₀ and ε₀
    // here lets us land within ~10 m/s of the defined constant.
    expect(c).toBeCloseTo(SPEED_OF_LIGHT, -3);
    expect(Math.abs(c - SPEED_OF_LIGHT)).toBeLessThan(20);
  });

  it("scales as 1/√(μ₀ε₀)", () => {
    const baseline = cFromMuEpsilon(MU_0, EPSILON_0);
    const doubled = cFromMuEpsilon(4 * MU_0, EPSILON_0);
    expect(doubled).toBeCloseTo(baseline / 2, 6);
  });

  it("Weber's constant of 1856 is √2 times a speed near that of light", () => {
    // Maxwell's reduction of it: 310 740 km/s.
    expect(WEBER_CONSTANT_1856 / Math.SQRT2 / 1e3).toBeCloseTo(310740, -1);
  });

  it("slows as 1/√(μᵣεᵣ) in a material", () => {
    expect(mediumWaveSpeed(1, 1)).toBe(SPEED_OF_LIGHT);
    expect(mediumWaveSpeed(1, 2.25) / SPEED_OF_LIGHT).toBeCloseTo(1 / 1.5, 12);
    expect(mediumWaveSpeed(4, 4)).toBeCloseTo(SPEED_OF_LIGHT / 4, 6);
  });

  it("throws on non-positive inputs", () => {
    expect(() => cFromMuEpsilon(0, EPSILON_0)).toThrow(RangeError);
    expect(() => cFromMuEpsilon(MU_0, 0)).toThrow(RangeError);
    expect(() => cFromMuEpsilon(-MU_0, EPSILON_0)).toThrow(RangeError);
  });

  it("throws on non-finite inputs", () => {
    expect(() => cFromMuEpsilon(Number.NaN, EPSILON_0)).toThrow(RangeError);
    expect(() => cFromMuEpsilon(MU_0, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });
});

describe("foucaultRotation", () => {
  it("20 m one way and 800 turns/s turn the mirror by 6.7 × 10⁻⁴ rad", () => {
    const dtheta = foucaultRotation(20, 48000, SPEED_OF_LIGHT);
    expect(dtheta).toBeCloseTo((2 * Math.PI * 800 * 40) / SPEED_OF_LIGHT, 8);
    expect(dtheta).toBeGreaterThan(6e-4);
    expect(dtheta).toBeLessThan(7e-4);
  });

  it("is zero at zero rpm or zero distance", () => {
    expect(foucaultRotation(20, 0, SPEED_OF_LIGHT)).toBe(0);
    expect(foucaultRotation(0, 48000, SPEED_OF_LIGHT)).toBe(0);
  });

  it("uses SPEED_OF_LIGHT as the default c", () => {
    const explicit = foucaultRotation(20, 48000, SPEED_OF_LIGHT);
    const implicit = foucaultRotation(20, 48000);
    expect(implicit).toBe(explicit);
  });

  it("throws on negative distance or non-positive c", () => {
    expect(() => foucaultRotation(-1, 100)).toThrow(RangeError);
    expect(() => foucaultRotation(20, 100, 0)).toThrow(RangeError);
    expect(() => foucaultRotation(20, 100, -SPEED_OF_LIGHT)).toThrow(RangeError);
  });
});

describe("cFromFoucault", () => {
  it("inverts foucaultRotation exactly", () => {
    const distance = 20;
    const rpm = 48000;
    const dtheta = foucaultRotation(distance, rpm, SPEED_OF_LIGHT);
    const recovered = cFromFoucault(distance, rpm, dtheta);
    expect(recovered).toBeCloseTo(SPEED_OF_LIGHT, 0);
  });
});

describe("hertzWavelength", () => {
  it("a 50 MHz oscillator radiates at 6 m wavelength", () => {
    expect(hertzWavelength(50e6)).toBeCloseTo(SPEED_OF_LIGHT / 50e6, 6);
    expect(hertzWavelength(50e6)).toBeCloseTo(5.99584916, 6);
  });

  it("agrees with c = f · λ", () => {
    const f = 1e9; // 1 GHz
    const lambda = hertzWavelength(f);
    expect(f * lambda).toBeCloseTo(SPEED_OF_LIGHT, 0);
  });
});

describe("Fizeau's toothed wheel", () => {
  const { teeth, distance, firstEclipse } = FIZEAU_1849;

  it("gives 313 000 km/s for his round numbers and 315 000 km/s for his mean", () => {
    expect(cFromFizeau(firstEclipse, teeth, distance) / 1e3).toBeCloseTo(313274, 0);
    expect(FIZEAU_1849_RESULT / 1e3).toBeCloseTo(315324, 0);
  });

  it("puts the true eclipses at 12.06 and 36.2 turns a second", () => {
    expect(fizeauEclipse(1, teeth, distance)).toBeCloseTo(12.058, 3);
    expect(fizeauEclipse(2, teeth, distance)).toBeCloseTo(36.173, 3);
    expect(cFromFizeau(fizeauEclipse(2, teeth, distance), teeth, distance, 2)).toBeCloseTo(SPEED_OF_LIGHT, 3);
  });

  it("is brightest at rest and at twice the eclipse speed, dark at one and three times", () => {
    const n = fizeauEclipse(1, teeth, distance);
    expect(fizeauReturn(0, teeth, distance)).toBe(1);
    expect(fizeauReturn(n, teeth, distance)).toBeCloseTo(0, 12);
    expect(fizeauReturn(n / 2, teeth, distance)).toBeCloseTo(0.5, 12);
    expect(fizeauReturn(2 * n, teeth, distance)).toBeCloseTo(1, 12);
    expect(fizeauReturn(3 * n, teeth, distance)).toBeCloseTo(0, 12);
  });

  it("matches a count of the light that passes the wheel twice", () => {
    for (const turns of [3, 9, 12.6, 20, 31, 40]) {
      const shift = fizeauRimShift(turns, teeth, distance);
      let out = 0;
      let back = 0;
      for (let i = 0; i < 20000; i++) {
        if (!wheelOpen(i / 20000)) continue;
        out++;
        if (wheelOpen(i / 20000 + shift)) back++;
      }
      expect(back / out).toBeCloseTo(fizeauReturn(turns, teeth, distance), 3);
    }
  });
});

describe("Foucault's image shift", () => {
  const { turns, distance, slitDistance, result } = FOUCAULT_1862;

  it("is the 0.7 mm he set, and his numbers give his 298 000 km/s", () => {
    expect(foucaultImageShift(turns, distance, slitDistance) * 1e3).toBeCloseTo(0.696, 3);
    expect(cFromImageShift(turns, distance, slitDistance, 0.7e-3) / result).toBeCloseTo(1, 2);
  });

  it("is twice the mirror's turn times the distance, and inverts", () => {
    const d = foucaultImageShift(turns, distance, slitDistance);
    expect(d).toBeCloseTo(2 * foucaultRotation(distance, turns * 60) * slitDistance, 15);
    expect(cFromImageShift(turns, distance, slitDistance, d)).toBeCloseTo(SPEED_OF_LIGHT, 3);
  });
});

describe("standing waves at a wall", () => {
  it("has nodes every half wavelength, the first at the wall", () => {
    expect(standingWaveNodes(0.66, 1.2)).toEqual([0, 0.33, 0.66, 0.99]);
    standingWaveNodes(0.66, 1.2).forEach((x, i) => {
      expect(standingWaveEnvelope(x, 0.66)).toBeCloseTo(0, 12);
      expect(Math.abs(x - HERTZ_1888_NODES[i])).toBeLessThan(0.011);
    });
    expect(standingWaveEnvelope(0.165, 0.66)).toBeCloseTo(1, 12);
  });

  it("gives the speed back from spacing and frequency", () => {
    expect(speedFromNodes(hertzWavelength(454e6) / 2, 454e6)).toBeCloseTo(SPEED_OF_LIGHT, 3);
    // His long waves: 4.8 m between nodes means about 31 MHz.
    expect(SPEED_OF_LIGHT / 9.6 / 1e6).toBeCloseTo(31.2, 1);
  });
});
