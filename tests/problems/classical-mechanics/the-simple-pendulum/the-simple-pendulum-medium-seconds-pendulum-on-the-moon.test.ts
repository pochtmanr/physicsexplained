import { describe, it, expect } from "vitest";
import {
  inputs,
  solve,
} from "@/lib/problems/classical-mechanics/the-simple-pendulum/the-simple-pendulum-medium-seconds-pendulum-on-the-moon";
import { getProblem } from "@/lib/content/problems";
import { verifyStep } from "@/lib/problems/verify";

describe("the-simple-pendulum-medium-seconds-pendulum-on-the-moon", () => {
  const result = solve();

  it("inputs have expected canonical values", () => {
    expect(inputs.L.value).toBe(1.0);
    expect(inputs.g_E.value).toBe(9.80665);
    expect(inputs.g_M.value).toBe(1.62);
    expect(inputs.t_shown.value).toBe(3600);
  });

  it("step 1: T_E = 2*PI*sqrt(L/g_E)", () => {
    // 2*PI*sqrt(1.0/9.80665) = 2.00640929...
    expect(result.T_E).toBeCloseTo(2.0064, 4);
  });

  it("step 2: T_M = 2*PI*sqrt(L/g_M)", () => {
    // 2*PI*sqrt(1.0/1.62) = 4.93653659...
    expect(result.T_M).toBeCloseTo(4.9365, 4);
  });

  it("step 3: t_real = t_shown * T_M / T_E", () => {
    // 3600 * 2.46038363... = 8857.38110...
    expect(result.t_real).toBeCloseTo(8857.3811, 4);
  });

  it("the length cancels: t_real = t_shown * sqrt(g_E/g_M)", () => {
    expect(result.t_real).toBeCloseTo(3600 * Math.sqrt(9.80665 / 1.62), 6);
  });

  it("finalAnswerStepId value: t_real", () => {
    expect(result.t_real).toBeCloseTo(8857.3811, 4);
  });

  it("registry inputs and canonical expressions agree with the solver", () => {
    const problem = getProblem("the-simple-pendulum-medium-seconds-pendulum-on-the-moon")!;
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
