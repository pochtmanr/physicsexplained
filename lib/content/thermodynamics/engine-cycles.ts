// Thermodynamics · engine-cycles — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/engine-cycles/<id>.json. Standards: docs/thermodynamics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "engine-cycles";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-a-petrol-engine`;
const P_MEDIUM = `${TOPIC}-medium-temperatures-round-the-loop`;
const P_HARD = `${TOPIC}-hard-diesel-against-otto`;
const P_CHALLENGE = `${TOPIC}-challenge-two-engines-in-series`;
const P_EXAM = `${TOPIC}-exam-a-steam-power-station`;

const ETA = { key: "eta", tex: "\\eta", unit: "1" } as const;
const GAMMA = { key: "gamma", tex: "\\gamma", unit: "1" } as const;
const RATIO = { key: "r", tex: "r", unit: "1" } as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  FourStrokeScene: {
    namespace: "fourStroke",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "angle" },
      { key: "valves" },
      { key: "volume" },
      { key: "state", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "engine" }, { key: "scrub" }],
    formulas: [
      { key: "ratio", tex: "r = \\dfrac{V_1}{V_2}" },
      { key: "compression", tex: "PV^{\\gamma} = \\text{const}" },
    ],
    trySteps: 3,
    terms: ["otto-cycle", "diesel-cycle", "heat-engine", "pv-diagram"],
    physicists: ["nikolaus-otto", "rudolf-diesel"],
    equations: ["compression-ratio", "adiabatic-pressure-volume"],
    problems: [P_EASY],
  },
  EngineCyclesScene: {
    namespace: "engineCycles",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "efficiency", color: "var(--color-cyan)" },
      { key: "heatIn", color: "var(--color-amber)" },
      { key: "heatOut" },
      { key: "net" },
      { key: "compressed" },
      { key: "peak" },
    ],
    controls: [{ key: "engine" }, { key: "ratio" }, { key: "heat" }, { key: "cutoff" }, { key: "scale" }],
    formulas: [
      { key: "otto", tex: "\\eta_{\\text{Otto}} = 1 - r^{\\,1-\\gamma}" },
      { key: "diesel", tex: "\\eta_{\\text{Diesel}} = 1 - r^{\\,1-\\gamma}\\,\\dfrac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)}" },
    ],
    trySteps: 4,
    terms: ["otto-cycle", "diesel-cycle", "efficiency", "adiabatic-process"],
    physicists: ["nikolaus-otto", "rudolf-diesel"],
    equations: ["otto-cycle-efficiency", "diesel-cycle-efficiency", "thermal-efficiency", "adiabatic-temperature-volume"],
    problems: [P_MEDIUM, P_HARD],
  },
  RankineCycleScene: {
    namespace: "rankineCycle",
    prose: { before: 0, after: 2 },
    readouts: [
      { key: "efficiency", color: "var(--color-cyan)" },
      { key: "limit" },
      { key: "heatIn", color: "var(--color-amber)" },
      { key: "heatOut" },
      { key: "turbine" },
      { key: "pump" },
      { key: "mean" },
      { key: "dryness" },
    ],
    controls: [{ key: "pressure" }, { key: "steam" }, { key: "condenser" }],
    formulas: [
      { key: "efficiency", tex: "\\eta = \\dfrac{(h_3 - h_4) - (h_2 - h_1)}{h_3 - h_2}" },
      { key: "mean", tex: "\\eta = 1 - \\dfrac{T_c}{\\bar T_h}" },
    ],
    trySteps: 4,
    terms: ["rankine-cycle", "working-substance", "entropy", "isentropic-process"],
    physicists: ["sadi-carnot"],
    equations: ["rankine-cycle-efficiency", "efficiency-from-mean-temperature", "carnot-efficiency", "enthalpy-definition"],
    problems: [P_EXAM],
  },
  CombinedCycleScene: {
    namespace: "combinedCycle",
    prose: { before: 0, after: 2 },
    readouts: [
      { key: "total", color: "var(--color-cyan)" },
      { key: "work1" },
      { key: "work2" },
      { key: "passed" },
      { key: "rejected" },
    ],
    controls: [{ key: "eta1" }, { key: "eta2" }],
    formulas: [
      { key: "total", tex: "\\eta = \\eta_1 + \\eta_2 - \\eta_1\\eta_2" },
      { key: "waste", tex: "1 - \\eta = (1 - \\eta_1)(1 - \\eta_2)" },
    ],
    trySteps: 3,
    terms: ["heat-engine", "efficiency", "rankine-cycle", "carnot-efficiency"],
    physicists: ["sadi-carnot"],
    equations: ["combined-cycle-efficiency", "thermal-efficiency", "carnot-efficiency"],
    problems: [P_CHALLENGE],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "compression-ratio",
    latex: "r = \\frac{V_1}{V_2}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [RATIO, { key: "V1", tex: "V_1", unit: "m³" }, { key: "V2", tex: "V_2", unit: "m³" }],
    forms: [
      { solvesFor: "V1", tex: "V_1 = r\\,V_2" },
      { solvesFor: "V2", tex: "V_2 = \\frac{V_1}{r}" },
    ],
    relatedEquations: ["otto-cycle-efficiency", "diesel-cycle-efficiency", "adiabatic-temperature-volume", "adiabatic-pressure-volume"],
    terms: ["otto-cycle", "diesel-cycle", "heat-engine"],
  },
  {
    slug: "otto-cycle-efficiency",
    latex: "\\eta_{\\text{Otto}} = 1 - r^{\\,1-\\gamma}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ ...ETA, tex: "\\eta_{\\text{Otto}}" }, RATIO, GAMMA],
    forms: [
      { solvesFor: "r", tex: "r = (1 - \\eta_{\\text{Otto}})^{-1/(\\gamma - 1)}" },
      { solvesFor: "gamma", tex: "\\gamma = 1 - \\frac{\\ln(1 - \\eta_{\\text{Otto}})}{\\ln r}" },
    ],
    relatedEquations: ["compression-ratio", "diesel-cycle-efficiency", "thermal-efficiency", "adiabatic-temperature-volume", "carnot-efficiency"],
    terms: ["otto-cycle", "efficiency", "adiabatic-process", "heat-engine"],
  },
  {
    slug: "diesel-cycle-efficiency",
    latex: "\\eta_{\\text{Diesel}} = 1 - r^{\\,1-\\gamma}\\,\\frac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ ...ETA, tex: "\\eta_{\\text{Diesel}}" }, RATIO, { key: "rho", tex: "\\rho", unit: "1" }, GAMMA],
    forms: [
      { solvesFor: "r", tex: "r = \\left[\\frac{\\rho^\\gamma - 1}{\\gamma(\\rho - 1)(1 - \\eta_{\\text{Diesel}})}\\right]^{1/(\\gamma - 1)}" },
    ],
    relatedEquations: ["otto-cycle-efficiency", "compression-ratio", "thermal-efficiency", "heat-capacity-ratio"],
    terms: ["diesel-cycle", "efficiency", "isobaric-process", "heat-engine"],
  },
  {
    slug: "rankine-cycle-efficiency",
    latex: "\\eta_{\\text{Rankine}} = \\frac{(h_3 - h_4) - (h_2 - h_1)}{h_3 - h_2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { ...ETA, tex: "\\eta_{\\text{Rankine}}" },
      { key: "h1", tex: "h_1", unit: "J/kg" },
      { key: "h2", tex: "h_2", unit: "J/kg" },
      { key: "h3", tex: "h_3", unit: "J/kg" },
      { key: "h4", tex: "h_4", unit: "J/kg" },
    ],
    forms: [{ solvesFor: "h4", tex: "h_4 = h_1 + (1 - \\eta_{\\text{Rankine}})(h_3 - h_2)" }],
    relatedEquations: ["thermal-efficiency", "efficiency-from-mean-temperature", "enthalpy-definition", "carnot-efficiency"],
    terms: ["rankine-cycle", "working-substance", "efficiency", "enthalpy"],
  },
  {
    slug: "efficiency-from-mean-temperature",
    latex: "\\eta = 1 - \\frac{T_c}{\\bar T_h}, \\qquad \\bar T_h = \\frac{Q_h}{S_3 - S_2}",
    relatedTopicSlugs: [TOPIC, "entropy-and-the-clausius-inequality"],
    kind: "derived",
    symbols: [
      ETA,
      { key: "Tc", tex: "T_c", unit: "K" },
      { key: "Th", tex: "\\bar T_h", unit: "K" },
      { key: "Qh", tex: "Q_h", unit: "J" },
      { key: "S2", tex: "S_2", unit: "J/K" },
      { key: "S3", tex: "S_3", unit: "J/K" },
    ],
    forms: [
      { solvesFor: "Th", tex: "\\bar T_h = \\frac{T_c}{1 - \\eta}" },
      { solvesFor: "Tc", tex: "T_c = (1 - \\eta)\\,\\bar T_h" },
    ],
    relatedEquations: ["carnot-efficiency", "rankine-cycle-efficiency", "clausius-entropy-definition", "thermal-efficiency"],
    terms: ["rankine-cycle", "entropy", "carnot-efficiency", "reversible-process"],
  },
  {
    slug: "combined-cycle-efficiency",
    latex: "\\eta = \\eta_1 + \\eta_2 - \\eta_1\\,\\eta_2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [ETA, { key: "eta1", tex: "\\eta_1", unit: "1" }, { key: "eta2", tex: "\\eta_2", unit: "1" }],
    forms: [
      { solvesFor: "eta1", tex: "\\eta_1 = \\frac{\\eta - \\eta_2}{1 - \\eta_2}" },
      { solvesFor: "eta2", tex: "\\eta_2 = \\frac{\\eta - \\eta_1}{1 - \\eta_1}" },
    ],
    relatedEquations: ["thermal-efficiency", "heat-engine-work", "carnot-efficiency", "rankine-cycle-efficiency"],
    terms: ["heat-engine", "efficiency", "rankine-cycle", "carnot-efficiency"],
  },
];

