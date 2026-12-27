// Thermodynamics · heat-engines-and-carnot — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "heat-engines-and-carnot";

export const equations: readonly Equation[] = [
  {
    slug: "heat-engine-work",
    latex: "W = Q_h - Q_c",
    relatedTopicSlugs: [TOPIC, "the-second-law", "refrigerators-and-heat-pumps"],
    kind: "law",
    symbols: [
      { key: "W", tex: "W", unit: "J" },
      { key: "Q_h", tex: "Q_h", unit: "J" },
      { key: "Q_c", tex: "Q_c", unit: "J" },
    ],
    forms: [
      { solvesFor: "Q_h", tex: "Q_h = Q_c + W" },
      { solvesFor: "Q_c", tex: "Q_c = Q_h - W" },
    ],
    relatedEquations: ["thermal-efficiency", "first-law-of-thermodynamics", "cop-refrigerator", "cop-heat-pump"],
    terms: ["heat-engine", "heat-reservoir", "first-law-of-thermodynamics", "refrigerator"],
  },
  {
    slug: "thermal-efficiency",
    latex: "\\eta = \\frac{W}{Q_h} = 1 - \\frac{Q_c}{Q_h}",
    relatedTopicSlugs: [TOPIC, "the-second-law"],
    kind: "definition",
    symbols: [
      { key: "eta", tex: "\\eta", unit: "1" },
      { key: "W", tex: "W", unit: "J" },
      { key: "Q_h", tex: "Q_h", unit: "J" },
      { key: "Q_c", tex: "Q_c", unit: "J" },
    ],
    forms: [
      { solvesFor: "W", tex: "W = \\eta\\,Q_h" },
      { solvesFor: "Q_h", tex: "Q_h = \\frac{W}{\\eta}" },
      { solvesFor: "Q_c", tex: "Q_c = (1 - \\eta)\\,Q_h" },
    ],
    relatedEquations: ["heat-engine-work", "carnot-efficiency", "cop-refrigerator"],
    terms: ["efficiency", "heat-engine", "kelvin-planck-statement"],
  },
  {
    slug: "carnot-heat-ratio",
    latex: "\\frac{Q_h}{Q_c} = \\frac{T_h}{T_c}",
    relatedTopicSlugs: [TOPIC, "refrigerators-and-heat-pumps"],
    kind: "derived",
    symbols: [
      { key: "Q_h", tex: "Q_h", unit: "J" },
      { key: "Q_c", tex: "Q_c", unit: "J" },
      { key: "T_h", tex: "T_h", unit: "K" },
      { key: "T_c", tex: "T_c", unit: "K" },
    ],
    forms: [
      { solvesFor: "Q_c", tex: "Q_c = Q_h\\,\\frac{T_c}{T_h}" },
      { solvesFor: "T_h", tex: "T_h = T_c\\,\\frac{Q_h}{Q_c}" },
      { solvesFor: "T_c", tex: "T_c = T_h\\,\\frac{Q_c}{Q_h}" },
    ],
    relatedEquations: ["carnot-efficiency", "isothermal-work-ideal-gas", "carnot-cop-refrigerator", "clausius-entropy-definition"],
    terms: ["carnot-cycle", "reversible-process", "kelvin-scale", "heat-reservoir"],
  },
  {
    slug: "carnot-efficiency",
    latex: "\\eta_{\\text{Carnot}} = 1 - \\frac{T_c}{T_h}",
    relatedTopicSlugs: [TOPIC, "the-second-law"],
    kind: "law",
    symbols: [
      { key: "eta", tex: "\\eta_{\\text{Carnot}}", unit: "1" },
      { key: "T_c", tex: "T_c", unit: "K" },
      { key: "T_h", tex: "T_h", unit: "K" },
    ],
    forms: [
      { solvesFor: "T_c", tex: "T_c = T_h\\,(1 - \\eta_{\\text{Carnot}})" },
      { solvesFor: "T_h", tex: "T_h = \\frac{T_c}{1 - \\eta_{\\text{Carnot}}}" },
    ],
    relatedEquations: ["thermal-efficiency", "carnot-heat-ratio", "carnot-cop-refrigerator", "carnot-cop-heat-pump"],
    terms: ["carnot-efficiency", "carnot-cycle", "reversible-process", "heat-engine"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
