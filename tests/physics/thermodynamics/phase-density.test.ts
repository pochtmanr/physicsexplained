import { describe, expect, it } from "vitest";
import {
  BOIL_1ATM_C,
  boilingExpansion,
  densityAtOneAtmosphere,
  freezingExpansion,
  iceDensity,
  idealSteamDensity,
  liquidWaterDensity,
  meanMolecularSpacing,
  phaseAtOneAtmosphere,
  steamDensity,
} from "@/lib/physics/thermodynamics/phase-density";

describe("density of H₂O at one atmosphere", () => {
  it("matches published values for the liquid", () => {
    // Wikipedia, Properties of water: 999.84 at 0 °C, 999.97 at 4 °C, 997.05 at 25 °C, 961.89 at 95 °C.
    expect(liquidWaterDensity(0.01)).toBeCloseTo(999.8, 0);
    expect(liquidWaterDensity(4)).toBeCloseTo(999.97, 0);
    expect(liquidWaterDensity(25)).toBeCloseTo(997.05, 0);
    expect(liquidWaterDensity(95)).toBeCloseTo(961.9, 0);
    // Densest near 4 °C.
    expect(liquidWaterDensity(4)).toBeGreaterThan(liquidWaterDensity(1));
    expect(liquidWaterDensity(4)).toBeGreaterThan(liquidWaterDensity(8));
  });

  it("matches published values for ice and steam", () => {
    expect(iceDensity(0)).toBe(916.7);
    // Engineering ToolBox: 920.8 at −40 °C.
    expect(iceDensity(-40)).toBeCloseTo(920.3, 1);
    expect(Math.abs(iceDensity(-40) - 920.8)).toBeLessThan(1);
    // Steam tables: 0.598 kg/m³ at 100 °C and 1 atm.
    expect(BOIL_1ATM_C).toBeCloseTo(99.97, 1);
    expect(steamDensity(BOIL_1ATM_C)).toBeCloseTo(0.598, 2);
    // The ideal gas is about 2 % lighter at the boiling point.
    expect(idealSteamDensity(BOIL_1ATM_C)).toBeCloseTo(0.588, 2);
    expect(steamDensity(140)).toBeCloseTo(0.598 * (373.12 / 413.15), 2);
  });

  it("names the stable phase", () => {
    expect(phaseAtOneAtmosphere(-1)).toBe("ice");
    expect(phaseAtOneAtmosphere(0)).toBe("water");
    expect(phaseAtOneAtmosphere(99)).toBe("water");
    expect(phaseAtOneAtmosphere(100)).toBe("steam");
    expect(densityAtOneAtmosphere(-10)).toBeCloseTo(917.6, 1);
    expect(densityAtOneAtmosphere(20)).toBeCloseTo(998.2, 0);
    expect(densityAtOneAtmosphere(120)).toBeLessThan(0.6);
  });

  it("gives the two jumps", () => {
    // 999.8/916.7 − 1 = 9.1 %; 958.4/0.598 = 1603.
    expect(freezingExpansion()).toBeCloseTo(0.0907, 3);
    expect(boilingExpansion()).toBeGreaterThan(1580);
    expect(boilingExpansion()).toBeLessThan(1620);
  });

  it("turns density into the distance between molecules", () => {
    // (2.9915e-26 kg / 1000 kg/m³)^(1/3) = 3.10e-10 m.
    expect(meanMolecularSpacing(1000) * 1e9).toBeCloseTo(0.3104, 3);
    expect(meanMolecularSpacing(916.7) * 1e9).toBeCloseTo(0.3195, 3);
    expect(meanMolecularSpacing(0.598) * 1e9).toBeCloseTo(3.68, 1);
    expect(() => meanMolecularSpacing(0)).toThrow();
  });
});
