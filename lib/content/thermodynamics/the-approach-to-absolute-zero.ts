// Thermodynamics · the-approach-to-absolute-zero — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B, R } from "./constants";

const TOPIC = "the-approach-to-absolute-zero";

export const equations: readonly Equation[] = [
  {
    slug: "joule-thomson-coefficient",
    latex:
      "\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H \\approx \\frac{1}{C_p}\\left(\\frac{2a}{RT} - b\\right)",
    relatedTopicSlugs: [TOPIC, "refrigerators-and-heat-pumps"],
    kind: "approximation",
    symbols: [
      { key: "mu_JT", tex: "\\mu_{JT}", unit: "K/Pa" },
      { key: "C_p", tex: "C_p", unit: "J/(mol·K)" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      R,
      { key: "T", tex: "T", unit: "K" },
      { key: "b", tex: "b", unit: "m³/mol" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2a}{R\\,(\\mu_{JT} C_p + b)}" },
      { solvesFor: "a", tex: "a = \\frac{RT\\,(\\mu_{JT} C_p + b)}{2}" },
      { solvesFor: "b", tex: "b = \\frac{2a}{RT} - \\mu_{JT} C_p" },
    ],
    relatedEquations: ["joule-thomson-inversion-temperature", "van-der-waals-equation", "enthalpy-definition"],
    terms: ["joule-thomson-effect", "enthalpy", "cryogenics"],
  },
  {
    slug: "joule-thomson-inversion-temperature",
    latex: "T_{\\text{inv}} = \\frac{2a}{Rb}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "T_inv", tex: "T_{\\text{inv}}", unit: "K" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      R,
      { key: "b", tex: "b", unit: "m³/mol" },
    ],
    forms: [
      { solvesFor: "a", tex: "a = \\frac{R\\,b\\,T_{\\text{inv}}}{2}" },
      { solvesFor: "b", tex: "b = \\frac{2a}{R\\,T_{\\text{inv}}}" },
    ],
    relatedEquations: ["joule-thomson-coefficient", "van-der-waals-equation"],
    terms: ["joule-thomson-effect", "cryogenics", "critical-temperature"],
  },
  {
    slug: "paramagnet-spin-entropy",
    latex: "\\frac{S}{R} = \\ln(2\\cosh x) - x\\tanh x, \\qquad x = \\frac{\\mu B}{k_B T}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/(mol·K)" },
      R,
      { key: "x", tex: "x", unit: "1" },
      { key: "mu", tex: "\\mu", unit: "J/T" },
      { key: "B", tex: "B", unit: "T" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["adiabatic-demagnetisation-temperature", "boltzmann-entropy", "two-level-partition-function"],
    terms: ["adiabatic-demagnetisation", "paramagnetism", "entropy", "magnetic-moment"],
  },
  {
    slug: "adiabatic-demagnetisation-temperature",
    latex: "T_f = T_i \\cdot \\frac{B_f}{B_i}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "derived",
    symbols: [
      { key: "T_f", tex: "T_f", unit: "K" },
      { key: "T_i", tex: "T_i", unit: "K" },
      { key: "B_f", tex: "B_f", unit: "T" },
      { key: "B_i", tex: "B_i", unit: "T" },
    ],
    forms: [
      { solvesFor: "B_f", tex: "B_f = B_i\\,\\frac{T_f}{T_i}" },
      { solvesFor: "T_i", tex: "T_i = T_f\\,\\frac{B_i}{B_f}" },
      { solvesFor: "B_i", tex: "B_i = B_f\\,\\frac{T_i}{T_f}" },
    ],
    relatedEquations: ["paramagnet-spin-entropy", "demagnetisation-with-residual-field", "cooling-step-sequence"],
    terms: ["adiabatic-demagnetisation", "isentropic-process", "paramagnetism", "cryogenics"],
  },
  {
    slug: "demagnetisation-with-residual-field",
    latex: "T_f = T_i\\,\\frac{\\sqrt{B_f^2 + b_{\\text{res}}^2}}{\\sqrt{B_i^2 + b_{\\text{res}}^2}}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "approximation",
    symbols: [
      { key: "T_f", tex: "T_f", unit: "K" },
      { key: "T_i", tex: "T_i", unit: "K" },
      { key: "B_f", tex: "B_f", unit: "T" },
      { key: "B_i", tex: "B_i", unit: "T" },
      { key: "b_res", tex: "b_{\\text{res}}", unit: "T" },
    ],
    forms: [
      { solvesFor: "T_i", tex: "T_i = T_f\\,\\frac{\\sqrt{B_i^2 + b_{\\text{res}}^2}}{\\sqrt{B_f^2 + b_{\\text{res}}^2}}" },
    ],
    relatedEquations: ["adiabatic-demagnetisation-temperature", "cooling-step-sequence", "nernst-heat-theorem"],
    terms: ["adiabatic-demagnetisation", "third-law-of-thermodynamics", "absolute-zero"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
