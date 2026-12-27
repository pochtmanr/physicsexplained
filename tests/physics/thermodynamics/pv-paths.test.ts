import { describe, expect, it } from "vitest";
import {
  PATH_A,
  PATH_B,
  PATH_D,
  START,
  cycleLedger,
  gasState,
  pathLedger,
  processOutcome,
  rectangleCycle,
  stepClock,
  stepVolumes,
  steppedWork,
} from "@/lib/physics/thermodynamics/pv-paths";
import { cycleNetWork, isothermalCurve, workUnderCurve } from "@/lib/physics/thermodynamics/pv-plot";
import { isothermalWork } from "@/lib/physics/thermodynamics/processes";

const V2 = 0.025;

describe("the four processes, 1 mol from 300 K and 10 L to 25 L", () => {
  it("start at 249.4 kPa", () => expect(START.P / 1000).toBeCloseTo(249.43, 2));
  it("isotherm: 2286 J of work, all of it heat", () => {
    const o = processOutcome("isothermal", START, V2);
    expect(o.W).toBeCloseTo(2285.6, 0);
    expect(o.Q).toBe(o.W);
    expect(o.dU).toBe(0);
    expect(o.T).toBeCloseTo(300, 9);
    expect(workUnderCurve(isothermalCurve(START, V2, 4000))).toBeCloseTo(o.W, 2);
  });
  it("adiabat: colder, less work, no heat", () => {
    const o = processOutcome("adiabatic", START, V2);
    expect(o.T).toBeCloseTo(300 * 0.4 ** (2 / 3), 6);
    expect(o.W).toBeCloseTo(-o.dU, 6);
    expect(Math.round(o.W)).toBe(1710);
    expect(o.Q).toBe(0);
  });
  it("isobar: 3742 J of work for 9354 J of heat", () => {
    const o = processOutcome("isobaric", START, V2);
    expect(Math.round(o.W)).toBe(3742);
    expect(Math.round(o.Q)).toBe(9354);
    expect(o.T).toBeCloseTo(750, 9);
  });
  it("isochore: no work, heat only", () => {
    const o = processOutcome("isochoric", START, 100_000);
    expect(o.W).toBe(0);
    expect(o.Q).toBe(o.dU);
    expect(o.Q).toBeLessThan(0);
  });
  it("compression makes the work negative", () => {
    for (const k of ["isobaric", "isothermal", "adiabatic"] as const) {
      expect(processOutcome(k, START, 0.007).W).toBeLessThan(0);
    }
  });
});

describe("two paths from A to B", () => {
  const upper = pathLedger([PATH_A, { V: PATH_B.V, P: PATH_A.P }, PATH_B]);
  const lower = pathLedger([PATH_A, PATH_D, PATH_B]);
  it("same ΔU, different W and Q", () => {
    expect(upper.dU).toBeCloseTo(1870.8, 1);
    expect(lower.dU).toBeCloseTo(upper.dU, 9);
    expect(upper.W).toBeCloseTo(3741.5, 1);
    expect(lower.W).toBeCloseTo(2244.9, 1);
    expect(upper.Q - lower.Q).toBeCloseTo(upper.W - lower.W, 9);
    expect(Math.round(upper.Q)).toBe(5612);
    expect(Math.round(lower.Q)).toBe(4116);
  });
});

describe("the four-corner cycle", () => {
  const loop = rectangleCycle(0.01, V2, gasState(300, V2).P, START.P);
  const c = cycleLedger(loop);
  it("net work is the area, and equals the net heat", () => {
    expect(c.net).toBeCloseTo(2244.9, 1);
    expect(c.net).toBeCloseTo(cycleNetWork(loop), 9);
    expect(c.heatIn - c.heatOut).toBeCloseTo(c.net, 9);
    expect(c.legs.map((l) => Math.round(l.Q))).toEqual([9354, -5612, -3742, 2245]);
    expect(c.legs.reduce((s, l) => s + l.dU, 0)).toBeCloseTo(0, 9);
  });
  it("changes every sign when run backwards", () => {
    const r = cycleLedger(rectangleCycle(0.01, V2, gasState(300, V2).P, START.P, false));
    expect(r.net).toBeCloseTo(-c.net, 9);
    expect(r.heatIn).toBeCloseTo(c.heatOut, 9);
  });
});

describe("an isothermal change in steps", () => {
  const max = isothermalWork(1, 300, 0.01, V2);
  it("one step: 1497 J, 789 J short of the maximum", () => {
    expect(steppedWork(1, 300, 0.01, V2, 1)).toBeCloseTo(gasState(300, V2).P * 0.015, 6);
    expect(Math.round(steppedWork(1, 300, 0.01, V2, 1))).toBe(1497);
    expect(Math.round(max - steppedWork(1, 300, 0.01, V2, 1))).toBe(789);
  });
  it("equals the sum of the rectangles and rises to the reversible work", () => {
    let last = 0;
    for (const N of [1, 2, 5, 20, 1000]) {
      const v = stepVolumes(0.01, V2, N);
      let sum = 0;
      for (let i = 1; i <= N; i++) sum += gasState(300, v[i]).P * (v[i] - v[i - 1]);
      const W = steppedWork(1, 300, 0.01, V2, N);
      expect(W).toBeCloseTo(sum, 6);
      expect(W).toBeGreaterThan(last);
      expect(W).toBeLessThan(max);
      last = W;
    }
    expect(max - last).toBeLessThan(2);
  });
  it("costs more than the reversible work on the way back", () => {
    expect(Math.round(steppedWork(1, 300, V2, 0.01, 1))).toBe(-3742);
    expect(steppedWork(1, 300, V2, 0.01, 20)).toBeLessThan(-max);
  });
  it("has a clock that starts at 0 steps and ends at N", () => {
    for (const N of [1, 7, 20]) {
      expect(stepClock(0, N, 8)).toEqual({ done: 0, part: 0 });
      expect(stepClock(8, N, 8)).toEqual({ done: N, part: 0 });
      let prev = 0;
      for (let t = 0; t <= 8; t += 0.01) {
        const { done, part } = stepClock(t, N, 8);
        expect(done + part).toBeGreaterThanOrEqual(prev - 1e-9);
        prev = done + part;
      }
    }
  });
});
