// Classical mechanics · the-principle-of-least-action, the-lagrangian, the-hamiltonian and
// phase-space — equations for the index. `conjugate-momentum` and `energy-function`
// are older entries, inline in ../equations.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const LEAST_ACTION = "the-principle-of-least-action";
const LAGRANGIAN = "the-lagrangian";
const HAMILTONIAN = "the-hamiltonian";
const PHASE_SPACE = "phase-space";

export const equations: readonly Equation[] = [
  // ── Least action ──────────────────────────────────────────────────────────
  {
    slug: "snells-law-of-refraction",
    latex: "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2",
    relatedTopicSlugs: [LEAST_ACTION],
    kind: "law",
    symbols: [
      { key: "n1", tex: "n_1", unit: "1" },
      { key: "theta1", tex: "\\theta_1", unit: "rad" },
      { key: "n2", tex: "n_2", unit: "1" },
      { key: "theta2", tex: "\\theta_2", unit: "rad" },
    ],
    forms: [
      { solvesFor: "theta2", tex: "\\theta_2 = \\arcsin\\left(\\frac{n_1 \\sin\\theta_1}{n_2}\\right)" },
      { solvesFor: "theta1", tex: "\\theta_1 = \\arcsin\\left(\\frac{n_2 \\sin\\theta_2}{n_1}\\right)" },
      { solvesFor: "n2", tex: "n_2 = \\frac{n_1 \\sin\\theta_1}{\\sin\\theta_2}" },
      { solvesFor: "n1", tex: "n_1 = \\frac{n_2 \\sin\\theta_2}{\\sin\\theta_1}" },
    ],
    relatedEquations: ["refractive-index-from-phase-velocity", "raindrop-deviation-angle", "action-integral"],
    terms: ["fermats-principle", "refractive-index", "snells-law"],
  },
  {
    slug: "action-integral",
    latex: "S = \\int L\\,dt,\\qquad L = T - V",
    relatedTopicSlugs: [LEAST_ACTION, LAGRANGIAN],
    kind: "definition",
    symbols: [
      { key: "S", tex: "S", unit: "J·s" },
      { key: "L", tex: "L", unit: "J" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [],
    relatedEquations: ["lagrangian-definition", "euler-lagrange-equation", "snells-law-of-refraction"],
    terms: ["action", "principle-of-least-action", "stationary-action", "lagrangian"],
  },

  // ── The Lagrangian ────────────────────────────────────────────────────────
  {
    slug: "lagrangian-definition",
    latex: "L = T - V",
    relatedTopicSlugs: [LAGRANGIAN, LEAST_ACTION],
    kind: "definition",
    symbols: [
      { key: "L", tex: "L", unit: "J" },
      { key: "T", tex: "T", unit: "J" },
      { key: "V", tex: "V", unit: "J" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = L + V" },
      { solvesFor: "V", tex: "V = T - L" },
    ],
    relatedEquations: ["action-integral", "euler-lagrange-equation", "hamiltonian-total-energy", "pendulum-kinetic-energy", "pendulum-potential-energy"],
    terms: ["lagrangian", "kinetic-energy", "potential-energy"],
  },
  {
    slug: "euler-lagrange-equation",
    latex: "\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial \\dot q}\\right) - \\frac{\\partial L}{\\partial q} = 0",
    relatedTopicSlugs: [LAGRANGIAN, LEAST_ACTION],
    kind: "law",
    symbols: [
      { key: "L", tex: "L", unit: "J" },
      { key: "q", tex: "q", unit: "unit of the coordinate" },
      { key: "q_dot", tex: "\\dot q", unit: "unit of the coordinate per s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [],
    relatedEquations: ["lagrangian-definition", "action-integral", "conjugate-momentum", "pendulum-equation-of-motion", "hamiltons-equations", "newtons-second-law"],
    terms: ["euler-lagrange-equations", "lagrangian", "generalised-coordinates", "stationary-action"],
  },
  {
    slug: "double-pendulum-lagrangian",
    latex:
      "L = \\tfrac{1}{2}(m_1 + m_2)\\,L_1^2\\dot\\theta_1^2 + \\tfrac{1}{2} m_2 L_2^2\\dot\\theta_2^2 + m_2 L_1 L_2\\,\\dot\\theta_1\\dot\\theta_2\\cos(\\theta_1 - \\theta_2) + (m_1 + m_2)\\,g L_1\\cos\\theta_1 + m_2\\,g L_2\\cos\\theta_2",
    relatedTopicSlugs: [LAGRANGIAN],
    kind: "derived",
    symbols: [
      { key: "L", tex: "L", unit: "J" },
      { key: "m1", tex: "m_1", unit: "kg" },
      { key: "m2", tex: "m_2", unit: "kg" },
      { key: "L1", tex: "L_1", unit: "m" },
      { key: "L2", tex: "L_2", unit: "m" },
      { key: "theta1", tex: "\\theta_1", unit: "rad" },
      { key: "theta2", tex: "\\theta_2", unit: "rad" },
      { key: "theta1_dot", tex: "\\dot\\theta_1", unit: "rad/s" },
      { key: "theta2_dot", tex: "\\dot\\theta_2", unit: "rad/s" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
    ],
    forms: [],
    relatedEquations: ["lagrangian-definition", "euler-lagrange-equation", "pendulum-kinetic-energy", "pendulum-potential-energy", "lyapunov-divergence"],
    terms: ["lagrangian", "generalised-coordinates", "chaos"],
  },

  // ── The Hamiltonian ───────────────────────────────────────────────────────
  {
    slug: "hamiltonian-definition",
    latex: "H(q, p, t) = p\\,\\dot q - L(q, \\dot q, t)",
    relatedTopicSlugs: [HAMILTONIAN],
    kind: "definition",
    symbols: [
      { key: "H", tex: "H", unit: "J" },
      { key: "p", tex: "p", unit: "J·s per unit of the coordinate" },
      { key: "q_dot", tex: "\\dot q", unit: "unit of the coordinate per s" },
      { key: "L", tex: "L", unit: "J" },
    ],
    forms: [{ solvesFor: "L", tex: "L = p\\,\\dot q - H" }],
    relatedEquations: ["conjugate-momentum", "energy-function", "hamiltons-equations", "lagrangian-definition", "hamiltonian-total-energy"],
    terms: ["hamiltonian", "conjugate-momentum", "legendre-transform", "lagrangian"],
  },
  {
    slug: "hamiltons-equations",
    latex: "\\dot q = \\frac{\\partial H}{\\partial p},\\qquad \\dot p = -\\frac{\\partial H}{\\partial q}",
    relatedTopicSlugs: [HAMILTONIAN, PHASE_SPACE],
    kind: "law",
    symbols: [
      { key: "q", tex: "q", unit: "unit of the coordinate" },
      { key: "p", tex: "p", unit: "J·s per unit of the coordinate" },
      { key: "H", tex: "H", unit: "J" },
    ],
    forms: [],
    relatedEquations: ["hamiltonian-definition", "particle-hamiltonian", "euler-lagrange-equation", "poisson-bracket-time-evolution", "liouville-zero-divergence"],
    terms: ["hamiltons-equations", "hamiltonian", "phase-space", "conjugate-momentum"],
  },
  {
    slug: "particle-hamiltonian",
    latex: "H(q, p) = \\frac{p^2}{2m} + V(q)",
    relatedTopicSlugs: [HAMILTONIAN],
    kind: "derived",
    symbols: [
      { key: "H", tex: "H", unit: "J" },
      { key: "p", tex: "p", unit: "kg·m/s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "V", tex: "V(q)", unit: "J" },
    ],
    forms: [
      { solvesFor: "p", tex: "p = \\sqrt{2m\\,(H - V)}" },
      { solvesFor: "V", tex: "V = H - \\frac{p^2}{2m}" },
      { solvesFor: "m", tex: "m = \\frac{p^2}{2\\,(H - V)}" },
    ],
    relatedEquations: ["hamiltonian-definition", "hamiltons-equations", "hamiltonian-total-energy", "kinetic-energy", "linear-momentum"],
    terms: ["hamiltonian", "kinetic-energy", "potential-energy"],
  },
  {
    slug: "hamiltonian-total-energy",
    latex: "H = T + V",
    relatedTopicSlugs: [HAMILTONIAN],
    kind: "derived",
    symbols: [
      { key: "H", tex: "H", unit: "J" },
      { key: "T", tex: "T", unit: "J" },
      { key: "V", tex: "V", unit: "J" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = H - V" },
      { solvesFor: "V", tex: "V = H - T" },
    ],
    relatedEquations: ["lagrangian-definition", "hamiltonian-definition", "particle-hamiltonian", "energy-function", "mechanical-energy-conservation"],
    terms: ["hamiltonian", "conservation-of-energy", "noethers-theorem"],
  },
  {
    slug: "poisson-bracket",
    latex:
      "\\{f, g\\} = \\sum_i \\left( \\frac{\\partial f}{\\partial q_i}\\,\\frac{\\partial g}{\\partial p_i} - \\frac{\\partial f}{\\partial p_i}\\,\\frac{\\partial g}{\\partial q_i} \\right)",
    relatedTopicSlugs: [HAMILTONIAN],
    kind: "definition",
    symbols: [
      { key: "f", tex: "f", unit: "any" },
      { key: "g", tex: "g", unit: "any" },
      { key: "q_i", tex: "q_i", unit: "unit of the coordinate" },
      { key: "p_i", tex: "p_i", unit: "J·s per unit of the coordinate" },
    ],
    forms: [],
    relatedEquations: ["poisson-bracket-time-evolution", "hamiltons-equations"],
    terms: ["poisson-bracket", "phase-space", "symplectic"],
  },
  {
    slug: "poisson-bracket-time-evolution",
    latex: "\\frac{df}{dt} = \\{f, H\\} + \\frac{\\partial f}{\\partial t}",
    relatedTopicSlugs: [HAMILTONIAN],
    kind: "derived",
    symbols: [
      { key: "f", tex: "f", unit: "any" },
      { key: "H", tex: "H", unit: "J" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [],
    relatedEquations: ["poisson-bracket", "hamiltons-equations", "hamiltonian-total-energy"],
    terms: ["poisson-bracket", "hamiltonian", "hamiltons-equations"],
  },

  // ── Phase space ───────────────────────────────────────────────────────────
  {
    slug: "liouville-zero-divergence",
    latex:
      "\\frac{\\partial \\dot q}{\\partial q} + \\frac{\\partial \\dot p}{\\partial p} = \\frac{\\partial^2 H}{\\partial q\\,\\partial p} - \\frac{\\partial^2 H}{\\partial p\\,\\partial q} = 0",
    relatedTopicSlugs: [PHASE_SPACE, HAMILTONIAN],
    kind: "derived",
    symbols: [
      { key: "q", tex: "q", unit: "unit of the coordinate" },
      { key: "p", tex: "p", unit: "J·s per unit of the coordinate" },
      { key: "H", tex: "H", unit: "J" },
    ],
    forms: [],
    relatedEquations: ["hamiltons-equations", "lyapunov-divergence"],
    terms: ["liouvilles-theorem", "phase-space", "hamiltons-equations", "symplectic"],
  },
  {
    slug: "lyapunov-divergence",
    latex: "|\\delta z(t)| \\approx |\\delta z(0)|\\,e^{\\lambda t}",
    relatedTopicSlugs: [PHASE_SPACE],
    kind: "approximation",
    symbols: [
      { key: "dz", tex: "|\\delta z(t)|", unit: "unit of the phase-space distance" },
      { key: "dz0", tex: "|\\delta z(0)|", unit: "unit of the phase-space distance" },
      { key: "lambda", tex: "\\lambda", unit: "1/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [
      { solvesFor: "lambda", tex: "\\lambda \\approx \\frac{1}{t}\\ln\\frac{|\\delta z(t)|}{|\\delta z(0)|}" },
      { solvesFor: "t", tex: "t \\approx \\frac{1}{\\lambda}\\ln\\frac{|\\delta z(t)|}{|\\delta z(0)|}" },
    ],
    relatedEquations: ["liouville-zero-divergence", "double-pendulum-lagrangian"],
    terms: ["lyapunov-exponent", "chaos", "phase-space"],
  },
];
