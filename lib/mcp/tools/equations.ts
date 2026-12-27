import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { equationByFormula, looksLikeFormula } from "../formula-lookup";
import { registerAppTool } from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import { defaultLocale, type Locale } from "@/i18n/config";
import { pathParts, searchCatalog } from "../catalog";
import { calculationView, precisionNote, unitSuffix, valueText } from "../calculation";
import { equationMarkdown, equationView, loadEquationCard, type EquationCard } from "../equation-card";
import { FORMULA_ID_PREFIX, formulaCard, getFormula, searchFormulas } from "../formulas";
import { formatNumber, getEquation, solveEquation } from "../solve";
import { localeArg, problem, READ_ONLY, widgetResult, widgetToolMeta } from "./shared";

/** The slug an argument names: a slug, a page address, or words to search the index with. */
export function resolveEquationSlug(input: string): string | null {
  const last = pathParts(input).at(-1) ?? "";
  if (getEquation(last)) return last;
  // Only the index can be evaluated: formulas of articles are passed over.
  const hit = searchCatalog(input, "equation", 8).find((h) => !h.id.startsWith(FORMULA_ID_PREFIX));
  return hit?.id.split("/").at(-1) ?? null;
}

/**
 * The card an argument names. An index equation by slug comes first, then a
 * formula of an article by id, then whichever of the two a search for the
 * words ranks higher.
 */
async function resolveCard(input: string, locale: Locale): Promise<EquationCard | null> {
  const parts = pathParts(input);
  const last = parts.at(-1) ?? "";
  if (getEquation(last) && parts.length <= 2) return loadEquationCard(last, locale);
  const byId = getFormula(parts.join("/"));
  if (byId) return formulaCard(byId, locale);
  const named = equationByFormula(input);
  if (named) return loadEquationCard(named, locale);
  // An id that names nothing, or a formula the index does not state: a search
  // would answer with some other equation as if it were this one.
  if (looksLikeFormula(input) || input.trim().startsWith(FORMULA_ID_PREFIX)) return null;
  const hit = searchCatalog(input, "equation", 1)[0];
  if (!hit) return null;
  const formula = hit.id.startsWith(FORMULA_ID_PREFIX) ? getFormula(hit.id) : undefined;
  return formula ? formulaCard(formula, locale) : loadEquationCard(hit.id.split("/").at(-1) ?? "", locale);
}

const SOLVED = {
  en: { from: "From", rearranged: "Rearranged from the relation", with: "With", standard: "standard value", otherRoot: "The other root of the same relation", other: "Another relation of this equation", note: "Note", holds: "Holds when", source: "Source" },
  he: { from: "מתוך", rearranged: "לאחר בידוד מהקשר", with: "הערכים שהוצבו", standard: "ערך תקני", otherRoot: "השורש השני של אותו קשר", other: "קשר אחר של אותה משוואה", note: "שימו לב", holds: "נכון כאשר", source: "מקור" },
} as const satisfies Record<Locale, Record<string, string>>;

const NO_EQUATION = (name: string) => {
  const near = searchCatalog(name, "equation", 5).map((h) =>
    h.id.startsWith(FORMULA_ID_PREFIX) ? h.id : h.id.split("/").at(-1),
  );
  return `No equation "${name}" in the index.${near.length ? ` Closest: ${near.join(", ")}.` : " Use search with kind \"equation\" to find one."}`;
};

