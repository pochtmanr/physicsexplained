// lib/problems/strings-preview.ts — problem and equation strings read from the
// working tree. Only for the local preview (`CONTENT_FROM_MDX=1 pnpm dev`), so
// text that is written but not yet published can be seen before it is.
import "server-only";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getProblem, problemBranch } from "@/lib/content/problems";
import type { ProblemStrings } from "./strings";
import type { EquationStrings } from "./equation-strings";

async function readJson(...segments: string[]): Promise<Record<string, unknown> | null> {
  try {
    return JSON.parse(await readFile(path.join(process.cwd(), "messages", ...segments), "utf8"));
  } catch {
    return null;
  }
}

export async function loadProblemStringsPreview(problemId: string, locale: string): Promise<ProblemStrings | null> {
  const problem = getProblem(problemId);
  if (!problem) return null;
  const obj = await readJson(locale, "problems", problemBranch(problem), problem.primaryTopicSlug, `${problemId}.json`);
  if (!obj || typeof obj.statement !== "string") return null;
  return {
    statement: obj.statement,
    steps: (obj.steps ?? {}) as ProblemStrings["steps"],
    walkthrough: typeof obj.walkthrough === "string" ? obj.walkthrough : undefined,
  };
}

export async function loadEquationStringsPreview(slug: string, locale: string): Promise<EquationStrings | null> {
  const obj = await readJson(locale, "equations", `${slug}.json`);
  if (!obj || typeof obj.name !== "string") return null;
  return obj as unknown as EquationStrings;
}
