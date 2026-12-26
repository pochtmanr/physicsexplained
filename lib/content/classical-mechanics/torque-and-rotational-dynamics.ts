// Classical mechanics · torque-and-rotational-dynamics — equations for the index.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const TOPIC = "torque-and-rotational-dynamics";
const TORQUE = { key: "tau", tex: "\\tau", unit: "N·m" } as const;
const INERTIA = { key: "I", tex: "I", unit: "kg·m²" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "torque-cross-product",
    latex: "\\boldsymbol\\tau = \\mathbf r \\times \\mathbf F",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "tau", tex: "\\boldsymbol\\tau", unit: "N·m" },
      { key: "r", tex: "\\mathbf r", unit: "m" },
      { key: "F", tex: "\\mathbf F", unit: "N" },
    ],
    forms: [],
    relatedEquations: ["torque-magnitude", "angular-momentum-vector", "torque-angular-momentum"],
    terms: ["torque", "cross-product"],
  },
  {
    slug: "torque-magnitude",
    latex: "|\\boldsymbol\\tau| = r\\,F\\sin\\theta",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "tau", tex: "|\\boldsymbol\\tau|", unit: "N·m" },
      { key: "r", tex: "r", unit: "m" },
      { key: "F", tex: "F", unit: "N" },
      { key: "theta", tex: "\\theta", unit: "rad" },
    ],
    forms: [
      { solvesFor: "F", tex: "F = \\frac{|\\boldsymbol\\tau|}{r\\sin\\theta}" },
      { solvesFor: "r", tex: "r = \\frac{|\\boldsymbol\\tau|}{F\\sin\\theta}" },
      { solvesFor: "theta", tex: "\\theta = \\arcsin\\frac{|\\boldsymbol\\tau|}{r\\,F}" },
    ],
    relatedEquations: ["torque-cross-product", "rotational-second-law", "static-equilibrium-conditions"],
    terms: ["torque", "moment-arm", "lever"],
  },
  {
    slug: "rotational-second-law",
    latex: "\\tau = I\\,\\alpha",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [TORQUE, INERTIA, { key: "alpha", tex: "\\alpha", unit: "rad/s²" }],
    forms: [
      { solvesFor: "alpha", tex: "\\alpha = \\frac{\\tau}{I}" },
      { solvesFor: "I", tex: "I = \\frac{\\tau}{\\alpha}" },
    ],
    relatedEquations: ["newtons-second-law", "torque-angular-momentum", "torque-magnitude", "moment-of-inertia-integral", "angular-momentum-rigid"],
    terms: ["torque", "moment-of-inertia", "angular-acceleration"],
  },
  {
    slug: "static-equilibrium-conditions",
    latex: "\\sum \\mathbf F = 0,\\qquad \\sum \\boldsymbol\\tau = 0",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "F", tex: "\\sum \\mathbf F", unit: "N" },
      { key: "tau", tex: "\\sum \\boldsymbol\\tau", unit: "N·m" },
    ],
    forms: [],
    relatedEquations: ["newtons-first-law", "net-force-summation", "torque-magnitude", "rotational-second-law"],
    terms: ["static-equilibrium", "torque", "lever"],
  },
  {
    slug: "rolling-without-slipping",
    latex: "v_{\\text{CM}} = \\omega R",
    relatedTopicSlugs: [TOPIC, "rolling-motion", "moment-of-inertia"],
    kind: "derived",
    symbols: [
      { key: "v_cm", tex: "v_{\\text{CM}}", unit: "m/s" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "R", tex: "R", unit: "m" },
    ],
    forms: [
      { solvesFor: "omega", tex: "\\omega = \\frac{v_{\\text{CM}}}{R}" },
      { solvesFor: "R", tex: "R = \\frac{v_{\\text{CM}}}{\\omega}" },
    ],
    relatedEquations: ["tangential-speed", "rolling-wheel-acceleration", "rolling-kinetic-energy", "incline-acceleration"],
    terms: ["rolling-without-slipping", "angular-velocity"],
  },
  {
    slug: "rolling-wheel-acceleration",
    latex: "a_{\\text{CM}} = \\frac{F}{m + I/R^2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "a_cm", tex: "a_{\\text{CM}}", unit: "m/s²" },
      { key: "F", tex: "F", unit: "N" },
      { key: "m", tex: "m", unit: "kg" },
      INERTIA,
      { key: "R", tex: "R", unit: "m" },
    ],
    forms: [
      { solvesFor: "F", tex: "F = a_{\\text{CM}}\\left(m + \\frac{I}{R^2}\\right)" },
      { solvesFor: "m", tex: "m = \\frac{F}{a_{\\text{CM}}} - \\frac{I}{R^2}" },
      { solvesFor: "I", tex: "I = R^2\\left(\\frac{F}{a_{\\text{CM}}} - m\\right)" },
    ],
    relatedEquations: ["rolling-without-slipping", "rotational-second-law", "newtons-second-law", "incline-acceleration"],
    terms: ["rolling-without-slipping", "moment-of-inertia", "torque"],
  },
  {
    slug: "rotational-work",
    latex: "W = \\tau\\,\\theta",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [{ key: "W", tex: "W", unit: "J" }, TORQUE, { key: "theta", tex: "\\theta", unit: "rad" }],
    forms: [
      { solvesFor: "tau", tex: "\\tau = \\frac{W}{\\theta}" },
      { solvesFor: "theta", tex: "\\theta = \\frac{W}{\\tau}" },
    ],
    relatedEquations: ["work-constant-force", "rotational-power", "rotational-kinetic-energy"],
    terms: ["work", "torque"],
  },
  {
    slug: "rotational-power",
    latex: "P = \\tau\\,\\omega",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "P", tex: "P", unit: "W" }, TORQUE, { key: "omega", tex: "\\omega", unit: "rad/s" }],
    forms: [
      { solvesFor: "tau", tex: "\\tau = \\frac{P}{\\omega}" },
      { solvesFor: "omega", tex: "\\omega = \\frac{P}{\\tau}" },
    ],
    relatedEquations: ["mechanical-power", "rotational-work", "angular-speed-from-period"],
    terms: ["power", "torque", "angular-velocity"],
  },
];
