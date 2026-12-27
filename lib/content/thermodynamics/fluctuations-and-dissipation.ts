// Thermodynamics · fluctuations-and-dissipation — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "fluctuations-and-dissipation";

export const equations: readonly Equation[] = [
  {
    slug: "energy-fluctuation-heat-capacity",
    latex: "\\langle (\\Delta E)^2 \\rangle = k_B T^2 C_v",
    relatedTopicSlugs: [TOPIC, "the-partition-function"],
    kind: "derived",
    symbols: [
      { key: "varE", tex: "\\langle (\\Delta E)^2 \\rangle", unit: "J²" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "C_v", tex: "C_v", unit: "J/K" },
    ],
    forms: [
      { solvesFor: "C_v", tex: "C_v = \\frac{\\langle (\\Delta E)^2 \\rangle}{k_B T^2}" },
      { solvesFor: "T", tex: "T = \\sqrt{\\frac{\\langle (\\Delta E)^2 \\rangle}{k_B C_v}}" },
    ],
    relatedEquations: ["relative-energy-fluctuation", "boltzmann-distribution", "johnson-nyquist-noise"],
    terms: ["fluctuation", "canonical-ensemble", "fluctuation-dissipation-theorem"],
  },
  {
    slug: "relative-energy-fluctuation",
    latex: "\\frac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\frac{2}{3N}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "ratio", tex: "\\frac{\\sigma_E}{\\langle E\\rangle}", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [{ solvesFor: "N", tex: "N = \\frac{2}{3}\\left(\\frac{\\langle E\\rangle}{\\sigma_E}\\right)^{2}" }],
    relatedEquations: ["energy-fluctuation-heat-capacity", "relative-fluctuation-of-a-count", "equipartition-energy"],
    terms: ["fluctuation", "canonical-ensemble"],
  },
  {
    slug: "johnson-nyquist-noise",
    latex: "\\langle V^2 \\rangle = 4 k_B T R\\,\\Delta f",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "V2", tex: "\\langle V^2 \\rangle", unit: "V²" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "R", tex: "R", unit: "Ω" },
      { key: "Df", tex: "\\Delta f", unit: "Hz" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{\\langle V^2 \\rangle}{4 k_B R\\,\\Delta f}" },
      { solvesFor: "R", tex: "R = \\frac{\\langle V^2 \\rangle}{4 k_B T\\,\\Delta f}" },
      { solvesFor: "Df", tex: "\\Delta f = \\frac{\\langle V^2 \\rangle}{4 k_B T R}" },
    ],
    relatedEquations: ["einstein-mobility-relation", "energy-fluctuation-heat-capacity"],
    terms: ["johnson-noise", "fluctuation-dissipation-theorem", "resistance"],
  },
  {
    slug: "einstein-mobility-relation",
    latex: "D = \\mu\\,k_B T",
    relatedTopicSlugs: [TOPIC, "brownian-motion"],
    kind: "law",
    symbols: [
      { key: "D", tex: "D", unit: "m²/s" },
      { key: "mu", tex: "\\mu", unit: "m/(N·s)" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "mu", tex: "\\mu = \\frac{D}{k_B T}" },
      { solvesFor: "T", tex: "T = \\frac{D}{\\mu\\,k_B}" },
    ],
    relatedEquations: ["stokes-einstein-relation", "brownian-mean-square-displacement", "johnson-nyquist-noise"],
    terms: ["einstein-relation", "fluctuation-dissipation-theorem", "diffusion"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
