// Thermodynamics · refrigerators-and-heat-pumps — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// The energy balance Q_h = Q_c + W is `heat-engine-work` (heat-engines-and-carnot.ts).
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "refrigerators-and-heat-pumps";

export const equations: readonly Equation[] = [
  {
    slug: "cop-refrigerator",
    latex: "\\mathrm{COP}_{\\text{fridge}} = \\frac{Q_c}{W}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "COP", tex: "\\mathrm{COP}_{\\text{fridge}}", unit: "1" },
      { key: "Q_c", tex: "Q_c", unit: "J" },
      { key: "W", tex: "W", unit: "J" },
    ],
    forms: [
      { solvesFor: "Q_c", tex: "Q_c = \\mathrm{COP}_{\\text{fridge}}\\,W" },
      { solvesFor: "W", tex: "W = \\frac{Q_c}{\\mathrm{COP}_{\\text{fridge}}}" },
    ],
    relatedEquations: ["carnot-cop-refrigerator", "cop-heat-pump", "cop-pump-fridge-relation", "heat-engine-work"],
    terms: ["coefficient-of-performance", "refrigerator", "vapour-compression-cycle"],
  },
  {
    slug: "cop-heat-pump",
    latex: "\\mathrm{COP}_{\\text{pump}} = \\frac{Q_h}{W}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "COP", tex: "\\mathrm{COP}_{\\text{pump}}", unit: "1" },
      { key: "Q_h", tex: "Q_h", unit: "J" },
      { key: "W", tex: "W", unit: "J" },
    ],
    forms: [
      { solvesFor: "Q_h", tex: "Q_h = \\mathrm{COP}_{\\text{pump}}\\,W" },
      { solvesFor: "W", tex: "W = \\frac{Q_h}{\\mathrm{COP}_{\\text{pump}}}" },
    ],
    relatedEquations: ["carnot-cop-heat-pump", "cop-refrigerator", "cop-pump-fridge-relation", "heat-engine-work"],
    terms: ["coefficient-of-performance", "heat-pump"],
  },
  {
    slug: "carnot-cop-refrigerator",
    latex: "\\mathrm{COP}_{\\text{fridge}} \\le \\frac{T_c}{T_h - T_c}",
    relatedTopicSlugs: [TOPIC, "the-third-law", "the-approach-to-absolute-zero"],
    kind: "law",
    symbols: [
      { key: "COP_max", tex: "\\mathrm{COP}_{\\text{fridge}}^{\\max}", unit: "1" },
      { key: "T_c", tex: "T_c", unit: "K" },
      { key: "T_h", tex: "T_h", unit: "K" },
    ],
    forms: [
      { solvesFor: "COP_max", tex: "\\mathrm{COP}_{\\text{fridge}}^{\\max} = \\frac{T_c}{T_h - T_c}" },
      { solvesFor: "T_c", tex: "T_c = \\frac{\\mathrm{COP}_{\\text{fridge}}^{\\max}\\,T_h}{1 + \\mathrm{COP}_{\\text{fridge}}^{\\max}}" },
      { solvesFor: "T_h", tex: "T_h = T_c\\,\\frac{1 + \\mathrm{COP}_{\\text{fridge}}^{\\max}}{\\mathrm{COP}_{\\text{fridge}}^{\\max}}" },
    ],
    relatedEquations: ["cop-refrigerator", "carnot-cop-heat-pump", "carnot-heat-ratio", "carnot-efficiency"],
    terms: ["coefficient-of-performance", "reverse-carnot-cycle", "refrigerator", "third-law-of-thermodynamics"],
  },
  {
    slug: "carnot-cop-heat-pump",
    latex: "\\mathrm{COP}_{\\text{pump}} \\le \\frac{T_h}{T_h - T_c}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "COP_max", tex: "\\mathrm{COP}_{\\text{pump}}^{\\max}", unit: "1" },
      { key: "T_h", tex: "T_h", unit: "K" },
      { key: "T_c", tex: "T_c", unit: "K" },
    ],
    forms: [
      { solvesFor: "COP_max", tex: "\\mathrm{COP}_{\\text{pump}}^{\\max} = \\frac{T_h}{T_h - T_c}" },
      { solvesFor: "T_c", tex: "T_c = T_h\\left(1 - \\frac{1}{\\mathrm{COP}_{\\text{pump}}^{\\max}}\\right)" },
      { solvesFor: "T_h", tex: "T_h = \\frac{\\mathrm{COP}_{\\text{pump}}^{\\max}\\,T_c}{\\mathrm{COP}_{\\text{pump}}^{\\max} - 1}" },
    ],
    relatedEquations: ["cop-heat-pump", "carnot-cop-refrigerator", "carnot-heat-ratio", "carnot-efficiency"],
    terms: ["coefficient-of-performance", "reverse-carnot-cycle", "heat-pump"],
  },
  {
    slug: "cop-pump-fridge-relation",
    latex: "\\mathrm{COP}_{\\text{pump}} = \\mathrm{COP}_{\\text{fridge}} + 1",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "COP_pump", tex: "\\mathrm{COP}_{\\text{pump}}", unit: "1" },
      { key: "COP_fridge", tex: "\\mathrm{COP}_{\\text{fridge}}", unit: "1" },
    ],
    forms: [{ solvesFor: "COP_fridge", tex: "\\mathrm{COP}_{\\text{fridge}} = \\mathrm{COP}_{\\text{pump}} - 1" }],
    relatedEquations: ["cop-refrigerator", "cop-heat-pump", "heat-engine-work"],
    terms: ["coefficient-of-performance", "heat-pump", "refrigerator"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
