// Classical mechanics · universal-gravitation — equations for the index.
// G is the CODATA 2022 value in lib/physics/constants.ts (G_SI).
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const TOPIC = "universal-gravitation";
export const BIG_G = { key: "G", tex: "G", unit: "N·m²/kg²", value: "6.6743 \\times 10^{-11}" } as const;
const CENTRAL_MASS = { key: "M", tex: "M", unit: "kg" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "newtons-law-of-gravitation",
    latex: "F = \\frac{G M m}{r^2}",
    relatedTopicSlugs: [TOPIC, "kepler"],
    kind: "law",
    symbols: [
      { key: "F", tex: "F", unit: "N" },
      BIG_G,
      CENTRAL_MASS,
      { key: "m", tex: "m", unit: "kg" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "r", tex: "r = \\sqrt{\\frac{G M m}{F}}" },
      { solvesFor: "M", tex: "M = \\frac{F r^2}{G m}" },
      { solvesFor: "m", tex: "m = \\frac{F r^2}{G M}" },
      { solvesFor: "G", tex: "G = \\frac{F r^2}{M m}" },
    ],
    relatedEquations: ["gravitational-field", "surface-gravity", "gravitational-potential", "keplers-third-law", "circular-orbit-speed", "weight-equation"],
    terms: ["inverse-square-law", "gravitational-field", "central-force"],
  },
  {
    slug: "centripetal-acceleration-from-period",
    latex: "a = \\frac{4\\pi^2 r}{T^2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "a", tex: "a", unit: "m/s²" },
      { key: "r", tex: "r", unit: "m" },
      { key: "T", tex: "T", unit: "s" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = 2\\pi\\sqrt{\\frac{r}{a}}" },
      { solvesFor: "r", tex: "r = \\frac{a T^2}{4\\pi^2}" },
    ],
    relatedEquations: ["centripetal-acceleration", "angular-speed-from-period", "keplers-third-law", "newtons-law-of-gravitation"],
    terms: ["centripetal-force", "inverse-square-law"],
  },
  {
    slug: "surface-gravity",
    latex: "g = \\frac{G M}{R^2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "g", tex: "g", unit: "m/s²" },
      BIG_G,
      CENTRAL_MASS,
      { key: "R", tex: "R", unit: "m" },
    ],
    forms: [
      { solvesFor: "M", tex: "M = \\frac{g R^2}{G}" },
      { solvesFor: "R", tex: "R = \\sqrt{\\frac{G M}{g}}" },
    ],
    relatedEquations: ["newtons-law-of-gravitation", "gravitational-field", "weight-equation", "free-fall-acceleration"],
    terms: ["gravitational-acceleration", "gravitational-field", "shell-theorem"],
  },
  {
    slug: "gravitational-field",
    latex: "\\mathbf g(\\mathbf r) = -\\frac{G M}{r^2}\\,\\hat{\\mathbf r}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "g", tex: "\\mathbf g", unit: "m/s²" },
      BIG_G,
      CENTRAL_MASS,
      { key: "r", tex: "r", unit: "m" },
      { key: "r_hat", tex: "\\hat{\\mathbf r}", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["newtons-law-of-gravitation", "surface-gravity", "gravitational-potential"],
    terms: ["gravitational-field", "inverse-square-law", "vector"],
  },
  {
    slug: "gravitational-potential",
    latex: "\\Phi(r) = -\\frac{G M}{r}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [{ key: "Phi", tex: "\\Phi", unit: "J/kg" }, BIG_G, CENTRAL_MASS, { key: "r", tex: "r", unit: "m" }],
    forms: [
      { solvesFor: "r", tex: "r = -\\frac{G M}{\\Phi}" },
      { solvesFor: "M", tex: "M = -\\frac{\\Phi\\,r}{G}" },
    ],
    relatedEquations: ["gravitational-field", "gravitational-potential-energy-two-masses", "escape-velocity"],
    terms: ["gravitational-field", "potential-energy", "potential-well"],
  },
  {
    slug: "gravitational-potential-energy-two-masses",
    latex: "U = -\\frac{G M m}{r}",
    relatedTopicSlugs: [TOPIC, "energy-in-orbit"],
    kind: "derived",
    symbols: [
      { key: "U", tex: "U", unit: "J" },
      BIG_G,
      CENTRAL_MASS,
      { key: "m", tex: "m", unit: "kg" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "r", tex: "r = -\\frac{G M m}{U}" },
      { solvesFor: "m", tex: "m = -\\frac{U r}{G M}" },
    ],
    relatedEquations: ["gravitational-potential", "gravitational-potential-energy", "escape-velocity", "orbital-energy", "newtons-law-of-gravitation"],
    terms: ["potential-energy", "potential-well", "gravitational-field"],
  },
  {
    slug: "escape-velocity",
    latex: "v_{\\text{esc}} = \\sqrt{\\frac{2 G M}{r}}",
    relatedTopicSlugs: [TOPIC, "energy-in-orbit"],
    kind: "derived",
    symbols: [{ key: "v_esc", tex: "v_{\\text{esc}}", unit: "m/s" }, BIG_G, CENTRAL_MASS, { key: "r", tex: "r", unit: "m" }],
    forms: [
      { solvesFor: "r", tex: "r = \\frac{2 G M}{v_{\\text{esc}}^2}" },
      { solvesFor: "M", tex: "M = \\frac{v_{\\text{esc}}^2\\,r}{2G}" },
    ],
    relatedEquations: ["gravitational-potential-energy-two-masses", "vis-viva-equation", "orbital-energy", "circular-orbit-speed", "kinetic-energy"],
    terms: ["escape-velocity", "potential-well", "conservation-of-energy"],
  },
];
