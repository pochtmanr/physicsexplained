import { describe, expect, it } from "vitest";
import {
  JILA_TRAP,
  RUBIDIUM_MASS,
  ZETA_3,
  ZETA_3_2,
  boseSum,
  boxCondensateFraction,
  boxCriticalTemperature,
  cloudPicture,
  columnDensity,
  excitedCapacity,
  flightTemperature,
  flightWidth,
  groundStateSpeed,
  levelSpacing,
  lineDensity,
  overlapState,
  thermalSpeed,
  trapCondensateFraction,
  trapCriticalTemperature,
  trapFugacity,
} from "@/lib/physics/thermodynamics/bose-condensation";
import { ATOMIC_MASS_UNIT } from "@/lib/physics/constants";
import { degeneracyParameter } from "@/lib/physics/thermodynamics/quantum-gases";

const HELIUM = 4.002602 * ATOMIC_MASS_UNIT;

describe("a gas in a box", () => {
  it("condenses where nλ³ reaches 2.612", () => {
    const Tc = boxCriticalTemperature(1e20);
    expect(degeneracyParameter(1e20, Tc, RUBIDIUM_MASS)).toBeCloseTo(2.612, 3);
    expect(excitedCapacity(Tc) / 1e20).toBeCloseTo(1, 6);
  });
  it("gives 3.13 K for the density of liquid helium and 34 nK for 2.5e12 rubidium atoms per cm³", () => {
    expect(boxCriticalTemperature(145 / HELIUM, HELIUM)).toBeCloseTo(3.13, 2);
    expect(boxCriticalTemperature(2.5e18) * 1e9).toBeCloseTo(34, 0);
  });
  it("puts 65 % in the lowest state at half the critical temperature, all at zero, none above", () => {
    expect(boxCondensateFraction(0.5, 1)).toBeCloseTo(0.6464, 4);
    expect(boxCondensateFraction(0, 1)).toBe(1);
    expect(boxCondensateFraction(1.2, 1)).toBe(0);
  });
});

describe("a gas in a trap", () => {
  const Tc = trapCriticalTemperature(JILA_TRAP.atoms, JILA_TRAP.frequency);
  it("matches the published 9 nK spacing and about 300 nK", () => {
    expect(levelSpacing(JILA_TRAP.frequency) * 1e9).toBeCloseTo(9, 1);
    expect(Tc * 1e9).toBeCloseTo(288.7, 0);
    expect((Tc / levelSpacing(JILA_TRAP.frequency)) * JILA_TRAP.atoms ** (-1 / 3)).toBeCloseTo(0.94, 2);
  });
  it("puts 87.5 % in the lowest state at half the critical temperature", () => {
    expect(trapCondensateFraction(Tc / 2, Tc)).toBeCloseTo(0.875, 6);
  });
  it("sums the series and solves for the fugacity", () => {
    expect(boseSum(3, 1)).toBeCloseTo(ZETA_3, 5);
    expect(boseSum(1.5, 0.5)).toBeCloseTo(0.6248, 3);
    expect(trapFugacity(Tc * 0.9, Tc)).toBe(1);
    // Hot gas: g₃(z) → z.
    expect(trapFugacity(Tc * 10, Tc) / (ZETA_3 / 1000)).toBeCloseTo(1, 3);
    expect(ZETA_3_2).toBeCloseTo(2.612, 3);
  });
});

describe("time of flight", () => {
  const Tc = trapCriticalTemperature(JILA_TRAP.atoms, JILA_TRAP.frequency);
  it("grows from the size in the trap at the thermal speed", () => {
    const v = thermalSpeed(170e-9);
    expect(v * 1e3).toBeCloseTo(4.03, 2);
    expect(flightWidth(v, 187, 0) * 1e6).toBeCloseTo(3.43, 1);
    expect(flightWidth(v, 187, 0.06) * 1e6).toBeCloseTo(242, 0);
    expect(groundStateSpeed(187) * 1e3).toBeCloseTo(0.655, 2);
  });
  it("gives the temperature back from two widths", () => {
    const v = thermalSpeed(230e-9);
    expect(flightTemperature(flightWidth(v, 187, 0.01), 0.01, flightWidth(v, 187, 0.03), 0.03) * 1e9).toBeCloseTo(230, 6);
  });
  it("keeps all the atoms in the picture", () => {
    for (const T of [0.3 * Tc, Tc, 1.3 * Tc]) {
      const { condensate, thermal } = cloudPicture(T, 0.02, 5e-6);
      const parts = [condensate, ...thermal];
      expect(parts.reduce((a, p) => a + p.share, 0)).toBeCloseTo(1, 9);
      let line = 0;
      let disc = 0;
      for (let i = 0; i < 4000; i++) {
        const x = (i + 0.5) * 0.25e-6;
        line += 2 * lineDensity(parts, x) * 0.25e-6;
        disc += 2 * Math.PI * x * columnDensity(parts, x) * 0.25e-6;
      }
      expect(line).toBeCloseTo(1, 4);
      expect(disc).toBeCloseTo(1, 4);
    }
  });
  it("hides the condensate in the trap and shows it after 20 ms", () => {
    const ratio = (t: number) => {
      const { condensate, thermal } = cloudPicture(0.9 * Tc, t, 5e-6);
      return thermal[0].width / condensate.width;
    };
    expect(ratio(0)).toBeLessThan(1.4);
    expect(ratio(0.02)).toBeGreaterThan(6);
  });
});

describe("waves that overlap", () => {
  it("condenses when the wavelength is 1.377 times the spacing", () => {
    const d = 400e-9;
    const { Tc } = overlapState(1e-7, d);
    expect(overlapState(Tc, d).wavelength / d).toBeCloseTo(1.377, 3);
    expect(overlapState(Tc * 1.01, d).condensed).toBe(0);
    expect(overlapState(1e-6, d).wavelength * 1e9).toBeCloseTo(187.2, 0);
  });
});
