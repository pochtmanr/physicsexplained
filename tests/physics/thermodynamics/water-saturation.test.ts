import { describe, expect, it } from "vitest";
import {
  WATER_CRITICAL_DENSITY,
  coldWaterInDrink,
  iceInDrink,
  iceSideTemperature,
  latentHeatOfVaporisation,
  saturatedLiquidDensity,
  saturatedVapourDensity,
  tripleCellState,
  vaporisationInternalEnergy,
  vaporisationVolumeChange,
  vaporisationWork,
} from "@/lib/physics/thermodynamics/water-saturation";
import { LINES, sublimationPressure, vapourPressure } from "@/lib/physics/thermodynamics/phase-diagram";
import { C_WATER, L_FUSION, L_VAPORISATION } from "@/lib/physics/thermodynamics/phase-change";

const K = 273.15;
const rel = (a: number, b: number) => Math.abs(a - b) / Math.abs(b);

describe("saturated water and steam (Wagner and Pruss)", () => {
  it("gives the steam-table densities", () => {
    // IAPWS-95 saturation tables.
    expect(rel(saturatedLiquidDensity(100 + K), 958.35)).toBeLessThan(2e-4);
    expect(rel(saturatedVapourDensity(100 + K), 0.5982)).toBeLessThan(1e-3);
    expect(rel(saturatedLiquidDensity(300 + K), 712.14)).toBeLessThan(1e-3);
    expect(rel(saturatedVapourDensity(300 + K), 46.17)).toBeLessThan(1e-3);
    expect(rel(saturatedLiquidDensity(0.01 + K), 999.79)).toBeLessThan(1e-4);
  });

  it("brings both densities to the critical density at the critical point", () => {
    expect(saturatedLiquidDensity(LINES.water.criticalK)).toBeCloseTo(WATER_CRITICAL_DENSITY, 6);
    expect(saturatedVapourDensity(LINES.water.criticalK)).toBeCloseTo(WATER_CRITICAL_DENSITY, 6);
    expect(vaporisationVolumeChange(LINES.water.criticalK)).toBeCloseTo(0, 9);
  });

  it("turns a kilogram of water into about 1.67 cubic metres of steam at 100 °C", () => {
    expect(vaporisationVolumeChange(100 + K)).toBeCloseTo(1.671, 2);
  });
});

describe("latent heat of vaporisation from the Clapeyron equation", () => {
  it("matches the steam tables from the triple point to 350 °C", () => {
    const table: [number, number][] = [
      [0.01, 2500.9],
      [25, 2441.7],
      [100, 2256.4],
      [200, 1939.7],
      [300, 1404.6],
      [350, 892.7],
    ];
    for (const [c, kJ] of table) expect(rel(latentHeatOfVaporisation(c + K) / 1000, kJ)).toBeLessThan(1e-3);
  });

  it("agrees with the charter's rounded values", () => {
    expect(rel(latentHeatOfVaporisation(100 + K), L_VAPORISATION)).toBeLessThan(2e-3);
    expect(Math.round(latentHeatOfVaporisation(35 + K) / 1e5)).toBe(24);
    expect(Math.round(latentHeatOfVaporisation(K) / 1e5)).toBe(25);
  });

  it("falls all the way and vanishes at the critical point", () => {
    let last = Infinity;
    for (let c = 0.01; c < 373.9; c += 5) {
      const L = latentHeatOfVaporisation(c + K);
      expect(L).toBeLessThan(last);
      last = L;
    }
    expect(latentHeatOfVaporisation(LINES.water.criticalK)).toBe(0);
    expect(latentHeatOfVaporisation(700)).toBe(0);
  });

  it("spends 7.5 % at 100 °C on pushing the air back: 170 kJ of 2260", () => {
    const work = vaporisationWork(100 + K);
    expect(work / 1000).toBeCloseTo(169.5, 0);
    expect(work / latentHeatOfVaporisation(100 + K)).toBeCloseTo(0.075, 3);
    expect(vaporisationInternalEnergy(100 + K) + work).toBeCloseTo(latentHeatOfVaporisation(100 + K), 6);
  });
});

describe("ice in a drink", () => {
  it("a 20 g cube cools 250 g of water by 6.4 K by melting and 1.0 K more as meltwater", () => {
    const r = iceInDrink(0.02, 0.25, 20);
    expect(r.dropByMeltingK).toBeCloseTo(6.38, 2);
    expect(r.dropByMeltwaterK).toBeCloseTo(1.01, 2);
    expect(r.finalC).toBeCloseTo(12.61, 2);
    expect(r.meltedKg).toBe(0.02);
    // Energy balance: heat lost by the drink = melting + warming the meltwater.
    expect(r.heatJ).toBeCloseTo(0.02 * L_FUSION + 0.02 * C_WATER * r.finalC, 6);
  });

  it("does far less with cold water in place of ice", () => {
    expect(coldWaterInDrink(0.02, 0.25, 20)).toBeCloseTo(18.52, 2);
  });

  it("stops at 0 °C with ice left when there is too much ice", () => {
    const r = iceInDrink(0.1, 0.25, 20);
    expect(r.finalC).toBe(0);
    expect(r.meltedKg).toBeCloseTo((0.25 * C_WATER * 20) / L_FUSION, 9);
    expect(r.meltedKg).toBeLessThan(0.1);
  });

  it("changes nothing with no ice, or in a drink already at 0 °C", () => {
    expect(iceInDrink(0, 0.25, 20).finalC).toBe(20);
    expect(iceInDrink(0.02, 0.25, 0).meltedKg).toBe(0);
  });

  it("keeps the ice side at 0 °C until the last of it has melted", () => {
    expect(iceSideTemperature(0.02, 0.5 * 0.02 * L_FUSION)).toBe(0);
    expect(iceSideTemperature(0.02, 0.02 * L_FUSION + 0.02 * C_WATER * 5)).toBeCloseTo(5, 9);
  });
});

describe("a triple-point cell", () => {
  it("stays at 273.16 K and 611.657 Pa while ice and water are both left", () => {
    for (const q of [-80e3, -20e3, 0, 20e3, 80e3]) {
      const s = tripleCellState(q);
      expect(s.tempK).toBe(273.16);
      expect(s.pressurePa).toBe(611.657);
      expect(s.threePhases).toBe(true);
    }
    // 250 g of ice in 500 g: 16.7 kJ melts 50 g, a tenth of the mass.
    expect(tripleCellState(16.7e3).iceFraction).toBeCloseTo(0.4, 3);
  });

  it("leaves the point along the vapour line once the ice is gone", () => {
    const s = tripleCellState(90e3);
    expect(s.threePhases).toBe(false);
    expect(s.iceFraction).toBe(0);
    expect(s.tempK).toBeCloseTo(273.16 + (90e3 - 83.5e3) / (0.5 * C_WATER), 6);
    expect(s.pressurePa).toBeCloseTo(vapourPressure("water", s.tempK), 9);
    expect(s.pressurePa).toBeGreaterThan(611.657);
  });

  it("leaves it along the sublimation line once the water is gone", () => {
    const s = tripleCellState(-100e3);
    expect(s.iceFraction).toBe(1);
    expect(s.tempK).toBeLessThan(273.16);
    expect(s.pressurePa).toBeCloseTo(sublimationPressure("water", s.tempK), 9);
  });
});
