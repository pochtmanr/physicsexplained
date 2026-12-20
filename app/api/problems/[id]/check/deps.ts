// app/api/problems/[id]/check/deps.ts
//
// Dependency-injection seam for the check route, kept in a sibling module
// because Next.js route files may only export the route handler + a small
// allowlist of config fields (runtime, dynamic, etc.). Test code resets
// these deps via _resetCheckRouteDeps.
import { diagnoseStep } from "@/lib/problems/diagnoser";
import { usedToday } from "@/lib/problems/daily-quota";
import { getProblem } from "@/lib/content/problems";
import { getRequestClient, getServiceClient } from "@/lib/supabase-server";
import { getProblemStringsOrEnglish } from "@/lib/problems/strings";
import type { Problem, StepAnswerKind } from "@/lib/content/types";
import type { ProblemStrings } from "@/lib/problems/strings";

export type { ProblemStrings };

export type AttemptOutcome = "correct" | "wrong" | "revealed";
export type SelfRating = "yes" | "partly" | "no";

export interface AttemptRow {
  userId: string;
  problemId: string;
  stepId: string;
  studentExpr: string;
  correct: boolean;
  answerKind?: StepAnswerKind;
  outcome?: AttemptOutcome;
}

export interface CheckRouteDeps {
  getProblem: (id: string) => Problem | undefined;
  getProblemStrings: (problemId: string, locale: string) => Promise<ProblemStrings | null>;
  /** The caller: the app's bearer token, else the site's session cookie. */
  getUser: (req: Request) => Promise<{ id: string } | null>;
  getQuota: (userId: string) => Promise<{ plan: string; diagnosesUsedToday: number }>;
  bumpDiagnosesQuota: (userId: string) => Promise<void>;
  insertAttempt: (row: AttemptRow) => Promise<{ id: string }>;
  /** Record what the learner said after a reveal. Only touches their own attempt. */
  rateAttempt: (row: { userId: string; attemptId: string; selfRating: SelfRating }) => Promise<void>;
  diagnoseStep: typeof diagnoseStep;
  insertDiagnosis: (row: { attemptId: string; cacheKey: string; cacheHit: boolean }) => Promise<void>;
}

export function makeDefaultDeps(): CheckRouteDeps {
  return {
    getProblem,
    // The problem page shows English where a problem is not translated, so the check does too.
    getProblemStrings: async (id, locale) => (await getProblemStringsOrEnglish(id, locale))?.strings ?? null,
    getUser: async (req) => {
      const { user } = await getRequestClient(req);
      return user ? { id: user.id } : null;
    },
    getQuota: async (userId) => {
      const db = getServiceClient();
      const { data } = await db.from("user_billing")
        .select("plan, problem_diagnoses_used_today, problem_usage_day")
        .eq("user_id", userId).maybeSingle();
      return {
        plan: data?.plan ?? "free",
        diagnosesUsedToday: usedToday(data?.problem_diagnoses_used_today, data?.problem_usage_day),
      };
    },
    bumpDiagnosesQuota: async (userId) => {
      const db = getServiceClient();
      await db.rpc("increment_problem_diagnoses_used_today", { p_user_id: userId });
    },
    insertAttempt: async (row) => {
      const db = getServiceClient();
      const { data, error } = await db.from("problem_attempts").insert({
        user_id: row.userId, problem_id: row.problemId, step_id: row.stepId,
        student_expr: row.studentExpr, correct: row.correct,
        answer_kind: row.answerKind ?? "numeric",
        outcome: row.outcome ?? (row.correct ? "correct" : "wrong"),
      }).select("id").single();
      if (error) throw error;
      return { id: data.id };
    },
    rateAttempt: async (row) => {
      const db = getServiceClient();
      const { error } = await db.from("problem_attempts")
        .update({ self_rating: row.selfRating })
        .eq("id", row.attemptId).eq("user_id", row.userId).eq("outcome", "revealed");
      if (error) throw error;
    },
    diagnoseStep,
    insertDiagnosis: async (row) => {
      const db = getServiceClient();
      await db.from("problem_diagnoses").insert({
        attempt_id: row.attemptId, cache_key: row.cacheKey, cache_hit: row.cacheHit,
      });
    },
  };
}

let deps: CheckRouteDeps = makeDefaultDeps();

export function getCheckRouteDeps(): CheckRouteDeps {
  return deps;
}

export function _resetCheckRouteDeps(d: Partial<CheckRouteDeps> = {}) {
  deps = { ...makeDefaultDeps(), ...d };
}
