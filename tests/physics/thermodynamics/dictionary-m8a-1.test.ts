import { describe, expect, it } from "vitest";
import {
  BTU_PER_WH,
  COMPRESSOR_W,
  GAS_G_PER_KWH,
  GRIDS,
  freezerCOP,
  freezerCycle,
  freezerPhases,
  heatingEmissions,
  loopParams,
  loopStateAt,
  ratingAtLift,
} from "@/lib/physics/thermodynamics/cooling-machines";
import { carnotHeats } from "@/lib/physics/thermodynamics/carnot";
import { SEASON, seasonalCOP, testedCOP } from "@/lib/physics/thermodynamics/heat-pump-season";

const home = { boxC: -18, kitchenC: 25, leak: 0.8 };

describe("freezer with a thermostat", () => {
  it("agrees with the isobutane machine of FIG.28b", () => {
    expect(freezerCOP(-18, 25)).toBeCloseTo(1.92, 2);
  });
  it("the article's freezer", () => {
    const c = freezerCycle(home);
    expect(c.heatIn).toBeCloseTo(34.4, 6);
    expect(c.running).toBeCloseTo(0.397, 3);
    expect(c.dailyKWh).toBeCloseTo(0.429, 3);
    expect(c.holds).toBe(true);
  });
  it("phases join, stay in the band, and run for the stated share", () => {
    const p = freezerPhases(home, 400);
    p.slice(1).forEach((q, i) => expect(q.at(q.from)).toBeCloseTo(p[i].at(p[i].to), 9));
    expect(p[0].at(0)).toBe(-16);
    expect(p[0].at(p[0].to)).toBeCloseTo(-20, 9);
    const on = p.filter((q) => q.on).reduce((s, q) => s + q.to - q.from, 0) / 400;
    expect(on).toBeCloseTo(freezerCycle(home).running, 1);
  });
  it("runs without a stop when it cannot keep up", () => {
    const s = { boxC: -18, kitchenC: 40, leak: 1.6 };
    const c = freezerCycle(s);
    expect(c.holds).toBe(false);
    expect(c.dailyKWh).toBeCloseTo((COMPRESSOR_W * 24) / 1000, 9);
    const p = freezerPhases(s, 6);
    expect(p).toHaveLength(1);
    expect(p[0].at(1e4)).toBeCloseTo(c.lowestC, 6);
  });
});

describe("emissions of heating", () => {
  it("gas and grids", () => {
    expect(GAS_G_PER_KWH).toBeCloseTo(181, 0);
    const w = heatingEmissions(GRIDS.world, 3.7, 0.9);
    expect(w.boiler).toBeCloseTo(201.2, 1);
    expect(w.pump).toBeCloseTo(123.8, 1);
    expect(w.breakEven).toBeCloseTo(744, 0);
    expect(heatingEmissions(w.breakEven, 3.7, 0.9).pump).toBeCloseTo(w.boiler, 9);
  });
});

describe("rating against lift", () => {
  it("limits and real machines", () => {
    expect(ratingAtLift("cold", 25, 43, 1).limit).toBeCloseTo(5.93, 2);
    expect(ratingAtLift("warm", 25, 43, 1).limit).toBeCloseTo(6.93, 2);
    expect(ratingAtLift("cold", 25, 43, 0.324).real).toBeCloseTo(1.92, 2);
    expect(ratingAtLift("warm", 35, 35, 0.325).real).toBeCloseTo(testedCOP("air", 35, 0), 1);
    expect(ratingAtLift("warm", 55, 55, 0.33).real).toBeCloseTo(testedCOP("air", 55, 0), 1);
    expect(3.5 * BTU_PER_WH).toBeCloseTo(11.9, 1);
  });
  it("season used by the heat-pump article", () => {
    expect(seasonalCOP("air", 35)).toBeCloseTo(3.69, 2);
    expect(SEASON.length).toBe(26);
  });
});

describe("one Carnot loop, both ways", () => {
  const p = loopParams(298, 255);
  it("the same loop, in the opposite order", () => {
    for (const f of [0, 0.1, 0.3, 0.6, 0.85, 1]) {
      const a = loopStateAt(p, "engine", f);
      const b = loopStateAt(p, "fridge", 1 - f);
      expect(b.p).toBeCloseTo(a.p, 6);
      expect(b.v).toBeCloseTo(a.v, 9);
    }
  });
  it("heats and work of the branch's example", () => {
    const h = carnotHeats(p);
    expect(h.qCold).toBeCloseTo(1000, 6);
    expect(h.work).toBeCloseTo(168.6, 1);
    expect(h.efficiency).toBeCloseTo(0.144, 3);
  });
  it("names each step by what the gas does", () => {
    const names = (d: "engine" | "fridge") => [0.1, 0.3, 0.6, 0.9].map((f) => loopStateAt(p, d, f).step);
    expect(names("engine")).toEqual(["expandHeat", "expandCool", "compressHeat", "compressWarm"]);
    expect(names("fridge")).toEqual(["expandCool", "expandHeat", "compressWarm", "compressHeat"]);
    // Volume grows on every step called "expand".
    for (const d of ["engine", "fridge"] as const)
      for (const f of [0.1, 0.3, 0.6, 0.9]) {
        const s = loopStateAt(p, d, f);
        expect(loopStateAt(p, d, f + 0.01).v > s.v).toBe(s.step.startsWith("expand"));
      }
  });
});
