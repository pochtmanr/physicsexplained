import { describe, expect, it } from "vitest";
import {
  BOX_K,
  CONDENSING_C,
  EVAPORATING_C,
  KITCHEN_K,
  REFRIGERANTS,
  compressionCycle,
} from "@/lib/physics/thermodynamics/refrigerants";
import {
  SEASON,
  machineCOPs,
  reversedCarnotAt,
  seasonalCOP,
  sourceLimit,
  testedCOP,
} from "@/lib/physics/thermodynamics/heat-pump-season";
import { fridgeCOPCarnot } from "@/lib/physics/thermodynamics/refrigeration";

describe("vapour-compression cycle", () => {
  it("balances energy and stays below the Carnot limit at every setting", () => {
    for (const fluid of REFRIGERANTS)
      for (const e of EVAPORATING_C)
        for (const c of CONDENSING_C) {
          const r = compressionCycle(fluid, e, c);
          expect(r.heatOut).toBeCloseTo(r.heatIn + r.work, 9);
          expect(r.cop).toBeLessThan(0.7 * fridgeCOPCarnot(c + 273.15, e + 273.15));
          expect(r.cop).toBeLessThan(fridgeCOPCarnot(KITCHEN_K, BOX_K));
          expect(r.flash).toBeGreaterThan(0);
          expect(r.flash).toBeLessThan(1);
          expect(r.dischargeC).toBeGreaterThan(c);
          expect(r.highPressure).toBeGreaterThan(r.lowPressure);
        }
  });

  it("matches known property values", () => {
    // R-134a: 1.064 bar at −25 °C and 10.17 bar at 40 °C (standard tables); ammonia latent heat 1344 kJ/kg at −25 °C.
    const a = compressionCycle("r134a", -25, 40);
    expect(a.lowPressure).toBeCloseTo(1.064, 2);
    expect(a.highPressure).toBeCloseTo(10.17, 2);
    expect(compressionCycle("ammonia", -25, 40).latent).toBeCloseTo(1344.5, 0);
    const i = compressionCycle("isobutane", -25, 40);
    expect(i.latent).toBeCloseTo(376.6, 0);
    expect(i.heatIn).toBeCloseTo(224.7, 1);
    expect(i.cop).toBeCloseTo(1.925, 2);
  });

  it("does worse when the evaporator is colder or the condenser hotter", () => {
    for (const fluid of REFRIGERANTS) {
      expect(compressionCycle(fluid, -40, 40).cop).toBeLessThan(compressionCycle(fluid, -25, 40).cop);
      expect(compressionCycle(fluid, -25, 55).cop).toBeLessThan(compressionCycle(fluid, -25, 40).cop);
    }
  });

  it("refuses a temperature outside the table", () => {
    expect(() => compressionCycle("r12", -22, 40)).toThrow(RangeError);
  });
});

describe("two ratings of one machine", () => {
  it("differ by exactly one, ideal or real", () => {
    for (const share of [0.2, 0.4, 1])
      for (const tc of [10, 90, 255, 279]) {
        const m = machineCOPs(298, tc, share);
        expect(m.pump - m.fridge).toBeCloseTo(1, 9);
        expect(m.limitPump - m.limitFridge).toBeCloseTo(1, 9);
      }
    expect(machineCOPs(298, 255, 1).fridge).toBeCloseTo(5.93, 2);
    expect(machineCOPs(298, 10, 1).fridge).toBeCloseTo(0.0347, 3);
  });

  it("walks the loop: down, cold leg, up, hot leg", () => {
    expect(reversedCarnotAt(0, 298, 255)).toMatchObject({ leg: 0, s: 0, T: 298 });
    expect(reversedCarnotAt(0.375, 298, 255)).toMatchObject({ leg: 1, s: 0.5, T: 255 });
    expect(reversedCarnotAt(0.875, 298, 255)).toMatchObject({ leg: 3, s: 0.5, T: 298 });
    expect(reversedCarnotAt(1, 298, 255)).toMatchObject({ leg: 3, s: 0, T: 298 });
  });
});

describe("heating season", () => {
  it("has the regulation's 4910 hours and shares that add to one", () => {
    expect(SEASON.reduce((a, b) => a + b.hours, 0)).toBe(4910);
    expect(SEASON.reduce((a, b) => a + b.share, 0)).toBeCloseTo(1, 9);
  });

  it("gives the published fits by hand", () => {
    expect(testedCOP("air", 35, 0)).toBeCloseTo(3.5425, 6);
    expect(testedCOP("ground", 35, -10)).toBeCloseTo(5.07, 6);
    expect(sourceLimit("air", 35, 0)).toBeCloseTo(308.15 / 35, 6);
  });

  it("puts the season's value between its extremes, and below the limit", () => {
    for (const w of [30, 35, 45, 55, 60]) {
      const s = seasonalCOP("air", w);
      expect(s).toBeGreaterThan(testedCOP("air", w, -10));
      expect(s).toBeLessThan(testedCOP("air", w, 15));
      for (const b of SEASON) expect(testedCOP("air", w, b.outdoorC)).toBeLessThan(sourceLimit("air", w, b.outdoorC));
      expect(testedCOP("ground", w, 0)).toBeLessThan(sourceLimit("ground", w, 0));
    }
    expect(seasonalCOP("air", 35)).toBeCloseTo(3.69, 2);
    expect(seasonalCOP("ground", 35)).toBeCloseTo(5.07, 2);
  });
});
