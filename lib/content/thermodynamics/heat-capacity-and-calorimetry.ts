// Thermodynamics § 03 · heat-capacity-and-calorimetry — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/heat-capacity-and-calorimetry/<id>.json. Standards: docs/thermodynamics/charter.md.
import type { Equation, EquationSymbol, Problem, ProblemStep } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "heat-capacity-and-calorimetry";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-boiling-a-kettle`;
const P_MEDIUM = `${TOPIC}-medium-fahrenheits-mixture`;
const P_HARD = `${TOPIC}-hard-the-cup-counts`;
const P_CHALLENGE = `${TOPIC}-challenge-mayers-argument`;
const P_EXAM = `${TOPIC}-exam-name-the-metal`;

const BALANCE_TEX = "m_s\\,c_s\\,(T_s - T_{\\text{eq}}) = m_w\\,c_w\\,(T_{\\text{eq}} - T_w)";
const FINAL_TEX = "T_{\\text{eq}} = \\dfrac{m_s c_s\\,T_s + m_w c_w\\,T_w}{m_s c_s + m_w c_w}";

export const guides: Readonly<Record<string, FigureGuide>> = {
  SpecificHeatBarScene: {
    namespace: "specificHeatBar",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "substance", color: "var(--color-cyan)" },
      { key: "perGram" },
      { key: "perMole" },
      { key: "ratio", color: "var(--color-amber)" },
      { key: "rise" },
    ],
    controls: [{ key: "unit" }, { key: "pick" }],
    formulas: [
      { key: "heat", tex: "Q = m\\,c\\,\\Delta T" },
      { key: "molar", tex: "C = M\\,c" },
      { key: "law", tex: "C \\approx 3R \\approx 24.9\\ \\text{J/(mol·K)}" },
    ],
    trySteps: 4,
    terms: ["specific-heat-capacity", "molar-heat-capacity", "dulong-petit-law", "mole", "gas-constant"],
    physicists: ["joseph-black", "pierre-louis-dulong", "alexis-petit"],
    equations: ["specific-heat-equation", "molar-heat-capacity-from-specific-heat", "dulong-petit-law"],
    problems: [P_EASY, P_EXAM],
  },
  CalorimeterMixtureScene: {
    namespace: "calorimeterMixture",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "blockTemp", color: "var(--color-red)" },
      { key: "waterTemp", color: "var(--color-blue)" },
      { key: "final", color: "var(--color-mint)" },
      { key: "heat", color: "var(--color-amber)" },
    ],
    controls: [{ key: "metal" }, { key: "mass" }, { key: "startTemp" }, { key: "scrub" }],
    formulas: [
      { key: "balance", tex: BALANCE_TEX },
      { key: "final", tex: FINAL_TEX },
    ],
    trySteps: 4,
    terms: ["calorimetry", "specific-heat-capacity", "thermal-equilibrium", "heat"],
    physicists: ["joseph-black"],
    equations: ["calorimetry-heat-balance", "specific-heat-equation"],
    problems: [P_MEDIUM, P_HARD, P_EXAM],
  },
  CvCpPistonScene: {
    namespace: "cvCpPiston",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "sealedRise", color: "var(--color-red)" },
      { key: "freeRise", color: "var(--color-red)" },
      { key: "internal", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "pressure" },
    ],
    controls: [{ key: "heat" }, { key: "gas" }],
    formulas: [
      { key: "volume", tex: "Q = n\\,C_V\\,\\Delta T" },
      { key: "pressure", tex: "Q = n\\,C_P\\,\\Delta T = n\\,C_V\\,\\Delta T + P\\,\\Delta V" },
      { key: "mayer", tex: "C_P - C_V = R" },
    ],
    trySteps: 4,
    terms: ["cv-cp", "molar-heat-capacity", "internal-energy", "work", "gas-constant"],
    physicists: ["julius-von-mayer"],
    equations: ["mayers-relation", "molar-heat-equation"],
    problems: [P_CHALLENGE],
  },
};

const M_MOLAR: EquationSymbol = { key: "M", tex: "M", unit: "kg/mol" };
const C_MOLAR: EquationSymbol = { key: "C_molar", tex: "C", unit: "J/(mol·K)" };

export const equations: readonly Equation[] = [
  {
    slug: "specific-heat-equation",
    latex: "Q = m\\,c\\,\\Delta T",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "Q", tex: "Q", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "c", tex: "c", unit: "J/(kg·K)" },
      { key: "DT", tex: "\\Delta T", unit: "K" },
    ],
    forms: [
      { solvesFor: "DT", tex: "\\Delta T = \\frac{Q}{m\\,c}" },
      { solvesFor: "c", tex: "c = \\frac{Q}{m\\,\\Delta T}" },
      { solvesFor: "m", tex: "m = \\frac{Q}{c\\,\\Delta T}" },
    ],
    relatedEquations: ["calorimetry-heat-balance", "molar-heat-equation", "temperature-rise-from-work", "latent-heat-fusion"],
    terms: ["specific-heat-capacity", "heat", "calorimetry", "calorie"],
  },
  {
    slug: "calorimetry-heat-balance",
    latex: BALANCE_TEX,
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "m_s", tex: "m_s", unit: "kg" },
      { key: "c_s", tex: "c_s", unit: "J/(kg·K)" },
      { key: "T_s", tex: "T_s", unit: "K" },
      { key: "T_eq", tex: "T_{\\text{eq}}", unit: "K" },
      { key: "m_w", tex: "m_w", unit: "kg" },
      { key: "c_w", tex: "c_w", unit: "J/(kg·K)", value: "4186" },
      { key: "T_w", tex: "T_w", unit: "K" },
    ],
    forms: [
      { solvesFor: "T_eq", tex: "T_{\\text{eq}} = \\frac{m_s c_s\\,T_s + m_w c_w\\,T_w}{m_s c_s + m_w c_w}" },
      { solvesFor: "c_s", tex: "c_s = \\frac{m_w\\,c_w\\,(T_{\\text{eq}} - T_w)}{m_s\\,(T_s - T_{\\text{eq}})}" },
    ],
    relatedEquations: ["specific-heat-equation"],
    terms: ["calorimetry", "specific-heat-capacity", "thermal-equilibrium"],
  },
  {
    slug: "molar-heat-capacity-from-specific-heat",
    latex: "C = M\\,c",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [C_MOLAR, M_MOLAR, { key: "c", tex: "c", unit: "J/(kg·K)" }],
    forms: [
      { solvesFor: "c", tex: "c = \\frac{C}{M}" },
      { solvesFor: "M", tex: "M = \\frac{C}{c}" },
    ],
    relatedEquations: ["dulong-petit-law", "molar-heat-equation", "specific-heat-equation"],
    terms: ["molar-heat-capacity", "specific-heat-capacity", "mole"],
  },
  {
    slug: "dulong-petit-law",
    latex: "C \\approx 3R \\approx 24.9\\ \\mathrm{J\\,mol^{-1}\\,K^{-1}}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [C_MOLAR, R],
    forms: [],
    relatedEquations: ["molar-heat-capacity-from-specific-heat", "equipartition-molar-heat-capacity"],
    terms: ["dulong-petit-law", "molar-heat-capacity", "gas-constant"],
  },
  {
    slug: "molar-heat-equation",
    latex: "Q = n\\,C\\,\\Delta T",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "Q", tex: "Q", unit: "J" },
      { key: "n", tex: "n", unit: "mol" },
      { key: "C", tex: "C", unit: "J/(mol·K)" },
      { key: "DT", tex: "\\Delta T", unit: "K" },
    ],
    forms: [
      { solvesFor: "DT", tex: "\\Delta T = \\frac{Q}{n\\,C}" },
      { solvesFor: "C", tex: "C = \\frac{Q}{n\\,\\Delta T}" },
      { solvesFor: "n", tex: "n = \\frac{Q}{C\\,\\Delta T}" },
    ],
    relatedEquations: ["specific-heat-equation", "mayers-relation", "molar-heat-capacity-from-specific-heat"],
    terms: ["molar-heat-capacity", "cv-cp", "mole", "heat"],
  },
  {
    slug: "mayers-relation",
    latex: "C_P - C_V = R",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "C_p", tex: "C_P", unit: "J/(mol·K)" },
      { key: "C_v", tex: "C_V", unit: "J/(mol·K)" },
      R,
    ],
    forms: [
      { solvesFor: "C_p", tex: "C_P = C_V + R" },
      { solvesFor: "C_v", tex: "C_V = C_P - R" },
    ],
    relatedEquations: ["molar-heat-equation", "heat-capacity-ratio", "first-law-of-thermodynamics", "ideal-gas-law"],
    terms: ["cv-cp", "molar-heat-capacity", "gas-constant"],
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

const COLD = "(m_w * c_w + m_c * c_c)";
const PER_VOLUME = "(rho * c_m / c_w)";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["specific-heat-equation"],
    inputs: {
      m: { value: 1.5, units: "kg" },
      c: { value: 4186, units: "J/(kg·K)" },
      T_i: { value: 20, units: "°C" },
      T_f: { value: 100, units: "°C" },
      P: { value: 2000, units: "W" },
    },
    steps: [
      choice("b"),
      { id: "Q", varName: "Q", canonicalExpr: "m * c * (T_f - T_i) / 1000", units: "kJ",
        inputDomain: { m: [0.2, 3], c: [4186, 4186], T_i: [5, 30], T_f: [60, 100] }, toleranceRel: 1e-6 },
      { id: "t", varName: "t", canonicalExpr: "m * c * (T_f - T_i) / P", units: "s",
        inputDomain: { m: [0.2, 3], c: [4186, 4186], T_i: [5, 30], T_f: [60, 100], P: [800, 3000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "t",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["calorimetry-heat-balance", "specific-heat-equation"],
    inputs: {
      rho: { value: 13.55, units: "g/cm³" },
      c_m: { value: 0.14, units: "J/(g·K)" },
      c_w: { value: 4.186, units: "J/(g·K)" },
      T_w: { value: 100, units: "°F" },
      T_m: { value: 150, units: "°F" },
    },
    steps: [
      choice("d"),
      { id: "ratio", varName: "ratio", canonicalExpr: PER_VOLUME, units: "",
        inputDomain: { rho: [5, 20], c_m: [0.1, 0.5], c_w: [4.186, 4.186] }, toleranceRel: 1e-6 },
      { id: "T", varName: "T", canonicalExpr: `(T_w + ${PER_VOLUME} * T_m) / (1 + ${PER_VOLUME})`, units: "°F",
        inputDomain: { rho: [5, 20], c_m: [0.1, 0.5], c_w: [4.186, 4.186], T_w: [40, 120], T_m: [130, 200] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["calorimetry-heat-balance", "specific-heat-equation"],
    inputs: {
      m_s: { value: 200, units: "g" },
      T_s: { value: 100, units: "°C" },
      m_w: { value: 150, units: "g" },
      c_w: { value: 4.186, units: "J/(g·K)" },
      m_c: { value: 50, units: "g" },
      c_c: { value: 0.897, units: "J/(g·K)" },
      T_0: { value: 22, units: "°C" },
      T_f: { value: 31.2, units: "°C" },
    },
    steps: [
      choice("a"),
      { id: "C_cold", varName: "C", canonicalExpr: COLD, units: "J/K",
        inputDomain: { m_w: [80, 400], c_w: [4.186, 4.186], m_c: [20, 120], c_c: [0.3, 0.9] }, toleranceRel: 1e-6 },
      { id: "c_s", varName: "c_s", canonicalExpr: `${COLD} * (T_f - T_0) / (m_s * (T_s - T_f))`, units: "J/(g·K)",
        inputDomain: { m_w: [80, 400], c_w: [4.186, 4.186], m_c: [20, 120], c_c: [0.3, 0.9], T_0: [15, 25], T_f: [27, 40], m_s: [50, 400], T_s: [90, 100] },
        toleranceRel: 1e-6 },
      { id: "error", varName: "error", canonicalExpr: `100 * m_c * c_c / ${COLD}`, units: "%",
        inputDomain: { m_w: [80, 400], c_w: [4.186, 4.186], m_c: [20, 120], c_c: [0.3, 0.9] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "c_s",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-and-the-caloric-theory"],
    difficulty: "challenge",
    equationSlugs: ["mayers-relation", "molar-heat-equation"],
    inputs: {
      c_P: { value: 0.24, units: "cal/(g·K)" },
      k: { value: 1.4, units: "" },
      M: { value: 28.96, units: "g/mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      choice("c"),
      { id: "dc", varName: "c_P − c_V", canonicalExpr: "c_P * (1 - 1 / k)", units: "cal/(g·K)",
        inputDomain: { c_P: [0.1, 1.5], k: [1.2, 1.7] }, toleranceRel: 1e-6 },
      { id: "w", varName: "w", canonicalExpr: "R / M", units: "J/(g·K)",
        inputDomain: { R: [8.314, 8.314], M: [2, 50] }, toleranceRel: 1e-6 },
      { id: "J", varName: "J", canonicalExpr: "R / (M * c_P * (1 - 1 / k))", units: "J/cal",
        inputDomain: { R: [8.314, 8.314], M: [2, 50], c_P: [0.1, 1.5], k: [1.2, 1.7] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "J",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["calorimetry-heat-balance", "molar-heat-capacity-from-specific-heat", "dulong-petit-law"],
    inputs: {
      m_s: { value: 120, units: "g" },
      T_s: { value: 100, units: "°C" },
      m_w: { value: 150, units: "g" },
      c_w: { value: 4.186, units: "J/(g·K)" },
      T_0: { value: 20, units: "°C" },
      T_f: { value: 23.4, units: "°C" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      { id: "Q", varName: "Q", canonicalExpr: "m_w * c_w * (T_f - T_0)", units: "J",
        inputDomain: { m_w: [80, 400], c_w: [4.186, 4.186], T_0: [15, 22], T_f: [23, 30] }, toleranceRel: 1e-6 },
      { id: "c_s", varName: "c_s", canonicalExpr: "m_w * c_w * (T_f - T_0) / (m_s * (T_s - T_f))", units: "J/(g·K)",
        inputDomain: { m_w: [80, 400], c_w: [4.186, 4.186], T_0: [15, 22], T_f: [23, 30], m_s: [50, 300], T_s: [90, 100] }, toleranceRel: 1e-6 },
      { id: "M", varName: "M", canonicalExpr: "3 * R * m_s * (T_s - T_f) / (m_w * c_w * (T_f - T_0))", units: "g/mol",
        inputDomain: { R: [8.314, 8.314], m_w: [80, 400], c_w: [4.186, 4.186], T_0: [15, 22], T_f: [23, 30], m_s: [50, 300], T_s: [90, 100] },
        toleranceRel: 1e-6 },
      choice("b", "metal"),
    ],
    finalAnswerStepId: "M",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
