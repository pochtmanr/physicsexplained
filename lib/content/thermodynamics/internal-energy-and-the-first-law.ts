// Thermodynamics · internal-energy-and-the-first-law — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "internal-energy-and-the-first-law";

export const equations: readonly Equation[] = [
  {
    slug: "first-law-of-thermodynamics",
    latex: "\\Delta U = Q - W",
    relatedTopicSlugs: [TOPIC, "work-and-pv-diagrams", "isothermal-and-adiabatic-processes"],
    kind: "law",
    symbols: [
      { key: "DU", tex: "\\Delta U", unit: "J" },
      { key: "Q", tex: "Q", unit: "J" },
      { key: "W", tex: "W", unit: "J" },
    ],
    forms: [
      { solvesFor: "Q", tex: "Q = \\Delta U + W" },
      { solvesFor: "W", tex: "W = Q - \\Delta U" },
    ],
    relatedEquations: ["pv-work-integral", "isobaric-work", "heat-engine-work", "fundamental-thermodynamic-relation"],
    terms: ["first-law-of-thermodynamics", "internal-energy", "heat", "work-thermodynamic", "state-function"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
