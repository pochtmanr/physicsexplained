"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { saveSurvey, WELCOME_LATER_COOKIE } from "@/lib/profile/survey-store";
import { EMPTY_SURVEY, parseSurvey } from "@/lib/profile/survey";
import { BRANCH_SLUGS } from "@/lib/profile/survey-branches";

type Result = { ok: true } | { ok: false; error: "BAD_REQUEST" | "DB_ERR" };

/** Saves some of the reader's profile answers (one step of the welcome flow, or the account page's form). */
export async function saveSurveyAnswers(input: unknown): Promise<Result> {
  const answers = parseSurvey(input, BRANCH_SLUGS);
  if (!answers) return { ok: false, error: "BAD_REQUEST" };
  if (!(await saveSurvey(answers))) return { ok: false, error: "DB_ERR" };
  revalidatePath("/[locale]/(app)/dashboard/account", "page");
  return { ok: true };
}

/**
 * Ends the welcome flow: saves the last answers, if any, and marks the flow as
 * seen. Called on Finish and on every Skip-all, so the flow is shown once.
 */
export async function finishWelcome(input?: unknown): Promise<Result> {
  const answers = input === undefined ? {} : parseSurvey(input, BRANCH_SLUGS);
  if (!answers) return { ok: false, error: "BAD_REQUEST" };
  if (!(await saveSurvey(answers, true))) {
    // The flow could not be marked as seen. Do not send the reader back to it today.
    (await cookies()).set(WELCOME_LATER_COOKIE, "1", { maxAge: 86_400, path: "/", sameSite: "lax", httpOnly: true });
    return { ok: false, error: "DB_ERR" };
  }
  return { ok: true };
}

/** Removes every answer. The welcome flow stays marked as seen. */
export async function clearSurveyAnswers(): Promise<Result> {
  if (!(await saveSurvey({ ...EMPTY_SURVEY }))) return { ok: false, error: "DB_ERR" };
  revalidatePath("/[locale]/(app)/dashboard/account", "page");
  return { ok: true };
}
