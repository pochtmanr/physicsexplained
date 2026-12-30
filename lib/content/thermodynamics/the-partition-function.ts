// Thermodynamics · the-partition-function — (FIG.21) structure only: guides, equations, problems.
// Wording lives in messages/<locale>/{scenes.json,equations,problems}.
import type { Equation, EquationSymbol, Problem, ProblemStep } from "../types";
import type { FigureGuide } from "../figure-guides";
import { H, K_B } from "./constants";

const TOPIC = "the-partition-function";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-protons-in-a-scanner`;
const P_MEDIUM = `${TOPIC}-medium-the-states-of-an-oxygen-atom`;
const P_HARD = `${TOPIC}-hard-the-extra-heat-of-nitric-oxide`;
const P_CHALLENGE = `${TOPIC}-challenge-a-gas-that-is-not-ideal`;
const P_EXAM = `${TOPIC}-exam-argon-from-the-sum`;

const BETA: EquationSymbol = { key: "beta", tex: "\\beta", unit: "1/J" };

export const equations: readonly Equation[] = [
  {
    slug: "thermodynamic-beta",
    latex: "\\beta \\equiv \\frac{1}{k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [BETA, K_B, { key: "T", tex: "T", unit: "K" }],
    forms: [{ solvesFor: "T", tex: "T = \\frac{1}{k_B \\beta}" }],
    relatedEquations: ["boltzmann-distribution", "partition-function-sum", "helmholtz-from-partition-function"],
    terms: ["boltzmann-factor", "boltzmann-constant", "canonical-ensemble", "temperature"],
  },
  {
    slug: "boltzmann-distribution",
    latex: "p_i = \\frac{e^{-\\beta E_i}}{Z}",
    relatedTopicSlugs: [TOPIC, "the-maxwell-boltzmann-distribution", "the-ising-model"],
    kind: "law",
    symbols: [
      { key: "p_i", tex: "p_i", unit: "1" },
      BETA,
      { key: "E_i", tex: "E_i", unit: "J" },
      { key: "Z", tex: "Z", unit: "1" },
    ],
    forms: [
      { solvesFor: "E_i", tex: "E_i = -\\frac{\\ln(p_i Z)}{\\beta}" },
      { solvesFor: "Z", tex: "Z = \\frac{e^{-\\beta E_i}}{p_i}" },
      { solvesFor: "beta", tex: "\\beta = -\\frac{\\ln(p_i Z)}{E_i}" },
    ],
    relatedEquations: ["thermodynamic-beta", "partition-function-sum", "maxwell-boltzmann-speed-distribution", "arrhenius-equation", "glauber-flip-probability"],
    terms: ["boltzmann-distribution", "boltzmann-factor", "canonical-ensemble", "partition-function", "microstate"],
  },
  {
    slug: "partition-function-sum",
    latex: "Z = \\sum_i e^{-\\beta E_i}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [{ key: "Z", tex: "Z", unit: "1" }, BETA, { key: "E_i", tex: "E_i", unit: "J" }],
    forms: [],
    relatedEquations: ["boltzmann-distribution", "helmholtz-from-partition-function", "partition-function-derivatives", "two-level-partition-function", "harmonic-oscillator-partition-function"],
    terms: ["partition-function", "canonical-ensemble", "boltzmann-factor", "microstate"],
  },
  {
    slug: "helmholtz-from-partition-function",
    latex: "F = -k_B T \\ln Z",
    relatedTopicSlugs: [TOPIC, "free-energies-and-maxwells-demon"],
    kind: "law",
    symbols: [
      { key: "F", tex: "F", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "Z", tex: "Z", unit: "1" },
    ],
    forms: [
      { solvesFor: "Z", tex: "Z = e^{-F/(k_B T)}" },
      { solvesFor: "T", tex: "T = -\\frac{F}{k_B \\ln Z}" },
    ],
    relatedEquations: ["partition-function-sum", "helmholtz-free-energy", "partition-function-derivatives", "boltzmann-entropy"],
    terms: ["helmholtz-free-energy", "partition-function", "canonical-ensemble"],
  },
  {
    slug: "partition-function-derivatives",
    latex:
      "\\langle E\\rangle = -\\frac{\\partial \\ln Z}{\\partial \\beta}, \\qquad S = -\\frac{\\partial F}{\\partial T}, \\qquad P = -\\frac{\\partial F}{\\partial V}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "E", tex: "\\langle E\\rangle", unit: "J" },
      { key: "Z", tex: "Z", unit: "1" },
      BETA,
      { key: "S", tex: "S", unit: "J/K" },
      { key: "F", tex: "F", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
    ],
    forms: [],
    relatedEquations: ["entropy-from-partition-function", "helmholtz-from-partition-function", "partition-function-sum", "energy-fluctuation-heat-capacity", "fundamental-thermodynamic-relation"],
    terms: ["partition-function", "helmholtz-free-energy", "entropy", "pressure", "internal-energy"],
  },
  {
    slug: "two-level-partition-function",
    latex: "Z = 1 + e^{-\\beta\\varepsilon}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "Z", tex: "Z", unit: "1" }, BETA, { key: "eps", tex: "\\varepsilon", unit: "J" }],
    forms: [
      { solvesFor: "eps", tex: "\\varepsilon = -\\frac{\\ln(Z - 1)}{\\beta}" },
      { solvesFor: "beta", tex: "\\beta = -\\frac{\\ln(Z - 1)}{\\varepsilon}" },
    ],
    relatedEquations: ["schottky-heat-capacity", "partition-function-sum", "boltzmann-distribution", "paramagnet-spin-entropy", "harmonic-oscillator-partition-function"],
    terms: ["partition-function", "energy-level", "canonical-ensemble"],
  },
  {
    slug: "harmonic-oscillator-partition-function",
    latex: "Z = \\frac{1}{1 - e^{-\\beta\\hbar\\omega}}",
    relatedTopicSlugs: [TOPIC, "the-third-law"],
    kind: "derived",
    symbols: [
      { key: "Z", tex: "Z", unit: "1" },
      BETA,
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
    ],
    forms: [
      { solvesFor: "omega", tex: "\\omega = -\\frac{\\ln(1 - 1/Z)}{\\beta\\hbar}" },
      { solvesFor: "beta", tex: "\\beta = -\\frac{\\ln(1 - 1/Z)}{\\hbar\\omega}" },
    ],
    relatedEquations: ["partition-function-sum", "two-level-partition-function", "debye-t3-law", "equipartition-energy"],
    terms: ["partition-function", "simple-harmonic-oscillator", "energy-level", "phonon"],
  },
  {
    slug: "thermal-de-broglie-wavelength",
    latex: "\\lambda = \\frac{h}{\\sqrt{2\\pi m k_B T}}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "lambda", tex: "\\lambda", unit: "m" },
      H,
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{h^2}{2\\pi m k_B \\lambda^2}" },
      { solvesFor: "m", tex: "m = \\frac{h^2}{2\\pi k_B T \\lambda^2}" },
    ],
    relatedEquations: ["ideal-gas-partition-function", "sackur-tetrode-thermal-wavelength", "de-broglie-relation", "sackur-tetrode-equation"],
    terms: ["thermal-de-broglie-wavelength", "de-broglie-wavelength", "partition-function", "matter-wave"],
  },
  {
    slug: "sackur-tetrode-thermal-wavelength",
    latex: "S = N k_B\\left[\\ln\\!\\left(\\frac{V}{N\\lambda^3}\\right) + \\frac{5}{2}\\right]",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "V", tex: "V", unit: "m³" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
    forms: [
      { solvesFor: "V", tex: "V = N\\lambda^3\\, e^{S/(N k_B) - 5/2}" },
      { solvesFor: "lambda", tex: "\\lambda = \\left(\\frac{V}{N}\\right)^{1/3} e^{5/6 - S/(3 N k_B)}" },
    ],
    relatedEquations: ["ideal-gas-partition-function", "thermal-de-broglie-wavelength", "sackur-tetrode-equation", "boltzmann-entropy"],
    terms: ["entropy", "partition-function", "de-broglie-wavelength"],
  },
  {
    slug: "entropy-from-partition-function",
    latex: "S = k_B \\ln Z + \\frac{\\langle E\\rangle}{T}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
      { key: "Z", tex: "Z", unit: "1" },
      { key: "E", tex: "\\langle E\\rangle", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "E", tex: "\\langle E\\rangle = T\\left(S - k_B \\ln Z\\right)" },
      { solvesFor: "Z", tex: "Z = e^{(S - \\langle E\\rangle/T)/k_B}" },
    ],
    relatedEquations: ["partition-function-derivatives", "helmholtz-from-partition-function", "boltzmann-entropy", "clausius-entropy-definition"],
    terms: ["entropy", "partition-function", "canonical-ensemble", "boltzmann-constant"],
  },
  {
    slug: "schottky-heat-capacity",
    latex: "C = k_B\\left(\\frac{\\varepsilon}{k_BT}\\right)^{2}\\frac{e^{\\varepsilon/k_BT}}{\\left(e^{\\varepsilon/k_BT}+1\\right)^{2}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "C", tex: "C", unit: "J/K" },
      K_B,
      { key: "eps", tex: "\\varepsilon", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["two-level-partition-function", "partition-function-derivatives", "vibrational-heat-capacity", "energy-fluctuation-heat-capacity"],
    terms: ["molar-heat-capacity", "energy-level", "partition-function", "boltzmann-factor"],
  },
  {
    slug: "ideal-gas-partition-function",
    latex: "Z = \\frac{1}{N!}\\left(\\frac{V}{\\lambda^3}\\right)^{N}",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [
      { key: "Z", tex: "Z", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
    forms: [{ solvesFor: "V", tex: "V = \\lambda^3\\left(N!\\,Z\\right)^{1/N}" }],
    relatedEquations: ["thermal-de-broglie-wavelength", "sackur-tetrode-thermal-wavelength", "ideal-gas-law-molecular", "identical-molecules-multiplicity"],
    terms: ["partition-function", "thermal-de-broglie-wavelength", "gibbs-paradox"],
  },
];

const choice = (correct: "a" | "b" | "c" | "d", id = "approach"): ProblemStep => ({
  id,
  varName: id,
  canonicalExpr: "0",
  units: "",
  inputDomain: {},
  toleranceRel: 1e-6,
  answer: { kind: "choice", correct },
});

const OXYGEN_Z = "(5 + 3 * exp(-theta_1 / T) + exp(-theta_0 / T))";
const OXYGEN_DOMAIN = { theta_1: [150, 300], theta_0: [280, 400], T: [100, 1500] } as const;
const HUMP = "(theta / T)^2 * exp(theta / T) / (exp(theta / T) + 1)^2";
/** V/(Nλ³) from 10 kT/P in 10⁻²⁷ m³ and h/√(2πmkT) in 10⁻⁹ m. */
const CELLS = "(10 * k * T / P * (2 * pi * m * k * T)^(3/2) / h^3)";
const GAS_DOMAIN = { m: [5, 150], T: [200, 500], P: [80, 120], h: [6, 7], k: [1.3, 1.5] } as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-maxwell-boltzmann-distribution"],
    difficulty: "easy",
    equationSlugs: ["boltzmann-distribution", "two-level-partition-function"],
    inputs: {
      eps: { value: 8.46, units: "10⁻²⁶ J" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
      T: { value: 310, units: "K" },
    },
    steps: [
      { id: "x", varName: "ε/k_BT", canonicalExpr: "100 * eps / (k * T)", units: "10⁻⁵",
        inputDomain: { eps: [2, 20], k: [1.3, 1.5], T: [250, 350] }, toleranceRel: 1e-6 },
      choice("b"),
      { id: "excess", varName: "excess per million", canonicalExpr: "10^6 * (1 - exp(-eps / (1000 * k * T))) / (1 + exp(-eps / (1000 * k * T)))", units: "",
        inputDomain: { eps: [2, 20], k: [1.3, 1.5], T: [250, 350] }, toleranceRel: 1e-5 },
    ],
    finalAnswerStepId: "excess",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["partition-function-sum", "boltzmann-distribution"],
    inputs: {
      theta_1: { value: 227.7, units: "K" },
      theta_0: { value: 326.6, units: "K" },
      T: { value: 300, units: "K" },
    },
    steps: [
      choice("d"),
      { id: "Z", varName: "Z", canonicalExpr: OXYGEN_Z, units: "", inputDomain: OXYGEN_DOMAIN, toleranceRel: 1e-6 },
      { id: "p", varName: "share of the lowest level", canonicalExpr: `100 * 5 / ${OXYGEN_Z}`, units: "%",
        inputDomain: OXYGEN_DOMAIN, toleranceRel: 1e-6 },
      { id: "hot", varName: "limit of the share", canonicalExpr: "100 * 5 / 9", units: "%",
        inputDomain: {}, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "p",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["equipartition-and-degrees-of-freedom"],
    difficulty: "hard",
    equationSlugs: ["schottky-heat-capacity", "two-level-partition-function"],
    inputs: {
      theta: { value: 172.3, units: "K" },
      T: { value: 200, units: "K" },
      R: { value: 8.314, units: "J/(mol·K)" },
      C_0: { value: 29.11, units: "J/(mol·K)" },
    },
    steps: [
      choice("c"),
      { id: "x", varName: "x", canonicalExpr: "theta / T", units: "",
        inputDomain: { theta: [100, 300], T: [100, 400] }, toleranceRel: 1e-6 },
      { id: "C", varName: "C of the two levels", canonicalExpr: `R * ${HUMP}`, units: "J/(mol·K)",
        inputDomain: { theta: [100, 300], T: [100, 400], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "C_P", varName: "C_P", canonicalExpr: `C_0 + R * ${HUMP}`, units: "J/(mol·K)",
        inputDomain: { C_0: [25, 35], theta: [100, 300], T: [100, 400], R: [8, 8.6] }, toleranceRel: 1e-6,
        answer: { kind: "numeric", sigFigs: 4 } },
      choice("a", "peak"),
    ],
    finalAnswerStepId: "C_P",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-ideal-gas-law"],
    difficulty: "challenge",
    equationSlugs: ["partition-function-derivatives", "helmholtz-from-partition-function", "ideal-gas-partition-function"],
    inputs: {
      V: { value: 1, units: "L" },
      T: { value: 300, units: "K" },
      R: { value: 8.314, units: "J/(mol·K)" },
      a: { value: 135.5, units: "kPa·L²" },
      b: { value: 0.032, units: "L" },
    },
    steps: [
      choice("b"),
      { id: "P_formula", varName: "P", canonicalExpr: "R * T / (V - b) - a / V^2", units: "kPa",
        inputDomain: { R: [8, 8.6], T: [250, 400], V: [0.5, 3], a: [100, 200], b: [0.02, 0.05] }, toleranceRel: 1e-6,
        answer: { kind: "formula" } },
      { id: "P", varName: "P", canonicalExpr: "R * T / (V - b) - a / V^2", units: "kPa",
        inputDomain: { R: [8, 8.6], T: [250, 400], V: [0.5, 3], a: [100, 200], b: [0.02, 0.05] }, toleranceRel: 1e-6 },
      { id: "E", varName: "⟨E⟩", canonicalExpr: "3 / 2 * R * T - a / V", units: "J",
        inputDomain: { R: [8, 8.6], T: [250, 400], V: [0.5, 3], a: [100, 200] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "P",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["boltzmanns-entropy-formula"],
    difficulty: "exam",
    equationSlugs: ["ideal-gas-partition-function", "thermal-de-broglie-wavelength", "helmholtz-from-partition-function", "sackur-tetrode-thermal-wavelength"],
    inputs: {
      m: { value: 66.34, units: "10⁻²⁷ kg" },
      T: { value: 300, units: "K" },
      P: { value: 100, units: "kPa" },
      h: { value: 6.626, units: "10⁻³⁴ J·s" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      { id: "lam", varName: "λ", canonicalExpr: "1000 * h / sqrt(2 * pi * m * k * T)", units: "pm",
        inputDomain: { m: [5, 150], T: [200, 500], h: [6, 7], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "cells", varName: "V/(Nλ³)", canonicalExpr: `${CELLS} / 10^7`, units: "10⁷",
        inputDomain: GAS_DOMAIN, toleranceRel: 1e-6 },
      { id: "F", varName: "F per mole", canonicalExpr: `-R * T * (log(${CELLS}) + 1) / 1000`, units: "kJ/mol",
        inputDomain: { ...GAS_DOMAIN, R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "S", varName: "S per mole", canonicalExpr: `R * (log(${CELLS}) + 5/2)`, units: "J/(mol·K)",
        inputDomain: { ...GAS_DOMAIN, R: [8, 8.6] }, toleranceRel: 1e-6 },
      choice("d"),
    ],
    finalAnswerStepId: "S",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  SumOverStatesScene: {
    namespace: "sumOverStates",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "total", color: "var(--color-mint)" },
      { key: "thermal", color: "var(--color-amber)" },
      { key: "next", color: "var(--color-cyan)" },
      { key: "lowest", color: "var(--color-mint)" },
      { key: "states" },
    ],
    controls: [{ key: "spacing" }, { key: "temperature" }],
    formulas: [
      { key: "sum", tex: "Z = \\sum_i e^{-E_i/k_BT}" },
      { key: "ladder", tex: "Z = \\dfrac{1}{1 - e^{-\\varepsilon/k_BT}}" },
      { key: "probability", tex: "p_i = \\dfrac{e^{-E_i/k_BT}}{Z}" },
    ],
    trySteps: 4,
    terms: ["partition-function", "boltzmann-factor", "boltzmann-distribution", "energy-level"],
    physicists: ["josiah-willard-gibbs", "ludwig-boltzmann"],
    equations: ["partition-function-sum", "boltzmann-distribution", "harmonic-oscillator-partition-function"],
    problems: [P_MEDIUM],
  },
  TwoLevelSystemScene: {
    namespace: "twoLevelSystem",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "total" },
      { key: "ground", color: "var(--color-cyan)" },
      { key: "upper", color: "var(--color-amber)" },
      { key: "energy", color: "var(--color-amber)" },
      { key: "capacity", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "presets" }],
    formulas: [
      { key: "sum", tex: "Z = 1 + e^{-\\varepsilon/k_BT}" },
      { key: "energy", tex: "\\langle E\\rangle = \\dfrac{\\varepsilon}{e^{\\varepsilon/k_BT} + 1}" },
      { key: "schottky", tex: "C = k_B\\,\\dfrac{x^2 e^x}{(e^x + 1)^2}" },
    ],
    trySteps: 4,
    terms: ["molar-heat-capacity", "energy-level", "partition-function", "boltzmann-factor"],
    physicists: ["ludwig-boltzmann"],
    equations: ["schottky-heat-capacity", "two-level-partition-function", "boltzmann-distribution"],
    problems: [P_EASY, P_HARD],
  },
  PartitionToThermoScene: {
    namespace: "partitionToThermo",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "Z", color: "var(--color-mint)" },
      { key: "F", color: "var(--color-cyan)" },
      { key: "E", color: "var(--color-amber)" },
      { key: "S", color: "var(--color-blue)" },
      { key: "C", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "model" }, { key: "temperature" }],
    formulas: [
      { key: "F", tex: "F = -k_BT \\ln Z" },
      { key: "E", tex: "\\langle E\\rangle = -\\dfrac{\\partial \\ln Z}{\\partial \\beta}" },
      { key: "S", tex: "S = -\\dfrac{\\partial F}{\\partial T}" },
      { key: "C", tex: "C_V = \\dfrac{\\partial \\langle E\\rangle}{\\partial T}" },
      { key: "gas", tex: "Z = \\dfrac{1}{N!}\\left(\\dfrac{V}{\\lambda^3}\\right)^{N}" },
    ],
    trySteps: 4,
    terms: ["partition-function", "helmholtz-free-energy", "entropy", "thermal-de-broglie-wavelength", "molar-heat-capacity"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["partition-function-derivatives", "helmholtz-from-partition-function", "entropy-from-partition-function", "sackur-tetrode-thermal-wavelength"],
    problems: [P_CHALLENGE, P_EXAM],
  },
};
