// Thermodynamics § 19 · equipartition-and-degrees-of-freedom — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/equipartition-and-degrees-of-freedom/<id>.json. Standards: docs/thermodynamics/charter.md.
import type { Equation, Problem, ProblemStep } from "../types";
import type { FigureGuide } from "../figure-guides";
import { H, K_B, R } from "./constants";

const TOPIC = "equipartition-and-degrees-of-freedom";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-warming-a-bottle-of-nitrogen`;
const P_MEDIUM = `${TOPIC}-medium-the-unlabelled-cylinder`;
const P_HARD = `${TOPIC}-hard-a-bond-half-awake`;
const P_CHALLENGE = `${TOPIC}-challenge-why-only-hydrogen-stops-turning`;
const P_EXAM = `${TOPIC}-exam-carbon-dioxide-by-counting`;

const EINSTEIN_TEX = "C_{\\text{vib}} = R\\,\\left(\\dfrac{\\theta}{T}\\right)^{2}\\dfrac{e^{\\theta/T}}{\\left(e^{\\theta/T}-1\\right)^{2}}";

export const guides: Readonly<Record<string, FigureGuide>> = {
  DegreesOfFreedomScene: {
    namespace: "degreesOfFreedom",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "count" },
      { key: "heat" },
      { key: "gamma" },
      { key: "translation", color: "var(--color-cyan)" },
      { key: "rotation", color: "var(--color-amber)" },
      { key: "vibration", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "case" }, { key: "scrub" }, { key: "schematic" }],
    formulas: [
      {
        key: "pair",
        tex: "E = \\tfrac12 M v_x^2 + \\tfrac12 M v_y^2 + \\tfrac12 M v_z^2 + \\tfrac12 I\\omega_1^2 + \\tfrac12 I\\omega_2^2 + \\tfrac12 \\mu u^2 + \\tfrac12 K s^2",
      },
      { key: "heat", tex: "C_V = \\dfrac{f}{2}\\,R" },
      { key: "gamma", tex: "\\gamma = \\dfrac{f+2}{f}" },
    ],
    trySteps: 4,
    terms: ["degrees-of-freedom", "equipartition-theorem", "molar-heat-capacity", "adiabatic-exponent", "dulong-petit-law"],
    physicists: ["james-clerk-maxwell", "ludwig-boltzmann"],
    equations: ["equipartition-energy", "equipartition-molar-heat-capacity", "adiabatic-index-from-degrees-of-freedom"],
    problems: [P_EASY, P_MEDIUM, P_EXAM],
  },
  EquipartitionFailureScene: {
    namespace: "equipartitionFailure",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "cv" },
      { key: "translation", color: "var(--color-cyan)" },
      { key: "rotation", color: "var(--color-amber)" },
      { key: "vibration", color: "var(--color-magenta)" },
      { key: "gamma" },
      { key: "classical" },
      { key: "table", color: "var(--color-mint)" },
      { key: "thetas" },
    ],
    controls: [{ key: "temperature" }, { key: "presets" }],
    formulas: [
      { key: "rotor", tex: "E_J = J(J+1)\\,k_B\\theta_{\\text{rot}}" },
      { key: "thetaRot", tex: "\\theta_{\\text{rot}} = \\dfrac{\\hbar^2}{2 I k_B}" },
      { key: "vibration", tex: EINSTEIN_TEX },
      { key: "gamma", tex: "\\gamma = 1 + \\dfrac{R}{C_V}" },
    ],
    trySteps: 4,
    terms: ["equipartition-theorem", "degrees-of-freedom", "molar-heat-capacity", "energy-level", "moment-of-inertia"],
    physicists: ["james-clerk-maxwell", "walther-nernst"],
    equations: ["vibrational-heat-capacity", "characteristic-rotational-temperature", "equipartition-molar-heat-capacity"],
    problems: [P_HARD, P_CHALLENGE],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "equipartition-energy",
    latex: "\\langle E \\rangle = \\frac{f}{2}\\,N k_B T",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "E", tex: "\\langle E \\rangle", unit: "J" },
      { key: "f", tex: "f", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2\\langle E \\rangle}{f N k_B}" },
      { solvesFor: "f", tex: "f = \\frac{2\\langle E \\rangle}{N k_B T}" },
      { solvesFor: "N", tex: "N = \\frac{2\\langle E \\rangle}{f k_B T}" },
    ],
    relatedEquations: ["equipartition-molar-heat-capacity", "mean-kinetic-energy-temperature", "adiabatic-index-from-degrees-of-freedom"],
    terms: ["equipartition-theorem", "degrees-of-freedom", "internal-energy", "boltzmann-constant"],
  },
  {
    slug: "equipartition-molar-heat-capacity",
    latex: "C_V = \\frac{f}{2}\\,R",
    relatedTopicSlugs: [TOPIC, "heat-capacity-and-calorimetry"],
    kind: "derived",
    symbols: [
      { key: "C_v", tex: "C_V", unit: "J/(mol·K)" },
      { key: "f", tex: "f", unit: "1" },
      R,
    ],
    forms: [{ solvesFor: "f", tex: "f = \\frac{2\\,C_V}{R}" }],
    relatedEquations: ["equipartition-energy", "dulong-petit-law", "mayers-relation", "adiabatic-index-from-degrees-of-freedom"],
    terms: ["molar-heat-capacity", "degrees-of-freedom", "equipartition-theorem", "cv-cp"],
  },
  {
    slug: "adiabatic-index-from-degrees-of-freedom",
    latex: "\\gamma = \\frac{f + 2}{f}",
    relatedTopicSlugs: [TOPIC, "isothermal-and-adiabatic-processes"],
    kind: "derived",
    symbols: [
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "f", tex: "f", unit: "1" },
    ],
    forms: [{ solvesFor: "f", tex: "f = \\frac{2}{\\gamma - 1}" }],
    relatedEquations: ["heat-capacity-ratio", "equipartition-molar-heat-capacity", "mayers-relation", "adiabatic-pressure-volume"],
    terms: ["adiabatic-exponent", "degrees-of-freedom", "cv-cp"],
  },
  {
    slug: "mean-energy-per-quadratic-term",
    latex: "\\left\\langle \\tfrac12 a x^2 \\right\\rangle = \\tfrac12 k_B T",
    relatedTopicSlugs: [TOPIC, "the-maxwell-boltzmann-distribution"],
    kind: "derived",
    symbols: [
      { key: "a", tex: "a", unit: "J/m²" },
      { key: "x", tex: "x", unit: "m" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{\\langle a x^2 \\rangle}{k_B}" },
      { solvesFor: "x", tex: "\\sqrt{\\langle x^2 \\rangle} = \\sqrt{\\frac{k_B T}{a}}" },
    ],
    relatedEquations: ["equipartition-energy", "boltzmann-factor-ratio", "mean-kinetic-energy-temperature"],
    terms: ["equipartition-theorem", "degrees-of-freedom", "boltzmann-factor", "boltzmann-constant"],
  },
  {
    slug: "vibrational-heat-capacity",
    latex:
      "C_{\\text{vib}} = R\\left(\\frac{\\theta}{T}\\right)^{2}\\frac{e^{\\theta/T}}{\\left(e^{\\theta/T}-1\\right)^{2}},\\quad \\theta = \\frac{h\\nu}{k_B}",
    relatedTopicSlugs: [TOPIC, "heat-capacity-and-calorimetry"],
    kind: "derived",
    symbols: [
      { key: "C_vib", tex: "C_{\\text{vib}}", unit: "J/(mol·K)" },
      R,
      { key: "theta", tex: "\\theta", unit: "K" },
      { key: "T", tex: "T", unit: "K" },
      H,
      { key: "nu", tex: "\\nu", unit: "Hz" },
      K_B,
    ],
    forms: [
      { solvesFor: "theta", tex: "\\theta = \\frac{h\\nu}{k_B}" },
      { solvesFor: "nu", tex: "\\nu = \\frac{k_B\\theta}{h}" },
    ],
    relatedEquations: ["equipartition-molar-heat-capacity", "dulong-petit-law", "debye-t3-law", "harmonic-oscillator-partition-function"],
    terms: ["molar-heat-capacity", "equipartition-theorem", "simple-harmonic-oscillator", "planck-constant"],
  },
  {
    slug: "characteristic-rotational-temperature",
    latex: "\\theta_{\\text{rot}} = \\frac{\\hbar^2}{2 I k_B}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "theta_rot", tex: "\\theta_{\\text{rot}}", unit: "K" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "I", tex: "I", unit: "kg·m²" },
      K_B,
    ],
    forms: [{ solvesFor: "I", tex: "I = \\frac{\\hbar^2}{2 k_B\\,\\theta_{\\text{rot}}}" }],
    relatedEquations: ["vibrational-heat-capacity", "equipartition-molar-heat-capacity", "rotational-kinetic-energy"],
    terms: ["moment-of-inertia", "energy-level", "degrees-of-freedom", "planck-constant"],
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

const X = "(theta / T)";
const SHARE = `${X}^2 * exp${X} / (exp${X} - 1)^2`;
/** Squares of a straight molecule of N atoms: 3 of flight, 2 of turning, 2 for each of 3N − 5 vibrations. */
const TERMS = "(5 + 2 * (3 * N - 5))";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-capacity-and-calorimetry"],
    difficulty: "easy",
    equationSlugs: ["equipartition-molar-heat-capacity", "molar-heat-equation"],
    inputs: {
      n: { value: 2, units: "mol" },
      f: { value: 5, units: "" },
      R: { value: 8.314, units: "J/(mol·K)" },
      T_i: { value: 290, units: "K" },
      T_f: { value: 320, units: "K" },
    },
    steps: [
      choice("c"),
      { id: "C_V", varName: "C_V", canonicalExpr: "f * R / 2", units: "J/(mol·K)",
        inputDomain: { f: [3, 7], R: [8.314, 8.314] }, toleranceRel: 1e-6 },
      { id: "Q", varName: "Q", canonicalExpr: "n * f * R / 2 * (T_f - T_i)", units: "J",
        inputDomain: { n: [0.5, 5], f: [3, 7], R: [8.314, 8.314], T_i: [270, 300], T_f: [310, 400] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Q",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["isothermal-and-adiabatic-processes"],
    difficulty: "medium",
    equationSlugs: ["adiabatic-index-from-degrees-of-freedom"],
    inputs: {
      v: { value: 322.6, units: "m/s" },
      M: { value: 0.03995, units: "kg/mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
      T: { value: 300, units: "K" },
    },
    steps: [
      { id: "gamma", varName: "γ", canonicalExpr: "M * v^2 / (R * T)", units: "",
        inputDomain: { M: [0.03, 0.05], v: [300, 330], R: [8.314, 8.314], T: [280, 300] }, toleranceRel: 1e-6 },
      { id: "f", varName: "f", canonicalExpr: "2 / (M * v^2 / (R * T) - 1)", units: "",
        inputDomain: { M: [0.039, 0.045], v: [315, 330], R: [8.314, 8.314], T: [280, 300] }, toleranceRel: 0.02 },
      choice("a", "molecule"),
    ],
    finalAnswerStepId: "f",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["vibrational-heat-capacity", "equipartition-molar-heat-capacity"],
    inputs: {
      theta: { value: 3353, units: "K" },
      T: { value: 1000, units: "K" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      choice("b"),
      { id: "x", varName: "x", canonicalExpr: "theta / T", units: "",
        inputDomain: { theta: [900, 6000], T: [300, 3000] }, toleranceRel: 1e-6 },
      { id: "share", varName: "c", canonicalExpr: SHARE, units: "R",
        inputDomain: { theta: [900, 6000], T: [600, 3000] }, toleranceRel: 1e-6 },
      { id: "C_V", varName: "C_V", canonicalExpr: `R * (2.5 + ${SHARE})`, units: "J/(mol·K)",
        inputDomain: { R: [8.314, 8.314], theta: [900, 6000], T: [600, 3000] }, toleranceRel: 1e-6 },
      { id: "gamma", varName: "γ", canonicalExpr: `1 + 1 / (2.5 + ${SHARE})`, units: "",
        inputDomain: { theta: [900, 6000], T: [600, 3000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "C_V",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["characteristic-rotational-temperature"],
    inputs: {
      m_H: { value: 1.674, units: "10⁻²⁷ kg" },
      d_H: { value: 75.1, units: "pm" },
      m_N: { value: 23.25, units: "10⁻²⁷ kg" },
      d_N: { value: 110, units: "pm" },
      hbar: { value: 1.0546, units: "10⁻³⁴ J·s" },
      k: { value: 1.3806, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "I_H", varName: "I", canonicalExpr: "m_H * d_H^2 / 2 * 1e-3", units: "10⁻⁴⁸ kg·m²",
        inputDomain: { m_H: [1, 4], d_H: [60, 90] }, toleranceRel: 1e-6 },
      { id: "theta_H", varName: "θ_rot(H₂)", canonicalExpr: "hbar^2 * 1e6 / (m_H * d_H^2 * k)", units: "K",
        inputDomain: { hbar: [1.0546, 1.0546], m_H: [1, 4], d_H: [60, 90], k: [1.3806, 1.3806] }, toleranceRel: 1e-6 },
      { id: "theta_N", varName: "θ_rot(N₂)", canonicalExpr: "hbar^2 * 1e6 / (m_N * d_N^2 * k)", units: "K",
        inputDomain: { hbar: [1.0546, 1.0546], m_N: [10, 40], d_N: [90, 150], k: [1.3806, 1.3806] }, toleranceRel: 1e-6 },
      choice("d", "verdict"),
    ],
    finalAnswerStepId: "theta_N",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-capacity-and-calorimetry"],
    difficulty: "exam",
    equationSlugs: ["equipartition-molar-heat-capacity", "adiabatic-index-from-degrees-of-freedom", "mayers-relation"],
    inputs: {
      N: { value: 3, units: "" },
      C_P: { value: 37.1, units: "J/(mol·K)" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      choice("b", "vibrations"),
      { id: "f", varName: "f", canonicalExpr: TERMS, units: "", inputDomain: { N: [2, 6] }, toleranceRel: 1e-6 },
      { id: "C_classical", varName: "C_V", canonicalExpr: `${TERMS} * R / 2`, units: "J/(mol·K)",
        inputDomain: { N: [2, 6], R: [8.314, 8.314] }, toleranceRel: 1e-6 },
      { id: "C_V", varName: "C_V", canonicalExpr: "C_P - R", units: "J/(mol·K)",
        inputDomain: { C_P: [25, 60], R: [8.314, 8.314] }, toleranceRel: 1e-6 },
      { id: "vib", varName: "vibration", canonicalExpr: `100 * (C_P / R - 3.5) / (3 * N - 5)`, units: "%",
        inputDomain: { C_P: [30, 60], R: [8.314, 8.314], N: [2, 6] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "vib",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
