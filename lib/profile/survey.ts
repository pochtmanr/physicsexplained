/**
 * The optional profile answers of the welcome flow and the account page.
 * Nothing heavy is imported here: the flow and the account page load this in
 * the browser, so the branch list is passed in by the caller. The same lists are check constraints in
 * supabase/migrations/0031_user_profiles.sql; change both together.
 */

export const ROLES = [
  "school_student",
  "university_student",
  "teacher",
  "researcher_engineer",
  "self_learner",
  "other",
] as const;
export const LEVELS = ["beginner", "intermediate", "advanced"] as const;
export const GOALS = ["exam_prep", "homework", "teaching", "curiosity"] as const;
export const HEARD_FROM = ["search", "assistant", "person", "social", "app_store", "other"] as const;

/** Suggestions under the free-text "what do you study or teach" field (message keys). */
export const FIELD_SUGGESTIONS = ["physics", "engineering", "mathematics", "computerScience", "medicine"] as const;

export const FIELD_MAX = 80;
export const EXAM_MAX = 60;

export type Role = (typeof ROLES)[number];
export type Level = (typeof LEVELS)[number];
export type Goal = (typeof GOALS)[number];
export type HeardFrom = (typeof HEARD_FROM)[number];

export interface Survey {
  role: Role | null;
  level: Level | null;
  field: string | null;
  branches: string[];
  goals: Goal[];
  exam: string | null;
  /** ISO 3166-1 alpha-2, upper case. */
  country: string | null;
  heardFrom: HeardFrom | null;
}

export const EMPTY_SURVEY: Survey = {
  role: null,
  level: null,
  field: null,
  branches: [],
  goals: [],
  exam: null,
  country: null,
  heardFrom: null,
};

function oneOf<T extends string>(list: readonly T[], value: unknown): T | null | undefined {
  if (value === null || value === "") return null;
  return typeof value === "string" && (list as readonly string[]).includes(value) ? (value as T) : undefined;
}

function text(value: unknown, max: number): string | null | undefined {
  if (value === null) return null;
  if (typeof value !== "string") return undefined;
  // Control characters have no place in a one-line answer.
  const clean = value.replace(/[\u0000-\u001f\u007f]/g, " ").trim();
  if (clean.length > max) return undefined;
  return clean === "" ? null : clean;
}

function subset<T extends string>(list: readonly T[], value: unknown): T[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const out: T[] = [];
  for (const item of value) {
    if (typeof item !== "string" || !(list as readonly string[]).includes(item)) return undefined;
    if (!out.includes(item as T)) out.push(item as T);
  }
  return out;
}

/**
 * Checks answers that came from a form. Only the keys present are returned, so
 * a step can save its own answers without touching the others. Returns null
 * when any present value is not one the form could have sent. `branchSlugs` is
 * the site's branches (lib/profile/survey-branches.ts on the server).
 */
export function parseSurvey(input: unknown, branchSlugs: readonly string[]): Partial<Survey> | null {
  if (typeof input !== "object" || input === null || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  const out: Partial<Survey> = {};

  const put = <K extends keyof Survey>(key: K, value: Survey[K] | undefined): boolean => {
    if (value === undefined) return false;
    out[key] = value;
    return true;
  };

  if ("role" in raw && !put("role", oneOf(ROLES, raw.role))) return null;
  if ("level" in raw && !put("level", oneOf(LEVELS, raw.level))) return null;
  if ("field" in raw && !put("field", text(raw.field, FIELD_MAX))) return null;
  if ("branches" in raw && !put("branches", subset(branchSlugs, raw.branches))) return null;
  if ("goals" in raw && !put("goals", subset(GOALS, raw.goals))) return null;
  if ("exam" in raw && !put("exam", text(raw.exam, EXAM_MAX))) return null;
  if ("heardFrom" in raw && !put("heardFrom", oneOf(HEARD_FROM, raw.heardFrom))) return null;
  if ("country" in raw) {
    const c = raw.country;
    if (c === null || c === "") out.country = null;
    else if (typeof c === "string" && /^[A-Z]{2}$/.test(c)) out.country = c;
    else return null;
  }
  // The exam is only asked of readers preparing for one.
  if (out.goals && !out.goals.includes("exam_prep")) out.exam = null;
  return out;
}

/** Whether the reader has answered anything at all. */
export function hasAnswers(survey: Survey): boolean {
  return Boolean(
    survey.role ||
      survey.level ||
      survey.field ||
      survey.branches.length ||
      survey.goals.length ||
      survey.exam ||
      survey.country ||
      survey.heardFrom,
  );
}

const WELCOME_PATH = /^\/(?:[a-z]{2}\/)?welcome(?:[/?#]|$)/;

/**
 * The welcome page for a reader who was heading to `next` (a path on this
 * site, already checked). The page is in the language of `next`; English has
 * no prefix. Null when `next` is the welcome page itself.
 */
export function welcomePath(next: string, locales: readonly string[], defaultLocale: string): string | null {
  if (WELCOME_PATH.test(next)) return null;
  const first = next.split(/[/?#]/)[1] ?? "";
  const locale = locales.includes(first) ? first : defaultLocale;
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return `${prefix}/welcome?next=${encodeURIComponent(next)}`;
}
