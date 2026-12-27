// Thermodynamics · work-and-pv-diagrams — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "work-and-pv-diagrams";

export const equations: readonly Equation[] = [
  {
    slug: "pv-work-integral",
    latex: "W = \\int_{V_1}^{V_2} P\\,dV",
    relatedTopicSlugs: [TOPIC, "internal-energy-and-the-first-law"],
    kind: "definition",
    symbols: [
      { key: "W", tex: "W", unit: "J" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "V2", tex: "V_2", unit: "m³" },
    ],
    forms: [],
    relatedEquations: ["isobaric-work", "isothermal-work-ideal-gas", "first-law-of-thermodynamics", "work-constant-force"],
    terms: ["work-thermodynamic", "pv-diagram", "quasi-static-process", "reversible-process"],
  },
  {
    slug: "isobaric-work",
    latex: "W = P\\,\\Delta V",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "W", tex: "W", unit: "J" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "DV", tex: "\\Delta V", unit: "m³" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{W}{\\Delta V}" },
      { solvesFor: "DV", tex: "\\Delta V = \\frac{W}{P}" },
    ],
    relatedEquations: ["pv-work-integral", "first-law-of-thermodynamics", "enthalpy-definition", "isothermal-work-ideal-gas"],
    terms: ["isobaric-process", "work-thermodynamic", "pv-diagram"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
