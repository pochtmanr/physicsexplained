import { describe, expect, it } from "vitest";
import { PROBLEMS } from "@/lib/content/problems";
import { solvedFromAttempts } from "@/lib/train/progress";

describe("solvedFromAttempts", () => {
  const multiStep = PROBLEMS.find((p) => p.steps.length > 1)!;
  const other = PROBLEMS.find((p) => p.id !== multiStep.id)!;

  it("counts a problem only when its final step was answered correctly", () => {
    const early = multiStep.steps.find((s) => s.id !== multiStep.finalAnswerStepId)!;
    expect(solvedFromAttempts([{ problem_id: multiStep.id, step_id: early.id }])).toEqual([]);
    expect(
      solvedFromAttempts([
        { problem_id: multiStep.id, step_id: early.id },
        { problem_id: multiStep.id, step_id: multiStep.finalAnswerStepId },
      ]),
    ).toEqual([multiStep.id]);
  });

  it("lists each solved problem once and ignores problems that no longer exist", () => {
    const rows = [
      { problem_id: other.id, step_id: other.finalAnswerStepId },
      { problem_id: other.id, step_id: other.finalAnswerStepId },
      { problem_id: "a-removed-problem", step_id: "x" },
    ];
    expect(solvedFromAttempts(rows)).toEqual([other.id]);
  });
});
