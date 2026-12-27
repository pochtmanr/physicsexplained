import { parse, type MathNode } from "mathjs";
import type { Locale } from "@/i18n/config";
import type { EquationCard } from "./equation-card";
import { richText, texHtml } from "./math-html";
import { resultNote } from "./result-notes";
import { formatNumber, type SolveResult } from "./solve";
import { widgetDir, widgetLabels } from "./widgets/labels";
import type { CalculationView } from "./widgets/views";

type Solved = Extract<SolveResult, { ok: true }>;

/** A unit after a number: nothing for a pure number or for words such as "depends on the problem". */
export const unitSuffix = (unit: string): string => (unit === "1" || /^[a-z]+( [a-z]+)+$/.test(unit) ? "" : ` ${unit}`);

/** 6.52e-05 → 6.52 \times 10^{-5}. */
export function numberTex(value: number): string {
  const [mantissa, exponent] = formatNumber(value).split("e");
  return exponent ? `${mantissa} \\times 10^{${Number(exponent)}}` : mantissa;
}

/** An angle in radians also in degrees, which is how it is usually given. */
export function valueText(value: number, unit: string): string {
  const text = `${formatNumber(value)}${unitSuffix(unit)}`;
  return unit === "rad" ? `${text} (${formatNumber(Number(((value * 180) / Math.PI).toPrecision(6)))}°)` : text;
}

/** A solver expression as LaTeX, each symbol written by `write`. */
function expressionTex(expression: string, write: (key: string) => string | undefined): string {
  return parse(expression)
    .toTex({
      parenthesis: "auto",
      handler: (node: MathNode) =>
        node.type === "SymbolNode" ? write((node as unknown as { name: string }).name) : undefined,
    })
    .replace(/\\cdot/g, "\\,");
}

const PRECISION: Record<Locale, string> = {
  en: "Calculated from the values as given and shown to six significant figures. The result is no more precise than the values put in.",
  he: "חושב מהערכים כפי שנמסרו ומוצג בשש ספרות משמעותיות. התוצאה אינה מדויקת יותר מהערכים שהוצבו.",
};
const APPROXIMATE: Record<Locale, string> = {
  en: "The equation is itself an approximation.",
  he: "המשוואה עצמה היא קירוב.",
};

export const precisionNote = (kind: string | null, locale: Locale): string =>
  kind === "approximation" ? `${PRECISION[locale]} ${APPROXIMATE[locale]}` : PRECISION[locale];

export function calculationView(result: Solved, card: EquationCard): CalculationView {
  const { locale } = card;
  const tex = new Map(card.symbols.map((s) => [s.key, s.latex]));
  const meaning = new Map(card.symbols.map((s) => [s.key, s.meaning]));
  const values = new Map(result.inputs.map((i) => [i.key, i.value]));
  const unit = unitSuffix(result.unit);
  const numbers = expressionTex(result.expression, (key) => {
    const value = values.get(key);
    if (value === undefined) return undefined;
    const text = numberTex(value);
    // Brackets keep a power or a product over a signed or scaled number readable.
    return value < 0 || text.includes("times") ? `\\left(${text}\\right)` : text;
  });
  return {
    type: "calculation",
    dir: widgetDir(locale),
    url: card.url,
    labels: widgetLabels(locale),
    name: card.name,
    formulaHtml: texHtml(card.latex, true),
    resultHtml: texHtml(`${result.tex} = ${numberTex(result.value)}${unit ? `\\ \\text{${unit.trim()}}` : ""}`),
    resultText: `${result.solvedFor} = ${formatNumber(result.value)}${unit}`,
    usedHtml:
      card.latex.replace(/\s/g, "").startsWith(result.tex.replace(/\s/g, "") + "=") && result.alternatives.length === 0
        ? null
        : texHtml(`${result.tex} = ${expressionTex(result.expression, (key) => tex.get(key))}`, true),
    substitutionHtml: texHtml(`${result.tex} = ${numbers}`, true),
    inputs: result.inputs.map((i) => ({
      html: texHtml(i.tex),
      meaning: richText(meaning.get(i.key) ?? ""),
      value: valueText(i.value, i.unit),
      standard: i.from === "default",
    })),
    alternatives: result.alternatives.map((a) => ({
      label: a.otherRoot ? widgetLabels(locale).otherRoot : (a.relationLabel ?? a.relation),
      value: `${result.solvedFor} = ${formatNumber(a.value)}${unit}`,
    })),
    validity: card.validity ? richText(card.validity) : null,
    note: resultNote(result.slug, { ...Object.fromEntries(values), [result.solvedFor]: result.value }, locale),
    precision: precisionNote(card.kind, locale),
  };
}
