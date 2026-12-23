import { describe, expect, it } from "vitest";
import {
  barometer,
  boilingPoint,
  hemisphereForce,
  isothermalPressure,
  scaleHeight,
  standardAtmosphere,
  waterVapourPressure,
} from "@/lib/physics/atmospheric-pressure";
import { G_STANDARD, P_ATM, RHO_MERCURY } from "@/lib/physics/fluids";

const deg = (d: number) => (d * Math.PI) / 180;

describe("standardAtmosphere", () => {
  // U.S. Standard Atmosphere 1976, Table I, geometric altitude (mb, K)
  it.each([
    [0, 1013.25, 288.15],
    [7000, 411.05, 242.7],
    [8850, 314.92, 230.705],
    [10000, 264.99, 223.252],
    [27000, 18.799, 223.536],
    [30000, 11.97, 226.509],
    [36000, 4.9852, 239.282],
  ])("matches the published table at %i m", (z, mb, T) => {
    const s = standardAtmosphere(z);
    expect(s.pressure / 100 / mb).toBeCloseTo(1, 4);
    expect(s.temperature).toBeCloseTo(T, 2);
  });

  it("is hydrostatic: dp/dz = −ρg in every layer", () => {
    for (const z of [-400, 5000, 15000, 25000, 40000, 49000, 60000, 80000]) {
      const { pressure: p, temperature: T } = standardAtmosphere(z);
      const slope = (standardAtmosphere(z + 1).pressure - standardAtmosphere(z - 1).pressure) / 2;
      const g = G_STANDARD * (6_356_766 / (6_356_766 + z)) ** 2;
      const rho = (p * 0.0289644) / (8.31432 * T);
      expect(slope / (-rho * g)).toBeCloseTo(1, 4);
    }
  });

  it("refuses heights the model does not cover", () => {
    expect(() => standardAtmosphere(86_001)).toThrow(RangeError);
    expect(() => standardAtmosphere(-5_001)).toThrow(RangeError);
    expect(() => standardAtmosphere(NaN)).toThrow(RangeError);
  });

  it("halves close to 5.5 km", () => {
    expect(standardAtmosphere(5500).pressure / P_ATM).toBeCloseTo(0.5, 2);
  });
});

describe("isothermalPressure", () => {
  it("drops by e over one scale height, 8.4 km at 15 °C", () => {
    expect(scaleHeight()).toBeCloseTo(8434.5, 0);
    expect(isothermalPressure(scaleHeight())).toBeCloseTo(P_ATM / Math.E, 6);
  });
  it("reads too high once the real air has cooled", () => {
    expect(isothermalPressure(11000)).toBeGreaterThan(1.15 * standardAtmosphere(11000).pressure);
  });
});

describe("boilingPoint", () => {
  it("is 100 °C near one atmosphere and falls with pressure", () => {
    expect(boilingPoint(P_ATM) - 273.15).toBeCloseTo(99.97, 1);
    expect(boilingPoint(33_700) - 273.15).toBeCloseTo(71.7, 0);
    expect(waterVapourPressure(boilingPoint(5000))).toBeCloseTo(5000, 3);
  });
});

describe("barometer", () => {
  it("stands at 760 mm under one atmosphere", () => {
    expect(barometer(P_ATM, 0, 1).height).toBeCloseTo(0.76, 4);
  });
  it("keeps its height when the tube leans, while there is empty space", () => {
    const up = barometer(P_ATM, 0, 1);
    const lean = barometer(P_ATM, deg(30), 1);
    expect(lean.height).toBeCloseTo(up.height, 12);
    expect(lean.length).toBeCloseTo(up.height / Math.cos(deg(30)), 12);
    expect(lean.topPressure).toBe(0);
  });
  it("fills the tube when it leans too far, and then presses on the closed end", () => {
    const s = barometer(P_ATM, deg(50), 1);
    expect(s.gap).toBeCloseTo(0, 12);
    expect(s.length).toBeCloseTo(1, 12);
    expect(s.topPressure).toBeCloseTo(P_ATM - RHO_MERCURY * G_STANDARD * Math.cos(deg(50)), 6);
  });
});

describe("hemisphereForce", () => {
  it("is pressure difference times the rim's area", () => {
    expect(hemisphereForce(0.42, P_ATM)).toBeCloseTo(14_038, 0);
    expect(hemisphereForce(0.5, P_ATM, P_ATM / 2)).toBeCloseTo(hemisphereForce(0.5, P_ATM) / 2, 6);
  });
});
