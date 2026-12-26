// Classical mechanics · kepler and energy-in-orbit — equations for the index.
// Kepler's second law is `areal-velocity` (inline in ../equations.ts); escape velocity is in universal-gravitation.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";
import { BIG_G } from "./universal-gravitation";

const KEPLER = "kepler";
const ORBIT_ENERGY = "energy-in-orbit";
const CENTRAL_MASS = { key: "M", tex: "M", unit: "kg" } as const;
const SEMI_MAJOR = { key: "a", tex: "a", unit: "m" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "kepler-orbit-equation",
    latex: "r(\\theta) = \\frac{a\\,(1 - e^2)}{1 + e\\cos\\theta}",
    relatedTopicSlugs: [KEPLER],
    kind: "law",
    symbols: [
      { key: "r", tex: "r", unit: "m" },
      SEMI_MAJOR,
      { key: "e", tex: "e", unit: "1" },
      { key: "theta", tex: "\\theta", unit: "rad" },
    ],
    forms: [
      { solvesFor: "a", tex: "a = \\frac{r\\,(1 + e\\cos\\theta)}{1 - e^2}" },
      { solvesFor: "theta", tex: "\\theta = \\arccos\\left[\\frac{1}{e}\\left(\\frac{a\\,(1 - e^2)}{r} - 1\\right)\\right]" },
    ],
    relatedEquations: ["keplers-third-law", "areal-velocity", "vis-viva-equation", "newtons-law-of-gravitation"],
    terms: ["ellipse", "focus", "eccentricity", "semi-major-axis"],
  },
  {
    slug: "keplers-third-law",
    latex: "T^2 = \\frac{4\\pi^2}{G M}\\,a^3",
    relatedTopicSlugs: [KEPLER, "universal-gravitation"],
    kind: "law",
    symbols: [{ key: "T", tex: "T", unit: "s" }, BIG_G, CENTRAL_MASS, SEMI_MAJOR],
    forms: [
      { solvesFor: "T", tex: "T = 2\\pi\\sqrt{\\frac{a^3}{G M}}" },
      { solvesFor: "a", tex: "a = \\left(\\frac{G M T^2}{4\\pi^2}\\right)^{1/3}" },
      { solvesFor: "M", tex: "M = \\frac{4\\pi^2 a^3}{G T^2}" },
    ],
    relatedEquations: ["kepler-orbit-equation", "areal-velocity", "newtons-law-of-gravitation", "circular-orbit-speed", "centripetal-acceleration-from-period"],
    terms: ["semi-major-axis", "inverse-square-law", "ellipse"],
  },
  {
    slug: "vis-viva-equation",
    latex: "v^2 = G M\\left(\\frac{2}{r} - \\frac{1}{a}\\right)",
    relatedTopicSlugs: [ORBIT_ENERGY],
    kind: "derived",
    symbols: [{ key: "v", tex: "v", unit: "m/s" }, BIG_G, CENTRAL_MASS, { key: "r", tex: "r", unit: "m" }, SEMI_MAJOR],
    forms: [
      { solvesFor: "v", tex: "v = \\sqrt{G M\\left(\\frac{2}{r} - \\frac{1}{a}\\right)}" },
      { solvesFor: "a", tex: "a = \\left(\\frac{2}{r} - \\frac{v^2}{G M}\\right)^{-1}" },
      { solvesFor: "r", tex: "r = 2\\left(\\frac{v^2}{G M} + \\frac{1}{a}\\right)^{-1}" },
    ],
    relatedEquations: ["orbital-energy", "escape-velocity", "circular-orbit-speed", "kepler-orbit-equation", "gravitational-potential-energy-two-masses"],
    terms: ["vis-viva", "semi-major-axis", "conservation-of-energy"],
  },
  {
    slug: "orbital-energy",
    latex: "E = -\\frac{G M m}{2a}",
    relatedTopicSlugs: [ORBIT_ENERGY],
    kind: "derived",
    symbols: [{ key: "E", tex: "E", unit: "J" }, BIG_G, CENTRAL_MASS, { key: "m", tex: "m", unit: "kg" }, SEMI_MAJOR],
    forms: [
      { solvesFor: "a", tex: "a = -\\frac{G M m}{2E}" },
      { solvesFor: "m", tex: "m = -\\frac{2 a E}{G M}" },
    ],
    relatedEquations: ["vis-viva-equation", "escape-velocity", "gravitational-potential-energy-two-masses", "kinetic-energy"],
    terms: ["semi-major-axis", "potential-well", "conservation-of-energy"],
  },
];
