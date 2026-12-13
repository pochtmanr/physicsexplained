import { describe, it, expect } from "vitest";
import {
  inputs,
  solve,
} from "@/lib/problems/classical-mechanics/the-simple-pendulum/the-simple-pendulum-hard-clock-loses-time-in-cayenne";
import { getProblem } from "@/lib/content/problems";
import { verifyStep } from "@/lib/problems/verify";

describe("the-simple-pendulum-hard-clock-loses-time-in-cayenne", () => {
  const result = solve();

  it("inputs have expected canonical values", () => {
    expect(inputs.g_P.value).toBe(9.8093);
    expect(inputs.t_day.value).toBe(86400);
    expect(inputs.t_lost.value).toBe(150);
    expect(inputs.L.value).toBe(0.994);
  });

  it("step 1: ratio = t_day / (t_day - t_lost)", () => {
    // 86400 / 86250 = 1.00173913...
    expect(result.ratio).toBeCloseTo(1.00173913, 8);
  });

  it("step 2: g_C = g_P / ratio²", () => {
    // 9.8093 * (86250/86400)² = 9.77526949...
    expect(result.g_C).toBeCloseTo(9.7753, 4);
  });

  it("step 3: dL = 1000 * L * (1 - g_C/g_P)", () => {
    // 994 * (1 - 0.99653079...) = 3.44839289...
    expect(result.dL).toBeCloseTo(3.4484, 4);
  });

  it("the shortened pendulum recovers the Paris period", () => {
    expect(result.T_fixed).toBeCloseTo(result.T_P, 10);
  });

  it("finalAnswerStepId value: dL", () => {
    expect(result.dL).toBeCloseTo(3.4484, 4);
  });

  it("registry inputs and canonical expressions agree with the solver", () => {
    const problem = getProblem("the-simple-pendulum-hard-clock-loses-time-in-cayenne")!;
    expect(problem.inputs).toEqual(inputs);
    const concreteInputs = Object.fromEntries(
      Object.entries(inputs).map(([k, v]) => [k, v.value]),
    );
    for (const step of problem.steps) {
      // The opening multiple-choice step has no number to check.
      if (step.answer?.kind === "choice") continue;
      const studentExpr = String(result[step.varName]);
      expect(verifyStep({ step, studentExpr, concreteInputs }).ok).toBe(true);
      expect(verifyStep({ step, studentExpr: step.canonicalExpr }).ok).toBe(true);
    }
  });
});
