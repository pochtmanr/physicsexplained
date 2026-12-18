import { cache } from "react";
import { getServiceClient } from "@/lib/supabase-server";
import { defaultLocale } from "@/i18n/config";

export interface EquationStrings {
  name: string;
  whatItSolves: string;
  whenToUse: string;
  whenNotTo: string;
  commonMistakes: string;
}

/** Cached per request/build pass: guides on one page often cite the same equation. */
export const getEquationStringsForLocale = cache(loadEquationStrings);

async function loadEquationStrings(slug: string, locale: string): Promise<EquationStrings | null> {
  const db = getServiceClient();
  const { data } = await db.from("equation_strings")
    .select("name, what_it_solves, when_to_use, when_not_to, common_mistakes")
    .eq("slug", slug).eq("locale", locale).maybeSingle();
  if (!data) {
    // Local preview of unpublished equations; see lib/problems/strings.ts.
    if (
      process.env.NODE_ENV === "development" &&
      process.env.NEXT_RUNTIME !== "edge" &&
      process.env.CONTENT_FROM_MDX === "1"
    ) {
      const { loadEquationStringsPreview } = await import("./strings-preview");
      return loadEquationStringsPreview(slug, locale);
    }
    return null;
  }
  return {
    name: data.name,
    whatItSolves: data.what_it_solves,
    whenToUse: data.when_to_use,
    whenNotTo: data.when_not_to,
    commonMistakes: data.common_mistakes,
  };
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
