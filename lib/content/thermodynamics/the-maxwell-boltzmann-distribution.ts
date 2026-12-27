// Thermodynamics · the-maxwell-boltzmann-distribution — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// The rms speed is `rms-speed` (pressure-from-molecular-collisions.ts). The ratio of
// two states is `boltzmann-factor-ratio` here; the probability with Z is
// `boltzmann-distribution` (the-partition-function.ts).
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "the-maxwell-boltzmann-distribution";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-argon-at-room-temperature`;
const P_MEDIUM = `${TOPIC}-medium-two-lines-of-silver`;
const P_HARD = `${TOPIC}-hard-the-tail-at-twice-the-temperature`;
const P_CHALLENGE = `${TOPIC}-challenge-more-than-the-factor-says`;
const P_EXAM = `${TOPIC}-exam-sodium-in-a-flame`;

export const equations: readonly Equation[] = [
  {
    slug: "gaussian-velocity-component",
    latex: "g(v_x) = \\sqrt{\\frac{m}{2\\pi k_B T}}\\; e^{-m v_x^2 / 2k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "g", tex: "g(v_x)", unit: "s/m" },
      { key: "v_x", tex: "v_x", unit: "m/s" },
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["maxwell-boltzmann-speed-distribution", "rms-speed", "boltzmann-factor-ratio"],
    terms: ["maxwell-boltzmann-distribution", "kinetic-theory", "boltzmann-factor"],
  },
  {
    slug: "maxwell-boltzmann-speed-distribution",
    latex: "f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "f", tex: "f(v)", unit: "s/m" },
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
    forms: [],
    relatedEquations: ["gaussian-velocity-component", "most-probable-speed", "mean-molecular-speed", "rms-speed", "effusive-beam-speed-distribution", "boltzmann-distribution"],
    terms: ["maxwell-boltzmann-distribution", "boltzmann-factor", "kinetic-theory", "most-probable-speed"],
  },
  {
    slug: "most-probable-speed",
    latex: "v_{\\text{mp}} = \\sqrt{\\frac{2 k_B T}{m}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v_mp", tex: "v_{\\text{mp}}", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m\\,v_{\\text{mp}}^2}{2 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{2 k_B T}{v_{\\text{mp}}^2}" },
    ],
    relatedEquations: ["mean-molecular-speed", "rms-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["most-probable-speed", "maxwell-boltzmann-distribution"],
  },
  {
    slug: "mean-molecular-speed",
    latex: "\\langle v\\rangle = \\sqrt{\\frac{8 k_B T}{\\pi m}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v_mean", tex: "\\langle v\\rangle", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{\\pi m \\langle v\\rangle^2}{8 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{8 k_B T}{\\pi \\langle v\\rangle^2}" },
    ],
    relatedEquations: ["most-probable-speed", "rms-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["maxwell-boltzmann-distribution", "kinetic-theory"],
  },
  {
    slug: "effusive-beam-speed-distribution",
    latex: "f_b(v) = \\frac{m^2}{2 (k_B T)^2}\\, v^3\\, e^{-mv^2 / 2k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "f_b", tex: "f_b(v)", unit: "s/m" },
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
    forms: [],
    relatedEquations: ["maxwell-boltzmann-speed-distribution", "rotating-beam-deposit-shift", "mean-molecular-speed"],
    terms: ["maxwell-boltzmann-distribution", "kinetic-theory"],
  },
  {
    slug: "rotating-beam-deposit-shift",
    latex: "s = \\frac{\\omega\\,(\\ell - x_1)(\\ell - x_2)}{v}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "s", tex: "s", unit: "m" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "l", tex: "\\ell", unit: "m" },
      { key: "x_1", tex: "x_1", unit: "m" },
      { key: "x_2", tex: "x_2", unit: "m" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
    forms: [
      { solvesFor: "v", tex: "v = \\frac{\\omega\\,(\\ell - x_1)(\\ell - x_2)}{s}" },
      { solvesFor: "omega", tex: "\\omega = \\frac{s\\,v}{(\\ell - x_1)(\\ell - x_2)}" },
    ],
    relatedEquations: ["effusive-beam-speed-distribution", "rms-speed"],
    terms: ["coriolis-force", "maxwell-boltzmann-distribution"],
  },
  {
    slug: "boltzmann-factor-ratio",
    latex: "\\frac{p_2}{p_1} = e^{-(E_2 - E_1)/k_B T}",
    relatedTopicSlugs: [TOPIC, "the-partition-function"],
    kind: "law",
    symbols: [
      { key: "p_1", tex: "p_1", unit: "1" },
      { key: "p_2", tex: "p_2", unit: "1" },
      { key: "E_1", tex: "E_1", unit: "J" },
      { key: "E_2", tex: "E_2", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{E_2 - E_1}{k_B \\ln(p_1 / p_2)}" },
      { solvesFor: "E_2", tex: "E_2 = E_1 + k_B T \\ln\\frac{p_1}{p_2}" },
    ],
    relatedEquations: ["boltzmann-distribution", "arrhenius-equation", "gaussian-velocity-component"],
    terms: ["boltzmann-factor", "boltzmann-distribution", "microstate"],
  },
  {
    slug: "arrhenius-equation",
    latex: "k_{\\text{rate}} = A \\, e^{-E_a / k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "k_rate", tex: "k_{\\text{rate}}", unit: "1/s" },
      { key: "A", tex: "A", unit: "1/s" },
      { key: "E_a", tex: "E_a", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "E_a", tex: "E_a = k_B T \\ln\\frac{A}{k_{\\text{rate}}}" },
      { solvesFor: "T", tex: "T = \\frac{E_a}{k_B \\ln(A / k_{\\text{rate}})}" },
      { solvesFor: "A", tex: "A = k_{\\text{rate}}\\, e^{E_a / k_B T}" },
    ],
    relatedEquations: ["boltzmann-distribution", "maxwell-boltzmann-speed-distribution", "vapour-pressure-curve"],
    terms: ["arrhenius-equation", "boltzmann-factor", "maxwell-boltzmann-distribution"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["pressure-from-molecular-collisions"],
    difficulty: "easy",
    equationSlugs: ["most-probable-speed", "rms-speed", "maxwell-boltzmann-speed-distribution"],
    inputs: {
      m: { value: 6.634, units: "10⁻²⁶ kg" },
      T: { value: 300, units: "K" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "vmp", varName: "v_mp", canonicalExpr: "sqrt(2000 * k * T / m)", units: "m/s",
        inputDomain: { m: [4, 9], T: [200, 500], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "vrms", varName: "v_rms", canonicalExpr: "sqrt(3000 * k * T / m)", units: "m/s",
        inputDomain: { m: [4, 9], T: [200, 500], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
    ],
    finalAnswerStepId: "vrms",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["rotating-beam-deposit-shift", "effusive-beam-speed-distribution"],
    inputs: {
      f: { value: 45, units: "1/s" },
      l: { value: 60, units: "mm" },
      x_1: { value: 8, units: "mm" },
      x_2: { value: 30, units: "mm" },
      D: { value: 1.26, units: "mm" },
      m: { value: 17.91, units: "10⁻²⁶ kg" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "v", varName: "v", canonicalExpr: "2 * pi * f * (l - x_1) * (l - x_2) / (D / 2) / 1000", units: "m/s",
        inputDomain: { f: [25, 50], l: [50, 70], x_1: [5, 12], x_2: [25, 35], D: [0.8, 1.6] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "T", varName: "T", canonicalExpr: "m * (2 * pi * f * (l - x_1) * (l - x_2) / (D / 2) / 1000)^2 / (4000 * k)", units: "K",
        inputDomain: { f: [25, 50], l: [50, 70], x_1: [5, 12], x_2: [25, 35], D: [0.8, 1.6], m: [15, 20], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["maxwell-boltzmann-speed-distribution", "most-probable-speed"],
    inputs: {
      m: { value: 4.651, units: "10⁻²⁶ kg" },
      v: { value: 1000, units: "m/s" },
      T_1: { value: 300, units: "K" },
      T_2: { value: 600, units: "K" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "x", varName: "E/k_BT₁", canonicalExpr: "m * v^2 / (2000 * k * T_1)", units: "",
        inputDomain: { m: [3, 7], v: [800, 1200], T_1: [250, 350], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "r", varName: "f₂/f₁", canonicalExpr: "(T_1 / T_2)^(3/2) * exp(m * v^2 / (2000 * k) * (1 / T_1 - 1 / T_2))", units: "",
        inputDomain: { m: [3, 7], v: [800, 1200], T_1: [250, 350], T_2: [500, 700], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
    ],
    finalAnswerStepId: "r",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-partition-function"],
    difficulty: "challenge",
    equationSlugs: ["maxwell-boltzmann-speed-distribution", "boltzmann-factor-ratio", "arrhenius-equation"],
    inputs: {
      E: { value: 0.26, units: "eV" },
      T: { value: 300, units: "K" },
      k: { value: 8.617, units: "10⁻⁵ eV/K" },
    },
    steps: [
      { id: "x", varName: "E/k_BT", canonicalExpr: "10^5 * E / (k * T)", units: "",
        inputDomain: { E: [0.2, 0.4], T: [250, 350], k: [8, 9] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "w", varName: "Boltzmann factor", canonicalExpr: "10^5 * exp(-10^5 * E / (k * T))", units: "10⁻⁵",
        inputDomain: { E: [0.2, 0.4], T: [250, 350], k: [8, 9] }, toleranceRel: 1e-6 },
      { id: "q", varName: "share above E", canonicalExpr: "10^5 * 2 / sqrt(pi) * sqrt(10^5 * E / (k * T)) * (1 + k * T / (2 * 10^5 * E)) * exp(-10^5 * E / (k * T))", units: "10⁻⁵",
        inputDomain: { E: [0.2, 0.4], T: [250, 350], k: [8, 9] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "q",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-partition-function"],
    difficulty: "exam",
    equationSlugs: ["boltzmann-factor-ratio", "boltzmann-distribution"],
    inputs: {
      E: { value: 2.10, units: "eV" },
      T: { value: 2000, units: "K" },
      g_1: { value: 2, units: "" },
      g_2: { value: 6, units: "" },
      r: { value: 0.01, units: "" },
      k: { value: 8.617, units: "10⁻⁵ eV/K" },
    },
    steps: [
      { id: "w", varName: "Boltzmann factor", canonicalExpr: "10^6 * exp(-10^5 * E / (k * T))", units: "10⁻⁶",
        inputDomain: { E: [1.5, 2.5], T: [1500, 3000], k: [8, 9] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "q", varName: "N₂/N₁", canonicalExpr: "10^6 * g_2 / g_1 * exp(-10^5 * E / (k * T))", units: "10⁻⁶",
        inputDomain: { E: [1.5, 2.5], T: [1500, 3000], g_1: [1, 3], g_2: [4, 8], k: [8, 9] }, toleranceRel: 1e-6 },
      { id: "T_r", varName: "T for 1 %", canonicalExpr: "10^5 * E / (k * log(g_2 / (g_1 * r)))", units: "K",
        inputDomain: { E: [1.5, 2.5], g_1: [1, 3], g_2: [4, 8], r: [0.005, 0.05], k: [8, 9] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T_r",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  MaxwellBoltzmannScene: {
    namespace: "maxwellBoltzmann",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "mostProbable", color: "var(--color-mint)" },
      { key: "mean", color: "var(--color-amber)" },
      { key: "rms", color: "var(--color-orange)" },
      { key: "fast", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "temperature" }, { key: "threshold" }],
    formulas: [
      {
        key: "density",
        tex: "f(v) = 4\\pi \\left(\\dfrac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
      },
      { key: "speeds", tex: "v_{\\text{mp}} < \\langle v\\rangle < v_{\\text{rms}}" },
    ],
    trySteps: 3,
    terms: ["maxwell-boltzmann-distribution", "most-probable-speed", "rms-speed", "temperature"],
    physicists: ["james-clerk-maxwell"],
    equations: ["maxwell-boltzmann-speed-distribution", "most-probable-speed", "mean-molecular-speed", "rms-speed"],
    problems: [P_EASY, P_HARD],
  },
  SternExperimentScene: {
    namespace: "sternExperiment",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "separation", color: "var(--color-mint)" },
      { key: "speed" },
      { key: "beam", color: "var(--color-amber)" },
      { key: "gas", color: "var(--color-purple)" },
    ],
    controls: [{ key: "rate" }, { key: "temperature" }],
    formulas: [
      { key: "shift", tex: "s = \\dfrac{\\omega\\,(\\ell - x_1)(\\ell - x_2)}{v}" },
      { key: "beam", tex: "f_b(v) \\propto v^3\\, e^{-mv^2/2k_B T}" },
    ],
    trySteps: 4,
    terms: ["maxwell-boltzmann-distribution", "rms-speed", "coriolis-force"],
    physicists: ["otto-stern", "albert-einstein", "james-clerk-maxwell"],
    equations: ["rotating-beam-deposit-shift", "effusive-beam-speed-distribution", "rms-speed"],
    problems: [P_MEDIUM],
  },
  BoltzmannFactorScene: {
    namespace: "boltzmannFactor",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "t300", color: "var(--color-blue)" },
      { key: "t600", color: "var(--color-mint)" },
      { key: "t1200", color: "var(--color-amber)" },
      { key: "t2400", color: "var(--color-red)" },
    ],
    controls: [{ key: "barrier" }],
    formulas: [
      { key: "factor", tex: "P(E) \\propto e^{-E / k_B T}" },
      { key: "log", tex: "\\log_{10} e^{-E / k_B T} = -\\dfrac{E}{k_B T \\ln 10}" },
    ],
    trySteps: 3,
    terms: ["boltzmann-factor", "arrhenius-equation", "boltzmann-constant"],
    physicists: ["ludwig-boltzmann"],
    equations: ["boltzmann-factor-ratio", "arrhenius-equation"],
    problems: [P_CHALLENGE, P_EXAM],
  },
};
