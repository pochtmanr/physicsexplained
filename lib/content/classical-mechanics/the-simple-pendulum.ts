// Classical mechanics · the-simple-pendulum, beyond-small-angles and damped-and-driven-oscillations —
// equations added to the index after the first pass. The older entries of these topics
// (small-angle-pendulum-period, large-angle-pendulum-period, q-factor, …) are inline in ../equations.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const PENDULUM = "the-simple-pendulum";
const LARGE_ANGLES = "beyond-small-angles";
const DAMPED = "damped-and-driven-oscillations";
const GRAVITY = { key: "g", tex: "g", unit: "m/s²", value: "9.80665" } as const;
const LENGTH = { key: "L", tex: "L", unit: "m" } as const;
const MASS = { key: "m", tex: "m", unit: "kg" } as const;
const ANGLE = { key: "theta", tex: "\\theta", unit: "rad" } as const;
const RELEASE_ANGLE = { key: "theta0", tex: "\\theta_0", unit: "rad" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "pendulum-restoring-force",
    latex: "F = -\\,m g \\sin\\theta",
    relatedTopicSlugs: [PENDULUM],
    kind: "derived",
    symbols: [{ key: "F", tex: "F", unit: "N" }, MASS, GRAVITY, ANGLE],
    forms: [
      { solvesFor: "m", tex: "m = -\\frac{F}{g\\sin\\theta}" },
      { solvesFor: "theta", tex: "\\theta = \\arcsin\\left(-\\frac{F}{m g}\\right)" },
    ],
    relatedEquations: ["pendulum-equation-of-motion", "weight-equation", "small-angle-pendulum-period"],
    terms: ["restoring-force", "weight"],
  },
  {
    slug: "pendulum-equation-of-motion",
    latex: "\\frac{d^2\\theta}{dt^2} = -\\frac{g}{L}\\,\\sin\\theta",
    relatedTopicSlugs: [PENDULUM, LARGE_ANGLES, "the-lagrangian"],
    kind: "derived",
    symbols: [ANGLE, { key: "t", tex: "t", unit: "s" }, GRAVITY, LENGTH],
    forms: [],
    relatedEquations: ["pendulum-restoring-force", "sine-series", "simple-harmonic-motion", "large-angle-pendulum-period", "euler-lagrange-equation"],
    terms: ["restoring-force", "nonlinear-dynamics", "simple-harmonic-oscillator"],
  },
  {
    slug: "sine-series",
    latex: "\\sin\\theta = \\theta - \\frac{\\theta^3}{6} + \\frac{\\theta^5}{120} - \\dots",
    relatedTopicSlugs: [PENDULUM, LARGE_ANGLES],
    kind: "approximation",
    symbols: [ANGLE],
    forms: [],
    relatedEquations: ["pendulum-equation-of-motion", "small-angle-pendulum-period", "small-angle-period-correction"],
    terms: ["isochronism", "restoring-force"],
  },
  {
    slug: "small-angle-pendulum-motion",
    latex: "\\theta(t) = \\theta_0 \\cos(\\omega t), \\qquad \\omega = \\sqrt{\\frac{g}{L}}",
    relatedTopicSlugs: [PENDULUM],
    kind: "approximation",
    symbols: [
      ANGLE,
      RELEASE_ANGLE,
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "t", tex: "t", unit: "s" },
      GRAVITY,
      LENGTH,
    ],
    forms: [{ solvesFor: "theta0", tex: "\\theta_0 = \\frac{\\theta}{\\cos(\\omega t)}" }],
    relatedEquations: ["pendulum-frequency", "small-angle-pendulum-period", "shm-position", "simple-harmonic-motion"],
    terms: ["simple-harmonic-oscillator", "isochronism"],
  },
  {
    slug: "frequency-from-period",
    latex: "f = \\frac{1}{T}",
    relatedTopicSlugs: [PENDULUM],
    kind: "definition",
    symbols: [
      { key: "f", tex: "f", unit: "Hz" },
      { key: "T", tex: "T", unit: "s" },
    ],
    forms: [{ solvesFor: "T", tex: "T = \\frac{1}{f}" }],
    relatedEquations: ["angular-speed-from-period", "small-angle-pendulum-period"],
    terms: ["frequency"],
  },
  {
    slug: "pendulum-maximum-speed",
    latex: "v_{\\max} = \\sqrt{2 g L\\,(1 - \\cos\\theta_0)}",
    relatedTopicSlugs: [PENDULUM],
    kind: "derived",
    symbols: [{ key: "v_max", tex: "v_{\\max}", unit: "m/s" }, GRAVITY, LENGTH, RELEASE_ANGLE],
    forms: [
      { solvesFor: "theta0", tex: "\\theta_0 = \\arccos\\left(1 - \\frac{v_{\\max}^2}{2 g L}\\right)" },
      { solvesFor: "L", tex: "L = \\frac{v_{\\max}^2}{2 g\\,(1 - \\cos\\theta_0)}" },
    ],
    relatedEquations: ["pendulum-energy-conservation", "pendulum-potential-energy", "speed-from-fall-height", "mechanical-energy-conservation"],
    terms: ["kinetic-energy", "potential-energy", "conservation-of-energy"],
  },
  {
    slug: "pendulum-kinetic-energy",
    latex: "T = \\tfrac{1}{2}\\,m L^2 \\dot\\theta^2",
    relatedTopicSlugs: [LARGE_ANGLES, "the-lagrangian"],
    kind: "derived",
    symbols: [
      { key: "T", tex: "T", unit: "J" },
      MASS,
      LENGTH,
      { key: "theta_dot", tex: "\\dot\\theta", unit: "rad/s" },
    ],
    forms: [
      { solvesFor: "theta_dot", tex: "\\dot\\theta = \\sqrt{\\frac{2T}{m L^2}}" },
      { solvesFor: "m", tex: "m = \\frac{2T}{L^2 \\dot\\theta^2}" },
      { solvesFor: "L", tex: "L = \\sqrt{\\frac{2T}{m \\dot\\theta^2}}" },
    ],
    relatedEquations: ["pendulum-potential-energy", "kinetic-energy", "rotational-kinetic-energy", "lagrangian-definition"],
    terms: ["kinetic-energy", "phase-portrait"],
  },
  {
    slug: "pendulum-potential-energy",
    latex: "U = m g L\\,(1 - \\cos\\theta)",
    relatedTopicSlugs: [LARGE_ANGLES, "the-lagrangian"],
    kind: "derived",
    symbols: [{ key: "U", tex: "U", unit: "J" }, MASS, GRAVITY, LENGTH, ANGLE],
    forms: [
      { solvesFor: "theta", tex: "\\theta = \\arccos\\left(1 - \\frac{U}{m g L}\\right)" },
      { solvesFor: "L", tex: "L = \\frac{U}{m g\\,(1 - \\cos\\theta)}" },
      { solvesFor: "m", tex: "m = \\frac{U}{g L\\,(1 - \\cos\\theta)}" },
    ],
    relatedEquations: ["pendulum-kinetic-energy", "gravitational-potential-energy", "pendulum-maximum-speed", "lagrangian-definition"],
    terms: ["potential-energy", "potential-well", "separatrix"],
  },
  {
    slug: "damped-oscillator-equation",
    latex: "x'' + \\gamma x' + \\omega_0^2 x = 0",
    relatedTopicSlugs: [DAMPED],
    kind: "law",
    symbols: [
      { key: "x", tex: "x", unit: "m" },
      { key: "gamma", tex: "\\gamma", unit: "1/s" },
      { key: "omega0", tex: "\\omega_0", unit: "rad/s" },
    ],
    forms: [],
    relatedEquations: ["simple-harmonic-motion", "damped-oscillator-position", "damped-natural-frequency", "q-factor", "critical-damping"],
    terms: ["damping", "simple-harmonic-oscillator"],
  },
  {
    slug: "critical-damping",
    latex: "\\gamma = 2\\,\\omega_0",
    relatedTopicSlugs: [DAMPED],
    kind: "derived",
    symbols: [
      { key: "gamma", tex: "\\gamma", unit: "1/s" },
      { key: "omega0", tex: "\\omega_0", unit: "rad/s" },
    ],
    forms: [{ solvesFor: "omega0", tex: "\\omega_0 = \\frac{\\gamma}{2}" }],
    relatedEquations: ["damped-oscillator-equation", "damped-natural-frequency", "q-factor"],
    terms: ["damping", "q-factor"],
  },
];
