// Classical mechanics · tides-and-three-body — equations for the index.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";
import { BIG_G } from "./universal-gravitation";

const TOPIC = "tides-and-three-body";

export const equations: readonly Equation[] = [
  {
    slug: "tidal-acceleration",
    latex: "a_{\\text{tidal}} \\approx \\frac{2 G M d}{r^3}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "a_tidal", tex: "a_{\\text{tidal}}", unit: "m/s²" },
      BIG_G,
      { key: "M", tex: "M", unit: "kg" },
      { key: "d", tex: "d", unit: "m" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "r", tex: "r \\approx \\left(\\frac{2 G M d}{a_{\\text{tidal}}}\\right)^{1/3}" },
      { solvesFor: "M", tex: "M \\approx \\frac{a_{\\text{tidal}}\\,r^3}{2 G d}" },
      { solvesFor: "d", tex: "d \\approx \\frac{a_{\\text{tidal}}\\,r^3}{2 G M}" },
    ],
    relatedEquations: ["newtons-law-of-gravitation", "gravitational-field", "roche-limit"],
    terms: ["tidal-force", "inverse-square-law", "gravitational-field"],
  },
  {
    slug: "roche-limit",
    latex: "d_{\\text{Roche}} \\approx 2.44\\,R_{\\text{planet}}\\left(\\frac{\\rho_{\\text{planet}}}{\\rho_{\\text{moon}}}\\right)^{1/3}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "d_Roche", tex: "d_{\\text{Roche}}", unit: "m" },
      { key: "R_planet", tex: "R_{\\text{planet}}", unit: "m" },
      { key: "rho_planet", tex: "\\rho_{\\text{planet}}", unit: "kg/m³" },
      { key: "rho_moon", tex: "\\rho_{\\text{moon}}", unit: "kg/m³" },
    ],
    forms: [
      { solvesFor: "R_planet", tex: "R_{\\text{planet}} \\approx \\frac{d_{\\text{Roche}}}{2.44}\\left(\\frac{\\rho_{\\text{moon}}}{\\rho_{\\text{planet}}}\\right)^{1/3}" },
      { solvesFor: "rho_moon", tex: "\\rho_{\\text{moon}} \\approx \\rho_{\\text{planet}}\\left(\\frac{2.44\\,R_{\\text{planet}}}{d_{\\text{Roche}}}\\right)^{3}" },
    ],
    relatedEquations: ["tidal-acceleration", "newtons-law-of-gravitation"],
    terms: ["roche-limit", "tidal-force"],
  },
];
