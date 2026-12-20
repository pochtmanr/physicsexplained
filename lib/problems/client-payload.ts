// lib/problems/client-payload.ts — what a reader's device may see of a problem.
// The problem page (components/problems/problem-page.tsx) and the app's
// endpoint (app/api/problems/[id]/route.ts) both build their answer-free view
// here, so the two cannot drift apart. No server-only imports.
//
// Never sent: a step's canonical expression, answer, input domain, tolerance,
// the solver path, the options' `why` lines (they name the wrong options) or
// the common mistakes (they feed the diagnosis prompt).
import type { ChoiceId, Problem, ProblemDifficulty } from "@/lib/content/types";
import { getEquation } from "@/lib/content/equations";
import { compareByDifficulty } from "@/lib/content/difficulty";
import { getProblemsForTopic, problemBranch } from "@/lib/content/problems";
import { deriveProblemTitle, deriveTopicTitle } from "@/lib/content/problem-title";
import { toClientProblem, type ClientStep } from "./answer";
import type { ProblemStrings } from "./strings";

/** The strings the browser gets: no `why` lines, which name the wrong options. */
export interface ClientProblemStrings {
  steps: Record<string, { prompt: string; hint?: string; choices?: readonly { id: ChoiceId; text: string }[] }>;
  walkthrough?: string;
}

export function toClientStrings(strings: ProblemStrings): ClientProblemStrings {
  return {
    walkthrough: strings.walkthrough,
    steps: Object.fromEntries(
      Object.entries(strings.steps).map(([id, s]) => [
        id,
        { prompt: s.prompt, hint: s.hint, choices: s.choices?.map(({ id: choiceId, text }) => ({ id: choiceId, text })) },
      ]),
    ),
  };
}

export interface ProblemNeighbour {
  id: string;
  title: string;
  difficulty: ProblemDifficulty;
}

export interface ClientPayloadStep extends ClientStep {
  prompt: string;
  hint?: string;
  choices?: readonly { id: ChoiceId; text: string }[];
}

/** The body of GET /api/problems/[id]. */
export interface ProblemPayload {
  id: string;
  topicSlug: string;
  topicTitle: string;
  branch: string;
  difficulty: ProblemDifficulty;
  title: string;
  statement: string;
  /** The reader's language had no text, so this is English. */
  inEnglish: boolean;
  givens: readonly { name: string; value: number; units: string }[];
  equations: readonly { slug: string; latex: string }[];
  steps: readonly ClientPayloadStep[];
  finalAnswerStepId: string;
  walkthrough?: string;
  /** Neighbours in the topic, easiest first, as the page's Prev and Next. */
  prev?: ProblemNeighbour;
  next?: ProblemNeighbour;
}

function neighbour(p: Problem): ProblemNeighbour {
  return { id: p.id, title: deriveProblemTitle(p.id, p.primaryTopicSlug, p.difficulty), difficulty: p.difficulty };
}

export function buildProblemPayload(problem: Problem, strings: ProblemStrings, inEnglish: boolean): ProblemPayload {
  const client = toClientProblem(problem);
  const clientStrings = toClientStrings(strings);
  const topic = problem.primaryTopicSlug;
  const ordered = [...getProblemsForTopic(topic)].sort(compareByDifficulty);
  const index = ordered.findIndex((p) => p.id === problem.id);
  const prev = index > 0 ? neighbour(ordered[index - 1]) : undefined;
  const next = index >= 0 && index < ordered.length - 1 ? neighbour(ordered[index + 1]) : undefined;

  return {
    id: problem.id,
    topicSlug: topic,
    topicTitle: deriveTopicTitle(topic),
    branch: problemBranch(problem),
    difficulty: problem.difficulty,
    title: deriveProblemTitle(problem.id, topic, problem.difficulty),
    statement: strings.statement,
    inEnglish,
    givens: Object.entries(problem.inputs).map(([name, input]) => ({ name, value: input.value, units: input.units })),
    equations: problem.equationSlugs
      .map(getEquation)
      .filter((eq) => eq !== undefined)
      .map((eq) => ({ slug: eq.slug, latex: eq.latex })),
    steps: client.steps.map((step) => {
      const s = clientStrings.steps[step.id];
      return {
        ...step,
        prompt: s?.prompt ?? step.varName,
        ...(s?.hint ? { hint: s.hint } : {}),
        ...(s?.choices ? { choices: s.choices } : {}),
      };
    }),
    finalAnswerStepId: client.finalAnswerStepId,
    ...(clientStrings.walkthrough ? { walkthrough: clientStrings.walkthrough } : {}),
    ...(prev ? { prev } : {}),
    ...(next ? { next } : {}),
  };
}
