// lib/problems/answer.ts — how a step collects its answer, and the view of a
// problem that is safe to hand to the browser. No server-only imports: the
// step components use this too.
import type { ChoiceId, Problem, ProblemStep, StepAnswerKind } from "@/lib/content/types";

export const CHOICE_IDS: readonly ChoiceId[] = ["a", "b", "c", "d"];
export const DEFAULT_SIG_FIGS = 3;

export function answerKind(step: ProblemStep): StepAnswerKind {
  return step.answer?.kind ?? "numeric";
}

export function sigFigsOf(step: ProblemStep): number {
  return step.answer?.kind === "numeric" && step.answer.sigFigs ? step.answer.sigFigs : DEFAULT_SIG_FIGS;
}

/**
 * Relative tolerance for a numeric step. Rounding to n significant figures
 * moves a value by at most half a unit in the last place, which is at worst
 * 0.5 * 10^(1 - n) of the value (leading digit 1). A step that was authored
 * with a looser tolerance keeps it.
 */
export function numericTolerance(step: ProblemStep): number {
  return Math.max(step.toleranceRel, 0.5 * 10 ** (1 - sigFigsOf(step)));
}

/** A value for display: one figure more than the learner is asked for. */
export function formatAnswerValue(value: number, sigFigs: number): string {
  if (!Number.isFinite(value)) return "";
  if (value === 0) return "0";
  const digits = sigFigs + 1;
  const abs = Math.abs(value);
  if (abs >= 1e6 || abs < 1e-4) {
    const [mantissa, exponent] = value.toExponential(digits - 1).split("e");
    return `${Number(mantissa)} × 10^${Number(exponent)}`;
  }
  return String(Number(value.toPrecision(digits)));
}

/** A step without its answer: what the browser gets. */
export interface ClientStep {
  id: string;
  varName: string;
  units: string;
  kind: StepAnswerKind;
  sigFigs: number;
  /** Symbols a formula answer may use, in authoring order. */
  variables: readonly string[];
}

export interface ClientProblem {
  id: string;
  steps: readonly ClientStep[];
  finalAnswerStepId: string;
}

export function toClientProblem(problem: Problem): ClientProblem {
  return {
    id: problem.id,
    finalAnswerStepId: problem.finalAnswerStepId,
    steps: problem.steps.map((step) => ({
      id: step.id,
      varName: step.varName,
      units: step.units,
      kind: answerKind(step),
      sigFigs: sigFigsOf(step),
      variables: Object.keys(step.inputDomain),
    })),
  };
}
