import { describe, expect, it } from "vitest";
import {
  TEMPERATURE_LADDER,
  celsiusText,
  condensationTemperature,
  idealGasPressure,
  rubidiumSpeed,
  spreadLabels,
  vapourPressure,
  vesselPressure,
  withPrefix,
  zeroPressureCelsius,
} from "@/lib/physics/thermodynamics/absolute-zero";

describe("gas in a closed vessel", () => {
  it("has the pressure of the ideal gas law", () => {
    // One mole in 22.711 litres at 0 °C has a pressure of 1 bar.
    expect(idealGasPressure(1 / 22.711, 273.15)).toBeCloseTo(1, 4);
  });

  it("points at −273.15 °C for every gas and amount", () => {
    for (const gas of ["helium", "hydrogen", "nitrogen"] as const) {
      for (const n of [0.08, 0.17, 0.3]) {
        const at = (c: number): [number, number] => [c, vesselPressure(gas, n, c + 273.15)];
        expect(zeroPressureCelsius(at(0), at(100))).toBeCloseTo(-273.15, 6);
      }
    }
  });

  it("matches known vapour pressures", () => {
    expect(vapourPressure("helium", 4.2221)).toBeCloseTo(1.01325, 2);
    expect(vapourPressure("helium", 2.1768)).toBeCloseTo(0.0504, 3);
    expect(vapourPressure("helium", 3)).toBeCloseTo(0.24, 2);
    expect(vapourPressure("nitrogen", 77.355)).toBeCloseTo(1.01325, 4);
    // NIST values between the fitted points, over the range the figure uses
    for (const [t, p] of [[70, 0.38545], [80, 1.3687], [85, 2.2886]] as const) {
      expect(Math.abs(vapourPressure("nitrogen", t) / p - 1)).toBeLessThan(0.02);
    }
    for (const [t, p] of [[14, 0.075414], [16, 0.20755], [18, 0.46602]] as const) {
      expect(Math.abs(vapourPressure("hydrogen", t) / p - 1)).toBeLessThan(0.02);
    }
  });

  it("turns liquid below the line, and the pressure stays continuous", () => {
    for (const [gas, low, high] of [
      ["helium", 1.6, 2.5],
      ["hydrogen", 13.95, 18],
      ["nitrogen", 69, 85],
    ] as const) {
      let last = 0;
      for (const n of [0.08, 0.1, 0.17, 0.25, 0.3]) {
        const t = condensationTemperature(gas, n);
        expect(t).toBeGreaterThan(low);
        expect(t).toBeLessThan(high);
        // A denser gas condenses sooner on the way down.
        expect(t).toBeGreaterThan(last);
        last = t;
        expect(vesselPressure(gas, n, t - 0.001) / vesselPressure(gas, n, t + 0.001)).toBeCloseTo(1, 2);
        expect(vesselPressure(gas, n, t * 0.8)).toBeLessThan(idealGasPressure(n, t * 0.8));
      }
    }
  });
});

describe("temperature ladder", () => {
  it("runs from hot to cold", () => {
    const t = TEMPERATURE_LADDER.map((m) => m.kelvin);
    expect(t).toEqual([...t].sort((a, b) => b - a));
  });

  it("gives the speed of a rubidium atom", () => {
    // √(3RT/M) with M = 86.909 g/mol
    expect(rubidiumSpeed(293.15)).toBeCloseTo(290.1, 0);
    expect(rubidiumSpeed(9.7e-12)).toBeCloseTo(5.28e-5, 6);
    // A hundred times colder is ten times slower.
    expect(rubidiumSpeed(1) / rubidiumSpeed(0.01)).toBeCloseTo(10, 9);
  });

  it("formats values", () => {
    expect(withPrefix(170e-9, "K")).toBe("170 nK");
    expect(withPrefix(9.7e-12, "K")).toBe("9.7 pK");
    expect(withPrefix(0.9999, "K")).toBe("1 K");
    expect(withPrefix(67100, "m/s")).toBe("67.1 km/s");
    expect(celsiusText(293.15)).toBe("20.00 °C");
    expect(celsiusText(1e-9)).toBe("−273.15 °C");
  });

  it("keeps labels apart, in order and inside", () => {
    expect(spreadLabels([10, 50, 90], 10, 0, 100)).toEqual([10, 50, 90]);
    expect(spreadLabels([50, 50, 50], 10, 0, 100)).toEqual([40, 50, 60]);
    const y = spreadLabels([1, 2, 3, 98, 99, 99], 10, 5, 95);
    for (let i = 1; i < y.length; i++) expect(y[i]! - y[i - 1]!).toBeGreaterThanOrEqual(10 - 1e-9);
    expect(y[0]).toBeGreaterThanOrEqual(5);
    expect(y[y.length - 1]).toBeLessThanOrEqual(95);
  });
});
