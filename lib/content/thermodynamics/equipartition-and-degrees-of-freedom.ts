// Thermodynamics · equipartition-and-degrees-of-freedom — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B, R } from "./constants";

const TOPIC = "equipartition-and-degrees-of-freedom";

export const equations: readonly Equation[] = [
  {
    slug: "equipartition-energy",
    latex: "\\langle E \\rangle = \\frac{f}{2}\\,N k_B T",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "E", tex: "\\langle E \\rangle", unit: "J" },
      { key: "f", tex: "f", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2\\langle E \\rangle}{f N k_B}" },
      { solvesFor: "f", tex: "f = \\frac{2\\langle E \\rangle}{N k_B T}" },
      { solvesFor: "N", tex: "N = \\frac{2\\langle E \\rangle}{f k_B T}" },
    ],
    relatedEquations: ["equipartition-molar-heat-capacity", "mean-kinetic-energy-temperature", "adiabatic-index-from-degrees-of-freedom"],
    terms: ["equipartition-theorem", "degrees-of-freedom", "internal-energy", "boltzmann-constant"],
  },
  {
    slug: "equipartition-molar-heat-capacity",
    latex: "C_v^{\\text{molar}} = \\frac{f}{2}\\,R",
    relatedTopicSlugs: [TOPIC, "heat-capacity-and-calorimetry"],
    kind: "derived",
    symbols: [
      { key: "C_v", tex: "C_v^{\\text{molar}}", unit: "J/(mol·K)" },
      { key: "f", tex: "f", unit: "1" },
      R,
    ],
    forms: [{ solvesFor: "f", tex: "f = \\frac{2\\,C_v^{\\text{molar}}}{R}" }],
    relatedEquations: ["equipartition-energy", "dulong-petit-law", "mayers-relation", "adiabatic-index-from-degrees-of-freedom"],
    terms: ["molar-heat-capacity", "degrees-of-freedom", "equipartition-theorem", "cv-cp"],
  },
  {
    slug: "adiabatic-index-from-degrees-of-freedom",
    latex: "\\gamma = \\frac{f + 2}{f}",
    relatedTopicSlugs: [TOPIC, "isothermal-and-adiabatic-processes"],
    kind: "derived",
    symbols: [
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "f", tex: "f", unit: "1" },
    ],
    forms: [{ solvesFor: "f", tex: "f = \\frac{2}{\\gamma - 1}" }],
    relatedEquations: ["heat-capacity-ratio", "equipartition-molar-heat-capacity", "mayers-relation", "adiabatic-pressure-volume"],
    terms: ["adiabatic-exponent", "degrees-of-freedom", "cv-cp"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
