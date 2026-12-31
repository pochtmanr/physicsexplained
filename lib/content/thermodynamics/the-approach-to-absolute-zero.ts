// Thermodynamics · the-approach-to-absolute-zero (FIG.29) — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/the-approach-to-absolute-zero/<id>.json. Standards: docs/thermodynamics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B, R } from "./constants";

const TOPIC = "the-approach-to-absolute-zero";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "the-approach-to-absolute-zero-easy-hydrogen-before-the-valve";
const P_MEDIUM = "the-approach-to-absolute-zero-medium-nitrogen-through-a-valve";
const P_HARD = "the-approach-to-absolute-zero-hard-a-salt-pill-at-fifty-millikelvin";
const P_CHALLENGE = "the-approach-to-absolute-zero-challenge-stopping-sodium-with-light";
const P_EXAM = "the-approach-to-absolute-zero-exam-spins-from-one-kelvin";

export const equations: readonly Equation[] = [
  {
    slug: "joule-thomson-coefficient",
    latex:
      "\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H \\approx \\frac{1}{C_p}\\left(\\frac{2a}{RT} - b\\right)",
    relatedTopicSlugs: [TOPIC, "refrigerators-and-heat-pumps"],
    kind: "approximation",
    symbols: [
      { key: "mu_JT", tex: "\\mu_{JT}", unit: "K/Pa" },
      { key: "C_p", tex: "C_p", unit: "J/(mol·K)" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      R,
      { key: "T", tex: "T", unit: "K" },
      { key: "b", tex: "b", unit: "m³/mol" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2a}{R\\,(\\mu_{JT} C_p + b)}" },
      { solvesFor: "a", tex: "a = \\frac{RT\\,(\\mu_{JT} C_p + b)}{2}" },
      { solvesFor: "b", tex: "b = \\frac{2a}{RT} - \\mu_{JT} C_p" },
    ],
    relatedEquations: ["joule-thomson-inversion-temperature", "van-der-waals-equation", "enthalpy-definition"],
    terms: ["joule-thomson-effect", "enthalpy", "cryogenics"],
  },
  {
    slug: "joule-thomson-inversion-temperature",
    latex: "T_{\\text{inv}} = \\frac{2a}{Rb}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "T_inv", tex: "T_{\\text{inv}}", unit: "K" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      R,
      { key: "b", tex: "b", unit: "m³/mol" },
    ],
    forms: [
      { solvesFor: "a", tex: "a = \\frac{R\\,b\\,T_{\\text{inv}}}{2}" },
      { solvesFor: "b", tex: "b = \\frac{2a}{R\\,T_{\\text{inv}}}" },
    ],
    relatedEquations: ["joule-thomson-coefficient", "van-der-waals-equation"],
    terms: ["joule-thomson-effect", "cryogenics", "critical-temperature"],
  },
  {
    slug: "paramagnet-spin-entropy",
    latex: "\\frac{S}{R} = \\ln(2\\cosh x) - x\\tanh x, \\qquad x = \\frac{\\mu B}{k_B T}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/(mol·K)" },
      R,
      { key: "x", tex: "x", unit: "1" },
      { key: "mu", tex: "\\mu", unit: "J/T" },
      { key: "B", tex: "B", unit: "T" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["adiabatic-demagnetisation-temperature", "boltzmann-entropy", "two-level-partition-function"],
    terms: ["adiabatic-demagnetisation", "paramagnetism", "entropy", "magnetic-moment"],
  },
  {
    slug: "adiabatic-demagnetisation-temperature",
    latex: "T_f = T_i \\cdot \\frac{B_f}{B_i}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "derived",
    symbols: [
      { key: "T_f", tex: "T_f", unit: "K" },
      { key: "T_i", tex: "T_i", unit: "K" },
      { key: "B_f", tex: "B_f", unit: "T" },
      { key: "B_i", tex: "B_i", unit: "T" },
    ],
    forms: [
      { solvesFor: "B_f", tex: "B_f = B_i\\,\\frac{T_f}{T_i}" },
      { solvesFor: "T_i", tex: "T_i = T_f\\,\\frac{B_i}{B_f}" },
      { solvesFor: "B_i", tex: "B_i = B_f\\,\\frac{T_i}{T_f}" },
    ],
    relatedEquations: ["paramagnet-spin-entropy", "demagnetisation-with-residual-field", "cooling-step-sequence"],
    terms: ["adiabatic-demagnetisation", "isentropic-process", "paramagnetism", "cryogenics"],
  },
  {
    slug: "demagnetisation-with-residual-field",
    latex: "T_f = T_i\\,\\frac{\\sqrt{B_f^2 + b_{\\text{res}}^2}}{\\sqrt{B_i^2 + b_{\\text{res}}^2}}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "approximation",
    symbols: [
      { key: "T_f", tex: "T_f", unit: "K" },
      { key: "T_i", tex: "T_i", unit: "K" },
      { key: "B_f", tex: "B_f", unit: "T" },
      { key: "B_i", tex: "B_i", unit: "T" },
      { key: "b_res", tex: "b_{\\text{res}}", unit: "T" },
    ],
    forms: [
      { solvesFor: "T_i", tex: "T_i = T_f\\,\\frac{\\sqrt{B_i^2 + b_{\\text{res}}^2}}{\\sqrt{B_f^2 + b_{\\text{res}}^2}}" },
    ],
    relatedEquations: ["adiabatic-demagnetisation-temperature", "cooling-step-sequence", "nernst-heat-theorem"],
    terms: ["adiabatic-demagnetisation", "third-law-of-thermodynamics", "absolute-zero"],
  },
  {
    slug: "doppler-cooling-limit",
    latex: "k_B T_D = \\frac{\\hbar\\,\\Gamma}{2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      K_B,
      { key: "T_D", tex: "T_D", unit: "K" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "Gamma", tex: "\\Gamma", unit: "1/s" },
    ],
    forms: [
      { solvesFor: "T_D", tex: "T_D = \\frac{\\hbar\\,\\Gamma}{2k_B}" },
      { solvesFor: "Gamma", tex: "\\Gamma = \\frac{2k_B T_D}{\\hbar}" },
    ],
    relatedEquations: ["photon-momentum", "doppler-moving-observer", "equipartition-energy"],
    terms: ["laser-cooling", "doppler-effect", "photon", "absolute-zero"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
    answer: { kind: "choice", correct } }) as const;

