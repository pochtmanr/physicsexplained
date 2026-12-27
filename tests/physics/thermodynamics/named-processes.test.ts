import { describe, expect, it } from "vitest";
import {
  JAR,
  closedJar,
  doublingStrips,
  heatCapacityGap,
  heatCapacityPair,
  isobaricHeating,
  workPerDoubling,
} from "@/lib/physics/thermodynamics/named-processes";
import { START, processOutcome } from "@/lib/physics/thermodynamics/pv-paths";
import { R_GAS } from "@/lib/physics/thermodynamics/calorimetry";

describe("isobaric heating of one mole", () => {
  it("agrees with the page: 9354 J at 249 kPa takes 10 L to 25 L", () => {
    const page = processOutcome("isobaric", START, 0.025);
    const s = isobaricHeating(page.Q, START.P, "monatomic");
    expect(s.V1).toBeCloseTo(0.01, 9);
    expect(s.V2).toBeCloseTo(0.025, 9);
    expect(s.T2).toBeCloseTo(750, 6);
    expect(s.W).toBeCloseTo(page.W, 6);
  });
  it("splits the heat 2/5 or 2/7, whatever the pressure", () => {
    for (const P of [100e3, 200e3, 400e3]) {
      const m = isobaricHeating(3000, P, "monatomic");
      expect(m.W).toBeCloseTo(1200, 6);
      expect(P * (m.V2 - m.V1)).toBeCloseTo(m.W, 6);
      expect(isobaricHeating(3000, P, "diatomic").share).toBeCloseTo(2 / 7, 9);
    }
  });
  it("prints the numbers used in the texts", () => {
    const m = isobaricHeating(3000, 200e3, "monatomic");
    expect(m.T2).toBeCloseTo(444.3, 1);
    expect(m.V1 * 1000).toBeCloseTo(12.47, 2);
    expect(m.V2 * 1000).toBeCloseTo(18.47, 2);
    const d = isobaricHeating(3000, 200e3, "diatomic");
    expect(d.T2).toBeCloseTo(403.1, 1);
    expect(d.W).toBeCloseTo(857.1, 1);
  });
});

describe("air in a closed jar", () => {
  it("is at room pressure when nothing has changed", () => {
    expect(closedJar(20, 20)).toEqual({ P: JAR.outside, Q: 0, push: 0 });
  });
  it("20 °C to 200 °C: 163.5 kPa, 156 J, a push of 311 N", () => {
    const s = closedJar(20, 200);
    expect(s.P / 1000).toBeCloseTo(163.54, 2);
    expect(s.Q).toBeCloseTo(155.5, 1);
    expect(s.push).toBeCloseTo(311, 0);
  });
  it("closed at 95 °C and cooled to 20 °C: the lid is held down by 103 N", () => {
    const s = closedJar(95, 20);
    expect(s.P / 1000).toBeCloseTo(80.68, 2);
    expect(s.push).toBeCloseTo(-103, 0);
    expect(s.Q).toBeLessThan(0);
  });
  it("doubles its pressure when the kelvin temperature doubles", () => {
    expect(closedJar(20, 2 * 293.15 - 273.15).P / JAR.outside).toBeCloseTo(2, 9);
  });
});

describe("doublings along an isotherm", () => {
  it("each doubling at 300 K gives 1729 J", () => {
    expect(workPerDoubling(300)).toBeCloseTo(1728.9, 1);
    const strips = doublingStrips(300, 0.01, 0.04);
    expect(strips).toHaveLength(2);
    for (const s of strips) expect(s.work).toBeCloseTo(workPerDoubling(300), 6);
  });
  it("adds up to nRT ln(V₂/V₁), also when the last strip is cut short", () => {
    const strips = doublingStrips(300, 0.01, 0.025);
    expect(strips).toHaveLength(2);
    expect(strips.reduce((s, x) => s + x.work, 0)).toBeCloseTo(2285.6, 0);
    expect(doublingStrips(300, 0.025, 0.01)).toEqual(strips);
    expect(doublingStrips(300, 0.02, 0.02)).toEqual([]);
  });
});

describe("two heat capacities", () => {
  it("differ by R at every temperature", () => {
    for (const T of [200, 300, 1000, 2500]) {
      const p = heatCapacityPair("carbonDioxide", T)!;
      expect(p.cp - p.cv).toBeCloseTo(R_GAS, 9);
    }
  });
  it("match the tables near room temperature", () => {
    expect(heatCapacityPair("helium", 298)!.cv).toBeCloseTo(12.47, 2);
    expect(heatCapacityPair("nitrogen", 298)!.cv).toBeCloseTo(20.8, 1);
    expect(Math.abs(heatCapacityPair("hydrogen", 298)!.cp - 28.82)).toBeLessThan(0.1);
    expect(Math.abs(heatCapacityPair("carbonDioxide", 298)!.cv - 28.46)).toBeLessThan(0.6);
  });
  it("hydrogen behaves like single atoms at 50 K", () => {
    expect(heatCapacityPair("hydrogen", 50)!.cv / R_GAS).toBeCloseTo(1.5, 1);
    expect(heatCapacityPair("nitrogen", 60)).toBeNull();
  });
  it("copper and water: a small gap", () => {
    // Copper: 7.11 cm³/mol, β = 3 × 16.64e-6, K = 140 GPa.
    expect(heatCapacityGap(298.15, 7.092e-6, 3 * 16.64e-6, 140e9)).toBeCloseTo(0.74, 1);
    // Water at 25 °C: 18.07 cm³/mol, β = 257e-6, K = 2.21 GPa.
    expect(heatCapacityGap(298.15, 18.07e-6, 257e-6, 2.21e9)).toBeCloseTo(0.79, 1);
  });
});
