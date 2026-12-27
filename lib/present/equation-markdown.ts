import "server-only";
import { defaultLocale } from "@/i18n/config";
import { getContentEntriesByKind } from "@/lib/content/fetch";
import { EQUATIONS, getEquation } from "@/lib/content/equations";
import { topicPathBySlug } from "@/lib/content/branches";
import { getEquationDetails, getEquationStringsForLocale } from "@/lib/problems/equation-strings";
import { getServiceClient } from "@/lib/supabase-server";
import { isPublished } from "@/lib/seo/published";
import { SITE } from "@/lib/seo/config";

/**
 * Plain-Markdown versions of the reference pages, for AI assistants: one
 * equation, and the lists of all equations, dictionary terms and physicists.
 * English only, like the equation pages themselves. Formulas are LaTeX.
 */

/** `/equations/<slug>.md`, or null when there is no such equation. */
export async function equationMarkdown(slug: string): Promise<string | null> {
  const eq = getEquation(slug);
  if (!eq) return null;
  const strings = await getEquationStringsForLocale(slug, defaultLocale);
  if (!strings) return null;
  const details = await getEquationDetails(slug, defaultLocale);

  const parts = [`# ${strings.name}`, strings.whatItSolves, `$$${eq.latex}$$`];

  const symbols = (eq.symbols ?? []).filter((s) => details.symbols?.[s.key]);
  if (symbols.length > 0) {
    parts.push(
      [
        "## Symbols",
        "",
        ...symbols.map((s) => {
          const unit = s.unit && s.unit !== "1" ? ` (${s.unit})` : "";
          const value = s.value ? `, value $${s.value}$` : "";
          return `- $${s.tex}$${unit}: ${details.symbols![s.key]}${value}`;
        }),
      ].join("\n"),
    );
  }
  if (eq.forms && eq.forms.length > 0) {
    parts.push(["## Rearranged", "", ...eq.forms.map((f) => `- $${f.tex}$`)].join("\n"));
  }
  if (details.validity) parts.push(`## When it holds\n\n${details.validity}`);
  parts.push(`## When to use it\n\n${strings.whenToUse}`);
  parts.push(`## When not to use it\n\n${strings.whenNotTo}`);
  parts.push(`## Common mistakes\n\n${strings.commonMistakes}`);

  const topics = eq.relatedTopicSlugs
    .map((t) => ({ slug: t, path: topicPathBySlug(t) }))
    .filter((t): t is { slug: string; path: string } => Boolean(t.path));
  if (topics.length > 0) {
    parts.push(
      [
        "## Lessons that use it",
        "",
        ...topics.map((t) => `- [${t.slug.replace(/-/g, " ")}](${SITE.buildUrl(t.path)})`),
      ].join("\n"),
    );
  }
  const related = (eq.relatedEquations ?? []).filter((s) => getEquation(s));
  if (related.length > 0) {
    parts.push(
      [
        "## Related equations",
        "",
        ...related.map((s) => `- [${s.replace(/-/g, " ")}](${SITE.buildUrl(`/equations/${s}`)})`),
      ].join("\n"),
    );
  }

  parts.push(`---\n\nSource: ${SITE.buildUrl(`/equations/${slug}`)}`);
  return parts.join("\n\n") + "\n";
}

/** The English name of every equation that has a page, in the site's order. */
export async function equationNames(): Promise<{ slug: string; name: string; latex: string }[]> {
  const { data } = await getServiceClient()
    .from("equation_strings")
    .select("slug, name")
    .eq("locale", defaultLocale);
  const names = new Map((data ?? []).map((r) => [r.slug as string, r.name as string]));
  return EQUATIONS.filter((e) => names.has(e.slug)).map((e) => ({
    slug: e.slug,
    name: names.get(e.slug)!,
    latex: e.latex,
  }));
}

/** `/equations.md`: every equation with its formula and a link. */
export async function equationsIndexMarkdown(): Promise<string> {
  const rows = await equationNames();
  return [
    `# Physics equations — ${SITE.name}`,
    `Every equation on ${SITE.baseUrl}, with its formula in LaTeX. Each has a page saying what it solves, when to use it and the common mistakes; append \`.md\` to a link for plain Markdown.`,
    rows.map((r) => `- [${r.name}](${SITE.buildUrl(`/equations/${r.slug}`)}): $${r.latex}$`).join("\n"),
    `---\n\nSource: ${SITE.buildUrl("/equations")}`,
  ].join("\n\n") + "\n";
}

/** `/dictionary.md`: every dictionary term with its one-line definition and a link. */
export async function dictionaryIndexMarkdown(): Promise<string> {
  const entries = (await getContentEntriesByKind("glossary", defaultLocale))
    .filter((e) => isPublished("glossary", e.slug))
    .sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }));
  return [
    `# Physics dictionary — ${SITE.name}`,
    `Every term in the dictionary on ${SITE.baseUrl}, with its one-line definition. Append \`.md\` to a link for the full entry as plain Markdown.`,
    entries
      .map((e) => `- [${e.title}](${SITE.buildUrl(`/dictionary/${e.slug}`)})${e.subtitle ? `: ${e.subtitle}` : ""}`)
      .join("\n"),
    `---\n\nSource: ${SITE.buildUrl("/dictionary")}`,
  ].join("\n\n") + "\n";
}

/** `/physicists.md`: every biography, by name, with its one-line summary and a link. */
export async function physicistsIndexMarkdown(): Promise<string> {
  const entries = (await getContentEntriesByKind("physicist", defaultLocale))
    .filter((e) => isPublished("physicist", e.slug))
    .sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }));
  return [
    `# Physicists — ${SITE.name}`,
    `Every biography on ${SITE.baseUrl}. Append \`.md\` to a link for the full biography as plain Markdown.`,
    entries
      .map((e) => `- [${e.title}](${SITE.buildUrl(`/physicists/${e.slug}`)})${e.subtitle ? `: ${e.subtitle}` : ""}`)
      .join("\n"),
    `---\n\nSource: ${SITE.buildUrl("/physicists")}`,
  ].join("\n\n") + "\n";
}
