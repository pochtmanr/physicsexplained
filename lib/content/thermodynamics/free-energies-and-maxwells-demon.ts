// Thermodynamics · free-energies-and-maxwells-demon — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "free-energies-and-maxwells-demon";

export const equations: readonly Equation[] = [
  {
    slug: "enthalpy-definition",
    latex: "H = U + PV",
    relatedTopicSlugs: ["internal-energy-and-the-first-law", TOPIC],
    kind: "definition",
    symbols: [
      { key: "H", tex: "H", unit: "J" },
      { key: "U", tex: "U", unit: "J" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
    ],
    forms: [{ solvesFor: "U", tex: "U = H - PV" }],
    relatedEquations: ["helmholtz-free-energy", "gibbs-free-energy", "fundamental-thermodynamic-relation"],
    terms: ["enthalpy", "internal-energy", "legendre-transform"],
  },
  {
    slug: "helmholtz-free-energy",
    latex: "F = U - TS",
    relatedTopicSlugs: [TOPIC, "the-partition-function"],
    kind: "definition",
    symbols: [
      { key: "F", tex: "F", unit: "J" },
      { key: "U", tex: "U", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
      { key: "S", tex: "S", unit: "J/K" },
    ],
    forms: [
      { solvesFor: "U", tex: "U = F + TS" },
      { solvesFor: "S", tex: "S = \\frac{U - F}{T}" },
      { solvesFor: "T", tex: "T = \\frac{U - F}{S}" },
    ],
    relatedEquations: ["helmholtz-from-partition-function", "gibbs-free-energy", "enthalpy-definition", "fundamental-thermodynamic-relation"],
    terms: ["helmholtz-free-energy", "internal-energy", "entropy", "legendre-transform"],
  },
  {
    slug: "gibbs-free-energy",
    latex: "G = U - TS + PV",
    relatedTopicSlugs: [TOPIC, "the-clausius-clapeyron-relation"],
    kind: "definition",
    symbols: [
      { key: "G", tex: "G", unit: "J" },
      { key: "U", tex: "U", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
      { key: "S", tex: "S", unit: "J/K" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
    ],
    forms: [
      { solvesFor: "U", tex: "U = G + TS - PV" },
      { solvesFor: "S", tex: "S = \\frac{U + PV - G}{T}" },
    ],
    relatedEquations: ["gibbs-free-energy-change", "enthalpy-definition", "helmholtz-free-energy"],
    terms: ["gibbs-free-energy", "enthalpy", "entropy", "legendre-transform"],
  },
  {
    slug: "gibbs-free-energy-change",
    latex: "\\Delta G = \\Delta H - T\\,\\Delta S",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "law",
    symbols: [
      { key: "DG", tex: "\\Delta G", unit: "J" },
      { key: "DH", tex: "\\Delta H", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
      { key: "DS", tex: "\\Delta S", unit: "J/K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{\\Delta H - \\Delta G}{\\Delta S}" },
      { solvesFor: "DH", tex: "\\Delta H = \\Delta G + T\\,\\Delta S" },
      { solvesFor: "DS", tex: "\\Delta S = \\frac{\\Delta H - \\Delta G}{T}" },
    ],
    relatedEquations: ["gibbs-free-energy", "enthalpy-definition", "entropy-never-decreases", "latent-heat-from-entropy-change"],
    terms: ["gibbs-free-energy", "enthalpy", "entropy", "second-law-of-thermodynamics"],
  },
  {
    slug: "fundamental-thermodynamic-relation",
    latex: "dU = T\\,dS - P\\,dV",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "dU", tex: "dU", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
      { key: "dS", tex: "dS", unit: "J/K" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "dV", tex: "dV", unit: "m³" },
    ],
    forms: [],
    relatedEquations: ["first-law-of-thermodynamics", "clausius-entropy-definition", "pv-work-integral", "helmholtz-free-energy"],
    terms: ["internal-energy", "entropy", "legendre-transform", "first-law-of-thermodynamics"],
  },
  {
    slug: "szilard-engine-work",
    latex: "W = k_B T \\ln 2",
    relatedTopicSlugs: [TOPIC, "the-arrow-of-time"],
    kind: "derived",
    symbols: [
      { key: "W", tex: "W", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [{ solvesFor: "T", tex: "T = \\frac{W}{k_B \\ln 2}" }],
    relatedEquations: ["landauer-limit", "isothermal-work-ideal-gas", "boltzmann-entropy"],
    terms: ["szilard-engine", "maxwells-demon", "landauer-principle"],
  },
  {
    slug: "landauer-limit",
    latex: "Q_{\\text{erase}} \\ge k_B T \\ln 2",
    relatedTopicSlugs: [TOPIC, "the-arrow-of-time"],
    kind: "law",
    symbols: [
      { key: "Q_erase", tex: "Q_{\\text{erase}}", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["szilard-engine-work", "entropy-never-decreases", "boltzmann-entropy"],
    terms: ["landauer-principle", "maxwells-demon", "szilard-engine", "entropy"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
