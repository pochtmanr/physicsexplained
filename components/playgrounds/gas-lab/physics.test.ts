import { describe, expect, it } from "vitest";
import { carnotEfficiency, carnotHeats } from "@/lib/physics/thermodynamics/carnot";
import { cycleNetWork } from "@/lib/physics/thermodynamics/pv-plot";
import {
  CYCLE_IDS,
  DIRECTION_IDS,
  LOWEST_PRESSURE,
  WORKING_IDS,
  alongLeg,
  buildCycle,
  cycleAt,
  cycleReadings,
  ratioLimit,
  type CycleSetup,
} from "./physics";

const R = 8.314462618;
const base: CycleSetup = { cycle: "carnot", direction: "engine", working: "monatomic", tHot: 600, tCold: 300, ratio: 2, amount: 1 };

const every: CycleSetup[] = CYCLE_IDS.flatMap((cycle) =>
  DIRECTION_IDS.flatMap((direction) => WORKING_IDS.map((working) => ({ ...base, cycle, direction, working, ratio: 1.5 }))),
);

describe.each(every.map((s) => [`${s.cycle} ${s.direction} ${s.working}`, s] as const))("%s", (_, setup) => {
  const cycle = buildCycle(setup);
  const size = cycle.heatIn;

  it("closes the first law on every leg and at every moment", () => {
    for (const leg of cycle.legs) expect(Math.abs(leg.dU - (leg.Q - leg.W)) / size).toBeLessThan(1e-12);
    for (let share = 0; share <= 1; share += 0.037) {
      const { state, soFar } = cycleAt(cycle, share);
      expect(Math.abs(soFar.dU - (soFar.Q - soFar.W)) / size).toBeLessThan(1e-12);
      expect(state.P * state.V).toBeCloseTo(R * state.T, 6);
      expect(cycle.legs[0].from.S + soFar.dS).toBeCloseTo(state.S, 9);
    }
  });

  it("comes back to where it began, with no change of U or S", () => {
    cycle.legs.forEach((leg, i) => expect(leg.to).toEqual(cycle.legs[(i + 1) % 4].from));
    expect(Math.abs(cycle.sum.dU) / size).toBeLessThan(1e-12);
    expect(Math.abs(cycle.sum.dS)).toBeLessThan(1e-12);
  });

  it("does the work of the area inside the loop, in both diagrams", () => {
    const points = cycle.legs.flatMap((leg) => Array.from({ length: 2000 }, (_, i) => alongLeg(leg, i / 2000, 1)));
    expect(cycleNetWork(points) / cycle.sum.W).toBeCloseTo(1, 4);
    expect(cycleNetWork(points.map((s) => ({ P: s.T, V: s.S }))) / cycle.sum.Q).toBeCloseTo(1, 4);
    expect(Math.sign(cycle.sum.W)).toBe(setup.direction === "engine" ? 1 : -1);
  });

  it("stays between its two temperatures and at or above 100 kPa", () => {
    const states = cycle.legs.map((leg) => leg.from);
    expect(Math.max(...states.map((s) => s.T))).toBeCloseTo(600, 9);
    expect(Math.min(...states.map((s) => s.T))).toBeCloseTo(300, 9);
    expect(Math.min(...states.map((s) => s.P))).toBeCloseTo(LOWEST_PRESSURE, 4);
    expect(Math.min(...states.map((s) => s.S))).toBeCloseTo(0, 12);
  });
});

describe("the loops", () => {
  it("give the textbook efficiencies", () => {
    const eta = (change: Partial<CycleSetup>) => {
      const setup = { ...base, ...change };
      return cycleReadings(setup, buildCycle(setup)).efficiency!;
    };
    expect(eta({})).toBeCloseTo(0.5, 12);
    // Otto and Brayton: 1 − r^(1−γ). 6^−0.4 = 0.4884.
    expect(eta({ cycle: "otto", working: "diatomic", tHot: 2000, tCold: 293, ratio: 6 })).toBeCloseTo(0.5116, 4);
    expect(eta({ cycle: "brayton", working: "diatomic", tHot: 1500, tCold: 300, ratio: 6 })).toBeCloseTo(1 - 6 ** -0.4, 12);
    // Stirling without a regenerator: (T_h − T_c) ln r / (T_h ln r + 3/2 (T_h − T_c)) = 207.94 / 865.89.
    expect(eta({ cycle: "stirling" })).toBeCloseTo(0.24015, 4);
    for (const cycle of CYCLE_IDS) expect(eta({ cycle, ratio: 1.4 })).toBeLessThanOrEqual(carnotEfficiency(600, 300) + 1e-12);
  });

  it("agree with the Carnot engine of the shared library", () => {
    const shared = carnotHeats({ nMoles: 1, gamma: 5 / 3, tHot: 600, tCold: 300, vStart: 0.01, expansionRatio: 2 });
    const own = buildCycle(base);
    expect(own.heatIn).toBeCloseTo(shared.qHot, 8);
    expect(own.heatOut).toBeCloseTo(shared.qCold, 8);
    expect(own.sum.W).toBeCloseTo(shared.work, 8);
  });

  it("make no entropy only when they are Carnot's", () => {
    for (const cycle of CYCLE_IDS) {
      const setup = { ...base, cycle, ratio: 1.4 };
      const { made } = cycleReadings(setup, buildCycle(setup));
      if (cycle === "carnot") expect(made).toBeCloseTo(0, 12);
      else expect(made).toBeGreaterThan(0.1);
    }
    const back = { ...base, direction: "fridge" as const };
    expect(cycleReadings(back, buildCycle(back)).made).toBeCloseTo(0, 12);
    expect(cycleReadings({ ...back, cycle: "otto" }, buildCycle({ ...back, cycle: "otto" })).made).toBeNull();
  });

  it("shrink to nothing at the largest ratio", () => {
    for (const cycle of ["otto", "brayton", "rectangle"] as const) {
      const setup = { ...base, cycle };
      const ratio = ratioLimit(setup);
      expect(Math.abs(buildCycle({ ...setup, ratio }).sum.W)).toBeLessThan(1e-6);
      expect(buildCycle({ ...setup, ratio: ratio * 0.97 }).sum.W).toBeGreaterThan(0);
    }
  });
});
