import { describe, expect, it } from "vitest";
import * as m from "@/lib/physics/thermodynamics/dictionary-m7-1";
import { P_ATM } from "@/lib/physics/thermodynamics/clausius-clapeyron";
import { LINES, vapourPressure } from "@/lib/physics/thermodynamics/phase-diagram";

describe("vapour pressure of liquids", () => {
  it("passes through the measured boiling points at one atmosphere", () => {
    for (const [name, data] of Object.entries(m.LIQUIDS)) {
      expect(Math.abs(m.boilingPointOf(name as m.Liquid, P_ATM) - data.boilsK), name).toBeLessThan(0.3);
    }
  });
  it("matches published values at room temperature", () => {
    expect(m.vapourPressureOf("water", 293.15)).toBeCloseTo(2339, -1);
    expect(m.vapourPressureOf("ethanol", 293.15) / 1000).toBeCloseTo(5.9, 1);
    // Huber, Laesecke and Friend: 0.2613 Pa at 25 °C.
    expect(m.vapourPressureOf("mercury", 298.15)).toBeCloseTo(0.264, 2);
  });
  it("gives the latent heat to a few percent from two points", () => {
    for (const name of ["acetone", "ethanol", "water", "mercury"] as const) {
      const L = m.latentFromTwoPoints(name, 303.15, 363.15)!;
      expect(L / m.LIQUIDS[name].latent, name).toBeGreaterThan(0.98);
      expect(L / m.LIQUIDS[name].latent, name).toBeLessThan(1.1);
    }
    expect(m.latentFromTwoPoints("water", 300, 300)).toBeNull();
  });
});

describe("filling a closed space", () => {
  it("ends at the vapour pressure whatever the height", () => {
    for (const h of [0.02, 0.1, 0.2]) {
      const s = m.fillingState(293.15, h, 20 * m.fillingTime(h, 293.15));
      expect(s.pressure / s.vapourPressure).toBeCloseTo(1, 6);
      expect(s.condensation).toBeCloseTo(s.evaporation, 6);
    }
    expect(m.fillingState(293.15, 0.1, 0).condensation).toBe(0);
  });
  it("conserves mass: what has evaporated less what condensed is the vapour", () => {
    const [T, h] = [293.15, 0.1];
    const dt = 1e-7;
    const a = m.fillingState(T, h, 5e-4);
    const b = m.fillingState(T, h, 5e-4 + dt);
    const gained = ((b.pressure - a.pressure) * h * 0.018015) / (8.314462618 * T);
    expect(gained / ((a.evaporation - a.condensation) * dt)).toBeCloseTo(1, 3);
    expect(m.fillingTime(h, T)).toBeCloseTo(6.8e-4, 5);
    expect(a.evaporation).toBeCloseTo(2.54, 2);
  });
  it("keeps bouncing points between the walls", () => {
    for (let t = 0; t < 30; t += 0.37) {
      const x = m.bounce(0.3, -0.7, t);
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(1);
    }
    expect(m.bounce(0.5, 1, 0.25)).toBeCloseTo(0.75, 12);
  });
});

describe("a sealed vessel", () => {
  it("stays on the curve while both phases are there and conserves mass", () => {
    for (const rho of Object.values(m.FILLINGS)) {
      const s = m.vesselState(rho, 373.15);
      expect(s.phases).toBe("both");
      expect(s.pressure).toBe(vapourPressure("water", 373.15));
      expect(s.liquidMass).toBeLessThanOrEqual(1);
    }
  });
  it("dries out, fills up, or lasts to the critical point", () => {
    expect(m.leavesCurveAt(5) - m.ZERO_C).toBeCloseTo(178.6, 0);
    expect(m.leavesCurveAt(700) - m.ZERO_C).toBeCloseTo(305, -1);
    expect(m.leavesCurveAt(322)).toBe(LINES.water.criticalK);
    expect(m.vesselState(5, 500).phases).toBe("vapour");
    expect(m.vesselState(700, 600).phases).toBe("liquid");
    expect(m.vesselState(322, 660).phases).toBe("fluid");
  });
  it("has a vapour pressure close to the steam tables after it dries", () => {
    // Ideal gas at 5 kg/m³ and 600 K: ρRT/M = 1.385 MPa; real steam is a little lower.
    const p = m.vesselState(5, 600).pressure!;
    expect(p).toBeGreaterThan(1.22e6);
    expect(p).toBeLessThan(1.385e6);
  });
});

describe("the film on ice", () => {
  it("falls to half its thickness at eight times the distance", () => {
    expect(m.filmThickness(10, 1)).toBe(10);
    expect(m.filmThickness(10, 8)).toBeCloseTo(5, 12);
  });
  it("melts its second double layer at −16 °C", () => {
    expect(m.moltenBilayers(250)).toBe(1);
    expect(m.moltenBilayers(270)).toBe(2);
  });
  it("can push with 1.1 MPa for each degree", () => {
    expect(m.frostPressure(1) / 1e6).toBeCloseTo(1.12, 2);
  });
});
