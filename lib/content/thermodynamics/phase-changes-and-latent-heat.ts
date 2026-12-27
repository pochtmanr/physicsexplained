// Thermodynamics § 04 · phase-changes-and-latent-heat — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "phase-changes-and-latent-heat";

export const equations: readonly Equation[] = [
  {
    slug: "latent-heat-fusion",
    latex: "Q = m\\,L_f, \\qquad L_f^{\\text{water}} = 334\\ \\text{kJ/kg}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "Q", tex: "Q", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "L_f", tex: "L_f", unit: "J/kg" },
    ],
    forms: [
      { solvesFor: "m", tex: "m = \\frac{Q}{L_f}" },
      { solvesFor: "L_f", tex: "L_f = \\frac{Q}{m}" },
    ],
    relatedEquations: ["latent-heat-vaporisation", "specific-heat-equation", "clausius-clapeyron-relation"],
    terms: ["latent-heat-of-fusion", "latent-heat", "phase-transition"],
  },
  {
    slug: "latent-heat-vaporisation",
    latex: "Q = m\\,L_v, \\qquad L_v^{\\text{water}} = 2260\\ \\text{kJ/kg}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "Q", tex: "Q", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "L_v", tex: "L_v", unit: "J/kg" },
    ],
    forms: [
      { solvesFor: "m", tex: "m = \\frac{Q}{L_v}" },
      { solvesFor: "L_v", tex: "L_v = \\frac{Q}{m}" },
    ],
    relatedEquations: ["latent-heat-fusion", "specific-heat-equation", "clausius-clapeyron-relation"],
    terms: ["latent-heat-of-vaporisation", "latent-heat", "phase-transition"],
  },
  {
    slug: "clausius-clapeyron-relation",
    latex: "\\frac{dP}{dT} = \\frac{L}{T\\,\\Delta V}",
    relatedTopicSlugs: [TOPIC, "the-clausius-clapeyron-relation"],
    kind: "law",
    symbols: [
      { key: "dPdT", tex: "\\frac{dP}{dT}", unit: "Pa/K" },
      { key: "L", tex: "L", unit: "J/kg" },
      { key: "T", tex: "T", unit: "K" },
      { key: "DV", tex: "\\Delta V", unit: "m³/kg" },
    ],
    forms: [{ solvesFor: "L", tex: "L = T\\,\\Delta V\\,\\frac{dP}{dT}" }],
    relatedEquations: ["latent-heat-fusion", "latent-heat-vaporisation", "latent-heat-from-entropy-change", "boiling-point-at-pressure"],
    terms: ["phase-transition", "latent-heat"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
