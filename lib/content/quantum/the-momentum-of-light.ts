// Quantum § 05 · the-momentum-of-light — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/quantum/the-momentum-of-light/<id>.json. Standards: docs/quantum/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "the-momentum-of-light";
const SOLVERS = `lib/problems/quantum/${TOPIC}`;

const P_EASY = "the-momentum-of-light-easy-x-ray-photon-momentum";
const P_MEDIUM = "the-momentum-of-light-medium-shift-at-sixty-degrees";
const P_HARD = "the-momentum-of-light-hard-recoil-electron-energy";
const P_CHALLENGE = "the-momentum-of-light-challenge-compton-edge";
const P_EXAM = "the-momentum-of-light-exam-fifty-kev-at-120-degrees";

export const guides: Readonly<Record<string, FigureGuide>> = {
  ComptonSpectrumScene: {
    namespace: "comptonSpectrum",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "unshifted" },
      { key: "shifted", color: "var(--color-magenta)" },
      { key: "separation" },
    ],
    controls: [{ key: "angle" }],
    formulas: [
      { key: "shifted", tex: "\\lambda' = \\lambda_0 + \\lambda_C\\,(1 - \\cos\\theta)" },
      { key: "unshifted", tex: "\\Delta\\lambda_{\\text{atom}} = \\dfrac{h}{M_{\\text{atom}}\\,c}\\,(1 - \\cos\\theta) \\approx 0" },
    ],
    trySteps: 3,
    terms: ["compton-shift", "photon", "spectral-line"],
    physicists: ["arthur-compton"],
    equations: ["compton-shift-formula"],
    problems: [P_MEDIUM],
  },
  ComptonCollisionScene: {
    namespace: "comptonCollision",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "lambdaIn", color: "var(--color-magenta)" },
      { key: "lambdaOut", color: "var(--color-magenta)" },
      { key: "shift" },
      { key: "kinetic", color: "var(--color-cyan)" },
      { key: "recoilAngle", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "wavelength" }, { key: "angle" }],
    formulas: [
      { key: "momentum", tex: "p = \\dfrac{h}{\\lambda}" },
      { key: "balance", tex: "\\vec p = \\vec p\\,' + \\vec p_e,\\qquad \\dfrac{hc}{\\lambda} = \\dfrac{hc}{\\lambda'} + K" },
      { key: "shift", tex: "\\lambda' - \\lambda = \\dfrac{h}{m_e c}\\,(1 - \\cos\\theta)" },
      { key: "recoil", tex: "\\cot\\varphi = \\Bigl(1 + \\dfrac{E}{m_e c^2}\\Bigr)\\tan\\dfrac{\\theta}{2}" },
    ],
    trySteps: 3,
    terms: ["photon-momentum", "photon", "compton-shift", "elastic-collision", "electron-volt"],
    physicists: ["arthur-compton", "albert-einstein"],
    equations: ["photon-momentum", "compton-shift-formula"],
    problems: [P_EASY, P_HARD, P_EXAM],
  },
  ComptonShiftGraphScene: {
    namespace: "comptonShiftGraph",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "shift", color: "var(--color-magenta)" },
      { key: "fractional" },
      { key: "atomShift" },
    ],
    controls: [{ key: "angle" }, { key: "wavelength" }, { key: "axis" }],
    formulas: [
      { key: "shift", tex: "\\Delta\\lambda = \\lambda_C\\,(1 - \\cos\\theta)" },
      { key: "lambdaC", tex: "\\lambda_C = \\dfrac{h}{m_e c} = 2.426\\ \\text{pm}" },
    ],
    trySteps: 3,
    terms: ["compton-wavelength", "compton-shift"],
    physicists: ["arthur-compton", "peter-debye"],
    equations: ["compton-shift-formula", "compton-wavelength"],
    problems: [P_MEDIUM, P_CHALLENGE],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "photon-momentum",
    latex: "p = \\frac{h}{\\lambda} = \\frac{E}{c}",
    relatedTopicSlugs: [TOPIC, "radiation-pressure"],
    kind: "law",
    symbols: [
      { key: "p", tex: "p", unit: "kg·m/s" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "E", tex: "E", unit: "J" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
  },
  {
    slug: "compton-shift-formula",
    latex: "\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta)",
    relatedTopicSlugs: [TOPIC, "compton-scattering"],
    kind: "derived",
    symbols: [
      { key: "dlambda", tex: "\\Delta\\lambda", unit: "m" },
      { key: "theta", tex: "\\theta", unit: "rad" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "m_e", tex: "m_e", unit: "kg", value: "9.1093837139 \\times 10^{-31}" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
  },
  {
    slug: "compton-wavelength",
    latex: "\\lambda_C = \\frac{h}{m_e c} \\approx 2.426\\ \\text{pm}",
    relatedTopicSlugs: [TOPIC, "compton-scattering"],
    kind: "definition",
    symbols: [
      { key: "lambda_C", tex: "\\lambda_C", unit: "m" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "m_e", tex: "m_e", unit: "kg", value: "9.1093837139 \\times 10^{-31}" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
  },
];

const COS = "cos(theta * PI / 180)";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["photon-momentum"],
    inputs: { lambda: { value: 71.1, units: "pm" }, h: { value: 6.626e-34, units: "J·s" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "p", varName: "p", canonicalExpr: "h / (lambda * 1e-12) * 1e24", units: "10⁻²⁴ kg·m/s",
        inputDomain: { lambda: [10, 150], h: [6.6e-34, 6.65e-34] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "p",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["compton-shift-formula", "compton-wavelength"],
    inputs: { lambda: { value: 71.1, units: "pm" }, theta: { value: 60, units: "°" }, lambda_C: { value: 2.426, units: "pm" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "dlambda", varName: "Δλ", canonicalExpr: `lambda_C * (1 - ${COS})`, units: "pm",
        inputDomain: { lambda_C: [2.4, 2.45], theta: [10, 180] }, toleranceRel: 1e-6 },
      { id: "lambda_prime", varName: "λ′", canonicalExpr: `lambda + lambda_C * (1 - ${COS})`, units: "pm",
        inputDomain: { lambda: [10, 150], lambda_C: [2.4, 2.45], theta: [10, 180] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda_prime",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["compton-shift-formula", "photon-momentum"],
    inputs: {
      lambda: { value: 71.1, units: "pm" },
      theta: { value: 90, units: "°" },
      lambda_C: { value: 2.426, units: "pm" },
      hc: { value: 1239.84, units: "eV·nm" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "lambda_prime", varName: "λ′", canonicalExpr: `lambda + lambda_C * (1 - ${COS})`, units: "pm",
        inputDomain: { lambda: [10, 150], lambda_C: [2.4, 2.45], theta: [10, 180] }, toleranceRel: 1e-6 },
      { id: "E_in", varName: "E", canonicalExpr: "hc / lambda", units: "keV",
        inputDomain: { hc: [1239, 1241], lambda: [10, 150] }, toleranceRel: 1e-6 },
      { id: "K", varName: "K", canonicalExpr: `(hc / lambda - hc / (lambda + lambda_C * (1 - ${COS}))) * 1000`, units: "eV",
        inputDomain: { hc: [1239, 1241], lambda: [10, 150], lambda_C: [2.4, 2.45], theta: [10, 180] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "K",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["compton-shift-formula", "photon-momentum"],
    inputs: { E: { value: 661.7, units: "keV" }, mc2: { value: 511.0, units: "keV" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "E_back", varName: "E′", canonicalExpr: "E / (1 + 2 * E / mc2)", units: "keV",
        inputDomain: { E: [50, 3000], mc2: [510, 512] }, toleranceRel: 1e-6 },
      { id: "K_max", varName: "K_max", canonicalExpr: "E - E / (1 + 2 * E / mc2)", units: "keV",
        inputDomain: { E: [50, 3000], mc2: [510, 512] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "K_max",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["compton-shift-formula", "compton-wavelength", "photon-momentum"],
    inputs: {
      E: { value: 50.0, units: "keV" },
      theta: { value: 120, units: "°" },
      hc: { value: 1239.84, units: "eV·nm" },
      lambda_C: { value: 2.426, units: "pm" },
      mc2: { value: 511.0, units: "keV" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "lambda", varName: "λ", canonicalExpr: "hc / E", units: "pm",
        inputDomain: { hc: [1239, 1241], E: [10, 500] }, toleranceRel: 1e-6 },
      { id: "dlambda", varName: "Δλ", canonicalExpr: `lambda_C * (1 - ${COS})`, units: "pm",
        inputDomain: { lambda_C: [2.4, 2.45], theta: [10, 180] }, toleranceRel: 1e-6 },
      { id: "E_prime", varName: "E′", canonicalExpr: `hc / (hc / E + lambda_C * (1 - ${COS}))`, units: "keV",
        inputDomain: { hc: [1239, 1241], E: [10, 500], lambda_C: [2.4, 2.45], theta: [10, 180] }, toleranceRel: 1e-6 },
      { id: "K", varName: "K", canonicalExpr: `E - hc / (hc / E + lambda_C * (1 - ${COS}))`, units: "keV",
        inputDomain: { hc: [1239, 1241], E: [10, 500], lambda_C: [2.4, 2.45], theta: [10, 180] }, toleranceRel: 1e-6 },
      { id: "phi", varName: "φ", canonicalExpr: "atan(1 / ((1 + E / mc2) * tan(theta * PI / 360))) * 180 / PI", units: "°",
        inputDomain: { E: [10, 500], mc2: [510, 512], theta: [10, 170] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "K",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
