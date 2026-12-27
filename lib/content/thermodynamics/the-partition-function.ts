// Thermodynamics · the-partition-function — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, EquationSymbol, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { H, K_B } from "./constants";

const TOPIC = "the-partition-function";
const BETA: EquationSymbol = { key: "beta", tex: "\\beta", unit: "1/J" };

export const equations: readonly Equation[] = [
  {
    slug: "thermodynamic-beta",
    latex: "\\beta \\equiv \\frac{1}{k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [BETA, K_B, { key: "T", tex: "T", unit: "K" }],
    forms: [{ solvesFor: "T", tex: "T = \\frac{1}{k_B \\beta}" }],
    relatedEquations: ["boltzmann-distribution", "partition-function-sum", "helmholtz-from-partition-function"],
    terms: ["boltzmann-factor", "boltzmann-constant", "canonical-ensemble", "temperature"],
  },
  {
    slug: "boltzmann-distribution",
    latex: "p_i = \\frac{e^{-\\beta E_i}}{Z}",
    relatedTopicSlugs: [TOPIC, "the-maxwell-boltzmann-distribution", "the-ising-model"],
    kind: "law",
    symbols: [
      { key: "p_i", tex: "p_i", unit: "1" },
      BETA,
      { key: "E_i", tex: "E_i", unit: "J" },
      { key: "Z", tex: "Z", unit: "1" },
    ],
    forms: [
      { solvesFor: "E_i", tex: "E_i = -\\frac{\\ln(p_i Z)}{\\beta}" },
      { solvesFor: "Z", tex: "Z = \\frac{e^{-\\beta E_i}}{p_i}" },
      { solvesFor: "beta", tex: "\\beta = -\\frac{\\ln(p_i Z)}{E_i}" },
    ],
    relatedEquations: ["thermodynamic-beta", "partition-function-sum", "maxwell-boltzmann-speed-distribution", "arrhenius-equation", "glauber-flip-probability"],
    terms: ["boltzmann-distribution", "boltzmann-factor", "canonical-ensemble", "partition-function", "microstate"],
  },
  {
    slug: "partition-function-sum",
    latex: "Z = \\sum_i e^{-\\beta E_i}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [{ key: "Z", tex: "Z", unit: "1" }, BETA, { key: "E_i", tex: "E_i", unit: "J" }],
    forms: [],
    relatedEquations: ["boltzmann-distribution", "helmholtz-from-partition-function", "partition-function-derivatives", "two-level-partition-function", "harmonic-oscillator-partition-function"],
    terms: ["partition-function", "canonical-ensemble", "boltzmann-factor", "microstate"],
  },
  {
    slug: "helmholtz-from-partition-function",
    latex: "F = -k_B T \\ln Z",
    relatedTopicSlugs: [TOPIC, "free-energies-and-maxwells-demon"],
    kind: "law",
    symbols: [
      { key: "F", tex: "F", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "Z", tex: "Z", unit: "1" },
    ],
    forms: [
      { solvesFor: "Z", tex: "Z = e^{-F/(k_B T)}" },
      { solvesFor: "T", tex: "T = -\\frac{F}{k_B \\ln Z}" },
    ],
    relatedEquations: ["partition-function-sum", "helmholtz-free-energy", "partition-function-derivatives", "boltzmann-entropy"],
    terms: ["helmholtz-free-energy", "partition-function", "canonical-ensemble"],
  },
  {
    slug: "partition-function-derivatives",
    latex:
      "\\langle E\\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta}, \\qquad S = -\\frac{\\partial F}{\\partial T}, \\qquad P = -\\frac{\\partial F}{\\partial V}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "E", tex: "\\langle E\\rangle", unit: "J" },
      { key: "Z", tex: "Z", unit: "1" },
      BETA,
      { key: "S", tex: "S", unit: "J/K" },
      { key: "F", tex: "F", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
    ],
    forms: [],
    relatedEquations: ["helmholtz-from-partition-function", "partition-function-sum", "energy-fluctuation-heat-capacity", "fundamental-thermodynamic-relation"],
    terms: ["partition-function", "helmholtz-free-energy", "entropy", "pressure", "internal-energy"],
  },
  {
    slug: "two-level-partition-function",
    latex: "Z = 1 + e^{-\\beta\\varepsilon}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "Z", tex: "Z", unit: "1" }, BETA, { key: "eps", tex: "\\varepsilon", unit: "J" }],
    forms: [
      { solvesFor: "eps", tex: "\\varepsilon = -\\frac{\\ln(Z - 1)}{\\beta}" },
      { solvesFor: "beta", tex: "\\beta = -\\frac{\\ln(Z - 1)}{\\varepsilon}" },
    ],
    relatedEquations: ["partition-function-sum", "boltzmann-distribution", "paramagnet-spin-entropy", "harmonic-oscillator-partition-function"],
    terms: ["partition-function", "energy-level", "canonical-ensemble"],
  },
  {
    slug: "harmonic-oscillator-partition-function",
    latex: "Z = \\frac{1}{1 - e^{-\\beta\\hbar\\omega}}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "derived",
    symbols: [
      { key: "Z", tex: "Z", unit: "1" },
      BETA,
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
    ],
    forms: [
      { solvesFor: "omega", tex: "\\omega = -\\frac{\\ln(1 - 1/Z)}{\\beta\\hbar}" },
      { solvesFor: "beta", tex: "\\beta = -\\frac{\\ln(1 - 1/Z)}{\\hbar\\omega}" },
    ],
    relatedEquations: ["partition-function-sum", "two-level-partition-function", "debye-t3-law", "equipartition-energy"],
    terms: ["partition-function", "simple-harmonic-oscillator", "energy-level", "phonon"],
  },
  {
    slug: "thermal-de-broglie-wavelength",
    latex: "\\lambda = \\frac{h}{\\sqrt{2\\pi m k_B T}}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "lambda", tex: "\\lambda", unit: "m" },
      H,
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{h^2}{2\\pi m k_B \\lambda^2}" },
      { solvesFor: "m", tex: "m = \\frac{h^2}{2\\pi k_B T \\lambda^2}" },
    ],
    relatedEquations: ["sackur-tetrode-thermal-wavelength", "de-broglie-relation", "sackur-tetrode-equation"],
    terms: ["de-broglie-wavelength", "partition-function", "matter-wave"],
  },
  {
    slug: "sackur-tetrode-thermal-wavelength",
    latex: "S = N k_B\\left[\\ln\\!\\left(\\frac{V}{N\\lambda^3}\\right) + \\frac{5}{2}\\right]",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "V", tex: "V", unit: "m³" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
    forms: [
      { solvesFor: "V", tex: "V = N\\lambda^3\\, e^{S/(N k_B) - 5/2}" },
      { solvesFor: "lambda", tex: "\\lambda = \\left(\\frac{V}{N}\\right)^{1/3} e^{5/6 - S/(3 N k_B)}" },
    ],
    relatedEquations: ["thermal-de-broglie-wavelength", "sackur-tetrode-equation", "boltzmann-entropy"],
    terms: ["entropy", "partition-function", "de-broglie-wavelength"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
