// Quantum § 05 · the-photoelectric-effect — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/quantum/the-photoelectric-effect/<id>.json. Standards: docs/quantum/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const P = "the-photoelectric-effect";
const ID = {
  easy: `${P}-easy-zinc-in-ultraviolet`,
  medium: `${P}-medium-stopping-voltage-for-caesium`,
  hard: `${P}-hard-planck-constant-from-two-measurements`,
  challenge: `${P}-challenge-photocurrent-from-a-laser`,
  exam: `${P}-exam-sodium-under-a-mercury-line`,
} as const;
const solver = (id: string) => `lib/problems/quantum/${P}/${id}.ts`;

const TERMS = ["photoelectric-effect", "photon", "work-function", "threshold-frequency", "stopping-voltage", "electron-volt", "planck-constant"];

export const guides: Readonly<Record<string, FigureGuide>> = {
  PhotoelectricBenchScene: {
    namespace: "photoelectricBench",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "photonEnergy", color: "var(--color-magenta)" },
      { key: "workFunction" },
      { key: "kMax", color: "var(--color-cyan)" },
      { key: "stopping" },
      { key: "current", color: "var(--color-amber)" },
    ],
    controls: [{ key: "frequency" }, { key: "intensity" }, { key: "voltage" }, { key: "metal" }],
    formulas: [
      { key: "photon", tex: "E = h\\nu = \\dfrac{hc}{\\lambda}" },
      { key: "einstein", tex: "K_{\\max} = h\\nu - \\varphi" },
      { key: "stopping", tex: "e\\,V_s = K_{\\max}" },
    ],
    trySteps: 4,
    terms: TERMS,
    physicists: ["albert-einstein", "philipp-lenard", "heinrich-hertz"],
    equations: ["photon-energy", "einstein-photoelectric-equation", "stopping-voltage-relation"],
    problems: [ID.easy, ID.medium],
  },
  StoppingVoltageScene: {
    namespace: "stoppingVoltage",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "slope" },
      { key: "threshold" },
      { key: "intercept" },
      { key: "stopping" },
    ],
    controls: [{ key: "frequency" }, { key: "metal" }],
    formulas: [
      { key: "line", tex: "V_s = \\dfrac{h}{e}\\,\\nu - \\dfrac{\\varphi}{e}" },
      { key: "threshold", tex: "\\nu_0 = \\dfrac{\\varphi}{h}" },
    ],
    trySteps: 3,
    terms: ["stopping-voltage", "threshold-frequency", "work-function", "planck-constant"],
    physicists: ["robert-millikan", "albert-einstein"],
    equations: ["stopping-voltage-relation", "einstein-photoelectric-equation"],
    problems: [ID.hard],
  },
  PhotocurrentCurvesScene: {
    namespace: "photocurrentCurves",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "cutoff1", color: "var(--color-cyan)" },
      { key: "cutoff2", color: "var(--color-amber)" },
      { key: "saturation1", color: "var(--color-cyan)" },
      { key: "saturation2", color: "var(--color-amber)" },
    ],
    controls: [{ key: "mode" }, { key: "frequency" }, { key: "power" }, { key: "second" }],
    formulas: [
      { key: "saturation", tex: "I_{\\text{sat}} = \\eta\\, e\\, \\dfrac{P}{h\\nu}" },
      { key: "cutoff", tex: "I = 0 \\quad \\text{for} \\quad V \\le -V_s" },
    ],
    trySteps: 3,
    terms: ["photoelectric-effect", "stopping-voltage", "photon"],
    physicists: ["philipp-lenard", "albert-einstein"],
    equations: ["stopping-voltage-relation", "photon-energy"],
    problems: [ID.challenge, ID.exam],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "photon-energy",
    latex: "E = h\\nu = \\frac{hc}{\\lambda}",
    relatedTopicSlugs: [P],
    kind: "law",
    symbols: [
      { key: "E", tex: "E", unit: "J" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "nu", tex: "\\nu", unit: "Hz" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
  },
  {
    slug: "einstein-photoelectric-equation",
    latex: "K_{\\max} = h\\nu - \\varphi",
    relatedTopicSlugs: [P],
    kind: "law",
    symbols: [
      { key: "K_max", tex: "K_{\\max}", unit: "J" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "nu", tex: "\\nu", unit: "Hz" },
      { key: "phi", tex: "\\varphi", unit: "J" },
    ],
  },
  {
    slug: "stopping-voltage-relation",
    latex: "e\\,V_s = K_{\\max} = h\\nu - \\varphi",
    relatedTopicSlugs: [P],
    kind: "derived",
    symbols: [
      { key: "e", tex: "e", unit: "C", value: "1.602176634 \\times 10^{-19}" },
      { key: "V_s", tex: "V_s", unit: "V" },
      { key: "K_max", tex: "K_{\\max}", unit: "J" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "nu", tex: "\\nu", unit: "Hz" },
      { key: "phi", tex: "\\varphi", unit: "J" },
    ],
  },
  {
    slug: "threshold-frequency",
    latex: "\\nu_0 = \\frac{\\varphi}{h}",
    relatedTopicSlugs: [P],
    kind: "derived",
    symbols: [
      { key: "nu0", tex: "\\nu_0", unit: "Hz" },
      { key: "phi", tex: "\\varphi", unit: "J" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
    ],
  },
];

const HC = { value: 1239.84, units: "eV·nm" };

export const problems: readonly Problem[] = [
  {
    id: ID.easy,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["photon-energy", "einstein-photoelectric-equation"],
    inputs: { lambda: { value: 250, units: "nm" }, phi: { value: 3.63, units: "eV" }, hc: HC },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "E_ph", varName: "E_ph", canonicalExpr: "hc / lambda", units: "eV",
        inputDomain: { lambda: [150, 280], hc: [1239, 1240.5] }, toleranceRel: 1e-6 },
      { id: "K_max", varName: "K_max", canonicalExpr: "hc / lambda - phi", units: "eV",
        inputDomain: { lambda: [150, 280], phi: [3, 4.2], hc: [1239, 1240.5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "K_max",
    solverPath: solver(ID.easy),
  },
  {
    id: ID.medium,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["stopping-voltage-relation", "photon-energy"],
    inputs: { lambda: { value: 405, units: "nm" }, phi: { value: 2.14, units: "eV" }, hc: HC },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "V_s", varName: "V_s", canonicalExpr: "hc / lambda - phi", units: "V",
        inputDomain: { lambda: [300, 560], phi: [1.9, 2.2], hc: [1239, 1240.5] }, toleranceRel: 1e-6 },
      { id: "lambda_0", varName: "lambda_0", canonicalExpr: "hc / phi", units: "nm",
        inputDomain: { phi: [1.9, 2.2], hc: [1239, 1240.5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "V_s",
    solverPath: solver(ID.medium),
  },
  {
    id: ID.hard,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["stopping-voltage-relation", "einstein-photoelectric-equation"],
    inputs: {
      lambda_1: { value: 300, units: "nm" },
      V_1: { value: 1.83, units: "V" },
      lambda_2: { value: 400, units: "nm" },
      V_2: { value: 0.8, units: "V" },
      c: { value: 2.998e8, units: "m/s" },
      q_e: { value: 1.602e-19, units: "C" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "delta_nu", varName: "Δν", canonicalExpr: "c / (lambda_1 * 1e-9) - c / (lambda_2 * 1e-9)", units: "Hz",
        inputDomain: { lambda_1: [200, 350], lambda_2: [380, 500], c: [2.99e8, 3e8] }, toleranceRel: 1e-6 },
      { id: "h", varName: "h", canonicalExpr: "q_e * (V_1 - V_2) / (c / (lambda_1 * 1e-9) - c / (lambda_2 * 1e-9)) / 1e-34", units: "× 10⁻³⁴ J·s",
        inputDomain: { lambda_1: [200, 350], lambda_2: [380, 500], V_1: [1.2, 3], V_2: [0.2, 1], c: [2.99e8, 3e8], q_e: [1.6e-19, 1.61e-19] },
        toleranceRel: 1e-6 },
      { id: "phi", varName: "φ", canonicalExpr: "(V_1 - V_2) / (c / (lambda_1 * 1e-9) - c / (lambda_2 * 1e-9)) * c / (lambda_1 * 1e-9) - V_1", units: "eV",
        inputDomain: { lambda_1: [200, 350], lambda_2: [380, 500], V_1: [1.2, 3], V_2: [0.2, 1], c: [2.99e8, 3e8] },
        toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "h",
    solverPath: solver(ID.hard),
  },
  {
    id: ID.challenge,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["photon-energy"],
    inputs: {
      P: { value: 0.005, units: "W" },
      lambda: { value: 405, units: "nm" },
      eta: { value: 0.2, units: "" },
      h: { value: 6.626e-34, units: "J·s" },
      c: { value: 2.998e8, units: "m/s" },
      q_e: { value: 1.602e-19, units: "C" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "N", varName: "N", canonicalExpr: "P * lambda * 1e-9 / (h * c)", units: "1/s",
        inputDomain: { P: [0.001, 0.05], lambda: [250, 550], h: [6.62e-34, 6.63e-34], c: [2.99e8, 3e8] }, toleranceRel: 1e-6 },
      { id: "I_formula", varName: "I", canonicalExpr: "eta * q_e * P * lambda * 1e-9 / (h * c)", units: "A",
        inputDomain: { eta: [0.01, 0.4], q_e: [1.6e-19, 1.61e-19], P: [0.001, 0.05], lambda: [250, 550], h: [6.62e-34, 6.63e-34], c: [2.99e8, 3e8] },
        toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "I", varName: "I", canonicalExpr: "eta * q_e * P * lambda * 1e-9 / (h * c)", units: "A",
        inputDomain: { eta: [0.01, 0.4], q_e: [1.6e-19, 1.61e-19], P: [0.001, 0.05], lambda: [250, 550], h: [6.62e-34, 6.63e-34], c: [2.99e8, 3e8] },
        toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "I",
    solverPath: solver(ID.challenge),
  },
  {
    id: ID.exam,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["einstein-photoelectric-equation", "stopping-voltage-relation", "photon-energy"],
    inputs: {
      lambda: { value: 253.7, units: "nm" },
      phi: { value: 2.75, units: "eV" },
      U: { value: 1.5, units: "V" },
      hc: HC,
      q_e: { value: 1.602e-19, units: "C" },
      m_e: { value: 9.109e-31, units: "kg" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "lambda_0", varName: "lambda_0", canonicalExpr: "hc / phi", units: "nm",
        inputDomain: { phi: [2, 3], hc: [1239, 1240.5] }, toleranceRel: 1e-6 },
      { id: "K_max", varName: "K_max", canonicalExpr: "hc / lambda - phi", units: "eV",
        inputDomain: { lambda: [200, 280], phi: [2, 3], hc: [1239, 1240.5] }, toleranceRel: 1e-6 },
      { id: "v_max", varName: "v_max", canonicalExpr: "sqrt(2 * (hc / lambda - phi) * q_e / m_e)", units: "m/s",
        inputDomain: { lambda: [200, 280], phi: [2, 3], hc: [1239, 1240.5], q_e: [1.6e-19, 1.61e-19], m_e: [9.1e-31, 9.12e-31] },
        toleranceRel: 1e-6 },
      { id: "v_col", varName: "v_col", canonicalExpr: "sqrt(2 * (hc / lambda - phi - U) * q_e / m_e)", units: "m/s",
        inputDomain: { lambda: [200, 260], phi: [2, 3], U: [0.2, 1.5], hc: [1239, 1240.5], q_e: [1.6e-19, 1.61e-19], m_e: [9.1e-31, 9.12e-31] },
        toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "v_col",
    solverPath: solver(ID.exam),
  },
];