/** x = μB/k_BT of the exam problem, as text for the step formulas. */
const X = "(mu * Bi / (k * Ti))";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["refrigerators-and-heat-pumps"],
    difficulty: "easy",
    equationSlugs: ["joule-thomson-inversion-temperature"],
    inputs: {
      a: { value: 0.0248, units: "Pa·m⁶/mol²" },
      b: { value: 2.66e-05, units: "m³/mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
      T: { value: 300, units: "K" },
    },
    steps: [
      CHOICE("c"),
      { id: "Tinv", varName: "T_inv", canonicalExpr: "2 * a / (R * b)", units: "K",
        inputDomain: { a: [0.0223, 0.0273], R: [7.48, 9.15], b: [2.39e-05, 2.93e-05] }, toleranceRel: 1e-6 },
      { id: "drop", varName: "ΔT", canonicalExpr: "T - 2 * a / (R * b)", units: "K",
        inputDomain: { a: [0.0223, 0.0273], R: [7.48, 9.15], b: [2.39e-05, 2.93e-05], T: [270.0, 330.0] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "drop",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["refrigerators-and-heat-pumps"],
    difficulty: "medium",
    equationSlugs: ["joule-thomson-coefficient"],
    inputs: {
      a: { value: 0.137, units: "Pa·m⁶/mol²" },
      b: { value: 3.87e-05, units: "m³/mol" },
      Cp: { value: 29.1, units: "J/(mol·K)" },
      R: { value: 8.314, units: "J/(mol·K)" },
      T: { value: 300, units: "K" },
      dP: { value: 2000000.0, units: "Pa" },
    },
    steps: [
      CHOICE("a"),
      { id: "bracket", varName: "x", canonicalExpr: "(2 * a / (R * T) - b) * 10^5", units: "10⁻⁵ m³/mol",
        inputDomain: { a: [0.123, 0.151], R: [7.48, 9.15], T: [270.0, 330.0], b: [3.48e-05, 4.26e-05] }, toleranceRel: 1e-6 },
      { id: "mu", varName: "μ_JT", canonicalExpr: "(2 * a / (R * T) - b) / Cp * 10^5", units: "K/bar",
        inputDomain: { a: [0.123, 0.151], R: [7.48, 9.15], T: [270.0, 330.0], b: [3.48e-05, 4.26e-05], Cp: [26.2, 32.0] }, toleranceRel: 1e-6 },
      { id: "dT", varName: "ΔT", canonicalExpr: "(2 * a / (R * T) - b) / Cp * dP", units: "K",
        inputDomain: { a: [0.123, 0.151], R: [7.48, 9.15], T: [270.0, 330.0], b: [3.48e-05, 4.26e-05], Cp: [26.2, 32.0], dP: [1800000.0, 2200000.0] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dT",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-third-law"],
    difficulty: "hard",
    equationSlugs: ["demagnetisation-with-residual-field"],
    inputs: {
      Ti: { value: 1.3, units: "K" },
      Bi: { value: 2.0, units: "T" },
      b: { value: 0.041, units: "T" },
      Th: { value: 0.05, units: "K" },
    },
    steps: [
      CHOICE("d"),
      { id: "Boff", varName: "B_tot", canonicalExpr: "sqrt(Bi^2 + b^2)", units: "T",
        inputDomain: { Bi: [1.8, 2.2], b: [0.0369, 0.0451] }, toleranceRel: 1e-6 },
      { id: "Tf", varName: "T_f", canonicalExpr: "Ti * b / sqrt(Bi^2 + b^2) * 1000", units: "mK",
        inputDomain: { Ti: [1.17, 1.43], Bi: [1.8, 2.2], b: [0.0369, 0.0451] }, toleranceRel: 1e-6 },
      { id: "Bhold", varName: "B", canonicalExpr: "sqrt((Bi^2 + b^2) * (Th / Ti)^2 - b^2)", units: "T",
        inputDomain: { Bi: [1.8, 2.2], b: [0.0369, 0.0451], Th: [0.045, 0.055], Ti: [1.17, 1.43] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Bhold",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["doppler-cooling-limit", "photon-momentum"],
    inputs: {
      m: { value: 3.82e-26, units: "kg" },
      lam: { value: 589, units: "nm" },
      w: { value: 9.8, units: "MHz" },
      h: { value: 6.626e-34, units: "J·s" },
      k: { value: 1.381e-23, units: "J/K" },
      v0: { value: 600, units: "m/s" },
    },
    steps: [
      CHOICE("b"),
      { id: "TD", varName: "T_D", canonicalExpr: "h * w * 10^6 / (2 * k) * 10^6", units: "µK",
        inputDomain: { h: [5.96e-34, 7.29e-34], w: [8.82, 10.8], k: [1.24e-23, 1.52e-23] }, toleranceRel: 1e-6 },
      { id: "v", varName: "v", canonicalExpr: "sqrt(h * w * 10^6 / (2 * m))", units: "m/s",
        inputDomain: { h: [5.96e-34, 7.29e-34], w: [8.82, 10.8], m: [3.44e-26, 4.2e-26] }, toleranceRel: 1e-6 },
      { id: "N", varName: "N", canonicalExpr: "v0 * m * lam * 10^(-9) / h", units: "",
        inputDomain: { v0: [540.0, 660.0], m: [3.44e-26, 4.2e-26], lam: [530.0, 648.0], h: [5.96e-34, 7.29e-34] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "N",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-third-law"],
    difficulty: "exam",
    equationSlugs: ["paramagnet-spin-entropy", "adiabatic-demagnetisation-temperature", "demagnetisation-with-residual-field"],
    inputs: {
      mu: { value: 9.27e-24, units: "J/T" },
      Ti: { value: 1.0, units: "K" },
      Bi: { value: 2.0, units: "T" },
      Bf: { value: 0.05, units: "T" },
      b: { value: 0.02, units: "T" },
      k: { value: 1.381e-23, units: "J/K" },
    },
    steps: [
      CHOICE("a"),
      { id: "x", varName: "x", canonicalExpr: "mu * Bi / (k * Ti)", units: "",
        inputDomain: { mu: [8.34e-24, 1.02e-23], Bi: [1.8, 2.2], k: [1.24e-23, 1.52e-23], Ti: [0.9, 1.1] }, toleranceRel: 1e-6 },
      { id: "s", varName: "S/R", canonicalExpr: `log(exp(${X}) + exp(-${X})) - ${X} * (exp(${X}) - exp(-${X})) / (exp(${X}) + exp(-${X}))`, units: "",
        inputDomain: { mu: [8.34e-24, 1.02e-23], Bi: [1.8, 2.2], k: [1.24e-23, 1.52e-23], Ti: [0.9, 1.1] }, toleranceRel: 1e-6 },
      { id: "simple", varName: "T_1", canonicalExpr: "Ti * Bf / Bi * 1000", units: "mK",
        inputDomain: { Ti: [0.9, 1.1], Bf: [0.045, 0.055], Bi: [1.8, 2.2] }, toleranceRel: 1e-6 },
      { id: "Tf", varName: "T_2", canonicalExpr: "Ti * sqrt(Bf^2 + b^2) / sqrt(Bi^2 + b^2) * 1000", units: "mK",
        inputDomain: { Ti: [0.9, 1.1], Bf: [0.045, 0.055], Bi: [1.8, 2.2], b: [0.018, 0.022] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Tf",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  CoolingTimelineScene: {
    namespace: "coolingTimeline",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "reached" },
      { key: "temperature" },
      { key: "matter", color: "var(--color-cyan)" },
      { key: "spins", color: "var(--color-magenta)" },
      { key: "gas", color: "var(--color-amber)" },
      { key: "decades" },
      { key: "background" },
    ],
    controls: [{ key: "landmark" }, { key: "filter" }],
    formulas: [
      { key: "decades", tex: "n = \\log_{10}\\dfrac{300\\ \\text{K}}{T}" },
    ],
    trySteps: 4,
    terms: ["absolute-zero", "cryogenics", "cosmic-microwave-background", "laser-cooling"],
    physicists: ["heike-kamerlingh-onnes", "james-dewar", "william-giauque"],
    equations: ["demagnetisation-with-residual-field", "doppler-cooling-limit"],
    problems: [],
  },
  JouleThomsonInversionScene: {
    namespace: "jouleThomsonInversion",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "change", color: "var(--color-magenta)" },
      { key: "model", color: "var(--color-cyan)" },
      { key: "measured", color: "var(--color-amber)" },
      { key: "result" },
    ],
    controls: [{ key: "gas" }, { key: "start" }],
    formulas: [
      { key: "coefficient", tex: "\\mu_{JT} \\approx \\dfrac{1}{C_p}\\left(\\dfrac{2a}{RT} - b\\right)" },
      { key: "inversion", tex: "T_{\\text{inv}} = \\dfrac{2a}{Rb}" },
    ],
    trySteps: 4,
    terms: ["joule-thomson-effect", "enthalpy", "van-der-waals-equation", "cryogenics"],
    physicists: ["james-prescott-joule", "lord-kelvin", "james-dewar"],
    equations: ["joule-thomson-coefficient", "joule-thomson-inversion-temperature"],
    problems: [P_EASY, P_MEDIUM],
  },
  AdiabaticDemagnetisationScene: {
    namespace: "adiabaticDemagnetisation",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "bath" },
      { key: "spins", color: "var(--color-cyan)" },
      { key: "fieldNow", color: "var(--color-magenta)" },
      { key: "temperature", color: "var(--color-cyan)" },
      { key: "entropy" },
      { key: "removed" },
      { key: "end", color: "var(--color-cyan)" },
      { key: "simple" },
      { key: "floor", color: "var(--color-amber)" },
    ],
    controls: [{ key: "step" }, { key: "high" }, { key: "low" }],
    formulas: [
      { key: "entropy", tex: "S = S\\!\\left(\\dfrac{\\sqrt{B^2 + b^2}}{T}\\right)" },
      { key: "end", tex: "T_f = T_i\\,\\dfrac{\\sqrt{B_f^2 + b^2}}{\\sqrt{B_i^2 + b^2}}" },
      { key: "simple", tex: "T_f = T_i\\,\\dfrac{B_f}{B_i}" },
    ],
    trySteps: 4,
    terms: ["adiabatic-demagnetisation", "paramagnetism", "entropy", "magnetic-moment"],
    physicists: ["peter-debye", "william-giauque"],
    equations: ["paramagnet-spin-entropy", "adiabatic-demagnetisation-temperature", "demagnetisation-with-residual-field"],
    problems: [P_HARD, P_EXAM],
  },
  DopplerCoolingScene: {
    namespace: "dopplerCooling",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "beam1", color: "var(--color-amber)" },
      { key: "beam2", color: "var(--color-amber)" },
      { key: "force", color: "var(--color-cyan)" },
      { key: "effect" },
      { key: "limit" },
    ],
    controls: [{ key: "speed" }, { key: "detuning" }],
    formulas: [
      { key: "rate", tex: "R_{\\pm} = \\dfrac{\\Gamma}{2}\\,\\dfrac{s}{1 + s + 4(\\delta \\mp kv)^2/\\Gamma^2}" },
      { key: "limit", tex: "k_B T_D = \\dfrac{\\hbar\\,\\Gamma}{2}" },
    ],
    trySteps: 4,
    terms: ["laser-cooling", "doppler-effect", "photon", "photon-momentum"],
    physicists: ["steven-chu", "claude-cohen-tannoudji", "william-phillips"],
    equations: ["doppler-cooling-limit", "photon-momentum"],
    problems: [P_CHALLENGE],
  },
};
