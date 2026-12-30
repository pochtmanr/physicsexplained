// Thermodynamics · FIG.23 fluctuations-and-dissipation — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, messages/<locale>/scenes.json
// and messages/<locale>/problems/thermodynamics/fluctuations-and-dissipation/<id>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "fluctuations-and-dissipation";
const P_EASY = `${TOPIC}-easy-the-hiss-of-a-resistor`;
const P_MEDIUM = `${TOPIC}-medium-two-thousand-atoms`;
const P_HARD = `${TOPIC}-hard-a-noise-thermometer`;
const P_CHALLENGE = `${TOPIC}-challenge-drift-against-wandering`;
const P_EXAM = `${TOPIC}-exam-noise-on-a-capacitor`;
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

export const equations: readonly Equation[] = [
  {
    slug: "energy-fluctuation-heat-capacity",
    latex: "\\langle (\\Delta E)^2 \\rangle = k_B T^2 C_V",
    relatedTopicSlugs: [TOPIC, "the-partition-function"],
    kind: "derived",
    symbols: [
      { key: "varE", tex: "\\langle (\\Delta E)^2 \\rangle", unit: "J²" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "C_v", tex: "C_V", unit: "J/K" },
    ],
    forms: [
      { solvesFor: "C_v", tex: "C_V = \\frac{\\langle (\\Delta E)^2 \\rangle}{k_B T^2}" },
      { solvesFor: "T", tex: "T = \\sqrt{\\frac{\\langle (\\Delta E)^2 \\rangle}{k_B C_V}}" },
    ],
    relatedEquations: ["relative-energy-fluctuation", "boltzmann-distribution", "johnson-nyquist-noise"],
    terms: ["fluctuation", "canonical-ensemble", "fluctuation-dissipation-theorem"],
  },
  {
    slug: "relative-energy-fluctuation",
    latex: "\\frac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\frac{2}{3N}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "ratio", tex: "\\frac{\\sigma_E}{\\langle E\\rangle}", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [{ solvesFor: "N", tex: "N = \\frac{2}{3}\\left(\\frac{\\langle E\\rangle}{\\sigma_E}\\right)^{2}" }],
    relatedEquations: ["energy-fluctuation-heat-capacity", "relative-fluctuation-of-a-count", "equipartition-energy"],
    terms: ["fluctuation", "canonical-ensemble"],
  },
  {
    slug: "johnson-nyquist-noise",
    latex: "\\langle V^2 \\rangle = 4 k_B T R\\,\\Delta f",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "V2", tex: "\\langle V^2 \\rangle", unit: "V²" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "R", tex: "R", unit: "Ω" },
      { key: "Df", tex: "\\Delta f", unit: "Hz" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{\\langle V^2 \\rangle}{4 k_B R\\,\\Delta f}" },
      { solvesFor: "R", tex: "R = \\frac{\\langle V^2 \\rangle}{4 k_B T\\,\\Delta f}" },
      { solvesFor: "Df", tex: "\\Delta f = \\frac{\\langle V^2 \\rangle}{4 k_B T R}" },
    ],
    relatedEquations: ["available-noise-power", "thermal-force-noise", "einstein-mobility-relation", "energy-fluctuation-heat-capacity"],
    terms: ["johnson-noise", "fluctuation-dissipation-theorem", "resistance"],
  },
  {
    slug: "einstein-mobility-relation",
    latex: "D = \\mu\\,k_B T",
    relatedTopicSlugs: [TOPIC, "brownian-motion"],
    kind: "law",
    symbols: [
      { key: "D", tex: "D", unit: "m²/s" },
      { key: "mu", tex: "\\mu", unit: "m/(N·s)" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "mu", tex: "\\mu = \\frac{D}{k_B T}" },
      { solvesFor: "T", tex: "T = \\frac{D}{\\mu\\,k_B}" },
    ],
    relatedEquations: ["stokes-einstein-relation", "thermal-force-noise", "brownian-mean-square-displacement", "johnson-nyquist-noise"],
    terms: ["einstein-relation", "fluctuation-dissipation-theorem", "diffusion"],
  },
  {
    slug: "available-noise-power",
    latex: "P = k_B T\\,\\Delta f",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "P", tex: "P", unit: "W" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "Df", tex: "\\Delta f", unit: "Hz" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{P}{k_B\\,\\Delta f}" },
      { solvesFor: "Df", tex: "\\Delta f = \\frac{P}{k_B T}" },
    ],
    relatedEquations: ["johnson-nyquist-noise", "equipartition-energy"],
    terms: ["johnson-noise", "fluctuation-dissipation-theorem"],
  },
  {
    slug: "thermal-force-noise",
    latex: "S_F = \\frac{4 k_B T}{\\mu}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "S_F", tex: "S_F", unit: "N²/Hz" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "mu", tex: "\\mu", unit: "m/(N·s)" },
    ],
    forms: [
      { solvesFor: "mu", tex: "\\mu = \\frac{4 k_B T}{S_F}" },
      { solvesFor: "T", tex: "T = \\frac{\\mu S_F}{4 k_B}" },
    ],
    relatedEquations: ["einstein-mobility-relation", "johnson-nyquist-noise"],
    terms: ["fluctuation-dissipation-theorem", "einstein-relation", "fluctuation"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6, answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["johnson-nyquist-noise"],
    inputs: {
      k: { value: 1.381, units: "10⁻²³ J/K" },
      T: { value: 295, units: "K" },
      R: { value: 47, units: "kΩ" },
      Df: { value: 20, units: "kHz" },
    },
    steps: [
      { id: "V2", varName: "⟨V²⟩", canonicalExpr: "4 * k * T * R * Df / 10^5", units: "10⁻¹² V²",
        inputDomain: { k: [1.3, 1.5], T: [275, 350], R: [10, 100], Df: [5, 50] }, toleranceRel: 1e-6 },
      { id: "V", varName: "V_rms", canonicalExpr: "sqrt(4 * k * T * R * Df / 10^5)", units: "µV",
        inputDomain: { k: [1.3, 1.5], T: [275, 350], R: [10, 100], Df: [5, 50] }, toleranceRel: 1e-6 },
      CHOICE("c"),
    ],
    finalAnswerStepId: "V",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["microstates-and-macrostates"],
    difficulty: "medium",
    equationSlugs: ["energy-fluctuation-heat-capacity", "relative-energy-fluctuation"],
    inputs: {
      N: { value: 2000, units: "" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
      T: { value: 300, units: "K" },
    },
    steps: [
      { id: "E", varName: "⟨E⟩", canonicalExpr: "1.5 * N * k * T / 10^5", units: "10⁻¹⁸ J",
        inputDomain: { N: [500, 5000], k: [1.3, 1.5], T: [100, 500] }, toleranceRel: 1e-6 },
      { id: "sigma", varName: "σ_E", canonicalExpr: "k * T * sqrt(1.5 * N) / 10^4", units: "10⁻¹⁹ J",
        inputDomain: { N: [500, 5000], k: [1.3, 1.5], T: [100, 500] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "σ_E/⟨E⟩", canonicalExpr: "100 * sqrt(2 / (3 * N))", units: "%",
        inputDomain: { N: [500, 5000] }, toleranceRel: 1e-6 },
      CHOICE("d"),
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["what-is-temperature"],
    difficulty: "hard",
    equationSlugs: ["johnson-nyquist-noise", "available-noise-power"],
    inputs: {
      Vt: { value: 1.75, units: "µV" },
      Va: { value: 1.2, units: "µV" },
      R: { value: 100, units: "Ω" },
      Df: { value: 1, units: "MHz" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      CHOICE("b"),
      { id: "V2", varName: "⟨V²⟩", canonicalExpr: "Vt^2 - Va^2", units: "10⁻¹² V²",
        inputDomain: { Vt: [1.5, 3], Va: [0.5, 1.4] }, toleranceRel: 1e-6 },
      { id: "T", varName: "T", canonicalExpr: "(Vt^2 - Va^2) * 10^5 / (4 * k * R * Df)", units: "K",
        inputDomain: { Vt: [1.5, 3], Va: [0.5, 1.4], k: [1.3, 1.5], R: [50, 200], Df: [0.5, 2] }, toleranceRel: 1e-6 },
      { id: "P", varName: "P", canonicalExpr: "1000 * (Vt^2 - Va^2) / (4 * R)", units: "fW",
        inputDomain: { Vt: [1.5, 3], Va: [0.5, 1.4], R: [50, 200] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["brownian-motion"],
    difficulty: "challenge",
    equationSlugs: ["einstein-mobility-relation", "brownian-mean-square-displacement"],
    inputs: {
      F: { value: 2, units: "fN" },
      v: { value: 0.15, units: "µm/s" },
      T: { value: 298, units: "K" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "D_formula", varName: "D", canonicalExpr: "v * k * T / F", units: "",
        inputDomain: { v: [0.05, 1], k: [1.3, 1.5], T: [275, 350], F: [0.5, 5] }, toleranceRel: 1e-6,
        answer: { kind: "formula" } },
      { id: "D", varName: "D", canonicalExpr: "v * k * T / F / 10", units: "10⁻¹³ m²/s",
        inputDomain: { v: [0.05, 1], k: [1.3, 1.5], T: [275, 350], F: [0.5, 5] }, toleranceRel: 1e-6 },
      { id: "t", varName: "t", canonicalExpr: "2 * k * T / (F * v) / 100", units: "s",
        inputDomain: { v: [0.05, 1], k: [1.3, 1.5], T: [275, 350], F: [0.5, 5] }, toleranceRel: 1e-6 },
      CHOICE("a"),
    ],
    finalAnswerStepId: "t",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["equipartition-and-degrees-of-freedom"],
    difficulty: "exam",
    equationSlugs: ["johnson-nyquist-noise", "equipartition-energy"],
    inputs: {
      C: { value: 1, units: "pF" },
      R: { value: 10, units: "kΩ" },
      T: { value: 300, units: "K" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
      e: { value: 1.602, units: "10⁻¹⁹ C" },
    },
    steps: [
      { id: "V", varName: "V_rms", canonicalExpr: "sqrt(10 * k * T / C)", units: "µV",
        inputDomain: { k: [1.3, 1.5], T: [250, 350], C: [0.1, 10] }, toleranceRel: 1e-6 },
      { id: "n", varName: "Δn", canonicalExpr: "10 * sqrt(10 * k * T * C) / e", units: "",
        inputDomain: { k: [1.3, 1.5], T: [250, 350], C: [0.1, 10], e: [1.5, 1.7] }, toleranceRel: 1e-6 },
      { id: "Df", varName: "Δf", canonicalExpr: "1000 / (4 * R * C)", units: "MHz",
        inputDomain: { R: [1, 100], C: [0.1, 10] }, toleranceRel: 1e-6 },
      CHOICE("b"),
    ],
    finalAnswerStepId: "V",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  FluctuationScalingScene: {
    namespace: "fluctuationScaling",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "spread", color: "var(--color-amber)" },
      { key: "measured", color: "var(--color-cyan)" },
      { key: "joules" },
      { key: "mean" },
    ],
    controls: [{ key: "atoms" }, { key: "scale" }, { key: "fresh" }, { key: "run" }],
    formulas: [
      { key: "variance", tex: "\\langle (\\Delta E)^2 \\rangle = k_BT^2\\,C_V" },
      { key: "relative", tex: "\\dfrac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\dfrac{2}{3N}}" },
    ],
    trySteps: 4,
    terms: ["fluctuation", "canonical-ensemble"],
    physicists: ["josiah-willard-gibbs", "albert-einstein"],
    equations: ["energy-fluctuation-heat-capacity", "relative-energy-fluctuation"],
    problems: [P_MEDIUM],
  },
  JohnsonNyquistScene: {
    namespace: "johnsonNyquist",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "formula", color: "var(--color-amber)" },
      { key: "measured", color: "var(--color-cyan)" },
      { key: "power" },
    ],
    controls: [
      { key: "temperature" },
      { key: "resistance" },
      { key: "bandwidth" },
      { key: "range" },
      { key: "fresh" },
      { key: "run" },
    ],
    formulas: [
      { key: "voltage", tex: "\\langle V^2 \\rangle = 4k_BT\\,R\\,\\Delta f" },
      { key: "power", tex: "P = k_BT\\,\\Delta f" },
    ],
    trySteps: 4,
    terms: ["johnson-noise", "fluctuation-dissipation-theorem", "resistance"],
    physicists: ["john-b-johnson", "harry-nyquist"],
    equations: ["johnson-nyquist-noise", "available-noise-power"],
    problems: [P_EASY, P_HARD],
  },
};
