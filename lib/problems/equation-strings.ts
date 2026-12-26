import { cache } from "react";
import { getServiceClient } from "@/lib/supabase-server";
import { defaultLocale } from "@/i18n/config";

export interface EquationStrings {
  name: string;
  whatItSolves: string;
  whenToUse: string;
  whenNotTo: string;
  commonMistakes: string;
  /** When the formula holds, in one or two sentences. */
  validity?: string;
  /** What each symbol means, by the key of `Equation.symbols`. */
  symbols?: Record<string, string>;
}

/** Cached per request/build pass: guides on one page often cite the same equation. */
export const getEquationStringsForLocale = cache(loadEquationStrings);

async function loadEquationStrings(slug: string, locale: string): Promise<EquationStrings | null> {
  // Local preview of unpublished equations: the files win, so that edited text
  // can be seen before it is published; see lib/problems/strings.ts.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_RUNTIME !== "edge" &&
    process.env.CONTENT_FROM_MDX === "1"
  ) {
    const { loadEquationStringsPreview } = await import("./strings-preview");
    const preview = await loadEquationStringsPreview(slug, locale);
    if (preview) return preview;
  }
  const db = getServiceClient();
  const { data } = await db.from("equation_strings")
    .select("name, what_it_solves, when_to_use, when_not_to, common_mistakes")
    .eq("slug", slug).eq("locale", locale).maybeSingle();
  if (!data) return null;
  return {
    name: data.name,
    whatItSolves: data.what_it_solves,
    whenToUse: data.when_to_use,
    whenNotTo: data.when_not_to,
    commonMistakes: data.common_mistakes,
  };
}

/**
 * The name and one-line summary of every equation written in a locale, by
 * slug, in one pass: for the equations index, which lists several hundred.
 * Asking for them one at a time is a database read per equation, all at once.
 */
export async function getEquationSummariesForLocale(
  locale: string,
  slugs: readonly string[],
): Promise<Map<string, { name: string; whatItSolves: string }>> {
  const out = new Map<string, { name: string; whatItSolves: string }>();
  const db = getServiceClient();
  // Read in pages: the API returns at most 1000 rows to a request.
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await db.from("equation_strings")
      .select("slug, name, what_it_solves")
      .eq("locale", locale)
      .order("slug")
      .range(from, from + PAGE - 1);
    if (error) {
      console.error("[equations] summaries:", error.message);
      break;
    }
    for (const row of data ?? []) out.set(row.slug, { name: row.name, whatItSolves: row.what_it_solves });
    if (!data || data.length < PAGE) break;
  }
  // Local preview of unpublished equations: the files win, as in loadEquationStrings.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_RUNTIME !== "edge" &&
    process.env.CONTENT_FROM_MDX === "1"
  ) {
    const { loadEquationStringsPreview } = await import("./strings-preview");
    // A few at a time: several hundred files opened at once can run out of handles.
    for (let i = 0; i < slugs.length; i += 50) {
      await Promise.all(
        slugs.slice(i, i + 50).map(async (slug) => {
          const preview = await loadEquationStringsPreview(slug, locale);
          if (preview) out.set(slug, { name: preview.name, whatItSolves: preview.whatItSolves });
        }),
      );
    }
  }
  return out;
}

/**
 * The parts of an equation's strings added by migration 0030. Asked for
 * separately: the page must still open where that migration is not applied,
 * and most callers need only the name.
 */
export async function getEquationDetails(
  slug: string,
  locale: string,
): Promise<Pick<EquationStrings, "validity" | "symbols">> {
  const strings = await getEquationStringsForLocale(slug, locale);
  if (strings?.symbols || strings?.validity) return { validity: strings.validity, symbols: strings.symbols };
  const { data, error } = await getServiceClient().from("equation_strings")
    .select("validity, symbols")
    .eq("slug", slug).eq("locale", locale).maybeSingle();
  if (error || !data) return {};
  return { validity: data.validity ?? undefined, symbols: data.symbols ?? undefined };
}

/** An equation's strings in the reader's language, or in English when it has not been translated. */
export async function getEquationStringsOrEnglish(
  slug: string,
  locale: string,
): Promise<{ strings: EquationStrings; inEnglish: boolean } | null> {
  const local = await getEquationStringsForLocale(slug, locale);
  if (local) return { strings: local, inEnglish: false };
  if (locale === defaultLocale) return null;
  const english = await getEquationStringsForLocale(slug, defaultLocale);
  return english ? { strings: english, inEnglish: true } : null;
}

export async function getProblemsForEquationFromDb(slug: string, locale: string) {
  const db = getServiceClient();
  const { data } = await db
    .from("problems")
    .select("id, primary_topic_slug, difficulty, problem_strings!inner(statement)")
    .contains("equation_slugs", [slug])
    .eq("problem_strings.locale", locale);
  return (data ?? []) as Array<{ id: string; primary_topic_slug: string; difficulty: string; problem_strings: { statement: string }[] }>;
}
