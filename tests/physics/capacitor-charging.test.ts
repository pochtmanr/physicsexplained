import { describe, expect, it } from "vitest";
import { chargingLoss, stepCharging, steppedSource, type ChargingState } from "@/lib/physics/capacitor-charging";

const C = 100e-6;
const V0 = 9;
const start: ChargingState = { q: 0, heat: 0, work: 0 };

function run(R: number, steps: number, total: number, dt: number): ChargingState {
  let s = start;
  const n = Math.round(total / dt);
  for (let k = 0; k < n; k++) s = stepCharging(s, steppedSource(V0, steps, total, k * dt), R, C, dt);
  return s;
}

describe("charging through a resistor", () => {
  it("reaches 63.2% after one time constant", () => {
    expect(stepCharging(start, V0, 10e3, C, 1).q / (C * V0)).toBeCloseTo(1 - Math.exp(-1), 12);
  });

  it("does not depend on the step size", () => {
    const one = stepCharging(start, V0, 10e3, C, 2);
    const many = run(10e3, 1, 2, 0.01);
    expect(many.q).toBeCloseTo(one.q, 14);
    expect(many.heat).toBeCloseTo(one.heat, 14);
  });

  it("keeps the account: work = stored + heat, also when R and the source change", () => {
    let s = start;
    for (const [Vs, R, dt] of [[3, 2e3, 0.1], [9, 40e3, 1.3], [6, 5e3, 0.4]] as const) s = stepCharging(s, Vs, R, C, dt);
    expect(s.work).toBeCloseTo((s.q * s.q) / (2 * C) + s.heat, 14);
  });

  it("loses half whatever R is, and 1/N of that in N settled steps", () => {
    for (const R of [2e3, 5e3]) expect(run(R, 1, 8, 0.01).heat).toBeCloseTo(4.05e-3, 6);
    for (const n of [1, 2, 4]) expect(run(2e3, n, 8, 0.01).heat).toBeCloseTo(chargingLoss(C, V0, n), 6);
    expect(chargingLoss(C, V0, 4)).toBeCloseTo(1.0125e-3, 12);
  });
});

describe("stepped source", () => {
  it("climbs in equal steps, starting at once", () => {
    expect([0, 1.99, 2, 4, 6, 8, 20].map((t) => steppedSource(8, 4, 8, t))).toEqual([2, 2, 4, 6, 8, 8, 8]);
  });
});
