// lib/problems/strings.ts — server-only loader for localized problem strings.
import { getServiceClient } from "@/lib/supabase-server";
import { defaultLocale } from "@/i18n/config";

import type { ChoiceId } from "@/lib/content/types";

export interface StepChoice {
  id: ChoiceId;
  text: string;
  /** Shown when this wrong option is picked. */
  why?: string;
}

export interface StepStrings {
  prompt: string;
  hint?: string;
  commonMistakes?: readonly string[];
  /** Options of a multiple-choice step, in display order. */
  choices?: readonly StepChoice[];
}

export interface ProblemStrings {
  statement: string;
  steps: Record<string, StepStrings>;
  walkthrough?: string;
}

export async function getProblemStringsForLocale(problemId: string, locale: string): Promise<ProblemStrings | null> {
  const db = getServiceClient();
  const { data } = await db.from("problem_strings")
    .select("statement, steps_json, walkthrough")
    .eq("problem_id", problemId).eq("locale", locale).maybeSingle();
  if (!data) {
    // Local preview of unpublished problems, as lib/content/fetch.ts does for
    // articles. The conditions stay written out so the bundler drops the import.
    if (
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_RUNTIME !== "edge" &&
      process.env.CONTENT_FROM_MDX === "1"
    ) {
      const { loadProblemStringsPreview } = await import("./strings-preview");
      return loadProblemStringsPreview(problemId, locale);
    }
    return null;
  }
  return {
    statement: data.statement,
    steps: (data.steps_json ?? {}) as ProblemStrings["steps"],
    walkthrough: data.walkthrough ?? undefined,
  };
}

/**
 * A problem's strings in the reader's language, or in English when it has not
 * been translated. `inEnglish` says the fallback was used.
 */
export async function getProblemStringsOrEnglish(
  problemId: string,
  locale: string,
): Promise<{ strings: ProblemStrings; inEnglish: boolean } | null> {
  const local = await getProblemStringsForLocale(problemId, locale);
  if (local) return { strings: local, inEnglish: false };
  if (locale === defaultLocale) return null;
  const english = await getProblemStringsForLocale(problemId, defaultLocale);
  return english ? { strings: english, inEnglish: true } : null;
}
