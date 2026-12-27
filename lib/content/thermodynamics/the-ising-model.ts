// Thermodynamics · the-ising-model — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "the-ising-model";

export const equations: readonly Equation[] = [
  {
    slug: "ising-hamiltonian",
    latex: "H = -J \\sum_{\\langle ij \\rangle} \\sigma_i \\sigma_j - h \\sum_i \\sigma_i",
    relatedTopicSlugs: [TOPIC, "critical-phenomena-and-universality"],
    kind: "definition",
    symbols: [
      { key: "H", tex: "H", unit: "J" },
      { key: "J", tex: "J", unit: "J" },
      { key: "sigma", tex: "\\sigma_i", unit: "1" },
      { key: "h", tex: "h", unit: "J" },
    ],
    forms: [],
    relatedEquations: ["onsager-critical-temperature", "ising-chain-domain-wall-free-energy", "glauber-flip-probability", "partition-function-sum"],
    terms: ["ising-model", "hamiltonian", "spin", "ferromagnetism"],
  },
  {
    slug: "ising-chain-domain-wall-free-energy",
    latex: "\\Delta F = 2J - k_B T \\ln N",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "DF", tex: "\\Delta F", unit: "J" },
      { key: "J", tex: "J", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2J - \\Delta F}{k_B \\ln N}" },
      { solvesFor: "N", tex: "N = e^{(2J - \\Delta F)/(k_B T)}" },
      { solvesFor: "J", tex: "J = \\frac{\\Delta F + k_B T \\ln N}{2}" },
    ],
    relatedEquations: ["ising-hamiltonian", "helmholtz-free-energy", "boltzmann-entropy", "onsager-critical-temperature"],
    terms: ["ising-model", "helmholtz-free-energy", "magnetic-domain", "phase-transition"],
  },
  {
    slug: "onsager-critical-temperature",
    latex: "k_B T_c = \\frac{2J}{\\ln(1 + \\sqrt{2})} \\approx 2.269\\,J",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      K_B,
      { key: "T_c", tex: "T_c", unit: "K" },
      { key: "J", tex: "J", unit: "J" },
    ],
    forms: [{ solvesFor: "J", tex: "J = \\tfrac{1}{2}\\,k_B T_c \\ln(1 + \\sqrt{2})" }],
    relatedEquations: ["onsager-spontaneous-magnetisation", "ising-hamiltonian", "reduced-temperature"],
    terms: ["ising-model", "critical-temperature", "curie-temperature", "phase-transition"],
  },
  {
    slug: "onsager-spontaneous-magnetisation",
    latex: "m = \\left[1 - \\sinh^{-4}\\!\\left(\\frac{2J}{k_B T}\\right)\\right]^{1/8}",
    relatedTopicSlugs: [TOPIC, "critical-phenomena-and-universality"],
    kind: "derived",
    symbols: [
      { key: "m", tex: "m", unit: "1" },
      { key: "J", tex: "J", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2J}{k_B\\,\\operatorname{arsinh}\\!\\left[(1 - m^8)^{-1/4}\\right]}" },
      { solvesFor: "J", tex: "J = \\tfrac{1}{2}\\,k_B T\\,\\operatorname{arsinh}\\!\\left[(1 - m^8)^{-1/4}\\right]" },
    ],
    relatedEquations: ["onsager-critical-temperature", "critical-power-laws", "landau-order-parameter"],
    terms: ["ising-model", "order-parameter", "critical-exponent", "magnetization"],
  },
  {
    slug: "glauber-flip-probability",
    latex: "P_{\\text{flip}} = \\frac{1}{1 + e^{\\Delta E / k_B T}}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "P_flip", tex: "P_{\\text{flip}}", unit: "1" },
      { key: "DE", tex: "\\Delta E", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "DE", tex: "\\Delta E = k_B T \\ln\\!\\left(\\frac{1}{P_{\\text{flip}}} - 1\\right)" },
      { solvesFor: "T", tex: "T = \\frac{\\Delta E}{k_B \\ln\\!\\left(1/P_{\\text{flip}} - 1\\right)}" },
    ],
    relatedEquations: ["metropolis-acceptance-probability", "boltzmann-distribution", "ising-hamiltonian"],
    terms: ["monte-carlo-method", "ising-model", "boltzmann-factor", "boltzmann-distribution"],
  },
  {
    slug: "metropolis-acceptance-probability",
    latex: "P = \\min\\!\\left(1,\\; e^{-\\Delta E / k_B T}\\right)",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "P", tex: "P", unit: "1" },
      { key: "DE", tex: "\\Delta E", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["glauber-flip-probability", "boltzmann-distribution", "ising-hamiltonian"],
    terms: ["monte-carlo-method", "ising-model", "boltzmann-factor"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
