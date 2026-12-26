// Thermodynamics · the-maxwell-boltzmann-distribution — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// The rms speed is `rms-speed` (pressure-from-molecular-collisions.ts); the
// Boltzmann factor is covered by `boltzmann-distribution` (the-partition-function.ts).
import type { Equation } from "../types";
import { K_B } from "./constants";

const TOPIC = "the-maxwell-boltzmann-distribution";

export const equations: readonly Equation[] = [
  {
    slug: "maxwell-boltzmann-speed-distribution",
    latex: "f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "f", tex: "f(v)", unit: "s/m" },
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
    forms: [],
    relatedEquations: ["most-probable-speed", "mean-molecular-speed", "rms-speed", "boltzmann-distribution"],
    terms: ["maxwell-boltzmann-distribution", "boltzmann-factor", "kinetic-theory", "most-probable-speed"],
  },
  {
    slug: "most-probable-speed",
    latex: "v_{\\text{mp}} = \\sqrt{\\frac{2 k_B T}{m}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v_mp", tex: "v_{\\text{mp}}", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m\\,v_{\\text{mp}}^2}{2 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{2 k_B T}{v_{\\text{mp}}^2}" },
    ],
    relatedEquations: ["mean-molecular-speed", "rms-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["most-probable-speed", "maxwell-boltzmann-distribution"],
  },
  {
    slug: "mean-molecular-speed",
    latex: "\\langle v\\rangle = \\sqrt{\\frac{8 k_B T}{\\pi m}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v_mean", tex: "\\langle v\\rangle", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{\\pi m \\langle v\\rangle^2}{8 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{8 k_B T}{\\pi \\langle v\\rangle^2}" },
    ],
    relatedEquations: ["most-probable-speed", "rms-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["maxwell-boltzmann-distribution", "kinetic-theory"],
  },
  {
    slug: "arrhenius-equation",
    latex: "k_{\\text{rate}} = A \\, e^{-E_a / k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "k_rate", tex: "k_{\\text{rate}}", unit: "1/s" },
      { key: "A", tex: "A", unit: "1/s" },
      { key: "E_a", tex: "E_a", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "E_a", tex: "E_a = k_B T \\ln\\frac{A}{k_{\\text{rate}}}" },
      { solvesFor: "T", tex: "T = \\frac{E_a}{k_B \\ln(A / k_{\\text{rate}})}" },
      { solvesFor: "A", tex: "A = k_{\\text{rate}}\\, e^{E_a / k_B T}" },
    ],
    relatedEquations: ["boltzmann-distribution", "maxwell-boltzmann-speed-distribution", "vapour-pressure-curve"],
    terms: ["arrhenius-equation", "boltzmann-factor", "maxwell-boltzmann-distribution"],
  },
];
