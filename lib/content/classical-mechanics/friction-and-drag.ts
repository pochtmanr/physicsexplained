// Classical mechanics § 01 · friction-and-drag — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/classical-mechanics/<topic>/<id>.json. Standards: docs/classical-mechanics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  StaticKineticScene: {
    namespace: "staticKinetic",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "push", color: "var(--color-amber)" },
      { key: "friction", color: "var(--color-magenta)" },
      { key: "limit" },
      { key: "kinetic" },
      { key: "acceleration" },
    ],
    controls: [{ key: "surface" }, { key: "mass" }, { key: "scrub" }],
    formulas: [
      { key: "static", tex: "f_s = F_{\\text{push}} \\le \\mu_s N" },
      { key: "kinetic", tex: "f_k = \\mu_k N" },
    ],
    trySteps: 3,
    terms: ["static-friction", "kinetic-friction", "normal-force"],
    physicists: ["guillaume-amontons", "charles-augustin-de-coulomb"],
    equations: ["static-friction", "kinetic-friction"],
    problems: ["friction-and-drag-easy-friction-force-on-flat-surface"],
  },
  FrictionRampScene: {
    namespace: "frictionRamp",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "critical", color: "var(--color-cyan)" },
      { key: "pull", color: "var(--color-amber)" },
      { key: "friction", color: "var(--color-magenta)" },
      { key: "muKinetic" },
      { key: "acceleration" },
      { key: "speed" },
    ],
    controls: [{ key: "angle" }, { key: "muStatic" }],
    formulas: [
      { key: "threshold", tex: "\\tan\\theta \\le \\mu_s" },
      { key: "slide", tex: "a = g\\,(\\sin\\theta - \\mu_k\\cos\\theta)" },
    ],
    trySteps: 3,
    terms: ["static-friction", "kinetic-friction", "friction"],
    physicists: ["guillaume-amontons"],
    equations: ["angle-of-repose", "sliding-acceleration-on-slope"],
    problems: ["friction-and-drag-medium-acceleration-on-rough-ramp"],
  },
  DragRegimesScene: {
    namespace: "dragRegimes",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "crossover", color: "var(--color-cyan)" },
      { key: "linear", color: "var(--color-amber)" },
      { key: "quadratic", color: "var(--color-magenta)" },
      { key: "total", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "b" }, { key: "k" }],
    formulas: [
      { key: "total", tex: "F_d = b\\,v + k\\,v^2" },
      { key: "crossover", tex: "v_\\times = \\dfrac{b}{k}" },
    ],
    trySteps: 3,
    terms: ["drag", "reynolds-number", "stokes-law", "viscosity", "drag-coefficient"],
    physicists: ["george-gabriel-stokes", "isaac-newton", "osborne-reynolds"],
    equations: ["drag-force-linear", "drag-force-quadratic", "reynolds-number"],
    problems: [],
  },
  TerminalVelocityScene: {
    namespace: "terminalVelocity",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "speed", color: "var(--color-cyan)" },
      { key: "terminal" },
      { key: "tau" },
      { key: "forces" },
      { key: "other", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "law" }, { key: "drag" }, { key: "scrub" }],
    formulas: [
      { key: "motion", tex: "m\\,\\dfrac{dv}{dt} = m g - b v" },
      { key: "solution", tex: "v(t) = v_t\\left(1 - e^{-t/\\tau}\\right),\\quad \\tau = \\dfrac{v_t}{g}" },
      { key: "quadratic", tex: "v(t) = v_t\\tanh\\dfrac{t}{\\tau},\\quad \\tau = \\dfrac{v_t}{g}" },
    ],
    trySteps: 3,
    terms: ["terminal-velocity", "drag", "stokes-law"],
    physicists: ["george-gabriel-stokes", "isaac-newton"],
    equations: ["terminal-velocity", "fall-with-linear-drag", "fall-with-quadratic-drag"],
    problems: [
      "friction-and-drag-hard-terminal-velocity-stokes-sphere",
      "friction-and-drag-exam-terminal-velocity-quadratic-drag",
    ],
  },
};

