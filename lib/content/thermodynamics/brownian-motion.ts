// Thermodynamics · brownian-motion — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "brownian-motion";

export const equations: readonly Equation[] = [
  {
    slug: "brownian-mean-square-displacement",
    latex: "\\langle x^2 \\rangle = 2 D t",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "x2", tex: "\\langle x^2 \\rangle", unit: "m²" },
      { key: "D", tex: "D", unit: "m²/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [
      { solvesFor: "D", tex: "D = \\frac{\\langle x^2 \\rangle}{2t}" },
      { solvesFor: "t", tex: "t = \\frac{\\langle x^2 \\rangle}{2D}" },
    ],
    relatedEquations: ["random-walk-distance", "stokes-einstein-relation", "einstein-mobility-relation"],
    terms: ["brownian-motion", "diffusion", "random-walk"],
  },
  {
    slug: "random-walk-distance",
    latex: "\\sqrt{\\langle r^2 \\rangle} \\sim \\ell \\sqrt{N}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "r_rms", tex: "\\sqrt{\\langle r^2 \\rangle}", unit: "m" },
      { key: "l", tex: "\\ell", unit: "m" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [
      { solvesFor: "N", tex: "N = \\frac{\\langle r^2 \\rangle}{\\ell^2}" },
      { solvesFor: "l", tex: "\\ell = \\sqrt{\\frac{\\langle r^2 \\rangle}{N}}" },
    ],
    relatedEquations: ["brownian-mean-square-displacement"],
    terms: ["random-walk", "diffusion", "brownian-motion"],
  },
  {
    slug: "stokes-einstein-relation",
    latex: "D = \\frac{k_B T}{6\\pi \\eta r}",
    relatedTopicSlugs: [TOPIC, "fluctuations-and-dissipation"],
    kind: "derived",
    symbols: [
      { key: "D", tex: "D", unit: "m²/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "eta", tex: "\\eta", unit: "Pa·s" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "k_B", tex: "k_B = \\frac{6\\pi \\eta r D}{T}" },
      { solvesFor: "r", tex: "r = \\frac{k_B T}{6\\pi \\eta D}" },
      { solvesFor: "T", tex: "T = \\frac{6\\pi \\eta r D}{k_B}" },
      { solvesFor: "eta", tex: "\\eta = \\frac{k_B T}{6\\pi r D}" },
    ],
    relatedEquations: ["brownian-mean-square-displacement", "einstein-mobility-relation", "drag-force-linear"],
    terms: ["einstein-relation", "diffusion", "viscosity", "stokes-law", "boltzmann-constant"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
