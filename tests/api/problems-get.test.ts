// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({
  getSsrClient: vi.fn(),
  getServiceClient: vi.fn(),
  getRequestClient: vi.fn(),
}));
vi.mock("@/lib/problems/strings", () => ({
  getProblemStringsOrEnglish: vi.fn(),
}));

import { GET } from "@/app/api/problems/[id]/route";
import { getProblemStringsOrEnglish, type ProblemStrings } from "@/lib/problems/strings";
import { PROBLEMS, problemBranch } from "@/lib/content/problems";
import type { Problem } from "@/lib/content/types";

const TOP_KEYS = new Set([
  "id", "topicSlug", "topicTitle", "branch", "difficulty", "title", "statement", "inEnglish",
  "givens", "equations", "steps", "finalAnswerStepId", "walkthrough", "prev", "next",
]);
const STEP_KEYS = new Set(["id", "varName", "units", "kind", "sigFigs", "variables", "prompt", "hint", "choices"]);

const mockedStrings = vi.mocked(getProblemStringsOrEnglish);

/** The authored English strings when they are in the tree, else a stand-in with every secret field filled. */
function stringsFor(problem: Problem): ProblemStrings {
  const file = path.join(
    process.cwd(), "messages", "en", "problems", problemBranch(problem), problem.primaryTopicSlug, `${problem.id}.json`,
  );
  try {
    return JSON.parse(readFileSync(file, "utf8")) as ProblemStrings;
  } catch {
    return {
      statement: `Statement of ${problem.id}`,
      walkthrough: "Walk it through.",
      steps: Object.fromEntries(problem.steps.map((s) => [s.id, {
        prompt: `Find ${s.varName}.`,
        hint: "A hint.",
        commonMistakes: ["SECRET-MISTAKE"],
        choices: [
          { id: "a", text: "Right" },
          { id: "b", text: "Wrong", why: "SECRET-WHY" },
        ],
      }])),
    };
  }
}

function req(id: string, locale = "en") {
  return GET(new Request(`http://localhost/api/problems/${id}?locale=${locale}`), {
    params: Promise.resolve({ id }),
  });
}

describe("GET /api/problems/[id]", () => {
  beforeEach(() => mockedStrings.mockReset());

  it("404s an id that is not in the registry", async () => {
    const res = await req("no-such-problem");
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "NOT_FOUND" });
  });

  it("404s a problem whose text is not published", async () => {
    mockedStrings.mockResolvedValue(null);
    const res = await req(PROBLEMS[0].id);
    expect(res.status).toBe(404);
  });

  it("returns the page's shape for a quantum problem", async () => {
    const problem = PROBLEMS.find((p) => p.id === "black-body-radiation-easy-peak-of-sirius")!;
    mockedStrings.mockResolvedValue({ strings: stringsFor(problem), inEnglish: false });
    const res = await req(problem.id);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({
      id: problem.id,
      topicSlug: "black-body-radiation",
      branch: "quantum",
      difficulty: "easy",
      title: "Peak of Sirius",
      inEnglish: false,
      finalAnswerStepId: problem.finalAnswerStepId,
    });
    expect(body.statement).toContain("Sirius");
    expect(body.steps.map((s: { id: string }) => s.id)).toEqual(problem.steps.map((s) => s.id));
    const choice = body.steps.find((s: { kind: string }) => s.kind === "choice");
    expect(choice.choices).toHaveLength(4);
    expect(choice.choices[0]).toEqual({ id: "a", text: expect.any(String) });
    const numeric = body.steps.find((s: { kind: string }) => s.kind === "numeric");
    expect(numeric).toMatchObject({ units: expect.any(String), sigFigs: expect.any(Number), prompt: expect.any(String) });
    expect(body.givens.every((g: object) => Object.keys(g).sort().join() === "name,units,value")).toBe(true);
    expect(body.next?.id).toBeTruthy();
    expect(body.prev).toBeUndefined();
  });

  it("falls back to English for an unknown locale", async () => {
    const problem = PROBLEMS[0];
    mockedStrings.mockResolvedValue({ strings: stringsFor(problem), inEnglish: false });
    await req(problem.id, "../../etc");
    expect(mockedStrings).toHaveBeenCalledWith(problem.id, "en");
  });

  it("never sends an answer, for every problem", async () => {
    for (const problem of PROBLEMS) {
      const strings = stringsFor(problem);
      mockedStrings.mockResolvedValue({ strings, inEnglish: false });
      const res = await req(problem.id);
      expect(res.status, problem.id).toBe(200);
      const text = await res.text();
      for (const key of ['"answer"', '"canonicalExpr"', '"inputDomain"', '"toleranceRel"', '"solverPath"', '"why"', '"commonMistakes"', '"correct"', '"finalAnswerProse"']) {
        expect(text, `${problem.id} leaks ${key}`).not.toContain(key);
      }
      // Only these keys reach the device: nothing else can carry an answer.
      const body = JSON.parse(text) as { steps: Record<string, unknown>[] } & Record<string, unknown>;
      expect(Object.keys(body).every((k) => TOP_KEYS.has(k)), `${problem.id} top-level keys`).toBe(true);
      for (const step of body.steps) {
        expect(Object.keys(step).every((k) => STEP_KEYS.has(k)), `${problem.id} step keys`).toBe(true);
      }
      for (const step of problem.steps) {
        for (const c of strings.steps[step.id]?.choices ?? []) {
          if (c.why) expect(text, `${problem.id} leaks a why line`).not.toContain(JSON.stringify(c.why));
        }
        for (const m of strings.steps[step.id]?.commonMistakes ?? []) {
          expect(text, `${problem.id} leaks a common mistake`).not.toContain(JSON.stringify(m));
        }
      }
    }
  });
});
