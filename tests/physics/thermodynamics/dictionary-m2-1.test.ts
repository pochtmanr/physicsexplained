import { describe, expect, it } from "vitest";
import {
  BOUNDARIES, boundaryAccount, burnCarbon, evaporationRate, gasEnergyShares, lapState, lapTotals,
  rigTemperature, vesselAt, vesselFlow, vesselRun,
} from "@/lib/physics/thermodynamics/dictionary-m2-1";

describe("energy shares of a gas", () => {
  it("nitrogen at 300 K holds 6.2 kJ/mol, almost none of it vibration", () => {
    const e = gasEnergyShares("nitrogen", 300);
    expect(e.translation).toBeCloseTo(3741.5, 0);
    expect(e.rotation).toBeCloseTo(2494.3, 0);
    expect(e.vibration).toBeLessThan(1);
  });
  it("slope of U is C_v", () => {
    for (const gas of ["helium", "nitrogen", "carbonDioxide"] as const)
      for (const T of [250, 600, 1500]) {
        const slope = (gasEnergyShares(gas, T + 0.01).total - gasEnergyShares(gas, T - 0.01).total) / 0.02;
        expect(slope).toBeCloseTo(gasEnergyShares(gas, T).cv, 3);
      }
  });
});

describe("laps", () => {
  it("U returns after each lap while Q and W grow by the net work", () => {
    for (const forward of [true, false])
      for (const n of [1, 2, 3]) {
        const t = lapTotals(n, forward);
        expect(t.dU).toBeCloseTo(0, 5);
        expect(t.Q).toBeCloseTo((forward ? 1 : -1) * n * 2245, -1);
        expect(t.W).toBeCloseTo(t.Q, 6);
      }
  });
  it("keeps ΔU = Q − W everywhere on the loop", () => {
    for (let x = 0; x <= 3; x += 0.07) {
      const t = lapTotals(x, true);
      expect(t.Q - t.W).toBeCloseTo(t.dU, 4);
    }
    expect(lapState(0.25, true).V).toBeCloseTo(0.025, 9);
  });
});

describe("three vessels", () => {
  it("the open cup cools fastest and loses mass, the flask slowest", () => {
    const [o, c, f] = (["open", "closed", "flask"] as const).map((v) => vesselAt(vesselRun(v), 1));
    expect(o.tempC).toBeLessThan(c.tempC);
    expect(c.tempC).toBeLessThan(f.tempC);
    expect(o.massKg).toBeLessThan(0.25);
    expect(c.massKg).toBe(0.25);
  });
  it("does not depend on the step", () => {
    for (const v of ["open", "closed"] as const)
      expect(vesselAt(vesselRun(v, 360), 1).tempC).toBeCloseTo(vesselAt(vesselRun(v, 1440), 1).tempC, 1);
  });
  it("matches the numbers in the article", () => {
    const half = vesselAt(vesselRun("open"), 0.5);
    expect(half.tempC).toBeCloseTo(45.3, 0);
    expect((0.25 - half.massKg) * 1000).toBeCloseTo(7.8, 0);
    expect(vesselAt(vesselRun("closed"), 1).tempC).toBeCloseTo(40.5, 0);
    expect(vesselAt(vesselRun("flask"), 1).tempC).toBeCloseTo(81.2, 0);
    expect(vesselFlow("open", 90).vapour).toBeCloseTo(29.4, 0);
    expect(evaporationRate(90) * 60_000).toBeCloseTo(0.77, 1);
  });
});

describe("boundary", () => {
  it("obeys the first law for each choice", () => {
    for (const b of BOUNDARIES) {
      const a = boundaryAccount(b, 300);
      expect(a.deltaU).toBe(a.Q - a.W);
      expect(a.deltaU).toBe(b === "everything" ? 0 : 12_000);
    }
    expect(rigTemperature(300)).toBeCloseTo(34.33, 1);
  });
});

describe("burning carbon", () => {
  it("two steps add up to one", () => {
    const g = 12.011;
    const [d, a, b] = (["direct", "first", "second"] as const).map((s) => burnCarbon(s, g));
    expect(a.dH + b.dH).toBeCloseTo(d.dH, 6);
    expect(b.dH).toBeCloseTo(-282_980, 0);
    expect(a.work).toBeCloseTo(1239.5, 0);
    // Twice the second step: 2 CO + O₂ → 2 CO₂, ΔH = −566.0 and ΔU = −563.5 kJ in textbooks.
    expect((2 * b.dH) / 1000).toBeCloseTo(-566.0, 1);
    expect((2 * b.dU) / 1000).toBeCloseTo(-563.5, 1);
  });
});
