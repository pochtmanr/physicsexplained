/**
 * Which practice problems a reader has solved. Every checked step is logged
 * in `problem_attempts`; a problem counts as solved once its final-answer
 * step has a correct attempt.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getProblem } from "@/lib/content/problems";

export interface AttemptRow {
  problem_id: string;
  step_id: string;
}

/** Problem ids whose final step appears among these correct attempts. */
export function solvedFromAttempts(rows: readonly AttemptRow[]): string[] {
  const solved = new Set<string>();
  for (const row of rows) {
    if (getProblem(row.problem_id)?.finalAnswerStepId === row.step_id) solved.add(row.problem_id);
  }
  return [...solved];
}

/** Pass an RLS-scoped client: it then reads only the caller's own attempts. */
export async function getSolvedProblemIds(db: SupabaseClient, userId: string): Promise<string[]> {
  const { data, error } = await db
    .from("problem_attempts")
    .select("problem_id, step_id")
    .eq("user_id", userId)
    .eq("correct", true)
    .limit(5000);
  if (error) throw new Error(error.message);
  return solvedFromAttempts((data ?? []) as AttemptRow[]);
}
