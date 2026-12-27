// Thermodynamics · the-third-law — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "the-third-law";

export const equations: readonly Equation[] = [
  {
    slug: "nernst-heat-theorem",
    latex: "\\lim_{T \\to 0} \\Delta S = 0",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "DS", tex: "\\Delta S", unit: "J/K" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["third-law-absolute-entropy", "boltzmann-entropy", "cooling-step-sequence", "gibbs-free-energy-change"],
    terms: ["nernst-theorem", "third-law-of-thermodynamics", "absolute-zero", "entropy"],
  },
  {
    slug: "third-law-absolute-entropy",
    latex: "S(T) = \\int_0^T \\frac{C_p(T')}{T'}\\,dT'",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S(T)", unit: "J/(mol·K)" },
      { key: "T", tex: "T", unit: "K" },
      { key: "C_p", tex: "C_p", unit: "J/(mol·K)" },
    ],
    forms: [],
    relatedEquations: ["nernst-heat-theorem", "clausius-entropy-definition", "debye-t3-law", "residual-entropy-of-ice"],
    terms: ["third-law-of-thermodynamics", "entropy", "molar-heat-capacity", "nernst-theorem"],
  },
  {
    slug: "cooling-step-sequence",
    latex: "T_n = T_0 \\cdot r^n > 0 \\quad \\text{for every finite } n",
    relatedTopicSlugs: [TOPIC, "the-approach-to-absolute-zero"],
    kind: "derived",
    symbols: [
      { key: "T_n", tex: "T_n", unit: "K" },
      { key: "T0", tex: "T_0", unit: "K" },
      { key: "r", tex: "r", unit: "1" },
      { key: "n", tex: "n", unit: "1" },
    ],
    forms: [
      { solvesFor: "n", tex: "n = \\frac{\\ln(T_n/T_0)}{\\ln r}" },
      { solvesFor: "r", tex: "r = \\left(\\frac{T_n}{T_0}\\right)^{1/n}" },
      { solvesFor: "T0", tex: "T_0 = \\frac{T_n}{r^n}" },
    ],
    relatedEquations: ["nernst-heat-theorem", "adiabatic-demagnetisation-temperature", "demagnetisation-with-residual-field"],
    terms: ["third-law-of-thermodynamics", "absolute-zero", "adiabatic-demagnetisation"],
  },
  {
    slug: "residual-entropy-of-ice",
    latex: "S_0 = R\\ln\\tfrac{3}{2} \\approx 3.37\\ \\mathrm{J\\,mol^{-1}\\,K^{-1}}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [{ key: "S0", tex: "S_0", unit: "J/(mol·K)" }, R],
    forms: [],
    relatedEquations: ["boltzmann-entropy", "nernst-heat-theorem", "third-law-absolute-entropy"],
    terms: ["residual-entropy", "third-law-of-thermodynamics", "multiplicity", "entropy"],
  },
  {
    slug: "debye-t3-law",
    latex: "C_v = \\frac{12\\pi^4}{5}\\,R\\left(\\frac{T}{\\theta_D}\\right)^{3}",
    relatedTopicSlugs: [TOPIC, "equipartition-and-degrees-of-freedom"],
    kind: "approximation",
    symbols: [
      { key: "C_v", tex: "C_v", unit: "J/(mol·K)" },
      R,
      { key: "T", tex: "T", unit: "K" },
      { key: "theta_D", tex: "\\theta_D", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\theta_D\\left(\\frac{5\\,C_v}{12\\pi^4 R}\\right)^{1/3}" },
      { solvesFor: "theta_D", tex: "\\theta_D = T\\left(\\frac{12\\pi^4 R}{5\\,C_v}\\right)^{1/3}" },
    ],
    relatedEquations: ["dulong-petit-law", "electronic-heat-capacity", "third-law-absolute-entropy", "harmonic-oscillator-partition-function"],
    terms: ["debye-temperature", "phonon", "molar-heat-capacity", "third-law-of-thermodynamics"],
  },
  {
    slug: "electronic-heat-capacity",
    latex: "C_v = \\gamma T",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "C_v", tex: "C_v", unit: "J/(mol·K)" },
      { key: "gamma", tex: "\\gamma", unit: "J/(mol·K²)" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "gamma", tex: "\\gamma = \\frac{C_v}{T}" },
      { solvesFor: "T", tex: "T = \\frac{C_v}{\\gamma}" },
    ],
    relatedEquations: ["debye-t3-law", "third-law-absolute-entropy"],
    terms: ["molar-heat-capacity", "third-law-of-thermodynamics", "electrical-conductor"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
