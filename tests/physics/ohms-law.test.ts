import { describe, expect, it } from "vitest";
import {
  LED_VOLTAGE_MAX,
  RESISTIVITY,
  lampCurrent,
  lampResistance,
  lampTemperature,
  ledCurrent,
  ledVoltage,
  partCurrent,
  wireArea,
  wireResistance,
} from "@/lib/physics/ohms-law";

describe("resistor", () => {
  it("follows V = IR", () => {
    expect(partCurrent("resistor", 6, 100)).toBeCloseTo(0.06, 12);
    expect(partCurrent("resistor", 3, 100)).toBeCloseTo(0.03, 12);
    expect(partCurrent("resistor", 0, 100)).toBe(0);
  });
});

describe("filament lamp", () => {
  it("carries 60 mA at 6 V, at 2500 K", () => {
    expect(lampCurrent(6)).toBeCloseTo(0.06, 6);
    expect(lampTemperature(6)).toBeCloseTo(2500, 2);
  });

  it("follows the measured resistance ratios of tungsten within 5%", () => {
    // R/R(300 K) from the Physics Factbook table
    for (const [t, ratio] of [[600, 2.34], [1200, 5.48], [2100, 10.63], [2500, 13.08], [3000, 16.29]]) {
      const r = lampResistance(t) / lampResistance(300);
      expect(Math.abs(r / ratio - 1), `${t} K`).toBeLessThan(0.05);
    }
  });

  it("stays at room temperature with no voltage", () => {
    expect(lampTemperature(0)).toBeCloseTo(293, 3);
    expect(lampCurrent(0)).toBe(0);
  });

  it("gains less and less current per volt", () => {
    const gains = [1, 2, 3, 4, 5, 6].map((v) => lampCurrent(v) - lampCurrent(v - 1));
    for (let i = 1; i < gains.length; i++) expect(gains[i]).toBeLessThan(gains[i - 1]);
    // Half the voltage leaves well over half the current
    expect(lampCurrent(3) / lampCurrent(6)).toBeCloseTo(0.69, 2);
  });
});

describe("LED", () => {
  it("carries 20 mA at 2.0 V and next to nothing at 1.5 V", () => {
    expect(ledCurrent(2)).toBeCloseTo(0.02, 6);
    expect(ledCurrent(1.5)).toBeLessThan(1e-5);
    expect(ledCurrent(0)).toBe(0);
  });

  it("inverts its own voltage and stays below 30 mA in the figure", () => {
    for (const i of [1e-4, 5e-3, 0.02]) expect(ledCurrent(ledVoltage(i))).toBeCloseTo(i, 8);
    expect(ledCurrent(LED_VOLTAGE_MAX)).toBeGreaterThan(0.025);
    expect(ledCurrent(LED_VOLTAGE_MAX)).toBeLessThan(0.03);
  });
});

describe("wire", () => {
  it("gives a metre of 12-gauge copper 5.1 mΩ", () => {
    // 2.053 mm, 3.31 mm²
    expect(wireArea(2.053e-3) * 1e6).toBeCloseTo(3.31, 2);
    expect(wireResistance(RESISTIVITY.copper, 1, 2.053e-3) * 1000).toBeCloseTo(5.075, 3);
  });

  it("doubles with length and falls to a quarter at twice the thickness", () => {
    const r = wireResistance(RESISTIVITY.iron, 2, 0.4e-3);
    expect(wireResistance(RESISTIVITY.iron, 4, 0.4e-3)).toBeCloseTo(2 * r, 9);
    expect(wireResistance(RESISTIVITY.iron, 2, 0.8e-3)).toBeCloseTo(r / 4, 9);
  });

  it("gives nichrome about 60 times the resistance of copper", () => {
    expect(RESISTIVITY.nichrome / RESISTIVITY.copper).toBeCloseTo(59.5, 1);
    expect(wireResistance(RESISTIVITY.nichrome, 5, 0.4e-3)).toBeCloseTo(39.8, 1);
  });
});
