import { describe, expect, it } from "vitest";
import {
  DEVICES, GRID, LIFTER, STATIONS, chainEnergies, fillingLoop, liftingCycle, liftingState, limitGains, maxPowerEfficiency,
} from "@/lib/physics/thermodynamics/dictionary-m3-1";
import { carnotEfficiency } from "@/lib/physics/thermodynamics/carnot";

const area = (path: { V: number; P: number }[]) =>
  Math.abs(path.reduce((sum, a, i) => {
    const b = path[(i + 1) % path.length];
    return sum + a.V * b.P - b.V * a.P;
  }, 0) / 2);

describe("the engine that lifts loads", () => {
  it("does the work of raising the load", () => {
    const c = liftingCycle(50, 0.1);
    expect(c.work).toBeCloseTo(50 * 9.80665 * 0.1, 6);
    expect(area(c.corners)).toBeCloseTo(c.work, 6);
    expect(c.heatIn).toBeCloseTo(648.8, 0);
    expect(c.efficiency).toBeCloseTo(0.0756, 4);
    expect(c.corners[2].T).toBeCloseTo(890.4, 0);
  });
  it("does nothing without a load, and stays far below Carnot", () => {
    expect(liftingCycle(0, 0.1).work).toBeCloseTo(0, 9);
    for (const m of [10, 50, 100]) for (const h of [0.05, 0.15]) {
      const c = liftingCycle(m, h);
      expect(c.efficiency).toBeLessThan(c.limit);
    }
  });
  it("walks a closed lap", () => {
    const c = liftingCycle(50, 0.1);
    expect(liftingState(c, 3, 1).T).toBeCloseTo(LIFTER.room, 9);
    expect(liftingState(c, 1, 0.5).P).toBeCloseTo(c.corners[1].P, 6);
  });
});

describe("one Carnot cycle, three fillings", () => {
  it("gives the same efficiency and very different work", () => {
    for (const T of [385, 420, 450]) {
      for (const f of ["helium", "air", "water"] as const) {
        const loop = fillingLoop(f, T, 400);
        expect(loop.efficiency).toBeCloseTo(carnotEfficiency(T, 373.15), 9);
        // The area of the drawn loop is an independent check of the steam tables.
        expect(area(loop.outline) / loop.work).toBeCloseTo(1, 2);
        expect(Math.max(...loop.outline.map((p) => p.V))).toBeCloseTo(1e-3, 9);
      }
    }
    const steam = fillingLoop("water", 450);
    const air = fillingLoop("air", 450);
    expect(steam.work / air.work).toBeGreaterThan(12);
  });
});

describe("chains and limits", () => {
  it("multiplies the efficiencies", () => {
    expect(chainEnergies(1000, [STATIONS.coal, GRID, DEVICES.motor])[3]).toBeCloseTo(357.2, 6);
    expect(chainEnergies(1000, [STATIONS.coal, GRID, DEVICES.lamp])[3]).toBeCloseTo(19, 6);
    expect(() => chainEnergies(1, [1.2])).toThrow();
  });
  it("matches the published table of Curzon and Ahlborn", () => {
    expect(maxPowerEfficiency(838.15, 298.15)).toBeCloseTo(0.40, 2);
    expect(maxPowerEfficiency(573.15, 298.15)).toBeCloseTo(0.28, 2);
    expect(maxPowerEfficiency(523.15, 353.15)).toBeCloseTo(0.178, 3);
  });
  it("gains more from a colder cold side", () => {
    const g = limitGains(600, 300);
    expect(g.hotter).toBeCloseTo(0.0082, 4);
    expect(g.colder).toBeCloseTo(0.0167, 4);
  });
});
