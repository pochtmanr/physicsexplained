import { describe, expect, it } from "vitest";
import {
  ISOBUTANE_DOME, LEAKS, PLUG_GASES, PLUG_PRESSURES, WORKING_FLUIDS, boilingAt, carbonDioxideEquivalent, denseGasFlux,
  enthalpyCorners, flaskLeak, FLUID_CURVES, gapFreePath, gapRadiation, leftInAir, plugRun, residualGasFlux, thinGasFlux,
} from "@/lib/physics/thermodynamics/dictionary-m8a-2";
import { compressionCycle } from "@/lib/physics/thermodynamics/refrigerants";

describe("pressure–enthalpy lap", () => {
  it("is the lap of FIG.28b at 70 %", () => {
    const c = enthalpyCorners(-25, 40, 0.7);
    expect(c.heatIn).toBeCloseTo(224.7, 1);
    expect(c.work).toBeCloseTo(116.8, 1);
    expect(c.cop).toBeCloseTo(1.92, 2);
    expect(c.low).toBeCloseTo(0.58, 2);
    expect(c.high).toBeCloseTo(5.31, 2);
    expect(c.h2 - c.h3).toBeCloseTo(c.heatOut, 9);
    expect(c.h1).toBeCloseTo(408.47, 0);
    expect(c.h3).toBeCloseTo(183.8, 0);
  });
  it("a loss-free compressor still stays below Carnot's 3.8", () => {
    expect(enthalpyCorners(-25, 40, 1).cop).toBeCloseTo(2.75, 2);
    expect(248.15 / 65).toBeCloseTo(3.82, 2);
  });
  it("the dome closes at the critical point", () => {
    const last = ISOBUTANE_DOME[ISOBUTANE_DOME.length - 1];
    expect(last.liquid).toBe(last.vapour);
    for (let i = 1; i < ISOBUTANE_DOME.length; i++) expect(ISOBUTANE_DOME[i].liquid).toBeGreaterThan(ISOBUTANE_DOME[i - 1].liquid);
  });
});

describe("boiling curves", () => {
  it("agrees with refrigerants.ts and rises with temperature", () => {
    for (const f of ["ammonia", "propane", "r134a", "isobutane"] as const) {
      const a = boilingAt(f, -25);
      expect(typeof a === "object" && a.pressure).toBeCloseTo(compressionCycle(f, -25, 40).lowPressure, 2);
      const b = boilingAt(f, 40);
      expect(typeof b === "object" && b.pressure).toBeCloseTo(compressionCycle(f, -25, 40).highPressure, 1);
    }
    for (const f of WORKING_FLUIDS) {
      const p = FLUID_CURVES[f].pressure;
      for (let i = 1; i < p.length; i++) expect(p[i]).toBeGreaterThan(p[i - 1]);
      expect(p.length).toBe(FLUID_CURVES[f].vapour.length);
    }
  });
  it("knows ice and the critical point", () => {
    expect(boilingAt("water", 0)).toBe("solid");
    expect(boilingAt("carbonDioxide", 40)).toBe("gas");
    expect(boilingAt("carbonDioxide", 30)).toMatchObject({ pressure: 72.14 });
    expect(boilingAt("water", 5)).toMatchObject({ pressure: 0.008726 });
  });
});

describe("leaks", () => {
  it("decays by e in one lifetime", () => {
    expect(leftInAir("r12", 102)).toBeCloseTo(1 / Math.E, 9);
    expect(leftInAir("r12", 100)).toBeCloseTo(0.375, 3);
    expect(leftInAir("r134a", 100)).toBeLessThan(0.001);
    expect(LEAKS.propane.lifetime * 365).toBeCloseTo(13, 0);
    expect(carbonDioxideEquivalent("r134a", 0.1)).toBeCloseTo(153, 9);
  });
});

describe("porous plug", () => {
  it("cools nitrogen and carbon dioxide, warms hydrogen and helium", () => {
    for (const p of PLUG_PRESSURES) {
      expect(plugRun("nitrogen", p).change).toBeLessThan(0);
      expect(plugRun("carbonDioxide", p).change).toBeLessThan(0);
      expect(plugRun("hydrogen", p).change).toBeGreaterThan(0);
      expect(plugRun("helium", p).change).toBeGreaterThan(0);
    }
    expect(plugRun("nitrogen", 40)).toMatchObject({ out: 292.07, energyChange: 57 });
    // One mole of a nearly ideal gas: PV = RT.
    for (const g of PLUG_GASES) expect(plugRun(g, 5).pushedOut / (8.314 * plugRun(g, 5).out)).toBeCloseTo(1, 1);
  });
});

describe("flask", () => {
  it("each step of Dewar's design cuts the leak", () => {
    const walls = (["single", "air", "vacuum", "silvered"] as const).map((w) => flaskLeak(w, "nitrogen", "room").total);
    for (let i = 1; i < walls.length; i++) expect(walls[i]).toBeLessThan(walls[i - 1]);
    // By hand: 5.67e-8 (300^4 − 77.36^4)/(2/0.02 − 1) × 0.05 = 0.231 W; neck 0.9 × 1.414e-4 × 222.64/0.1 = 0.283 W.
    const s = flaskLeak("silvered", "nitrogen", "room");
    expect(s.radiation).toBeCloseTo(0.231, 3);
    expect(s.neck).toBeCloseTo(0.283, 3);
    expect(s.seconds / 86400).toBeCloseTo(3.6, 1);
    expect(flaskLeak("silvered", "helium", "room").seconds / 60).toBeCloseTo(70.5, 0);
    expect(flaskLeak("silvered", "helium", "nitrogen").seconds / 3600).toBeGreaterThan(7);
    expect(flaskLeak("vacuum", "nitrogen", "nitrogen")).toMatchObject({ total: 0, seconds: Infinity });
  });
});

describe("residual gas", () => {
  it("has the two limits", () => {
    expect(residualGasFlux(1e-3, 0.005) / thinGasFlux(1e-3)).toBeCloseTo(1, 3);
    expect(residualGasFlux(1e5, 0.005) / denseGasFlux(0.005)).toBeCloseTo(1, 3);
    expect(thinGasFlux(1) / 222.64).toBeCloseTo(1.17, 2);
  });
  it("needs a free path longer than the gap before pumping pays", () => {
    expect(gapFreePath(1)).toBeCloseTo(0.0043, 4);
    expect(residualGasFlux(100, 0.005) / residualGasFlux(1e5, 0.005)).toBeGreaterThan(0.95);
    expect(gapRadiation(false)).toBeCloseTo(374, 0);
    expect(gapRadiation(true)).toBeCloseTo(4.62, 2);
  });
});
