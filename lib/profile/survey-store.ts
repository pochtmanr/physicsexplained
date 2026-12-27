import "server-only";
import { cookies } from "next/headers";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSsrClient } from "@/lib/supabase-server";
import { EMPTY_SURVEY, GOALS, HEARD_FROM, LEVELS, ROLES, type Survey } from "./survey";
import { BRANCH_SLUGS } from "./survey-branches";

/**
 * Reads and writes of public.user_profiles. Every query runs as the signed-in
 * reader through the cookie client, so row level security (migration 0031)
 * keeps each reader to their own row. The user id always comes from the
 * verified session.
 */

const COLUMNS = "role, level, field, branches, goals, exam, country, heard_from, welcomed_at";

/**
 * Set for a day when the flow could not be marked as seen (a failed write), so
 * the reader is not sent back to it on every page.
 */
export const WELCOME_LATER_COOKIE = "px_welcome_later";

type Db = Pick<SupabaseClient, "from" | "auth">;

interface Row {
  role: string | null;
  level: string | null;
  field: string | null;
  branches: string[] | null;
  goals: string[] | null;
  exam: string | null;
  country: string | null;
  heard_from: string | null;
  welcomed_at: string | null;
}

const pick = <T extends string>(list: readonly T[], value: string | null): T | null =>
  value !== null && (list as readonly string[]).includes(value) ? (value as T) : null;
const keep = <T extends string>(list: readonly T[], values: string[] | null): T[] =>
  (values ?? []).filter((v): v is T => (list as readonly string[]).includes(v));

function toSurvey(row: Row): Survey {
  return {
    role: pick(ROLES, row.role),
    level: pick(LEVELS, row.level),
    field: row.field,
    // A branch that has left the site is dropped on read.
    branches: keep(BRANCH_SLUGS, row.branches),
    goals: keep(GOALS, row.goals),
    exam: row.exam,
    country: row.country,
    heardFrom: pick(HEARD_FROM, row.heard_from),
  };
}

async function sessionUserId(db: Db): Promise<string | null> {
  const { data } = await db.auth.getUser();
  return data.user?.id ?? null;
}

/**
 * Whether to send this reader to the welcome flow. False when anything goes
 * wrong (no session, the table not there yet, a failed read): a reader must
 * never be stuck in front of a page that cannot load.
 */
export async function needsWelcome(db?: Db): Promise<boolean> {
  try {
    if ((await cookies()).get(WELCOME_LATER_COOKIE)) return false;
    const client = db ?? (await getSsrClient());
    const userId = await sessionUserId(client);
    if (!userId) return false;
    const { data, error } = await client
      .from("user_profiles")
      .select("welcomed_at")
      .eq("user_id", userId)
      .maybeSingle();
    if (error) {
      // 42P01: the table does not exist yet (migration 0031 not applied).
      if (error.code !== "42P01" && error.code !== "PGRST205") {
        console.error("[profile] welcome check failed", error.message);
      }
      return false;
    }
    return !data?.welcomed_at;
  } catch {
    return false;
  }
}

/**
 * The answers on one reader's row, through the given client (the cookie client
 * or the bearer client of an API route; row level security applies either
 * way). `userId` comes from the verified session. Throws on a database error,
 * so a caller can tell "no answers" from "could not read".
 */
export async function readProfile(
  db: Pick<SupabaseClient, "from">,
  userId: string,
): Promise<{ survey: Survey; welcomed: boolean }> {
  const { data, error } = await db.from("user_profiles").select(COLUMNS).eq("user_id", userId).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return { survey: EMPTY_SURVEY, welcomed: false };
  const row = data as Row;
  return { survey: toSurvey(row), welcomed: Boolean(row.welcomed_at) };
}

/**
 * Writes the given answers onto one reader's row, creating it if needed.
 * `welcomed` also marks the welcome flow as done. Returns false on failure.
 */
export async function writeProfile(
  db: Pick<SupabaseClient, "from">,
  userId: string,
  answers: Partial<Survey>,
  welcomed = false,
): Promise<boolean> {
  const row: Record<string, unknown> = { user_id: userId, updated_at: new Date().toISOString() };
  if ("role" in answers) row.role = answers.role;
  if ("level" in answers) row.level = answers.level;
  if ("field" in answers) row.field = answers.field;
  if ("branches" in answers) row.branches = answers.branches;
  if ("goals" in answers) row.goals = answers.goals;
  if ("exam" in answers) row.exam = answers.exam;
  if ("country" in answers) row.country = answers.country;
  if ("heardFrom" in answers) row.heard_from = answers.heardFrom;
  if (welcomed) row.welcomed_at = new Date().toISOString();

  const { error } = await db.from("user_profiles").upsert(row, { onConflict: "user_id" });
  if (error) {
    console.error("[profile] save failed", error.message);
    return false;
  }
  return true;
}

/** The reader's answers; the empty survey when there are none or the read fails. */
export async function loadSurvey(): Promise<{ survey: Survey; welcomed: boolean }> {
  try {
    const db = await getSsrClient();
    const userId = await sessionUserId(db);
    if (!userId) return { survey: EMPTY_SURVEY, welcomed: false };
    return await readProfile(db, userId);
  } catch {
    return { survey: EMPTY_SURVEY, welcomed: false };
  }
}

/**
 * Writes the given answers onto the signed-in reader's row (the cookie
 * session). `welcomed` also marks the welcome flow as done. Returns false on failure.
 */
export async function saveSurvey(answers: Partial<Survey>, welcomed = false): Promise<boolean> {
  const db = await getSsrClient();
  const userId = await sessionUserId(db);
  if (!userId) return false;
  return writeProfile(db, userId, answers, welcomed);
}
