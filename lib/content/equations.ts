import type { Equation } from "./types";
import { QUANTUM_EQUATIONS } from "./quantum";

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
  {
    slug: "velocity-time-relation",
    latex: "v = v_0 + at",
    relatedTopicSlugs: ["motion-in-a-straight-line"],
  },
  {
    slug: "position-time-relation",
    latex: "d = v_0 t + \\tfrac{1}{2}at^2",
    relatedTopicSlugs: ["motion-in-a-straight-line"],
  },
  {
    slug: "kinematic-v-squared",
    latex: "v^2 = v_0^2 + 2ad",
    relatedTopicSlugs: ["motion-in-a-straight-line"],
  },
  {
    slug: "relative-velocity-1d",
    latex: "v_{close} = v_A + v_B",
    relatedTopicSlugs: ["motion-in-a-straight-line"],
  },
  {
    slug: "quadratic-formula",
    latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}",
    relatedTopicSlugs: ["motion-in-a-straight-line"],
  },
  {
    slug: "velocity-decomposition",
    latex: "v_x = v_0\\cos\\theta,\\; v_y = v_0\\sin\\theta",
    relatedTopicSlugs: ["vectors-and-projectile-motion"],
  },
  {
    slug: "projectile-time-of-flight",
    latex: "T = \\frac{2v_0\\sin\\theta}{g}",
    relatedTopicSlugs: ["vectors-and-projectile-motion"],
  },
  {
    slug: "projectile-range",
    latex: "R = \\frac{v_0^2\\sin 2\\theta}{g}",
    relatedTopicSlugs: ["vectors-and-projectile-motion"],
  },
  {
    slug: "projectile-peak-height",
    latex: "H = \\frac{(v_0\\sin\\theta)^2}{2g}",
    relatedTopicSlugs: ["vectors-and-projectile-motion"],
  },
  {
    slug: "kinematic-equations",
    latex: "v = v_0 + at,\\; d = v_0 t + \\tfrac{1}{2}at^2,\\; v^2 = v_0^2 + 2ad",
    relatedTopicSlugs: ["vectors-and-projectile-motion"],
  },
  {
    slug: "complementary-angles",
    latex: "\\sin 2\\theta = \\sin(\\pi - 2\\theta)",
    relatedTopicSlugs: ["vectors-and-projectile-motion"],
  },

  // ── Forces ────────────────────────────────────────────────────────────────
  {
    slug: "newtons-second-law",
    latex: "F = ma",
    relatedTopicSlugs: ["newtons-three-laws"],
  },
  {
    slug: "weight-equation",
    latex: "W = mg",
    relatedTopicSlugs: ["newtons-three-laws"],
  },
  {
    slug: "friction-force",
    latex: "F_f = \\mu N",
    relatedTopicSlugs: ["newtons-three-laws", "friction-and-drag"],
  },
  {
    slug: "kinetic-friction",
    latex: "F_k = \\mu_k N",
    relatedTopicSlugs: ["friction-and-drag"],
  },
  {
    slug: "net-force-summation",
    latex: "\\sum F = F_1 + F_2 + \\cdots",
    relatedTopicSlugs: ["newtons-three-laws"],
  },
  {
    slug: "newtons-third-law",
    latex: "F_{12} = -F_{21}",
    relatedTopicSlugs: ["newtons-three-laws"],
  },
  {
    slug: "drag-force-linear",
    latex: "F_d = bv",
    relatedTopicSlugs: ["friction-and-drag"],
  },
  {
    slug: "drag-force-quadratic",
    latex: "F_d = \\tfrac{1}{2}\\rho C_d A v^2",
    relatedTopicSlugs: ["friction-and-drag"],
  },
  {
    slug: "terminal-velocity",
    latex: "v_t = \\frac{mg}{b}\\text{ (linear)},\\quad v_t = \\sqrt{\\frac{2mg}{\\rho C_d A}}\\text{ (quadratic)}",
    relatedTopicSlugs: ["friction-and-drag"],
  },

  // ── Oscillations ──────────────────────────────────────────────────────────
  {
    slug: "small-angle-pendulum-period",
    latex: "T = 2\\pi\\sqrt{\\frac{L}{g}}",
    relatedTopicSlugs: ["the-simple-pendulum"],
  },
  {
    slug: "pendulum-frequency",
    latex: "\\omega = \\sqrt{\\frac{g}{L}}",
    relatedTopicSlugs: ["the-simple-pendulum"],
  },
  {
    slug: "pendulum-energy-conservation",
    latex: "mgh = \\tfrac{1}{2}mv^2",
    relatedTopicSlugs: ["the-simple-pendulum"],
  },
  {
    slug: "small-angle-period-correction",
    latex: "T \\approx T_0\\!\\left(1 + \\frac{\\theta_0^2}{16} + \\frac{11\\theta_0^4}{3072}\\right)",
    relatedTopicSlugs: ["the-simple-pendulum", "beyond-small-angles"],
  },
  {
    slug: "large-angle-pendulum-period",
    latex: "T = 4\\sqrt{\\frac{L}{g}}\\,K\\!\\left(\\sin\\frac{\\theta_0}{2}\\right)",
    relatedTopicSlugs: ["beyond-small-angles"],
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
  },
  {
    slug: "shm-energy",
    latex: "E = \\tfrac{1}{2}kA^2",
    relatedTopicSlugs: ["oscillators-everywhere"],
  },
  {
    slug: "shm-position",
    latex: "x(t) = A\\cos(\\omega t + \\phi)",
    relatedTopicSlugs: ["oscillators-everywhere"],
  },
  {
    slug: "shm-velocity",
    latex: "v(t) = -A\\omega\\sin(\\omega t + \\phi)",
    relatedTopicSlugs: ["oscillators-everywhere"],
  },
  {
    slug: "shm-acceleration",
    latex: "a(t) = -A\\omega^2\\cos(\\omega t + \\phi)",
    relatedTopicSlugs: ["oscillators-everywhere"],
  },
  {
    slug: "coupled-normal-modes",
    latex: "\\omega_1 = \\omega_0,\\quad \\omega_2 = \\sqrt{\\omega_0^2 + \\omega_C^2}",
    relatedTopicSlugs: ["oscillators-everywhere"],
  },
  {
    slug: "damped-oscillator-position",
    latex: "x(t) = A_0 e^{-\\gamma t/2}\\cos(\\omega_d t + \\phi)",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
  },
  {
    slug: "damped-amplitude-decay",
    latex: "A(t) = A_0 e^{-\\gamma t/2}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
  },
  {
    slug: "q-factor",
    latex: "Q = \\frac{\\omega_0}{\\gamma}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
  },
  {
    slug: "driven-oscillator-amplitude",
    latex: "A(\\omega_d) = \\frac{F_0/m}{\\sqrt{(\\omega_0^2-\\omega_d^2)^2+(\\gamma\\omega_d)^2}}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
  },
  {
    slug: "resonance",
    latex: "\\omega_d \\approx \\omega_0",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
  },
  {
    slug: "damped-natural-frequency",
    latex: "\\omega_d = \\sqrt{\\omega_0^2 - \\gamma^2/4}",
    relatedTopicSlugs: ["damped-and-driven-oscillations"],
  },
  // ── Electrostatics ───────────────────────────────────────────────────────
  {
    slug: "coulombs-law",
    latex: "F = k\\,\\frac{|q_1 q_2|}{r^2}",
    relatedTopicSlugs: ["coulombs-law"],
  },
  {
    slug: "coulomb-superposition",
    latex: "\\vec F = \\sum_i \\vec F_i",
    relatedTopicSlugs: ["coulombs-law"],
  },
  {
    slug: "electric-field-point-charge",
    latex: "E = k\\,\\frac{|q|}{r^2}",
    relatedTopicSlugs: ["the-electric-field"],
  },
  {
    slug: "electric-force-from-field",
    latex: "\\vec F = q\\,\\vec E",
    relatedTopicSlugs: ["the-electric-field"],
  },
  {
    slug: "electric-field-superposition",
    latex: "\\vec E = \\sum_i k\\,\\frac{q_i}{r_i^2}\\,\\hat r_i",
    relatedTopicSlugs: ["the-electric-field"],
  },
  {
    slug: "gauss-law",
    latex: "\\oint_S \\vec E \\cdot d\\vec A = \\frac{Q_{\\text{enc}}}{\\varepsilon_0}",
    relatedTopicSlugs: ["gauss-law"],
  },
  {
    slug: "gauss-spherical-field",
    latex: "E = \\frac{Q_{\\text{enc}}}{4\\pi\\varepsilon_0\\, r^2}",
    relatedTopicSlugs: ["gauss-law"],
  },
  {
    slug: "gauss-line-charge-field",
    latex: "E = \\frac{\\lambda}{2\\pi\\varepsilon_0\\, r}",
    relatedTopicSlugs: ["gauss-law"],
  },
  {
    slug: "gauss-plane-field",
    latex: "E = \\frac{\\sigma}{2\\varepsilon_0}",
    relatedTopicSlugs: ["gauss-law"],
  },
  {
    slug: "electric-potential-point-charge",
    latex: "V = k\\,\\frac{q}{r}",
    relatedTopicSlugs: ["electric-potential"],
  },
  {
    slug: "potential-difference-uniform-field",
    latex: "\\Delta V = E\\,d",
    relatedTopicSlugs: ["electric-potential", "capacitance-and-field-energy"],
  },
  {
    slug: "electric-potential-energy",
    latex: "U = qV = k\\,\\frac{qQ}{r}",
    relatedTopicSlugs: ["electric-potential"],
  },
  {
    slug: "capacitance-definition",
    latex: "C = \\frac{Q}{V}",
    relatedTopicSlugs: ["capacitance-and-field-energy"],
  },
  {
    slug: "capacitance-parallel-plate",
    latex: "C = \\frac{\\kappa\\,\\varepsilon_0 A}{d}",
    relatedTopicSlugs: ["capacitance-and-field-energy"],
  },
  {
    slug: "capacitor-energy",
    latex: "U = \\tfrac{1}{2} C V^2",
    relatedTopicSlugs: ["capacitance-and-field-energy"],
  },
  {
    slug: "field-energy-density",
    latex: "u = \\tfrac{1}{2}\\varepsilon_0 E^2",
    relatedTopicSlugs: ["capacitance-and-field-energy"],
  },
  {
    slug: "conductor-surface-field",
    latex: "E = \\frac{\\sigma}{\\varepsilon_0}",
    relatedTopicSlugs: ["conductors-and-shielding"],
  },
  {
    slug: "image-charge-plane-force",
    latex: "F = k\\,\\frac{q^2}{(2d)^2}",
    relatedTopicSlugs: ["method-of-images"],
  },
  {
    slug: "image-charge-sphere",
    latex: "q' = -q\\,\\frac{R}{a}, \\quad b = \\frac{R^2}{a}",
    relatedTopicSlugs: ["method-of-images"],
  },
  {
    slug: "induced-charge-plane",
    latex: "\\sigma(x) = -\\frac{q\\,d}{2\\pi\\,(x^2 + d^2)^{3/2}}",
    relatedTopicSlugs: ["method-of-images"],
  },
  {
    slug: "centripetal-acceleration",
    latex: "a_c = \\frac{v^2}{r} = \\omega^2 r",
    relatedTopicSlugs: ["circular-motion"],
  },
  {
    slug: "centripetal-force",
    latex: "F_c = \\frac{m v^2}{r}",
    relatedTopicSlugs: ["circular-motion"],
  },
  {
    slug: "angular-speed-from-period",
    latex: "\\omega = \\frac{2\\pi}{T}",
    relatedTopicSlugs: ["circular-motion"],
  },
  {
    slug: "tangential-speed",
    latex: "v = \\omega r",
    relatedTopicSlugs: ["circular-motion"],
  },
  {
    slug: "fictitious-force-linear",
    latex: "\\vec F_{\\text{fict}} = -m\\,\\vec a_{\\text{frame}}",
    relatedTopicSlugs: ["non-inertial-frames"],
  },
  {
    slug: "centrifugal-force",
    latex: "F_{\\text{cf}} = m\\,\\omega^2 r",
    relatedTopicSlugs: ["non-inertial-frames"],
  },
  {
    slug: "coriolis-force",
    latex: "\\vec F_{\\text{C}} = -2m\\,\\vec\\Omega \\times \\vec v_{\\text{rot}}",
    relatedTopicSlugs: ["non-inertial-frames"],
  },
  {
    slug: "foucault-period",
    latex: "T_F = \\frac{T_{\\text{day}}}{\\sin\\lambda}",
    relatedTopicSlugs: ["non-inertial-frames"],
  },
  {
    slug: "work-constant-force",
    latex: "W = F\\,d\\cos\\theta",
    relatedTopicSlugs: ["energy-and-work"],
  },
  {
    slug: "kinetic-energy",
    latex: "KE = \\tfrac{1}{2} m v^2",
    relatedTopicSlugs: ["energy-and-work"],
  },
  {
    slug: "work-energy-theorem",
    latex: "W_{\\text{net}} = \\tfrac{1}{2} m v^2 - \\tfrac{1}{2} m v_0^2",
    relatedTopicSlugs: ["energy-and-work"],
  },
  {
    slug: "gravitational-potential-energy",
    latex: "PE = m g h",
    relatedTopicSlugs: ["energy-and-work"],
  },
  {
    slug: "spring-potential-energy",
    latex: "PE = \\tfrac{1}{2} k x^2",
    relatedTopicSlugs: ["energy-and-work"],
  },
  {
    slug: "mechanical-power",
    latex: "P = \\frac{W}{t} = F v",
    relatedTopicSlugs: ["energy-and-work"],
  },
  {
    slug: "linear-momentum",
    latex: "\\vec p = m\\,\\vec v",
    relatedTopicSlugs: ["momentum-and-collisions"],
  },
  {
    slug: "impulse-momentum",
    latex: "J = F\\,\\Delta t = \\Delta p",
    relatedTopicSlugs: ["momentum-and-collisions"],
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
  },
  {
    slug: "elastic-collision-1d",
    latex: "v_1' = \\frac{m_1 - m_2}{m_1 + m_2}\\,v_1,\\qquad v_2' = \\frac{2 m_1}{m_1 + m_2}\\,v_1",
    relatedTopicSlugs: ["momentum-and-collisions"],
  },
  {
    slug: "center-of-mass",
    latex: "x_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}",
    relatedTopicSlugs: ["momentum-and-collisions"],
  },
  {
    slug: "angular-momentum-point",
    latex: "L = m v r \\sin\\theta",
    relatedTopicSlugs: ["angular-momentum"],
  },
  {
    slug: "angular-momentum-rigid",
    latex: "L = I\\,\\omega",
    relatedTopicSlugs: ["angular-momentum"],
  },
  {
    slug: "angular-momentum-conservation",
    latex: "I_1 \\omega_1 = I_2 \\omega_2",
    relatedTopicSlugs: ["angular-momentum"],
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
  },
  {
    slug: "areal-velocity",
    latex: "\\frac{dA}{dt} = \\frac{L}{2m}",
    relatedTopicSlugs: ["angular-momentum"],
  },
  {
    slug: "conjugate-momentum",
    latex: "p_q = \\frac{\\partial L}{\\partial \\dot q}",
    relatedTopicSlugs: ["noethers-theorem"],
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
  ...QUANTUM_EQUATIONS,
];

export function getEquation(slug: string): Equation | undefined {
  return EQUATIONS.find((e) => e.slug === slug);
}

export function getEquationsForTopic(topicSlug: string): readonly Equation[] {
  return EQUATIONS.filter((e) => e.relatedTopicSlugs.includes(topicSlug));
}
