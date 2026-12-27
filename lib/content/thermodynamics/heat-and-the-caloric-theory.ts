// Thermodynamics § 02 · heat-and-the-caloric-theory — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, EquationSymbol, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "heat-and-the-caloric-theory";
const DT: EquationSymbol = { key: "DT", tex: "\\Delta T", unit: "K" };
const C: EquationSymbol = { key: "c", tex: "c", unit: "J/(kg·K)" };

export const equations: readonly Equation[] = [
  {
    slug: "temperature-rise-from-work",
    latex: "\\Delta T = \\frac{W}{m\\,c}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [DT, { key: "W", tex: "W", unit: "J" }, { key: "m", tex: "m", unit: "kg" }, C],
    forms: [
      { solvesFor: "W", tex: "W = m\\,c\\,\\Delta T" },
      { solvesFor: "c", tex: "c = \\frac{W}{m\\,\\Delta T}" },
    ],
    relatedEquations: ["joule-paddle-wheel", "specific-heat-equation"],
    terms: ["mechanical-equivalent-of-heat", "heat", "specific-heat-capacity"],
  },
  {
    slug: "joule-paddle-wheel",
    latex: "\\Delta T = \\frac{m g h}{m_w\\, c}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      DT,
      { key: "m", tex: "m", unit: "kg" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "h", tex: "h", unit: "m" },
      { key: "m_w", tex: "m_w", unit: "kg" },
      C,
    ],
    forms: [
      { solvesFor: "h", tex: "h = \\frac{m_w\\, c\\,\\Delta T}{m g}" },
      { solvesFor: "c", tex: "c = \\frac{m g h}{m_w\\,\\Delta T}" },
    ],
    relatedEquations: ["temperature-rise-from-work", "specific-heat-equation"],
    terms: ["mechanical-equivalent-of-heat", "joule", "calorie"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
