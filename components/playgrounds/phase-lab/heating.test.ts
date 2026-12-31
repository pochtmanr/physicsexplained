import { describe, expect, it } from "vitest";
import { CO2_COEXISTENCE_280 } from "@/lib/physics/thermodynamics/carbon-dioxide-states";
import { boilingTemperature, phaseAt } from "@/lib/physics/thermodynamics/phase-diagram";
import { saturation, superheatedSteam } from "@/lib/physics/thermodynamics/steam";
import { HEAT_KNOWN, HEATS, LINES, P_ATM, RANGE, SUBSTANCE_IDS, boilingHeat, co2Densities, heat, heatKnown, momentAt, pressureOf, shareAt, sublimationHeat } from "./heating";

const C = 273.15;
const PRESSURES = [20, 200, 611, 612, 2000, 31_444, P_ATM, 5.1e5, 5.2e5, 1e6, 7e6, 7.4e6, 2.2e7, 2.3e7, 5e7];

describe("the lines", () => {
  it("give the known melting and boiling points", () => {
    const sea = heat("water", P_ATM);
    expect(sea.melts! - C).toBeCloseTo(0, 1);
    expect(sea.boils! - C).toBeCloseTo(100, 1);
    expect(sea.boils).toBe(boilingTemperature("water", P_ATM));
    const top = pressureOf({ by: "altitude", altitude: 8848, pressure: 1 });
    expect(top / P_ATM).toBeCloseTo(0.31, 2);
    expect(heat("water", top).boils! - C).toBeCloseTo(70.2, 1);
    expect(heat("water", pressureOf({ by: "altitude", altitude: -430, pressure: 1 })).boils! - C).toBeCloseTo(101.4, 1);
    expect(heat("co2", P_ATM).sublimates! - C).toBeCloseTo(-78.5, 1);
    expect(heat("co2", P_ATM).boils).toBeNull();
  });

  it("agree with the phase at every moment of every run", () => {
    const name = { solid: "solid", liquid: "liquid", gas: "vapor", fluid: "supercritical" } as const;
    for (const substance of SUBSTANCE_IDS)
      for (const pressure of PRESSURES.filter((p) => p >= RANGE[substance].minPa)) {
        const run = heat(substance, pressure);
        for (const leg of run.legs) {
          if (leg.T1 - leg.T0 < 0.01) continue;
          const T = (leg.T0 + leg.T1) / 2;
          expect([substance, pressure, phaseAt(substance, T, pressure)]).toEqual([substance, pressure, name[leg.kind as keyof typeof name]]);
        }
      }
  });
});

describe("the heat", () => {
  it("is 2.26 MJ/kg for boiling at 1 atm, 2.50 at the triple point, zero at the critical one", () => {
    expect(boilingHeat("water", heat("water", P_ATM).boils!) / 1e6).toBeCloseTo(2.257, 2);
    // 40.65 kJ/mol, 18.015 g/mol.
    expect((boilingHeat("water", 373.12) * 0.0180153) / 1000).toBeCloseTo(40.65, 1);
    expect(boilingHeat("water", LINES.water.tripleK) / 1e6).toBeCloseTo(2.501, 2);
    expect(boilingHeat("water", LINES.water.criticalK)).toBe(0);
    expect(boilingHeat("water", 646)).toBeLessThan(0.3e6);
  });

  it("matches the NIST tables for carbon dioxide", () => {
    // WebBook, saturated CO₂ at 216.591 K and 280.039 K: h_v − h_l.
    expect(boilingHeat("co2", 216.592) / 1000).toBeCloseTo(430.416 - 80.0343, 0);
    expect(boilingHeat("co2", 280.039) / 1000).toBeCloseTo(425.906 - 217.401, 0);
    const { liquid, gas } = co2Densities(280);
    const litres = 44.0098 / 1000;
    expect((litres / liquid) * 1000).toBeCloseTo(CO2_COEXISTENCE_280.liquid, 4);
    expect((litres / gas) * 1000).toBeCloseTo(CO2_COEXISTENCE_280.gas, 3);
  });

  it("stays within 6 % of the steam tables where it is shown", () => {
    const start = saturation(LINES.water.tripleK).hLiquid;
    for (const pressure of [2000, 31_444, P_ATM, 2e5, 1e6, HEAT_KNOWN * LINES.water.criticalPa]) {
      const run = heat("water", pressure);
      const [, , liquid, boiling, gas] = run.legs;
      const table = saturation(run.boils!);
      expect(Math.abs((liquid.q1 - liquid.q0) / (table.hLiquid - start) - 1)).toBeLessThan(0.05);
      expect((boiling.q1 - boiling.q0) / (table.hVapour - table.hLiquid)).toBeCloseTo(1, 6);
      expect(Math.abs((gas.q1 - liquid.q0) / (superheatedSteam(RANGE.water.to, pressure).h - start) - 1)).toBeLessThan(0.06);
      expect(heatKnown(run)).toBe(true);
    }
    expect(heatKnown(heat("water", 5e6))).toBe(false);
  });

  it("adds up: sublimation at the triple point is melting and boiling together", () => {
    for (const s of SUBSTANCE_IDS)
      expect(sublimationHeat(s, LINES[s].tripleK)).toBeCloseTo(HEATS[s].fusion + boilingHeat(s, LINES[s].tripleK), 6);
    expect(sublimationHeat("water", 260) / 1e6).toBeCloseTo(2.84, 2);
  });

  it("goes in without gaps: legs join, shares sum to one, temperature never falls", () => {
    for (const s of SUBSTANCE_IDS)
      for (const pressure of PRESSURES.filter((p) => p >= RANGE[s].minPa)) {
        const run = heat(s, pressure);
        expect(run.legs[0].T0).toBe(RANGE[s].from);
        run.legs.forEach((leg, i) => {
          expect(leg.q1).toBeGreaterThanOrEqual(leg.q0);
          if (i > 0) expect([leg.q0, leg.T0]).toEqual([run.legs[i - 1].q1, run.legs[i - 1].T1]);
        });
        expect(run.legs.at(-1)!.T1).toBe(RANGE[s].to);
        let last = 0;
        for (let i = 0; i <= 100; i++) {
          const { T, shares } = momentAt(run, i / 100);
          expect(T).toBeGreaterThanOrEqual(last);
          last = T;
          expect(shares.solid + shares.liquid + shares.gas + shares.fluid).toBeCloseTo(1, 12);
        }
      }
  });

  it("finds the moment for a temperature", () => {
    const run = heat("water", P_ATM);
    for (const T of [230, 300, 350, 500, 700]) expect(momentAt(run, shareAt(run, T)).T).toBeCloseTo(T, 6);
    expect(momentAt(run, shareAt(run, 374, 5)).shares.gas).toBeCloseTo(0.5, 6);
    expect(shareAt(run, 100)).toBe(0);
    expect(shareAt(run, 5000)).toBe(1);
  });
});
