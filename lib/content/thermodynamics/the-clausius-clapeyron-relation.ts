// Thermodynamics · the-clausius-clapeyron-relation — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// The slope formula itself is `clausius-clapeyron-relation` (phase-changes-and-latent-heat.ts).
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "the-clausius-clapeyron-relation";

export const equations: readonly Equation[] = [
  {
    slug: "latent-heat-from-entropy-change",
    latex: "L = T\\,\\Delta S",
    relatedTopicSlugs: [TOPIC, "phase-changes-and-latent-heat"],
    kind: "derived",
    symbols: [
      { key: "L", tex: "L", unit: "J/mol" },
      { key: "T", tex: "T", unit: "K" },
      { key: "DS", tex: "\\Delta S", unit: "J/(mol·K)" },
    ],
    forms: [
      { solvesFor: "DS", tex: "\\Delta S = \\frac{L}{T}" },
      { solvesFor: "T", tex: "T = \\frac{L}{\\Delta S}" },
    ],
    relatedEquations: ["clausius-clapeyron-relation", "clausius-entropy-definition", "gibbs-free-energy-change", "latent-heat-fusion"],
    terms: ["latent-heat", "entropy", "phase-transition", "coexistence-curve"],
  },
  {
    slug: "vapour-pressure-curve",
    latex: "\\ln P = \\text{const} - \\frac{L}{RT}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "L", tex: "L", unit: "J/mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["boiling-point-at-pressure", "clausius-clapeyron-relation", "latent-heat-vaporisation", "arrhenius-equation"],
    terms: ["clausius-clapeyron-relation", "latent-heat-of-vaporisation", "coexistence-curve", "phase-diagram"],
  },
  {
    slug: "boiling-point-at-pressure",
    latex: "T_b = \\left(\\frac{1}{T_0} - \\frac{R}{L}\\ln\\frac{P}{P_0}\\right)^{-1}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "T_b", tex: "T_b", unit: "K" },
      { key: "T0", tex: "T_0", unit: "K" },
      R,
      { key: "L", tex: "L", unit: "J/mol" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "P0", tex: "P_0", unit: "Pa" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = P_0 \\exp\\!\\left[\\frac{L}{R}\\left(\\frac{1}{T_0} - \\frac{1}{T_b}\\right)\\right]" },
      { solvesFor: "L", tex: "L = \\frac{R\\ln(P/P_0)}{1/T_0 - 1/T_b}" },
    ],
    relatedEquations: ["vapour-pressure-curve", "clausius-clapeyron-relation", "latent-heat-vaporisation"],
    terms: ["clausius-clapeyron-relation", "latent-heat-of-vaporisation", "atmospheric-pressure", "phase-diagram"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
