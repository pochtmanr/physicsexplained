import { describe, expect, it } from "vitest";
import {
  AIR_MOLAR_MASS, BALLOON_VOLUME, GAS_MOLE_CM3, GAS_RANGE, airDensity, balloonState, burnHydrogen, gasProduct, gasRatio,
  limitFromTwoReadings, moleAmount, moveGas, pressureAtDepth, solveGas, volumeAtDepth, warmedCubicMetre,
  type GasKey, type GasState,
} from "@/lib/physics/thermodynamics/dictionary-m5-1";
import { R_GAS } from "@/lib/physics/thermodynamics/ideal-gas";
import { LINE_GASES } from "@/lib/physics/thermodynamics/gas-isobars";

describe("a balloon under water", () => {
  it("meets about one more atmosphere every ten metres", () => {
    expect(pressureAtDepth(0)).toBe(1);
    expect(pressureAtDepth(10)).toBeCloseTo(1.992, 3);
    expect(pressureAtDepth(30)).toBeCloseTo(3.976, 3);
    expect(pressureAtDepth(40)).toBeCloseTo(4.968, 3);
  });
  it("halves in ten metres, and a full bag from thirty metres swells four times", () => {
    expect(volumeAtDepth(1, 0, 10)).toBeCloseTo(0.502, 3);
    expect(volumeAtDepth(1, 30, 0)).toBeCloseTo(3.976, 3);
    expect(volumeAtDepth(1, 30, 20)).toBeCloseTo(1.332, 3);
    expect(volumeAtDepth(1, 30, 10)).toBeCloseTo(1.996, 3);
    expect(volumeAtDepth(1, 10, 10)).toBe(1);
  });
});

describe("a hot-air balloon", () => {
  it("agrees with the challenge problem of the topic page", () => {
    // 288 K outside and 373 K inside: 1.225 and 0.946 kg/m³, 782 kg
    expect(airDensity(14.85)).toBeCloseTo(1.225, 3);
    expect(airDensity(99.85)).toBeCloseTo(0.946, 3);
    expect(balloonState(14.85, 99.85).lift).toBeCloseTo(782, 0);
  });
  it("agrees with the published table for 100,000 cubic feet and 20 °C outside", () => {
    const size = 2831.7 / BALLOON_VOLUME;
    expect((size * balloonState(20, 99).lift) / 723.5).toBeCloseTo(1, 2);
    expect((size * balloonState(20, 120).lift) / 867.3).toBeCloseTo(1, 2);
    expect(AIR_MOLAR_MASS).toBeCloseTo(0.029, 3);
  });
  it("lifts nothing when it is as cool as the air outside", () => {
    expect(balloonState(15, 15)).toMatchObject({ lift: 0, spilled: 0 });
    expect(warmedCubicMetre(15, 100)).toBeCloseTo(1.295, 3);
    expect(balloonState(15, 100).spilled).toBeCloseTo(1 - 1 / 1.295, 3);
  });
});

describe("the gas constant as a limit", () => {
  it("is 8.314 for every gas, though none gives it at 40 bar", () => {
    for (const gas of LINE_GASES) {
      expect(Math.abs(limitFromTwoReadings(gas, 2) - R_GAS), gas).toBeLessThan(0.001);
      expect(Math.abs(gasRatio(gas, 40) - R_GAS), gas).toBeGreaterThan(0.02);
    }
    expect(gasRatio("carbonDioxide", 40)).toBeCloseTo(6.381, 3);
    expect(gasRatio("helium", 40)).toBeCloseTo(8.472, 3);
    expect(limitFromTwoReadings("carbonDioxide", 40)).toBeCloseTo(8.505, 2);
    expect(limitFromTwoReadings("carbonDioxide", 10)).toBeCloseTo(8.322, 2);
  });
});

describe("the ideal gas law answers for one quantity", () => {
  const start: GasState = { P: 1, V: 24.9434, T: 300, n: 1 };
  it("solves for each of the four", () => {
    expect(solveGas(start, "P")).toBeCloseTo(1, 4);
    expect(solveGas(start, "V")).toBeCloseTo(24.943, 3);
    expect(solveGas(start, "T")).toBeCloseTo(300, 2);
    expect(solveGas(start, "n")).toBeCloseTo(1, 4);
  });
  it("always obeys the law and stays in range", () => {
    for (const answer of ["P", "V", "T"] as const) {
      for (const changed of (["P", "V", "T", "n"] as GasKey[]).filter((k) => k !== answer)) {
        let s = start;
        for (const f of [0, 0.3, 1, 0.6, 0.05]) {
          const [low, high] = GAS_RANGE[changed];
          s = moveGas(s, changed, low + f * (high - low), answer);
          expect(gasProduct(s)).toBeCloseTo(s.n * R_GAS * s.T, 6);
          for (const k of ["P", "V", "T", "n"] as const) {
            expect(s[k], `${answer} ${changed} ${k}`).toBeGreaterThanOrEqual(GAS_RANGE[k][0] - 1e-9);
            expect(s[k], `${answer} ${changed} ${k}`).toBeLessThanOrEqual(GAS_RANGE[k][1] + 1e-9);
          }
        }
      }
    }
  });
});

describe("a mole", () => {
  it("weighs its molar mass and takes the room its density allows", () => {
    expect(moleAmount("water", 1).volume).toBeCloseTo(18.05, 2);
    expect(moleAmount("iron", 1).volume).toBeCloseTo(7.09, 2);
    expect(moleAmount("gold", 1).volume).toBeCloseTo(10.21, 2);
    expect(moleAmount("sugar", 1).edge).toBeCloseTo(6.0, 2);
    expect(GAS_MOLE_CM3).toBeCloseTo(24617, 0);
    expect(moleAmount("hydrogen", 1).volume).toBe(moleAmount("nitrogen", 1).volume);
    expect(moleAmount("water", 2).particles).toBeCloseTo(1.2044e24, -20);
  });
  it("burns hydrogen two to one and loses no mass", () => {
    const even = burnHydrogen(4.032, 31.998);
    expect(even.water).toBeCloseTo(36.03, 6);
    expect(even.moles).toBeCloseTo(2, 6);
    expect(even.hydrogenLeft).toBeCloseTo(0, 9);
    expect(even.oxygenLeft).toBeCloseTo(0, 9);
    const rich = burnHydrogen(8, 32);
    expect(rich.water + rich.hydrogenLeft + rich.oxygenLeft).toBeCloseTo(40, 9);
    expect(rich.oxygenLeft).toBeCloseTo(0, 9);
    expect(burnHydrogen(0, 32)).toMatchObject({ water: 0, oxygenLeft: 32 });
  });
});
