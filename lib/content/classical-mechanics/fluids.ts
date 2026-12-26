// Classical mechanics · pressure-and-buoyancy, bernoullis-principle, viscosity-and-reynolds-number
// and turbulence — equations for the index. The Reynolds number and Stokes' drag are
// `reynolds-number` and `drag-force-linear` in friction-and-drag.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const PRESSURE = "pressure-and-buoyancy";
const BERNOULLI = "bernoullis-principle";
const VISCOSITY = "viscosity-and-reynolds-number";
const TURBULENCE = "turbulence";

const GRAVITY = { key: "g", tex: "g", unit: "m/s²", value: "9.80665" } as const;
const DENSITY = { key: "rho", tex: "\\rho", unit: "kg/m³" } as const;
const VISCOSITY_ETA = { key: "eta", tex: "\\eta", unit: "Pa·s" } as const;
const PRESSURE_DROP = { key: "dp", tex: "\\Delta p", unit: "Pa" } as const;

export const equations: readonly Equation[] = [
  // ── Pressure and buoyancy ─────────────────────────────────────────────────
  {
    slug: "pressure-definition",
    latex: "p = \\frac{F}{A}",
    relatedTopicSlugs: [PRESSURE],
    kind: "definition",
    symbols: [
      { key: "p", tex: "p", unit: "Pa" },
      { key: "F", tex: "F", unit: "N" },
      { key: "A", tex: "A", unit: "m²" },
    ],
    forms: [
      { solvesFor: "F", tex: "F = p A" },
      { solvesFor: "A", tex: "A = \\frac{F}{p}" },
    ],
    relatedEquations: ["hydrostatic-pressure", "hydraulic-press-force", "archimedes-buoyant-force"],
    terms: ["pressure", "pascal-unit"],
  },
  {
    slug: "hydrostatic-pressure",
    latex: "p(h) = p_0 + \\rho g h",
    relatedTopicSlugs: [PRESSURE],
    kind: "derived",
    symbols: [
      { key: "p", tex: "p", unit: "Pa" },
      { key: "p0", tex: "p_0", unit: "Pa" },
      DENSITY,
      GRAVITY,
      { key: "h", tex: "h", unit: "m" },
    ],
    forms: [
      { solvesFor: "h", tex: "h = \\frac{p - p_0}{\\rho g}" },
      { solvesFor: "rho", tex: "\\rho = \\frac{p - p_0}{g h}" },
      { solvesFor: "p0", tex: "p_0 = p - \\rho g h" },
    ],
    relatedEquations: ["pressure-definition", "archimedes-buoyant-force", "hydraulic-press-force", "bernoulli-equation"],
    terms: ["hydrostatic", "pressure", "atmospheric-pressure"],
  },
  {
    slug: "hydraulic-press-force",
    latex: "F_2 = F_1\\,\\frac{A_2}{A_1}",
    relatedTopicSlugs: [PRESSURE],
    kind: "derived",
    symbols: [
      { key: "F2", tex: "F_2", unit: "N" },
      { key: "F1", tex: "F_1", unit: "N" },
      { key: "A2", tex: "A_2", unit: "m²" },
      { key: "A1", tex: "A_1", unit: "m²" },
    ],
    forms: [
      { solvesFor: "F1", tex: "F_1 = F_2\\,\\frac{A_1}{A_2}" },
      { solvesFor: "A2", tex: "A_2 = A_1\\,\\frac{F_2}{F_1}" },
      { solvesFor: "A1", tex: "A_1 = A_2\\,\\frac{F_1}{F_2}" },
    ],
    relatedEquations: ["pressure-definition", "hydrostatic-pressure"],
    terms: ["pressure", "hydrostatic"],
  },
  {
    slug: "archimedes-buoyant-force",
    latex: "F_b = \\rho\\,g\\,V",
    relatedTopicSlugs: [PRESSURE],
    kind: "law",
    symbols: [{ key: "F_b", tex: "F_b", unit: "N" }, DENSITY, GRAVITY, { key: "V", tex: "V", unit: "m³" }],
    forms: [
      { solvesFor: "V", tex: "V = \\frac{F_b}{\\rho g}" },
      { solvesFor: "rho", tex: "\\rho = \\frac{F_b}{g V}" },
    ],
    relatedEquations: ["hydrostatic-pressure", "weight-equation", "pressure-definition"],
    terms: ["buoyancy", "hydrostatic", "weight"],
  },

  // ── Bernoulli ─────────────────────────────────────────────────────────────
  {
    slug: "bernoulli-equation",
    latex: "p_1 + \\tfrac{1}{2}\\rho v_1^2 + \\rho g h_1 = p_2 + \\tfrac{1}{2}\\rho v_2^2 + \\rho g h_2",
    relatedTopicSlugs: [BERNOULLI],
    kind: "law",
    symbols: [
      { key: "p1", tex: "p_1", unit: "Pa" },
      { key: "v1", tex: "v_1", unit: "m/s" },
      { key: "h1", tex: "h_1", unit: "m" },
      { key: "p2", tex: "p_2", unit: "Pa" },
      { key: "v2", tex: "v_2", unit: "m/s" },
      { key: "h2", tex: "h_2", unit: "m" },
      DENSITY,
      GRAVITY,
    ],
    forms: [
      { solvesFor: "p2", tex: "p_2 = p_1 + \\tfrac{1}{2}\\rho\\,(v_1^2 - v_2^2) + \\rho g\\,(h_1 - h_2)" },
      { solvesFor: "v2", tex: "v_2 = \\sqrt{v_1^2 + \\frac{2\\,(p_1 - p_2)}{\\rho} + 2g\\,(h_1 - h_2)}" },
      { solvesFor: "h2", tex: "h_2 = h_1 + \\frac{p_1 - p_2}{\\rho g} + \\frac{v_1^2 - v_2^2}{2g}" },
    ],
    relatedEquations: ["dynamic-pressure", "continuity-equation", "venturi-pressure-drop", "hydrostatic-pressure", "work-energy-theorem"],
    terms: ["bernoullis-principle", "streamline", "incompressible-flow"],
  },
  {
    slug: "dynamic-pressure",
    latex: "\\Delta p = \\tfrac{1}{2}\\,\\rho v^2",
    relatedTopicSlugs: [BERNOULLI],
    kind: "derived",
    symbols: [PRESSURE_DROP, DENSITY, { key: "v", tex: "v", unit: "m/s" }],
    forms: [
      { solvesFor: "v", tex: "v = \\sqrt{\\frac{2\\,\\Delta p}{\\rho}}" },
      { solvesFor: "rho", tex: "\\rho = \\frac{2\\,\\Delta p}{v^2}" },
    ],
    relatedEquations: ["bernoulli-equation", "venturi-pressure-drop", "drag-force-quadratic"],
    terms: ["bernoullis-principle", "pressure"],
  },
  {
    slug: "continuity-equation",
    latex: "A_1 v_1 = A_2 v_2",
    relatedTopicSlugs: [BERNOULLI],
    kind: "law",
    symbols: [
      { key: "A1", tex: "A_1", unit: "m²" },
      { key: "v1", tex: "v_1", unit: "m/s" },
      { key: "A2", tex: "A_2", unit: "m²" },
      { key: "v2", tex: "v_2", unit: "m/s" },
    ],
    forms: [
      { solvesFor: "v2", tex: "v_2 = v_1\\,\\frac{A_1}{A_2}" },
      { solvesFor: "v1", tex: "v_1 = v_2\\,\\frac{A_2}{A_1}" },
      { solvesFor: "A2", tex: "A_2 = A_1\\,\\frac{v_1}{v_2}" },
      { solvesFor: "A1", tex: "A_1 = A_2\\,\\frac{v_2}{v_1}" },
    ],
    relatedEquations: ["bernoulli-equation", "venturi-pressure-drop", "incompressibility-condition"],
    terms: ["incompressible-flow", "venturi-effect", "streamline"],
  },
  {
    slug: "venturi-pressure-drop",
    latex: "p_1 - p_2 = \\tfrac{1}{2}\\,\\rho v_1^2\\left[\\left(\\frac{A_1}{A_2}\\right)^2 - 1\\right]",
    relatedTopicSlugs: [BERNOULLI],
    kind: "derived",
    symbols: [
      { key: "p1", tex: "p_1", unit: "Pa" },
      { key: "p2", tex: "p_2", unit: "Pa" },
      DENSITY,
      { key: "v1", tex: "v_1", unit: "m/s" },
      { key: "A1", tex: "A_1", unit: "m²" },
      { key: "A2", tex: "A_2", unit: "m²" },
    ],
    forms: [{ solvesFor: "v1", tex: "v_1 = \\sqrt{\\frac{2\\,(p_1 - p_2)}{\\rho\\left[(A_1/A_2)^2 - 1\\right]}}" }],
    relatedEquations: ["bernoulli-equation", "continuity-equation", "dynamic-pressure"],
    terms: ["venturi-effect", "bernoullis-principle", "incompressible-flow"],
  },

  // ── Viscosity ─────────────────────────────────────────────────────────────
  {
    slug: "newtons-law-of-viscosity",
    latex: "\\tau = \\eta\\,\\frac{du}{dy}",
    relatedTopicSlugs: [VISCOSITY],
    kind: "law",
    symbols: [
      { key: "tau", tex: "\\tau", unit: "Pa" },
      VISCOSITY_ETA,
      { key: "du_dy", tex: "\\frac{du}{dy}", unit: "1/s" },
    ],
    forms: [
      { solvesFor: "eta", tex: "\\eta = \\frac{\\tau}{du/dy}" },
      { solvesFor: "du_dy", tex: "\\frac{du}{dy} = \\frac{\\tau}{\\eta}" },
    ],
    relatedEquations: ["poiseuille-velocity-profile", "poiseuille-flow-rate", "reynolds-number", "drag-force-linear"],
    terms: ["viscosity", "newtonian-fluid", "laminar-flow"],
  },
  {
    slug: "poiseuille-velocity-profile",
    latex: "u(r) = \\frac{\\Delta p}{4\\eta L}\\left(R^2 - r^2\\right)",
    relatedTopicSlugs: [VISCOSITY],
    kind: "derived",
    symbols: [
      { key: "u", tex: "u", unit: "m/s" },
      PRESSURE_DROP,
      VISCOSITY_ETA,
      { key: "L", tex: "L", unit: "m" },
      { key: "R", tex: "R", unit: "m" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "dp", tex: "\\Delta p = \\frac{4\\eta L\\,u}{R^2 - r^2}" },
      { solvesFor: "eta", tex: "\\eta = \\frac{\\Delta p\\,(R^2 - r^2)}{4 L\\,u}" },
    ],
    relatedEquations: ["poiseuille-flow-rate", "newtons-law-of-viscosity", "reynolds-number"],
    terms: ["poiseuille-flow", "laminar-flow", "viscosity"],
  },
  {
    slug: "poiseuille-flow-rate",
    latex: "Q = \\frac{\\pi R^4\\,\\Delta p}{8\\eta L}",
    relatedTopicSlugs: [VISCOSITY],
    kind: "derived",
    symbols: [
      { key: "Q", tex: "Q", unit: "m³/s" },
      { key: "R", tex: "R", unit: "m" },
      PRESSURE_DROP,
      VISCOSITY_ETA,
      { key: "L", tex: "L", unit: "m" },
    ],
    forms: [
      { solvesFor: "dp", tex: "\\Delta p = \\frac{8\\eta L\\,Q}{\\pi R^4}" },
      { solvesFor: "R", tex: "R = \\left(\\frac{8\\eta L\\,Q}{\\pi\\,\\Delta p}\\right)^{1/4}" },
      { solvesFor: "eta", tex: "\\eta = \\frac{\\pi R^4\\,\\Delta p}{8 L\\,Q}" },
    ],
    relatedEquations: ["poiseuille-velocity-profile", "newtons-law-of-viscosity", "reynolds-number", "continuity-equation"],
    terms: ["poiseuille-flow", "viscosity", "laminar-flow"],
  },

  // ── Turbulence ────────────────────────────────────────────────────────────
  {
    slug: "navier-stokes-equation",
    latex:
      "\\rho\\left(\\frac{\\partial \\mathbf v}{\\partial t} + (\\mathbf v \\cdot \\nabla)\\,\\mathbf v\\right) = -\\nabla p + \\eta\\,\\nabla^2 \\mathbf v + \\mathbf f",
    relatedTopicSlugs: [TURBULENCE],
    kind: "law",
    symbols: [
      DENSITY,
      { key: "v", tex: "\\mathbf v", unit: "m/s" },
      { key: "t", tex: "t", unit: "s" },
      { key: "p", tex: "p", unit: "Pa" },
      VISCOSITY_ETA,
      { key: "f", tex: "\\mathbf f", unit: "N/m³" },
    ],
    forms: [],
    relatedEquations: ["incompressibility-condition", "newtons-second-law", "newtons-law-of-viscosity", "reynolds-number", "kolmogorov-energy-spectrum"],
    terms: ["navier-stokes-equations", "newtonian-fluid", "viscosity", "turbulence"],
  },
  {
    slug: "incompressibility-condition",
    latex: "\\nabla \\cdot \\mathbf v = 0",
    relatedTopicSlugs: [TURBULENCE],
    kind: "law",
    symbols: [{ key: "v", tex: "\\mathbf v", unit: "m/s" }],
    forms: [],
    relatedEquations: ["navier-stokes-equation", "continuity-equation"],
    terms: ["incompressible-flow", "navier-stokes-equations", "divergence"],
  },
  {
    slug: "kolmogorov-energy-spectrum",
    latex: "E(k) = C\\,\\varepsilon^{2/3}\\,k^{-5/3}",
    relatedTopicSlugs: [TURBULENCE],
    kind: "law",
    symbols: [
      { key: "E", tex: "E(k)", unit: "m³/s²" },
      { key: "C", tex: "C", unit: "1", value: "1.5" },
      { key: "epsilon", tex: "\\varepsilon", unit: "m²/s³" },
      { key: "k", tex: "k", unit: "rad/m" },
    ],
    forms: [
      { solvesFor: "epsilon", tex: "\\varepsilon = \\left(\\frac{E\\,k^{5/3}}{C}\\right)^{3/2}" },
      { solvesFor: "k", tex: "k = \\left(\\frac{C\\,\\varepsilon^{2/3}}{E}\\right)^{3/5}" },
    ],
    relatedEquations: ["navier-stokes-equation", "reynolds-number"],
    terms: ["kolmogorov-spectrum", "energy-cascade", "turbulence"],
  },
];
