import { describe, expect, it } from "vitest";
import { buildCycle } from "@/components/playgrounds/gas-lab/physics";
import {
  CHARGE_MOLES,
  FOUR_STROKE_SECONDS,
  combinedCycle,
  cycleOutline,
  dieselCycle,
  dieselEfficiency,
  fourStroke,
  ottoCycle,
  ottoEfficiency,
  pistonDepth,
} from "@/lib/physics/thermodynamics/engine-cycles";
import { cycleNetWork } from "@/lib/physics/thermodynamics/pv-plot";

describe("Otto", () => {
  it("gives the known values", () => {
    expect(ottoEfficiency(2.5)).toBeCloseTo(0.307, 3);
    expect(ottoEfficiency(6)).toBeCloseTo(0.512, 3);
    expect(ottoEfficiency(10)).toBeCloseTo(0.602, 3);
    expect(ottoEfficiency(1)).toBe(0);
  });
  it("agrees with the Gas Lab, heats included", () => {
    const mine = ottoCycle(10, 1000);
    const lab = buildCycle({ cycle: "otto", direction: "engine", working: "diatomic", tHot: mine.states[2].T, tCold: 300, ratio: 10, amount: CHARGE_MOLES });
    expect(lab.heatIn).toBeCloseTo(1000, 6);
    expect(lab.heatOut).toBeCloseTo(mine.heatOut, 6);
    expect(lab.sum.W).toBeCloseTo(mine.net, 6);
  });
  it("has the efficiency of the formula whatever the heat", () => {
    for (const Q of [400, 1200]) expect(ottoCycle(8, Q).efficiency).toBeCloseTo(ottoEfficiency(8), 10);
  });
});

describe("Diesel", () => {
  it("agrees with its formula and balances", () => {
    for (const r of [10, 18, 24]) {
      for (const cut of [1.2, 2, 3]) {
        const c = dieselCycle(r, cut);
        expect(c.efficiency).toBeCloseTo(dieselEfficiency(r, cut), 10);
        expect(c.heatIn - c.heatOut).toBeCloseTo(c.net, 8);
        expect(c.efficiency).toBeLessThan(ottoEfficiency(r));
      }
    }
  });
  it("tends to the Otto value as the cut-off tends to 1", () => {
    expect(dieselEfficiency(18, 1.0001)).toBeCloseTo(ottoEfficiency(18), 4);
    expect(dieselEfficiency(18, 2)).toBeCloseTo(0.632, 3);
  });
});

it("encloses the net work", () => {
  for (const c of [ottoCycle(10, 1000), dieselCycle(18, 2)]) {
    expect(cycleNetWork(cycleOutline(c, 800)) / c.net).toBeCloseTo(1, 4);
  }
});

describe("four strokes", () => {
  it("moves the piston from top to bottom", () => {
    expect(pistonDepth(0)).toBeCloseTo(0, 12);
    expect(pistonDepth(Math.PI)).toBeCloseTo(1, 12);
  });
  it.each([ottoCycle(10, 1000), dieselCycle(18, 2)])("runs without jumps through 720 degrees", (c) => {
    let last = fourStroke(c, 0);
    const dt = 0.002;
    for (let t = dt; t <= FOUR_STROKE_SECONDS; t += dt) {
      const s = fourStroke(c, t);
      expect(s.angle).toBeGreaterThanOrEqual(last.angle - 1e-9);
      expect(Math.abs(s.V - last.V)).toBeLessThan(5e-6);
      expect(Math.abs(s.P - last.P)).toBeLessThan(2.5e5);
      expect(s.intakeOpen && s.exhaustOpen).toBe(false);
      last = s;
    }
    expect(fourStroke(c, FOUR_STROKE_SECONDS).angle).toBe(720);
  });
});

it("adds two engines in series", () => {
  const c = combinedCycle(0.4, 0.35);
  expect(c.total).toBeCloseTo(0.61, 12);
  expect(c.first + c.second + c.rejected).toBeCloseTo(1, 12);
  // Two ideal engines with a common middle temperature equal one ideal engine.
  expect(combinedCycle(1 - 800 / 1600, 1 - 300 / 800).total).toBeCloseTo(1 - 300 / 1600, 12);
});
