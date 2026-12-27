// Thermodynamics · critical-phenomena-and-universality — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "critical-phenomena-and-universality";

export const equations: readonly Equation[] = [
  {
    slug: "reduced-temperature",
    latex: "t = \\frac{T - T_c}{T_c}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "t", tex: "t", unit: "1" },
      { key: "T", tex: "T", unit: "K" },
      { key: "T_c", tex: "T_c", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = T_c\\,(1 + t)" },
      { solvesFor: "T_c", tex: "T_c = \\frac{T}{1 + t}" },
    ],
    relatedEquations: ["critical-power-laws", "landau-free-energy"],
    terms: ["critical-temperature", "critical-point"],
  },
  {
    slug: "critical-power-laws",
    latex:
      "\\rho_{\\text{liq}} - \\rho_{\\text{gas}} \\sim (-t)^{\\beta}, \\qquad \\chi \\sim |t|^{-\\gamma}, \\qquad \\xi \\sim |t|^{-\\nu}",
    relatedTopicSlugs: [TOPIC, "the-ising-model"],
    kind: "law",
    symbols: [
      { key: "Drho", tex: "\\rho_{\\text{liq}} - \\rho_{\\text{gas}}", unit: "kg/m³" },
      { key: "chi", tex: "\\chi", unit: "1/Pa" },
      { key: "xi", tex: "\\xi", unit: "m" },
      { key: "t", tex: "t", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "nu", tex: "\\nu", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["reduced-temperature", "rushbrooke-scaling-relation", "widom-scaling-relation", "landau-order-parameter"],
    terms: ["critical-exponent", "order-parameter", "universality", "critical-opalescence"],
  },
  {
    slug: "rushbrooke-scaling-relation",
    latex: "\\alpha + 2\\beta + \\gamma = 2",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "alpha", tex: "\\alpha", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [
      { solvesFor: "alpha", tex: "\\alpha = 2 - 2\\beta - \\gamma" },
      { solvesFor: "beta", tex: "\\beta = \\frac{2 - \\alpha - \\gamma}{2}" },
      { solvesFor: "gamma", tex: "\\gamma = 2 - \\alpha - 2\\beta" },
    ],
    relatedEquations: ["widom-scaling-relation", "hyperscaling-relation", "critical-power-laws"],
    terms: ["critical-exponent", "universality"],
  },
  {
    slug: "widom-scaling-relation",
    latex: "\\gamma = \\beta\\,(\\delta - 1)",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "delta", tex: "\\delta", unit: "1" },
    ],
    forms: [
      { solvesFor: "delta", tex: "\\delta = 1 + \\frac{\\gamma}{\\beta}" },
      { solvesFor: "beta", tex: "\\beta = \\frac{\\gamma}{\\delta - 1}" },
    ],
    relatedEquations: ["rushbrooke-scaling-relation", "hyperscaling-relation", "critical-power-laws"],
    terms: ["critical-exponent", "universality"],
  },
  {
    slug: "hyperscaling-relation",
    latex: "2 - \\alpha = d\\,\\nu",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "alpha", tex: "\\alpha", unit: "1" },
      { key: "d", tex: "d", unit: "1" },
      { key: "nu", tex: "\\nu", unit: "1" },
    ],
    forms: [
      { solvesFor: "alpha", tex: "\\alpha = 2 - d\\,\\nu" },
      { solvesFor: "nu", tex: "\\nu = \\frac{2 - \\alpha}{d}" },
      { solvesFor: "d", tex: "d = \\frac{2 - \\alpha}{\\nu}" },
    ],
    relatedEquations: ["rushbrooke-scaling-relation", "widom-scaling-relation"],
    terms: ["critical-exponent", "mean-field-theory", "renormalisation-group"],
  },
  {
    slug: "landau-free-energy",
    latex: "F(m) = F_0 + a\\,t\\,m^2 + b\\,m^4 + \\dots",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "F", tex: "F", unit: "J" },
      { key: "F0", tex: "F_0", unit: "J" },
      { key: "a", tex: "a", unit: "J" },
      { key: "t", tex: "t", unit: "1" },
      { key: "m", tex: "m", unit: "1" },
      { key: "b", tex: "b", unit: "J" },
    ],
    forms: [],
    relatedEquations: ["landau-order-parameter", "reduced-temperature", "helmholtz-free-energy"],
    terms: ["order-parameter", "mean-field-theory", "phase-transition"],
  },
  {
    slug: "landau-order-parameter",
    latex: "m = \\pm\\sqrt{-\\frac{a\\,t}{2b}} \\qquad (t < 0)",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "m", tex: "m", unit: "1" },
      { key: "a", tex: "a", unit: "J" },
      { key: "t", tex: "t", unit: "1" },
      { key: "b", tex: "b", unit: "J" },
    ],
    forms: [{ solvesFor: "t", tex: "t = -\\frac{2 b\\, m^2}{a}" }],
    relatedEquations: ["landau-free-energy", "critical-power-laws", "onsager-spontaneous-magnetisation"],
    terms: ["order-parameter", "mean-field-theory", "critical-exponent"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
