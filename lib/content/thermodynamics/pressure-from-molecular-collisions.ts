// Thermodynamics § 17 · pressure-from-molecular-collisions — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/pressure-from-molecular-collisions/<id>.json. Standards: docs/thermodynamics/charter.md.
// The mean speed is `mean-molecular-speed` (the-maxwell-boltzmann-distribution.ts), PV = N k_B T `ideal-gas-law-molecular`.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "pressure-from-molecular-collisions";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-a-litre-of-nitrogen`;
const P_MEDIUM = `${TOPIC}-medium-as-fast-as-helium`;
const P_HARD = `${TOPIC}-hard-a-vacuum-chamber`;
const P_CHALLENGE = `${TOPIC}-challenge-size-from-viscosity`;
const P_EXAM = `${TOPIC}-exam-speeds-from-a-pressure-gauge`;

export const guides: Readonly<Record<string, FigureGuide>> = {
  MolecularPressureScene: {
    namespace: "molecularPressure",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "measured", color: "var(--color-cyan)" },
      { key: "expected", color: "var(--color-mint)" },
      { key: "hits", color: "var(--color-magenta)" },
      { key: "push" },
    ],
    controls: [{ key: "gas" }, { key: "count" }, { key: "kelvin" }, { key: "length" }, { key: "pace" }],
    formulas: [
      { key: "push", tex: "\\Delta p = 2 m v_x" },
      { key: "flat", tex: "P A = \\tfrac{1}{2} N m \\langle v^2 \\rangle = N k_B T" },
    ],
    trySteps: 5,
    terms: ["kinetic-theory", "pressure", "boyles-law", "elastic-collision"],
    physicists: ["daniel-bernoulli", "august-kronig"],
    equations: ["kinetic-theory-pressure", "wall-collision-momentum-transfer", "ideal-gas-law-molecular"],
    problems: [P_EASY, P_EXAM],
  },
  MeanFreePathScene: {
    namespace: "meanFreePath",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "hits", color: "var(--color-magenta)" },
      { key: "one", color: "var(--color-cyan)" },
      { key: "all" },
      { key: "formula", color: "var(--color-mint)" },
    ],
    controls: [{ key: "count" }, { key: "diameter" }, { key: "scrub" }],
    formulas: [
      { key: "flat", tex: "\\lambda = \\dfrac{1}{2\\sqrt{2}\\,d\\,n}" },
      { key: "space", tex: "\\lambda = \\dfrac{1}{\\sqrt{2}\\,\\pi d^2 n}" },
    ],
    trySteps: 4,
    terms: ["mean-free-path", "kinetic-theory", "random-walk", "diffusion"],
    physicists: ["rudolf-clausius", "james-clerk-maxwell"],
    equations: ["mean-free-path", "mean-molecular-speed"],
    problems: [P_HARD],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "wall-collision-momentum-transfer",
    latex: "\\Delta p = 2 m v_x",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "Dp", tex: "\\Delta p", unit: "kg·m/s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v_x", tex: "v_x", unit: "m/s" },
    ],
    forms: [
      { solvesFor: "v_x", tex: "v_x = \\frac{\\Delta p}{2m}" },
      { solvesFor: "m", tex: "m = \\frac{\\Delta p}{2 v_x}" },
    ],
    relatedEquations: ["kinetic-theory-pressure", "linear-momentum"],
    terms: ["kinetic-theory", "momentum", "elastic-collision", "pressure"],
  },
  {
    slug: "kinetic-theory-pressure",
    latex: "P V = \\tfrac{1}{3} N m \\langle v^2 \\rangle",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "N", tex: "N", unit: "1" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v2", tex: "\\langle v^2 \\rangle", unit: "m²/s²" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{N m \\langle v^2 \\rangle}{3V}" },
      { solvesFor: "v2", tex: "\\langle v^2 \\rangle = \\frac{3PV}{Nm}" },
    ],
    relatedEquations: ["ideal-gas-law-molecular", "mean-kinetic-energy-temperature", "rms-speed", "wall-collision-momentum-transfer"],
    terms: ["kinetic-theory", "pressure", "ideal-gas-law"],
  },
  {
    slug: "mean-kinetic-energy-temperature",
    latex: "\\tfrac{1}{2} m \\langle v^2 \\rangle = \\tfrac{3}{2} k_B T",
    relatedTopicSlugs: [TOPIC, "equipartition-and-degrees-of-freedom"],
    kind: "law",
    symbols: [
      { key: "m", tex: "m", unit: "kg" },
      { key: "v2", tex: "\\langle v^2 \\rangle", unit: "m²/s²" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m \\langle v^2 \\rangle}{3 k_B}" },
      { solvesFor: "v2", tex: "\\langle v^2 \\rangle = \\frac{3 k_B T}{m}" },
    ],
    relatedEquations: ["rms-speed", "kinetic-theory-pressure", "equipartition-energy", "kinetic-energy"],
    terms: ["temperature", "kinetic-theory", "kinetic-energy", "boltzmann-constant"],
  },
  {
    slug: "rms-speed",
    latex: "v_{\\text{rms}} = \\sqrt{\\langle v^2 \\rangle} = \\sqrt{\\frac{3 k_B T}{m}}",
    relatedTopicSlugs: [TOPIC, "the-maxwell-boltzmann-distribution"],
    kind: "derived",
    symbols: [
      { key: "v_rms", tex: "v_{\\text{rms}}", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m\\,v_{\\text{rms}}^2}{3 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{3 k_B T}{v_{\\text{rms}}^2}" },
    ],
    relatedEquations: ["mean-kinetic-energy-temperature", "most-probable-speed", "mean-molecular-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["rms-speed", "kinetic-theory", "temperature"],
  },
  {
    slug: "mean-free-path",
    latex: "\\lambda = \\frac{1}{\\sqrt{2}\\,\\pi d^2 n} = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "d", tex: "d", unit: "m" },
      { key: "n", tex: "n", unit: "1/m³" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "P", tex: "P", unit: "Pa" },
    ],
    forms: [
      { solvesFor: "d", tex: "d = \\frac{1}{\\sqrt{\\sqrt{2}\\,\\pi n \\lambda}}" },
      { solvesFor: "n", tex: "n = \\frac{1}{\\sqrt{2}\\,\\pi d^2 \\lambda}" },
      { solvesFor: "P", tex: "P = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 \\lambda}" },
    ],
    relatedEquations: ["mean-molecular-speed", "ideal-gas-law-molecular", "kinetic-theory-viscosity"],
    terms: ["mean-free-path", "kinetic-theory", "diffusion", "elastic-collision"],
  },
  {
    slug: "kinetic-theory-viscosity",
    latex: "\\eta = \\tfrac{1}{3}\\, \\rho\\, \\bar v\\, \\lambda",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "eta", tex: "\\eta", unit: "Pa·s" },
      { key: "rho", tex: "\\rho", unit: "kg/m³" },
      { key: "v_mean", tex: "\\bar v", unit: "m/s" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
    forms: [{ solvesFor: "lambda", tex: "\\lambda = \\frac{3\\eta}{\\rho\\, \\bar v}" }],
    relatedEquations: ["mean-free-path", "mean-molecular-speed", "newtons-law-of-viscosity"],
    terms: ["viscosity", "mean-free-path", "kinetic-theory"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
    answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    // Energies in zeptojoules (10⁻²¹ J), so that the answers are ordinary numbers.
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-ideal-gas-law"],
    difficulty: "easy",
    equationSlugs: ["kinetic-theory-pressure", "mean-kinetic-energy-temperature"],
    inputs: {
      N: { value: 2.5e22, units: "" },
      m: { value: 4.65e-26, units: "kg" },
      v: { value: 517, units: "m/s" },
      V: { value: 0.001, units: "m³" },
      k: { value: 0.01380649, units: "zJ/K" },
    },
    steps: [
      CHOICE("c"),
      { id: "P", varName: "P", canonicalExpr: "N * m * v^2 / (3 * V) / 1000", units: "kPa",
        inputDomain: { N: [1e22, 5e22], m: [4e-26, 6e-26], v: [300, 700], V: [0.0005, 0.002] }, toleranceRel: 1e-6 },
      { id: "E", varName: "E", canonicalExpr: "m * v^2 / 2 * 10^21", units: "zJ",
        inputDomain: { m: [4e-26, 6e-26], v: [300, 700] }, toleranceRel: 1e-6 },
      { id: "T", varName: "T", canonicalExpr: "m * v^2 * 10^21 / (3 * k)", units: "K",
        inputDomain: { m: [4e-26, 6e-26], v: [300, 700], k: [0.01, 0.02] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-maxwell-boltzmann-distribution"],
    difficulty: "medium",
    equationSlugs: ["rms-speed", "mean-kinetic-energy-temperature"],
    inputs: {
      T: { value: 300, units: "K" },
      R: { value: 8.314462618, units: "J/(mol·K)" },
      MHe: { value: 0.0040026, units: "kg/mol" },
      MN: { value: 0.0280134, units: "kg/mol" },
    },
    steps: [
      CHOICE("b"),
      { id: "v", varName: "v_rms", canonicalExpr: "sqrt(3 * R * T / MHe)", units: "m/s",
        inputDomain: { R: [8.3, 8.33], T: [200, 500], MHe: [0.003, 0.005] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "v_He/v_N₂", canonicalExpr: "sqrt(MN / MHe)", units: "",
        inputDomain: { MN: [0.02, 0.04], MHe: [0.003, 0.005] }, toleranceRel: 1e-6 },
      { id: "TN", varName: "T", canonicalExpr: "T * MN / MHe", units: "K",
        inputDomain: { T: [200, 500], MN: [0.02, 0.04], MHe: [0.003, 0.005] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "TN",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-ideal-gas-law"],
    difficulty: "hard",
    equationSlugs: ["mean-free-path", "ideal-gas-law-molecular"],
    inputs: {
      P: { value: 0.01, units: "Pa" },
      T: { value: 300, units: "K" },
      d: { value: 3.7e-10, units: "m" },
      L: { value: 0.5, units: "m" },
      k: { value: 1.380649e-23, units: "J/K" },
    },
    steps: [
      CHOICE("d"),
      { id: "n", varName: "n", canonicalExpr: "P / (k * T)", units: "1/m³",
        inputDomain: { P: [0.005, 0.05], k: [1.3e-23, 1.4e-23], T: [250, 350] }, toleranceRel: 1e-6 },
      { id: "lam", varName: "λ", canonicalExpr: "k * T / (sqrt(2) * pi * d^2 * P)", units: "m",
        inputDomain: { P: [0.005, 0.05], k: [1.3e-23, 1.4e-23], T: [250, 350], d: [3e-10, 4e-10] }, toleranceRel: 1e-6 },
      { id: "Pm", varName: "P′", canonicalExpr: "k * T / (sqrt(2) * pi * d^2 * L)", units: "Pa",
        inputDomain: { L: [0.2, 1], k: [1.3e-23, 1.4e-23], T: [250, 350], d: [3e-10, 4e-10] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Pm",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-maxwell-boltzmann-distribution"],
    difficulty: "challenge",
    equationSlugs: ["kinetic-theory-viscosity", "mean-free-path"],
    inputs: {
      eta: { value: 1.79e-5, units: "Pa·s" },
      rho: { value: 1.138, units: "kg/m³" },
      v: { value: 476, units: "m/s" },
      n: { value: 2.446e25, units: "1/m³" },
    },
    steps: [
      CHOICE("a"),
      { id: "lam", varName: "λ", canonicalExpr: "3 * eta / (rho * v) * 10^9", units: "nm",
        inputDomain: { eta: [1e-5, 3e-5], rho: [0.8, 1.5], v: [400, 600] }, toleranceRel: 1e-6 },
      { id: "d_formula", varName: "d", canonicalExpr: "sqrt(rho * v / (3 * sqrt(2) * pi * n * eta))", units: "m",
        inputDomain: { eta: [1e-5, 3e-5], rho: [0.8, 1.5], v: [400, 600], n: [2e25, 3e25] }, toleranceRel: 1e-6,
        answer: { kind: "formula" } },
      { id: "d", varName: "d", canonicalExpr: "sqrt(rho * v / (3 * sqrt(2) * pi * n * eta)) * 10^9", units: "nm",
        inputDomain: { eta: [1e-5, 3e-5], rho: [0.8, 1.5], v: [400, 600], n: [2e25, 3e25] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "d",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-ideal-gas-law"],
    difficulty: "exam",
    equationSlugs: ["kinetic-theory-pressure", "rms-speed", "mean-free-path"],
    inputs: {
      P: { value: 180000, units: "Pa" },
      rho: { value: 2, units: "kg/m³" },
      m: { value: 4.65e-26, units: "kg" },
      k: { value: 1.380649e-23, units: "J/K" },
      d: { value: 3.7e-10, units: "m" },
    },
    steps: [
      CHOICE("b"),
      { id: "v_formula", varName: "v_rms", canonicalExpr: "sqrt(3 * P / rho)", units: "m/s",
        inputDomain: { P: [100000, 300000], rho: [1, 4] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "v", varName: "v_rms", canonicalExpr: "sqrt(3 * P / rho)", units: "m/s",
        inputDomain: { P: [100000, 300000], rho: [1, 4] }, toleranceRel: 1e-6 },
      { id: "T", varName: "T", canonicalExpr: "m * P / (rho * k)", units: "K",
        inputDomain: { P: [100000, 300000], rho: [1, 4], m: [4e-26, 6e-26], k: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      { id: "lam", varName: "λ", canonicalExpr: "m / (sqrt(2) * pi * d^2 * rho) * 10^9", units: "nm",
        inputDomain: { rho: [1, 4], m: [4e-26, 6e-26], d: [3e-10, 4e-10] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lam",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
