import type { Equation } from "./types";
import { MECHANICS_MORE_EQUATIONS, circularMotion, frictionAndDrag, newtonsLaws, projectiles, rotatingFrames, straightLine } from "./classical-mechanics";
import { ELECTROMAGNETISM_EQUATIONS } from "./electromagnetism";
import { QUANTUM_EQUATIONS } from "./quantum";
import { RELATIVITY_EQUATIONS } from "./relativity";
import { THERMODYNAMICS_EQUATIONS } from "./thermodynamics";

/**
 * Structural metadata for every equation index page on the site.
 *
 * Localised prose (name, whatItSolves, whenToUse, whenNotTo, commonMistakes)
 * lives in messages/<locale>/equations/<slug>.json and is fetched via
 * getEquationStringsForLocale() in lib/problems/equation-strings.ts.
 *
 * Wave 3 orchestrator appends entries here based on the EQUATION_SLUGS
 * lists collected from Wave 2 topic agents.
 */
export const EQUATIONS: readonly Equation[] = [
  // Wave 3 orchestrator appends entries here.

  // ── Kinematics ────────────────────────────────────────────────────────────
  ...straightLine.equations,
  ...projectiles.equations,

  // ── Forces ────────────────────────────────────────────────────────────────
  ...newtonsLaws.equations,
  ...frictionAndDrag.equations,

  // ── Oscillations ──────────────────────────────────────────────────────────
  {
    slug: "small-angle-pendulum-period",
    latex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
    relatedTopicSlugs: ["the-simple-pendulum"],
    kind: "approximation",
    symbols: [
      { key: "T", tex: "T", unit: "s" },
      { key: "L", tex: "L", unit: "m" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
    ],
  },
  {
    slug: "pendulum-frequency",
    latex: "\\omega = \\sqrt{\\frac{g}{L}}",
    relatedTopicSlugs: ["the-simple-pendulum"],
    kind: "approximation",
    symbols: [
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "L", tex: "L", unit: "m" },
    ],
  },
  {
    slug: "pendulum-energy-conservation",
    latex: "mgh = \\tfrac{1}{2}mv^2",
    relatedTopicSlugs: ["the-simple-pendulum"],
    kind: "derived",
    symbols: [
      { key: "m", tex: "m", unit: "kg" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "h", tex: "h", unit: "m" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
  },
  {
    slug: "small-angle-period-correction",
    latex: "T \\approx T_0\\!\\left(1 + \\frac{\\theta_0^2}{16} + \\frac{11\\theta_0^4}{3072}\\right)",
    relatedTopicSlugs: ["the-simple-pendulum", "beyond-small-angles"],
    kind: "approximation",
    symbols: [
      { key: "T", tex: "T", unit: "s" },
      { key: "T0", tex: "T_0", unit: "s" },
      { key: "theta0", tex: "\\theta_0", unit: "rad" },
    ],
  },
  {
    slug: "large-angle-pendulum-period",
    latex: "T = 4\\sqrt{\\frac{L}{g}}\\,K\\!\\left(\\sin\\frac{\\theta_0}{2}\\right)",
    relatedTopicSlugs: ["beyond-small-angles"],
    kind: "derived",
    symbols: [
      { key: "T", tex: "T", unit: "s" },
      { key: "L", tex: "L", unit: "m" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "theta0", tex: "\\theta_0", unit: "rad" },
      { key: "K", tex: "K", unit: "1" },
    ],
  },
  {
    slug: "complete-elliptic-integral",
    latex: "K(k) = \\int_0^{\\pi/2}\\frac{d\\phi}{\\sqrt{1-k^2\\sin^2\\phi}}",
    relatedTopicSlugs: ["beyond-small-angles"],
  },
  {
    slug: "taylor-expansion-period",
    latex: "T = T_0\\sum_{n=0}^{\\infty}\\left[\\frac{(2n)!}{2^{2n}(n!)^2}\\right]^2\\theta_0^{2n}",
    relatedTopicSlugs: ["beyond-small-angles"],
  },
  {
    slug: "simple-harmonic-motion",
    latex: "x'' + \\omega^2 x = 0",
    relatedTopicSlugs: ["oscillators-everywhere"],
  },
  {
    slug: "spring-frequency",
    latex: "\\omega = \\sqrt{\\frac{k}{m}}",
    relatedTopicSlugs: ["oscillators-everywhere"],
    kind: "derived",
    symbols: [
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "k", tex: "k", unit: "N/m" },
      { key: "m", tex: "m", unit: "kg" },
    ],
  },
  {
    slug: "shm-energy",
    latex: "E = \\tfrac{1}{2}kA^2",
    relatedTopicSlugs: ["oscillators-everywhere"],
    kind: "derived",
    symbols: [
      { key: "E", tex: "E", unit: "J" },
      { key: "k", tex: "k", unit: "N/m" },
      { key: "A", tex: "A", unit: "m" },
    ],
  },
  {
    slug: "shm-position",
    latex: "x(t) = A\\cos(\\omega t + \\phi)",
    relatedTopicSlugs: ["oscillators-everywhere"],
    kind: "derived",
    symbols: [
      { key: "x", tex: "x", unit: "m" },
      { key: "A", tex: "A", unit: "m" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "t", tex: "t", unit: "s" },
      { key: "phi", tex: "\\phi", unit: "rad" },
    ],
  },
  {
    slug: "shm-velocity",
    latex: "v(t) = -A\\omega\\sin(\\omega t + \\phi)",
    relatedTopicSlugs: ["oscillators-everywhere"],
    kind: "derived",
    symbols: [
      { key: "v", tex: "v", unit: "m/s" },
      { key: "A", tex: "A", unit: "m" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "t", tex: "t", unit: "s" },
      { key: "phi", tex: "\\phi", unit: "rad" },
    ],
  },
  {
    slug: "shm-acceleration",
    latex: "a(t) = -A\\omega^2\\cos(\\omega t + \\phi)",
    relatedTopicSlugs: ["oscillators-everywhere"],
    kind: "derived",
    symbols: [
      { key: "a", tex: "a", unit: "m/s²" },
      { key: "A", tex: "A", unit: "m" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "t", tex: "t", unit: "s" },
      { key: "phi", tex: "\\phi", unit: "rad" },
    ],
  },
  {
    slug: "coupled-normal-modes",
    latex: "\\omega_1 = \\omega_0,\\quad \\omega_2 = \\sqrt{\\omega_0^2 + \\omega_C^2}",
    relatedTopicSlugs: ["oscillators-everywhere"],
    kind: "derived",
    symbols: [
      { key: "omega1", tex: "\\omega_1", unit: "rad/s" },
      { key: "omega2", tex: "\\omega_2", unit: "rad/s" },
      { key: "omega0", tex: "\\omega_0", unit: "rad/s" },
      { key: "omega_C", tex: "\\omega_C", unit: "rad/s" },
    ],
  },
  {
    slug: "damped-oscillator-position",
    latex: "x(t) = A_0 e^{-\\gamma t/2}\\cos(\\omega_1 t + \\phi)",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
    kind: "derived",
    symbols: [
      { key: "x", tex: "x", unit: "m" },
      { key: "A0", tex: "A_0", unit: "m" },
      { key: "gamma", tex: "\\gamma", unit: "1/s" },
      { key: "t", tex: "t", unit: "s" },
      // ω₁ is the damped frequency; ω_d is kept for the driving frequency, as the article writes it.
      // The key stays "omega_d": the solver expressions in equation-exprs.ts are keyed on it.
      { key: "omega_d", tex: "\\omega_1", unit: "rad/s" },
      { key: "phi", tex: "\\phi", unit: "rad" },
    ],
  },
  {
    slug: "damped-amplitude-decay",
    latex: "A(t) = A_0 e^{-\\gamma t/2}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
    kind: "derived",
    symbols: [
      { key: "A", tex: "A", unit: "m" },
      { key: "A0", tex: "A_0", unit: "m" },
      { key: "gamma", tex: "\\gamma", unit: "1/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
  },
  {
    slug: "q-factor",
    latex: "Q = \\frac{\\omega_0}{\\gamma}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
    kind: "definition",
    symbols: [
      { key: "Q", tex: "Q", unit: "1" },
      { key: "omega0", tex: "\\omega_0", unit: "rad/s" },
      { key: "gamma", tex: "\\gamma", unit: "1/s" },
    ],
  },
  {
    slug: "driven-oscillator-amplitude",
    latex: "A(\\omega_d) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\omega_d^2)^2+(\\gamma\\omega_d)^2}}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
    kind: "derived",
    symbols: [
      { key: "A", tex: "A", unit: "m" },
      { key: "F0", tex: "F_0", unit: "N" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "omega0", tex: "\\omega_0", unit: "rad/s" },
      { key: "omega_d", tex: "\\omega_d", unit: "rad/s" },
      { key: "gamma", tex: "\\gamma", unit: "1/s" },
    ],
  },
  {
    slug: "resonance",
    latex: "\\omega_d \\approx \\omega_0",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
  },
  {
    slug: "damped-natural-frequency",
    latex: "\\omega_1 = \\sqrt{\\omega_0^2 - \\gamma^2/4}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
    kind: "derived",
    symbols: [
      // ω₁ is the damped frequency; ω_d is kept for the driving frequency, as the article writes it.
      // The key stays "omega_d": the solver expressions in equation-exprs.ts are keyed on it.
      { key: "omega_d", tex: "\\omega_1", unit: "rad/s" },
      { key: "omega0", tex: "\\omega_0", unit: "rad/s" },
      { key: "gamma", tex: "\\gamma", unit: "1/s" },
    ],
  },
  // ── Electrostatics ───────────────────────────────────────────────────────
  ...ELECTROMAGNETISM_EQUATIONS,

  ...circularMotion.equations,
  ...rotatingFrames.equations,
  {
    slug: "work-constant-force",
    latex: "W = F\\,d\\cos\\theta",
    relatedTopicSlugs: ["energy-and-work"],
    kind: "definition",
    symbols: [
      { key: "W", tex: "W", unit: "J" },
      { key: "F", tex: "F", unit: "N" },
      { key: "d", tex: "d", unit: "m" },
      { key: "theta", tex: "\\theta", unit: "rad" },
    ],
  },
  {
    slug: "kinetic-energy",
    latex: "KE = \\tfrac{1}{2} m v^2",
    relatedTopicSlugs: ["energy-and-work"],
    kind: "definition",
    symbols: [
      { key: "KE", tex: "KE", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
  },
  {
    slug: "work-energy-theorem",
    latex: "W_{\\text{net}} = \\tfrac{1}{2} m v^2 - \\tfrac{1}{2} m v_0^2",
    relatedTopicSlugs: ["energy-and-work"],
    kind: "derived",
    symbols: [
      { key: "W_net", tex: "W_{\\text{net}}", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "v", unit: "m/s" },
      { key: "v0", tex: "v_0", unit: "m/s" },
    ],
  },
  {
    slug: "gravitational-potential-energy",
    latex: "PE = m g h",
    relatedTopicSlugs: ["energy-and-work"],
    kind: "approximation",
    symbols: [
      { key: "PE", tex: "PE", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "h", tex: "h", unit: "m" },
    ],
  },
  {
    slug: "spring-potential-energy",
    latex: "PE = \\tfrac{1}{2} k x^2",
    relatedTopicSlugs: ["energy-and-work"],
    kind: "derived",
    symbols: [
      { key: "PE", tex: "PE", unit: "J" },
      { key: "k", tex: "k", unit: "N/m" },
      { key: "x", tex: "x", unit: "m" },
    ],
  },
  {
    slug: "mechanical-power",
    latex: "P = \\frac{W}{t} = F v",
    relatedTopicSlugs: ["energy-and-work"],
    kind: "definition",
    symbols: [
      { key: "P", tex: "P", unit: "W" },
      { key: "W", tex: "W", unit: "J" },
      { key: "t", tex: "t", unit: "s" },
      { key: "F", tex: "F", unit: "N" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
  },
  {
    slug: "linear-momentum",
    latex: "\\vec p = m\\,\\vec v",
    relatedTopicSlugs: ["momentum-and-collisions"],
    kind: "definition",
    symbols: [
      { key: "p", tex: "\\vec p", unit: "kg·m/s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "\\vec v", unit: "m/s" },
    ],
  },
  {
    slug: "impulse-momentum",
    latex: "J = F\\,\\Delta t = \\Delta p",
    relatedTopicSlugs: ["momentum-and-collisions"],
    kind: "derived",
    symbols: [
      { key: "J", tex: "J", unit: "N·s" },
      { key: "F", tex: "F", unit: "N" },
      { key: "dt", tex: "\\Delta t", unit: "s" },
      { key: "dp", tex: "\\Delta p", unit: "kg·m/s" },
    ],
  },
  {
    slug: "momentum-conservation",
    latex: "m_1 \\vec v_1 + m_2 \\vec v_2 = m_1 \\vec v_1' + m_2 \\vec v_2'",
    relatedTopicSlugs: ["momentum-and-collisions"],
  },
  {
    slug: "perfectly-inelastic-collision",
    latex: "v' = \\frac{m_1 v_1 + m_2 v_2}{m_1 + m_2}",
    relatedTopicSlugs: ["momentum-and-collisions"],
    kind: "derived",
    symbols: [
      { key: "v_prime", tex: "v'", unit: "m/s" },
      { key: "m1", tex: "m_1", unit: "kg" },
      { key: "v1", tex: "v_1", unit: "m/s" },
      { key: "m2", tex: "m_2", unit: "kg" },
      { key: "v2", tex: "v_2", unit: "m/s" },
    ],
  },
  {
    slug: "elastic-collision-1d",
    latex: "v_1' = \\frac{m_1 - m_2}{m_1 + m_2}\\,v_1,\\qquad v_2' = \\frac{2 m_1}{m_1 + m_2}\\,v_1",
    relatedTopicSlugs: ["momentum-and-collisions"],
    kind: "derived",
    symbols: [
      { key: "v1_prime", tex: "v_1'", unit: "m/s" },
      { key: "v2_prime", tex: "v_2'", unit: "m/s" },
      { key: "m1", tex: "m_1", unit: "kg" },
      { key: "m2", tex: "m_2", unit: "kg" },
      { key: "v1", tex: "v_1", unit: "m/s" },
    ],
  },
  {
    slug: "center-of-mass",
    latex: "x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}",
    relatedTopicSlugs: ["momentum-and-collisions"],
    kind: "definition",
    symbols: [
      { key: "x_cm", tex: "x_{\\text{cm}}", unit: "m" },
      { key: "m1", tex: "m_1", unit: "kg" },
      { key: "x1", tex: "x_1", unit: "m" },
      { key: "m2", tex: "m_2", unit: "kg" },
      { key: "x2", tex: "x_2", unit: "m" },
    ],
  },
  {
    slug: "angular-momentum-point",
    latex: "L = m v r \\sin\\theta",
    relatedTopicSlugs: ["angular-momentum"],
    kind: "definition",
    symbols: [
      { key: "L", tex: "L", unit: "kg·m²/s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "v", unit: "m/s" },
      { key: "r", tex: "r", unit: "m" },
      { key: "theta", tex: "\\theta", unit: "rad" },
    ],
  },
  {
    slug: "angular-momentum-rigid",
    latex: "L = I\\,\\omega",
    relatedTopicSlugs: ["angular-momentum"],
    kind: "derived",
    symbols: [
      { key: "L", tex: "L", unit: "kg·m²/s" },
      { key: "I", tex: "I", unit: "kg·m²" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
    ],
  },
  {
    slug: "angular-momentum-conservation",
    latex: "I_1 \\omega_1 = I_2 \\omega_2",
    relatedTopicSlugs: ["angular-momentum"],
    kind: "law",
    symbols: [
      { key: "I1", tex: "I_1", unit: "kg·m²" },
      { key: "omega1", tex: "\\omega_1", unit: "rad/s" },
      { key: "I2", tex: "I_2", unit: "kg·m²" },
      { key: "omega2", tex: "\\omega_2", unit: "rad/s" },
    ],
  },
  {
    slug: "torque-angular-momentum",
    latex: "\\tau = \\frac{dL}{dt}",
    relatedTopicSlugs: ["angular-momentum"],
  },
  {
    slug: "rotational-kinetic-energy",
    latex: "KE = \\tfrac{1}{2} I \\omega^2 = \\frac{L^2}{2I}",
    relatedTopicSlugs: ["angular-momentum"],
    kind: "derived",
    symbols: [
      { key: "KE", tex: "KE", unit: "J" },
      { key: "I", tex: "I", unit: "kg·m²" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "L", tex: "L", unit: "kg·m²/s" },
    ],
  },
  {
    slug: "areal-velocity",
    latex: "\\frac{dA}{dt} = \\frac{L}{2m}",
    relatedTopicSlugs: ["angular-momentum", "kepler"],
    kind: "derived",
    symbols: [
      { key: "dAdt", tex: "\\frac{dA}{dt}", unit: "m²/s" },
      { key: "L", tex: "L", unit: "kg·m²/s" },
      { key: "m", tex: "m", unit: "kg" },
    ],
  },
  {
    slug: "conjugate-momentum",
    latex: "p_q = \\frac{\\partial L}{\\partial \\dot q}",
    relatedTopicSlugs: ["noethers-theorem", "the-hamiltonian"],
  },
  {
    slug: "noether-charge",
    latex: "Q = \\sum_i \\frac{\\partial L}{\\partial \\dot q_i}\\,\\delta q_i",
    relatedTopicSlugs: ["noethers-theorem"],
  },
  {
    slug: "energy-function",
    latex: "E = \\sum_i \\dot q_i\\,\\frac{\\partial L}{\\partial \\dot q_i} - L",
    relatedTopicSlugs: ["noethers-theorem"],
  },
  // ── Mechanics, second pass (lib/content/classical-mechanics/) ────────────
  ...MECHANICS_MORE_EQUATIONS,
  ...QUANTUM_EQUATIONS,
  ...RELATIVITY_EQUATIONS,
  ...THERMODYNAMICS_EQUATIONS,
];

export function getEquation(slug: string): Equation | undefined {
  return EQUATIONS.find((e) => e.slug === slug);
}

export function getEquationsForTopic(topicSlug: string): readonly Equation[] {
  return EQUATIONS.filter((e) => e.relatedTopicSlugs.includes(topicSlug));
}