const CHOICE = { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6 } as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-engines-and-carnot"],
    difficulty: "easy",
    equationSlugs: ["otto-cycle-efficiency", "compression-ratio", "thermal-efficiency"],
    inputs: {
      V1: { value: 540, units: "cm³" },
      V2: { value: 60, units: "cm³" },
      gamma: { value: 1.4, units: "" },
      Q_h: { value: 800, units: "J" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "b" } },
      { id: "r", varName: "r", canonicalExpr: "V1 / V2", units: "",
        inputDomain: { V1: [400, 700], V2: [40, 80] }, toleranceRel: 1e-6 },
      { id: "eta", varName: "η", canonicalExpr: "100 * (1 - (V1 / V2)^(1 - gamma))", units: "%",
        inputDomain: { V1: [400, 700], V2: [40, 80], gamma: [1.2, 1.6] }, toleranceRel: 1e-6 },
      { id: "W", varName: "W", canonicalExpr: "Q_h * (1 - (V1 / V2)^(1 - gamma))", units: "J",
        inputDomain: { V1: [400, 700], V2: [40, 80], gamma: [1.2, 1.6], Q_h: [500, 1200] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "W",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["isothermal-and-adiabatic-processes"],
    difficulty: "medium",
    equationSlugs: ["adiabatic-temperature-volume", "otto-cycle-efficiency", "thermal-efficiency"],
    inputs: {
      T1: { value: 300, units: "K" },
      T3: { value: 2000, units: "K" },
      r: { value: 8, units: "" },
      gamma: { value: 1.4, units: "" },
      C_V: { value: 20.8, units: "J/(mol·K)" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "c" } },
      { id: "T2", varName: "T₂", canonicalExpr: "T1 * r^(gamma - 1)", units: "K",
        inputDomain: { T1: [280, 340], r: [6, 12], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "T4", varName: "T₄", canonicalExpr: "T3 / r^(gamma - 1)", units: "K",
        inputDomain: { T3: [1500, 2500], r: [6, 12], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "Q_h", varName: "Q_h", canonicalExpr: "C_V * (T3 - T1 * r^(gamma - 1)) / 1000", units: "kJ",
        inputDomain: { C_V: [20, 22], T3: [1500, 2500], T1: [280, 340], r: [6, 12], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "Q_c", varName: "Q_c", canonicalExpr: "C_V * (T3 / r^(gamma - 1) - T1) / 1000", units: "kJ",
        inputDomain: { C_V: [20, 22], T3: [1500, 2500], T1: [280, 340], r: [6, 12], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "eta", varName: "η", canonicalExpr: "100 * (1 - (T3 / r^(gamma - 1) - T1) / (T3 - T1 * r^(gamma - 1)))", units: "%",
        inputDomain: { T3: [1500, 2500], T1: [280, 340], r: [6, 12], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "eta",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["isothermal-and-adiabatic-processes"],
    difficulty: "hard",
    equationSlugs: ["diesel-cycle-efficiency", "otto-cycle-efficiency", "adiabatic-temperature-volume"],
    inputs: {
      T1: { value: 310, units: "K" },
      r: { value: 20, units: "" },
      T3: { value: 2054, units: "K" },
      gamma: { value: 1.4, units: "" },
      r_petrol: { value: 10, units: "" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "d" } },
      { id: "T2", varName: "T₂", canonicalExpr: "T1 * r^(gamma - 1)", units: "K",
        inputDomain: { T1: [290, 330], r: [15, 23], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "rho", varName: "ρ", canonicalExpr: "T3 / (T1 * r^(gamma - 1))", units: "",
        inputDomain: { T3: [1900, 2400], T1: [290, 330], r: [15, 23], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "T4", varName: "T₄", canonicalExpr: "T1 * (T3 / (T1 * r^(gamma - 1)))^gamma", units: "K",
        inputDomain: { T3: [1900, 2400], T1: [290, 330], r: [15, 23], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "eta", varName: "η", canonicalExpr: "100 * (1 - (T1 * (T3 / (T1 * r^(gamma - 1)))^gamma - T1) / (gamma * (T3 - T1 * r^(gamma - 1))))", units: "%",
        inputDomain: { T3: [1900, 2400], T1: [290, 330], r: [15, 23], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
      { id: "eta_petrol", varName: "η_petrol", canonicalExpr: "100 * (1 - r_petrol^(1 - gamma))", units: "%",
        inputDomain: { r_petrol: [8, 14], gamma: [1.3, 1.45] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "eta",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-engines-and-carnot"],
    difficulty: "challenge",
    equationSlugs: ["combined-cycle-efficiency", "carnot-efficiency", "thermal-efficiency"],
    inputs: {
      eta_1: { value: 0.4, units: "" },
      eta_2: { value: 0.35, units: "" },
      f: { value: 0.85, units: "" },
      P: { value: 600, units: "MW" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "a" } },
      { id: "eta_formula", varName: "η", canonicalExpr: "eta_1 + f * eta_2 * (1 - eta_1)", units: "",
        inputDomain: { eta_1: [0.2, 0.5], eta_2: [0.2, 0.45], f: [0.6, 1] }, toleranceRel: 1e-6,
        answer: { kind: "formula" } },
      { id: "eta", varName: "η", canonicalExpr: "100 * (eta_1 + f * eta_2 * (1 - eta_1))", units: "%",
        inputDomain: { eta_1: [0.2, 0.5], eta_2: [0.2, 0.45], f: [0.6, 1] }, toleranceRel: 1e-6 },
      { id: "fuel", varName: "fuel power", canonicalExpr: "P / (eta_1 + f * eta_2 * (1 - eta_1))", units: "MW",
        inputDomain: { P: [400, 900], eta_1: [0.2, 0.5], eta_2: [0.2, 0.45], f: [0.6, 1] }, toleranceRel: 1e-6 },
      { id: "waste", varName: "waste heat", canonicalExpr: "P / (eta_1 + f * eta_2 * (1 - eta_1)) - P", units: "MW",
        inputDomain: { P: [400, 900], eta_1: [0.2, 0.5], eta_2: [0.2, 0.45], f: [0.6, 1] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "waste",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality", "heat-engines-and-carnot"],
    difficulty: "exam",
    equationSlugs: ["rankine-cycle-efficiency", "efficiency-from-mean-temperature", "carnot-efficiency"],
    inputs: {
      h1: { value: 188.4, units: "kJ/kg" },
      s1: { value: 0.6386, units: "kJ/(kg·K)" },
      hg: { value: 2582.4, units: "kJ/kg" },
      sg: { value: 8.1633, units: "kJ/(kg·K)" },
      h3: { value: 3375.1, units: "kJ/kg" },
      s3: { value: 6.5995, units: "kJ/(kg·K)" },
      w_p: { value: 10.1, units: "kJ/kg" },
      P: { value: 500, units: "MW" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "b" } },
      { id: "x", varName: "x", canonicalExpr: "(s3 - s1) / (sg - s1)", units: "",
        inputDomain: { s3: [6, 7], s1: [0.4, 0.8], sg: [7.8, 8.4] }, toleranceRel: 1e-6 },
      { id: "h4", varName: "h₄", canonicalExpr: "h1 + (s3 - s1) / (sg - s1) * (hg - h1)", units: "kJ/kg",
        inputDomain: { h1: [150, 250], s3: [6, 7], s1: [0.4, 0.8], sg: [7.8, 8.4], hg: [2500, 2650] }, toleranceRel: 1e-6 },
      { id: "w_net", varName: "w_net", canonicalExpr: "h3 - h1 - (s3 - s1) / (sg - s1) * (hg - h1) - w_p", units: "kJ/kg",
        inputDomain: { h3: [3200, 3500], h1: [150, 250], s3: [6, 7], s1: [0.4, 0.8], sg: [7.8, 8.4], hg: [2500, 2650], w_p: [5, 16] }, toleranceRel: 1e-6 },
      { id: "q_in", varName: "q_in", canonicalExpr: "h3 - h1 - w_p", units: "kJ/kg",
        inputDomain: { h3: [3200, 3500], h1: [150, 250], w_p: [5, 16] }, toleranceRel: 1e-6 },
      { id: "eta", varName: "η", canonicalExpr: "100 * (h3 - h1 - (s3 - s1) / (sg - s1) * (hg - h1) - w_p) / (h3 - h1 - w_p)", units: "%",
        inputDomain: { h3: [3200, 3500], h1: [150, 250], s3: [6, 7], s1: [0.4, 0.8], sg: [7.8, 8.4], hg: [2500, 2650], w_p: [5, 16] }, toleranceRel: 1e-6 },
      { id: "flow", varName: "steam flow", canonicalExpr: "P * 1000 / (h3 - h1 - (s3 - s1) / (sg - s1) * (hg - h1) - w_p)", units: "kg/s",
        inputDomain: { P: [300, 800], h3: [3200, 3500], h1: [150, 250], s3: [6, 7], s1: [0.4, 0.8], sg: [7.8, 8.4], hg: [2500, 2650], w_p: [5, 16] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "eta",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
