import { describe, it, expect } from "vitest";
import {
  inputs,
  solve,
} from "@/lib/problems/classical-mechanics/friction-and-drag/friction-and-drag-hard-terminal-velocity-stokes-sphere";

describe("friction-and-drag-hard-terminal-velocity-stokes-sphere", () => {
  const result = solve();

  it("inputs have expected canonical values", () => {
    expect(inputs.r.value).toBe(1e-5);
    expect(inputs.eta.value).toBe(1.81e-5);
    expect(inputs.m.value).toBe(4.19e-12);
    expect(inputs.g.value).toBeCloseTo(9.80665, 4);
  });

  it("step 1: b = 6 * pi * eta * r (Stokes drag coefficient)", () => {
    // 6 * π * 1.81e-5 * 1e-5 = 3.41177e-9
    expect(result.b * 1e9).toBeCloseTo(3.41177, 5);
  });

  it("step 2: v_t = m * g / b (linear-drag terminal velocity)", () => {
    // 4.19e-12 * 9.80665 / 3.41177e-9 = 0.0120436
    expect(result.v_t).toBeCloseTo(0.0120436, 7);
  });

  it("step 3: tau = m / b (exponential time constant)", () => {
    // 4.19e-12 / 3.41177e-9 = 1.22810e-3
    expect(result.tau).toBeCloseTo(1.2281e-3, 7);
  });

  it("finalAnswerStepId value: v_t", () => {
    expect(result.v_t).toBeCloseTo(0.0120436, 7);
  });
});