const TOPIC = "friction-and-drag";
const N = { key: "N", tex: "N", unit: "N" };
const MU_S = { key: "mu_s", tex: "\\mu_s", unit: "1" };
const MU_K = { key: "mu_k", tex: "\\mu_k", unit: "1" };
const THETA = { key: "theta", tex: "\\theta", unit: "rad" };
const G = { key: "g", tex: "g", unit: "m/s²", value: "9.80665" };
const M = { key: "m", tex: "m", unit: "kg" };
const V = { key: "v", tex: "v", unit: "m/s" };
const V_T = { key: "v_t", tex: "v_t", unit: "m/s" };
const F_D = { key: "F_d", tex: "F_d", unit: "N" };
const B = { key: "b", tex: "b", unit: "N·s/m" };
const RHO = { key: "rho", tex: "\\rho", unit: "kg/m³" };
const ETA = { key: "eta", tex: "\\eta", unit: "Pa·s" };
const C_D = { key: "C_d", tex: "C_d", unit: "1" };
const AREA = { key: "A", tex: "A", unit: "m²" };
const TIME = { key: "t", tex: "t", unit: "s" };

export const equations: readonly Equation[] = [
  {
    slug: "static-friction",
    latex: "f_s \\le \\mu_s N",
    relatedTopicSlugs: [TOPIC, "circular-motion"],
    kind: "approximation",
    symbols: [{ key: "f_s", tex: "f_s", unit: "N" }, MU_S, N],
    forms: [{ solvesFor: "mu_s", tex: "\\mu_s = \\frac{f_{s,\\max}}{N}" }],
    relatedEquations: ["kinetic-friction", "friction-force", "angle-of-repose"],
    terms: ["static-friction", "friction", "normal-force"],
  },
  {
    slug: "kinetic-friction",
    latex: "f_k = \\mu_k N",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [{ key: "f_k", tex: "f_k", unit: "N" }, MU_K, N],
    forms: [
      { solvesFor: "mu_k", tex: "\\mu_k = \\frac{f_k}{N}" },
      { solvesFor: "N", tex: "N = \\frac{f_k}{\\mu_k}" },
    ],
    relatedEquations: ["static-friction", "friction-force", "sliding-acceleration-on-slope"],
    terms: ["kinetic-friction", "friction", "normal-force"],
  },
  {
    slug: "angle-of-repose",
    latex: "\\tan\\theta_c = \\mu_s",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "theta_c", tex: "\\theta_c", unit: "rad" }, MU_S],
    forms: [{ solvesFor: "theta_c", tex: "\\theta_c = \\arctan\\mu_s" }],
    relatedEquations: ["static-friction", "sliding-acceleration-on-slope"],
    terms: ["static-friction", "friction", "normal-force"],
  },
  {
    slug: "sliding-acceleration-on-slope",
    latex: "a = g\\,(\\sin\\theta - \\mu_k\\cos\\theta)",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "a", tex: "a", unit: "m/s²" }, G, THETA, MU_K],
    forms: [{ solvesFor: "mu_k", tex: "\\mu_k = \\tan\\theta - \\frac{a}{g\\cos\\theta}" }],
    relatedEquations: ["kinetic-friction", "angle-of-repose", "newtons-second-law", "incline-acceleration", "friction-force"],
    terms: ["kinetic-friction", "acceleration", "normal-force"],
  },
  {
    slug: "drag-force-linear",
    latex: "F_d = b v,\\qquad b = 6\\pi\\eta r\\ \\text{(sphere)}",
    relatedTopicSlugs: [TOPIC, "viscosity-and-reynolds-number"],
    kind: "approximation",
    symbols: [F_D, B, V, ETA, { key: "r", tex: "r", unit: "m" }],
    forms: [
      { solvesFor: "v", tex: "v = \\frac{F_d}{b}" },
      { solvesFor: "eta", tex: "\\eta = \\frac{F_d}{6\\pi r v}" },
    ],
    relatedEquations: ["drag-force-quadratic", "reynolds-number", "terminal-velocity", "fall-with-linear-drag"],
    terms: ["drag", "stokes-law", "viscosity"],
  },
  {
    slug: "drag-force-quadratic",
    latex: "F_d = \\tfrac{1}{2}\\rho C_d A v^2",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [F_D, RHO, C_D, AREA, V],
    forms: [
      { solvesFor: "v", tex: "v = \\sqrt{\\frac{2F_d}{\\rho C_d A}}" },
      { solvesFor: "C_d", tex: "C_d = \\frac{2F_d}{\\rho A v^2}" },
    ],
    relatedEquations: ["drag-force-linear", "reynolds-number", "terminal-velocity", "fall-with-quadratic-drag"],
    terms: ["drag", "drag-coefficient"],
  },
  {
    slug: "reynolds-number",
    latex: "\\mathrm{Re} = \\frac{\\rho v L}{\\eta}",
    relatedTopicSlugs: [TOPIC, "viscosity-and-reynolds-number"],
    kind: "definition",
    symbols: [{ key: "Re", tex: "\\mathrm{Re}", unit: "1" }, RHO, V, { key: "L", tex: "L", unit: "m" }, ETA],
    forms: [{ solvesFor: "v", tex: "v = \\frac{\\mathrm{Re}\\,\\eta}{\\rho L}" }],
    relatedEquations: ["drag-force-linear", "drag-force-quadratic"],
    terms: ["reynolds-number", "viscosity", "laminar-flow", "turbulence"],
  },
  {
    slug: "terminal-velocity",
    latex: "v_t = \\frac{mg}{b}\\ \\text{(linear drag)},\\qquad v_t = \\sqrt{\\frac{2mg}{\\rho C_d A}}\\ \\text{(quadratic drag)}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [V_T, M, G, B, RHO, C_D, AREA],
    forms: [
      { solvesFor: "b", tex: "b = \\frac{mg}{v_t}" },
      { solvesFor: "C_d", tex: "C_d = \\frac{2mg}{\\rho A v_t^2}" },
    ],
    relatedEquations: ["drag-force-linear", "drag-force-quadratic", "fall-with-linear-drag", "fall-with-quadratic-drag"],
    terms: ["terminal-velocity", "drag", "weight"],
  },
  {
    slug: "fall-with-linear-drag",
    latex: "v(t) = v_t\\left(1 - e^{-t/\\tau}\\right),\\qquad \\tau = \\frac{m}{b} = \\frac{v_t}{g}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [V, V_T, TIME, { key: "tau", tex: "\\tau", unit: "s" }, M, B, G],
    forms: [{ solvesFor: "t", tex: "t = -\\tau\\ln\\!\\left(1 - \\frac{v}{v_t}\\right)" }],
    relatedEquations: ["terminal-velocity", "drag-force-linear", "fall-with-quadratic-drag"],
    terms: ["terminal-velocity", "stokes-law", "drag"],
  },
  {
    slug: "fall-with-quadratic-drag",
    latex: "v(t) = v_t\\tanh\\frac{g t}{v_t}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [V, V_T, G, TIME],
    forms: [{ solvesFor: "t", tex: "t = \\frac{v_t}{g}\\,\\operatorname{artanh}\\frac{v}{v_t}" }],
    relatedEquations: ["terminal-velocity", "drag-force-quadratic", "fall-with-linear-drag"],
    terms: ["terminal-velocity", "drag", "drag-coefficient"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: "friction-and-drag-easy-friction-force-on-flat-surface",
    primaryTopicSlug: "friction-and-drag",
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["kinetic-friction", "friction-force"],
    inputs: { m: { value: 8, units: "kg" }, mu_k: { value: 0.4, units: "" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "F_N", varName: "F_N", canonicalExpr: "m * g", units: "N",
        inputDomain: { m: [0.5, 20], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
      { id: "F_friction", varName: "F_friction", canonicalExpr: "mu_k * m * g", units: "N",
        inputDomain: { mu_k: [0.1, 0.8], m: [0.5, 20], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "F_friction",
    solverPath: "lib/problems/classical-mechanics/friction-and-drag/friction-and-drag-easy-friction-force-on-flat-surface.ts",
  },
  {
    id: "friction-and-drag-medium-acceleration-on-rough-ramp",
    primaryTopicSlug: "friction-and-drag",
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["kinetic-friction", "sliding-acceleration-on-slope"],
    inputs: { m: { value: 5, units: "kg" }, theta: { value: 0.5236, units: "rad" }, mu_k: { value: 0.25, units: "" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "F_N", varName: "F_N", canonicalExpr: "m * g * cos(theta)", units: "N",
        inputDomain: { m: [0.5, 20], g: [9.8, 9.8], theta: [0.1, 1.3] }, toleranceRel: 1e-6 },
      { id: "F_friction", varName: "F_friction", canonicalExpr: "mu_k * m * g * cos(theta)", units: "N",
        inputDomain: { mu_k: [0.1, 0.8], m: [0.5, 20], g: [9.8, 9.8], theta: [0.1, 1.3] }, toleranceRel: 1e-6 },
      { id: "F_net", varName: "F_net", canonicalExpr: "m * g * sin(theta) - mu_k * m * g * cos(theta)", units: "N",
        inputDomain: { mu_k: [0.1, 0.8], m: [0.5, 20], g: [9.8, 9.8], theta: [0.1, 1.3] }, toleranceRel: 1e-6 },
      { id: "a", varName: "a", canonicalExpr: "g * (sin(theta) - mu_k * cos(theta))", units: "m/s²",
        inputDomain: { mu_k: [0.1, 0.8], g: [9.8, 9.8], theta: [0.1, 1.3] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "a",
    solverPath: "lib/problems/classical-mechanics/friction-and-drag/friction-and-drag-medium-acceleration-on-rough-ramp.ts",
  },
  {
    id: "friction-and-drag-hard-terminal-velocity-stokes-sphere",
    primaryTopicSlug: "friction-and-drag",
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["drag-force-linear", "terminal-velocity", "fall-with-linear-drag"],
    inputs: { r: { value: 1e-5, units: "m" }, eta: { value: 1.81e-5, units: "Pa·s" }, m: { value: 4.19e-12, units: "kg" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "b", varName: "b", canonicalExpr: "6 * PI * eta * r", units: "kg/s",
        inputDomain: { eta: [1e-5, 1e-2], r: [1e-6, 1e-3] }, toleranceRel: 1e-6 },
      { id: "v_t", varName: "v_t", canonicalExpr: "m * g / (6 * PI * eta * r)", units: "m/s",
        inputDomain: { m: [1e-12, 1e-6], g: [9.8, 9.8], eta: [1e-5, 1e-2], r: [1e-6, 1e-3] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "tau", varName: "tau", canonicalExpr: "m / (6 * PI * eta * r)", units: "s",
        inputDomain: { m: [1e-12, 1e-6], eta: [1e-5, 1e-2], r: [1e-6, 1e-3] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "v_t",
    solverPath: "lib/problems/classical-mechanics/friction-and-drag/friction-and-drag-hard-terminal-velocity-stokes-sphere.ts",
  },
  {
    id: "friction-and-drag-challenge-stopping-distance-on-rough-floor",
    primaryTopicSlug: "friction-and-drag",
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["kinetic-friction", "friction-force"],
    inputs: { v_0: { value: 20, units: "m/s" }, mu_k: { value: 0.5, units: "" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "a_decel", varName: "a_decel", canonicalExpr: "mu_k * g", units: "m/s²",
        inputDomain: { mu_k: [0.1, 0.8], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
      { id: "t_stop", varName: "t_stop", canonicalExpr: "v_0 / (mu_k * g)", units: "s",
        inputDomain: { v_0: [5, 40], mu_k: [0.1, 0.8], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
      { id: "d_stop", varName: "d_stop", canonicalExpr: "v_0^2 / (2 * mu_k * g)", units: "m",
        inputDomain: { v_0: [5, 40], mu_k: [0.1, 0.8], g: [9.8, 9.8] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
    ],
    finalAnswerStepId: "d_stop",
    solverPath: "lib/problems/classical-mechanics/friction-and-drag/friction-and-drag-challenge-stopping-distance-on-rough-floor.ts",
  },
  {
    id: "friction-and-drag-exam-terminal-velocity-quadratic-drag",
    primaryTopicSlug: "friction-and-drag",
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["drag-force-quadratic", "terminal-velocity"],
    inputs: { m: { value: 75, units: "kg" }, rho: { value: 1.225, units: "kg/m³" }, C_d: { value: 1.0, units: "" }, A: { value: 0.7, units: "m²" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "k", varName: "k", canonicalExpr: "rho * C_d * A / 2", units: "kg/m",
        inputDomain: { rho: [1.0, 1.4], C_d: [0.5, 2.0], A: [0.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "F_grav", varName: "F_grav", canonicalExpr: "m * g", units: "N",
        inputDomain: { m: [50, 120], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
      { id: "v_t", varName: "v_t", canonicalExpr: "sqrt(2 * m * g / (rho * C_d * A))", units: "m/s",
        inputDomain: { m: [50, 120], g: [9.8, 9.8], rho: [1.0, 1.4], C_d: [0.5, 2.0], A: [0.3, 1.5] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
    ],
    finalAnswerStepId: "v_t",
    solverPath: "lib/problems/classical-mechanics/friction-and-drag/friction-and-drag-exam-terminal-velocity-quadratic-drag.ts",
  },
];