export function registerEquationTools(server: McpServer): void {
  registerAppTool(
    server,
    "show_equation",
    {
      title: "Show an equation",
      description:
        "One equation from Physics.explained, shown as a card. For an equation of the index: the formula, what each symbol means with its SI unit, the rearranged forms, when it holds, when to use it and common mistakes, with links to the article that derives it. For a numbered equation of a topic article or a formula of a dictionary article: the formula, the article's words about it and the page it is on. Use it when a formula is asked for or needed in an answer. `equation` is an id from search with kind \"equation\" (e.g. \"projectile-range\", \"formulas/relativity/time-dilation/EQ.02\", \"formulas/dictionary/entropy/1\") or the formula's name.",
      inputSchema: {
        equation: z
          .string()
          .min(1)
          .max(200)
          .describe("Id or name, e.g. \"coulombs-law\", \"formulas/quantum/the-bohr-atom/EQ.01\" or \"time dilation\"."),
        locale: localeArg,
      },
      outputSchema: {
        slug: z.string(),
        name: z.string(),
        latex: z.string(),
        kind: z.string().nullable(),
        symbols: z.array(
          z.object({
            key: z.string(),
            latex: z.string(),
            unit: z.string(),
            value: z.string().nullable(),
            meaning: z.string(),
          }),
        ),
        forms: z.array(z.object({ solvesFor: z.string(), latex: z.string() })),
        canSolveFor: z.array(z.string()),
        url: z.string(),
      },
      annotations: READ_ONLY,
      _meta: widgetToolMeta("Looking up the equation", "Equation ready"),
    },
    async ({ equation, locale }) => {
      const lang = locale ?? defaultLocale;
      const card = await resolveCard(equation, lang);
      if (!card) return problem(NO_EQUATION(equation));
      return widgetResult(
        equationMarkdown(card),
        {
          slug: card.slug,
          name: card.name,
          latex: card.latex,
          kind: card.kind,
          symbols: card.symbols,
          forms: card.forms,
          canSolveFor: card.canSolveFor,
          url: card.url,
        },
        equationView(card),
      );
    },
  );

  registerAppTool(
    server,
    "solve_equation",
    {
      title: "Evaluate an equation",
      description:
        "Evaluate an indexed equation for given numbers, shown as a card: the result with its unit, the equation and the rearrangement used, the values put in, and when the equation holds. Values are in the units the equation's symbols declare: SI, with angles in radians, except for the few symbols whose unit says otherwise (degrees, °C, °F, hours); constants such as g, c and ε₀ are filled in when left out. `equation` is a slug; `solve_for` is one of the symbol keys show_equation lists under canSolveFor (the formula's own subject when left out). Where an equation states several relations (a chain such as F = QE/2 = ε₀E²A/2, or a set such as the kinematic equations), `solve_for` is required and one relation is used: the first whose other symbols are all given. The result states that relation, and what any other relation gives from the same values (the second root of a quadratic, for one). Relations are not combined: a value that needs two of them takes two calls. Not every equation can be evaluated: vector statements, integrals and inequalities cannot.",
      inputSchema: {
        equation: z.string().min(1).max(200).describe("Slug, e.g. \"projectile-range\"."),
        solve_for: z.string().max(40).optional().describe("Symbol key to find, e.g. \"v0\"."),
        values: z
          .record(z.string(), z.number())
          .describe("Known values by symbol key, in SI units, e.g. {\"v0\": 20, \"theta\": 0.7854}."),
        locale: localeArg,
      },
      outputSchema: {
        slug: z.string(),
        solvedFor: z.string(),
        latex: z.string(),
        value: z.number(),
        formatted: z.string(),
        unit: z.string(),
        expression: z.string(),
        relation: z.string().describe("The relation used, as the entry states it, e.g. \"U = q*V\"."),
        relationLabel: z.string().nullable().describe("Its name, where the equation states several relations."),
        alternatives: z
          .array(
            z.object({
              relation: z.string(),
              relationLabel: z.string().nullable(),
              expression: z.string(),
              value: z.number(),
              formatted: z.string(),
            }),
          )
          .describe("What the equation's other relations give for the same unknown from the same values."),
        inputs: z.array(
          z.object({ key: z.string(), value: z.number(), unit: z.string(), from: z.enum(["given", "default"]) }),
        ),
        validity: z.string().nullable().describe("When the equation holds."),
        url: z.string(),
      },
      annotations: READ_ONLY,
      _meta: widgetToolMeta("Calculating", "Result ready"),
    },
    async ({ equation, solve_for, values, locale }) => {
      const lang = locale ?? defaultLocale;
      if (getFormula(pathParts(equation).join("/"))) {
        return problem(
          "That is a formula of an article: it has no symbol table to evaluate with. Use an equation of the index (search with kind \"equation\" lists them without \"formulas/\" in front), or calculate from the formula directly.",
        );
      }
      const slug = resolveEquationSlug(equation);
      if (!slug) return problem(NO_EQUATION(equation));
      const result = solveEquation(slug, solve_for, values);
      if (!result.ok) return problem(result.reason);
      const unit = unitSuffix(result.unit);
      const formatted = `${formatNumber(result.value)}${unit}`;
      const card = (await loadEquationCard(slug, lang))!;
      const url = card.url;
      const used = result.inputs
        .map((i) => `${i.key} = ${valueText(i.value, i.unit)}${i.from === "default" ? ` (${SOLVED[card.locale].standard})` : ""}`)
        .join(", ");
      const named = (label: string | undefined) => (label ? ` (${label})` : "");
      const evaluated = `${result.solvedFor} = ${result.expression}`;
      const alternatives = result.alternatives.map((a) => ({
        relation: a.relation,
        relationLabel: a.relationLabel ?? null,
        expression: a.expression,
        value: a.value,
        formatted: `${formatNumber(a.value)}${unit}`,
      }));
      const textLang = card.locale;
      const w = SOLVED[textLang];
      const view = calculationView(result, card);
      return widgetResult(
        [
          `${result.solvedFor} = ${formatted}`,
          `${w.from} ${card.name}${named(result.relationLabel)}: ${evaluated}`,
          // The relation is the line above unless a rearrangement of it was evaluated.
          ...(result.relation !== evaluated ? [`${w.rearranged} ${result.relation}`] : []),
          `${w.with}: ${used}.`,
          ...result.alternatives.map((a, i) =>
            a.otherRoot
              ? `${w.otherRoot}: ${result.solvedFor} = ${alternatives[i].formatted}.`
              : `${w.other}${named(a.relationLabel)}, ${a.relation}: ${result.solvedFor} = ${alternatives[i].formatted}.`,
          ),
          ...(view.note ? [`${w.note}: ${view.note}`] : []),
          ...(card.validity ? [`${w.holds}: ${card.validity}`] : []),
          precisionNote(card.kind, textLang),
          `${w.source}: ${url}`,
        ].join("\n"),
        {
          slug,
          solvedFor: result.solvedFor,
          latex: result.tex,
          value: result.value,
          formatted,
          unit: result.unit,
          expression: result.expression,
          relation: result.relation,
          relationLabel: result.relationLabel ?? null,
          alternatives,
          inputs: result.inputs.map(({ key, value, unit: u, from }) => ({ key, value, unit: u, from })),
          validity: card.validity,
          url,
        },
        view,
      );
    },
  );
}
