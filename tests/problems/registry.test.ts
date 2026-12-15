import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { PROBLEMS, problemBranch } from "@/lib/content/problems";
import type { ProblemStrings } from "@/lib/problems/strings";
import { CHOICE_IDS, answerKind, formatAnswerValue, numericTolerance, sigFigsOf, toClientProblem } from "@/lib/problems/answer";
import { canonicalTex, canonicalValueAt, verifyStep } from "@/lib/problems/verify";

/**
 * Keeps the three descriptions of a problem in step: the registry
 * (lib/content/problems.ts), its text (messages/en/problems/…) and its solver.
 * A step that exists in one and not another never reaches the page.
 */
function stringsOf(p: (typeof PROBLEMS)[number]): ProblemStrings {
  const file = path.join("messages/en/problems", problemBranch(p), p.primaryTopicSlug, `${p.id}.json`);
  return JSON.parse(readFileSync(file, "utf8"));
}

const inputsOf = (p: (typeof PROBLEMS)[number]) =>
  Object.fromEntries(Object.entries(p.inputs).map(([k, v]) => [k, v.value]));

describe.each(PROBLEMS.map((p) => [p.id, p] as const))("%s", (_id, problem) => {
  const strings = stringsOf(problem);

  it("has the same steps, in the same order, in the registry and in the text", () => {
    expect(problem.steps.map((s) => s.id)).toEqual(Object.keys(strings.steps));
    expect(problem.steps.some((s) => s.id === problem.finalAnswerStepId)).toBe(true);
    for (const step of problem.steps) expect(strings.steps[step.id].prompt.length).toBeGreaterThan(10);
  });

  it("has reference answers that agree with its solver", async () => {
    const solved = (await import(path.resolve(problem.solverPath))).solve() as Record<string, number>;
    for (const step of problem.steps) {
      if (answerKind(step) === "choice") continue;
      expect(solved, `${step.id} is missing from the solver`).toHaveProperty(step.id);
      const value = canonicalValueAt(step, inputsOf(problem));
      const tolerance = Math.max(Math.abs(solved[step.id]) * 1e-3, 1e-9);
      expect(Math.abs(value - solved[step.id]), `${step.id}: ${value} vs ${solved[step.id]}`).toBeLessThanOrEqual(tolerance);
    }
  });

  it("accepts each numeric answer as the page shows it, and refuses one 3% off", () => {
    const concreteInputs = inputsOf(problem);
    for (const step of problem.steps) {
      if (answerKind(step) !== "numeric") continue;
      const value = canonicalValueAt(step, concreteInputs);
      const check = (studentExpr: string) =>
        verifyStep({ step, studentExpr, concreteInputs, toleranceRel: numericTolerance(step) });
      expect(check(value.toPrecision(sigFigsOf(step))).ok, `${step.id} to ${sigFigsOf(step)} s.f.`).toBe(true);
      expect(formatAnswerValue(value, sigFigsOf(step))).not.toBe("");
      if (value !== 0 && numericTolerance(step) < 0.03) expect(check(String(value * 1.03)).ok, step.id).toBe(false);
    }
  });

  it("has formula steps that accept their own formula and refuse a bare number", () => {
    for (const step of problem.steps) {
      if (answerKind(step) !== "formula") continue;
      expect(Object.keys(step.inputDomain).length).toBeGreaterThan(0);
      expect(verifyStep({ step, studentExpr: step.canonicalExpr, requireFormula: true }).ok, step.id).toBe(true);
      const number = String(canonicalValueAt(step, inputsOf(problem)));
      expect(verifyStep({ step, studentExpr: number, requireFormula: true }).errorCode).toBe("needs_formula");
      expect(canonicalTex(step).length).toBeGreaterThan(0);
    }
  });

  it("has four options per choice step, and a reason for each wrong one", () => {
    const choiceSteps = problem.steps.filter((s) => s.answer?.kind === "choice");
    expect(choiceSteps.length).toBeGreaterThanOrEqual(1);
    for (const step of choiceSteps) {
      const choices = strings.steps[step.id].choices ?? [];
      expect(choices.map((c) => c.id)).toEqual(CHOICE_IDS);
      expect(new Set(choices.map((c) => c.text)).size).toBe(4);
      const correct = step.answer?.kind === "choice" ? step.answer.correct : undefined;
      for (const c of choices) {
        if (c.id === correct) expect(c.why, `${step.id}: the right option needs no reason`).toBeUndefined();
        else expect(c.why?.length ?? 0, `${step.id}/${c.id}`).toBeGreaterThan(10);
      }
    }
  });

  it("hands the browser no answers", () => {
    const sent = JSON.stringify(toClientProblem(problem));
    expect(sent).not.toContain("canonicalExpr");
    expect(sent).not.toContain('"correct"');
  });
});

it("spreads the right option over all four letters", () => {
  const letters = PROBLEMS.flatMap((p) => p.steps).flatMap((s) => (s.answer?.kind === "choice" ? [s.answer.correct] : []));
  for (const id of CHOICE_IDS) expect(letters.filter((l) => l === id).length).toBeGreaterThanOrEqual(5);
});
