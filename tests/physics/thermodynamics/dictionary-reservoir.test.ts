import { describe, expect, it } from "vitest";
import {
  WATER_WARMING,
  bathTemperatures,
  blockPath,
  expandWithBlock,
  expansionResult,
  warmingAt,
  warmingLedger,
} from "@/lib/physics/thermodynamics/dictionary-reservoir";
import { workUnderCurve } from "@/lib/physics/thermodynamics/pv-plot";
import {
  CO2_COEXISTENCE_280,
  CO2_TEMPERATURES,
  co2Pressure,
  idealBar,
  vdwBar,
} from "@/lib/physics/thermodynamics/carbon-dioxide-states";

describe("a gas expanding beside a block", () => {
  it("runs from the adiabat to the isotherm as the block grows", () => {
    const none = expandWithBlock(300, 0.01, 0.025, 0);
    expect(none.T).toBeCloseTo(162.9, 1);
    expect(none.W).toBeCloseTo(1710.3, 0);
    expect(none.Q).toBe(0);
    const huge = expandWithBlock(300, 0.01, 0.025, 1e12);
    expect(huge.T).toBeCloseTo(300, 6);
    expect(huge.W).toBeCloseTo(2285.5, 0);
  });
  it("gives one kilogram of copper a drop of 5.7 K", () => {
    const r = expandWithBlock(300, 0.01, 0.025, 385);
    expect(300 - r.T).toBeCloseTo(5.7, 1);
    // First law: W = Q + C_V (T0 − T).
    expect(r.W).toBeCloseTo(r.Q + 1.5 * 8.314462618 * (300 - r.T), 6);
  });
  it("does the work of the area under its path", () => {
    expect(workUnderCurve(blockPath(300, 0.01, 0.025, 38.5, 2000))).toBeCloseTo(expandWithBlock(300, 0.01, 0.025, 38.5).W, 1);
  });
});

describe("water warmed by N baths", () => {
  it("makes less entropy with more baths", () => {
    const made = (N: number) => warmingLedger(N, WATER_WARMING.to).made;
    expect(made(1)).toBeCloseTo(112.6, 1);
    expect(made(2)).toBeCloseTo(58.7, 1);
    expect(made(10)).toBeCloseTo(12.15, 1);
    expect(made(20)).toBeCloseTo(6.1, 1);
  });
  it("adds up at every moment and never falls", () => {
    let last = 0;
    for (let f = 0; f <= 1; f += 0.01) {
      const { T } = warmingAt(4, f);
      const l = warmingLedger(4, T);
      expect(l.made).toBeCloseTo(l.water - l.baths, 9);
      expect(l.made).toBeGreaterThanOrEqual(last - 1e-9);
      last = l.made;
    }
  });
  it("ends each stage at the temperature of its bath", () => {
    expect(bathTemperatures(4).map((T) => Math.round(T - 273.15))).toEqual([40, 60, 80, 100]);
    expect(warmingAt(4, 0.5).T).toBeCloseTo(273.15 + 60, 6);
    expect(warmingAt(4, 1)).toEqual({ T: 373.15, bath: 3 });
  });
});

describe("three expansions to one volume", () => {
  it("agree with the topic pages for 10 to 25 litres", () => {
    const free = expansionResult("free", 300, 0.01, 0.025);
    expect([free.W, free.Q, free.T, free.dsAround]).toEqual([0, 0, 300, 0]);
    expect(free.dsGas).toBeCloseTo(7.62, 2);
    const iso = expansionResult("isothermal", 300, 0.01, 0.025);
    expect(iso.W).toBeCloseTo(2285.5, 0);
    expect(iso.dsGas + iso.dsAround).toBe(0);
    const ad = expansionResult("adiabatic", 300, 0.01, 0.025);
    expect(ad.W).toBeCloseTo(1710.3, 0);
    expect(ad.T).toBeCloseTo(162.9, 1);
  });
});

describe("carbon dioxide by three equations", () => {
  it("reads the WebBook table", () => {
    expect(co2Pressure(320, 0.2)).toBeCloseTo(78.1, 0);
    expect(co2Pressure(320, 0.1)).toBeCloseTo(99.5, 0);
    expect(co2Pressure(280, 0.2)).toBeCloseTo(CO2_COEXISTENCE_280.bar, 3);
  });
  it("sets the ideal and van der Waals pressures beside it", () => {
    expect(idealBar(320, 0.2)).toBeCloseTo(133.0, 1);
    expect(vdwBar(320, 0.2)).toBeCloseTo(78.1, 1);
    for (const T of CO2_TEMPERATURES) {
      const thin = co2Pressure(T, 2);
      expect(Math.abs(idealBar(T, 2) / thin - 1)).toBeLessThan(0.09);
      expect(Math.abs(vdwBar(T, 2) / thin - 1)).toBeLessThan(0.02);
    }
  });
});
