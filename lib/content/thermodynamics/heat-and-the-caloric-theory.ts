// Thermodynamics § 02 · heat-and-the-caloric-theory — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/heat-and-the-caloric-theory/<id>.json. Standards: docs/thermodynamics/charter.md.
import type { Equation, EquationSymbol, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "heat-and-the-caloric-theory";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "heat-and-the-caloric-theory-easy-climber-work-in-kilocalories";
const P_MEDIUM = "heat-and-the-caloric-theory-medium-rumford-friction-power";
const P_HARD = "heat-and-the-caloric-theory-hard-joule-twenty-descents";
const P_CHALLENGE = "heat-and-the-caloric-theory-challenge-equivalent-from-joules-figures";
const P_EXAM = "heat-and-the-caloric-theory-exam-stirrer-boils-water";

const DT: EquationSymbol = { key: "DT", tex: "\\Delta T", unit: "K" };
const C: EquationSymbol = { key: "c", tex: "c", unit: "J/(kg·K)" };

export const guides: Readonly<Record<string, FigureGuide>> = {
  RumfordCannonScene: {
    namespace: "rumfordCannon",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "time" },
      { key: "turns" },
      { key: "work" },
      { key: "temperature", color: "var(--color-cyan)" },
      { key: "steam" },
      { key: "readings", color: "var(--color-amber)" },
      { key: "boil" },
    ],
    controls: [{ key: "power" }, { key: "water" }, { key: "reset" }, { key: "scrub" }, { key: "speed" }],
    formulas: [
      { key: "rise", tex: "\\Delta T = \\dfrac{W}{m\\,c}" },
      { key: "line", tex: "T(t) = T_0 + \\dfrac{P\\,t}{C}" },
      { key: "steam", tex: "m_{\\text{steam}} = \\dfrac{P\\,(t - t_{\\text{boil}})}{L_v}" },
    ],
    trySteps: 3,
    terms: ["heat", "caloric-theory", "specific-heat-capacity", "friction", "power"],
    physicists: ["count-rumford"],
    equations: ["temperature-rise-from-work", "heating-at-constant-power"],
    problems: [P_MEDIUM, P_EXAM],
  },
  JoulePaddleScene: {
    namespace: "joulePaddle",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "descents" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "reading", color: "var(--color-red)" },
      { key: "heat" },
      { key: "ratio", color: "var(--color-mint)" },
    ],
    controls: [
      { key: "weights" },
      { key: "fall" },
      { key: "drops" },
      { key: "water" },
      { key: "reset" },
      { key: "scrub" },
      { key: "speed" },
    ],
    formulas: [
      { key: "work", tex: "W = N\\,m\\,g\\,h" },
      { key: "heat", tex: "Q = m_w\\,\\Delta T \\times 1\\ \\dfrac{\\text{cal}}{\\text{g·K}}" },
      { key: "ratio", tex: "J = \\dfrac{W}{Q}" },
    ],
    trySteps: 3,
    terms: ["mechanical-equivalent-of-heat", "calorie", "joule", "work", "potential-energy", "thermometer"],
    physicists: ["james-prescott-joule"],
    equations: ["joule-paddle-wheel", "mechanical-equivalent-ratio", "calorie-in-joules"],
    problems: [P_EASY, P_HARD, P_CHALLENGE],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "temperature-rise-from-work",
    latex: "\\Delta T = \\frac{W}{m\\,c}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [DT, { key: "W", tex: "W", unit: "J" }, { key: "m", tex: "m", unit: "kg" }, C],
    forms: [
      { solvesFor: "W", tex: "W = m\\,c\\,\\Delta T" },
      { solvesFor: "c", tex: "c = \\frac{W}{m\\,\\Delta T}" },
    ],
    relatedEquations: ["heating-at-constant-power", "joule-paddle-wheel", "specific-heat-equation"],
    terms: ["mechanical-equivalent-of-heat", "heat", "specific-heat-capacity"],
  },
  {
    slug: "heating-at-constant-power",
    latex: "T(t) = T_0 + \\frac{P\\,t}{C}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "T", tex: "T", unit: "K" },
      { key: "T_0", tex: "T_0", unit: "K" },
      { key: "P", tex: "P", unit: "W" },
      { key: "t", tex: "t", unit: "s" },
      { key: "C", tex: "C", unit: "J/K" },
    ],
    forms: [
      { solvesFor: "t", tex: "t = \\frac{C\\,(T - T_0)}{P}" },
      { solvesFor: "P", tex: "P = \\frac{C\\,(T - T_0)}{t}" },
    ],
    relatedEquations: ["temperature-rise-from-work", "specific-heat-equation"],
    terms: ["power", "heat", "specific-heat-capacity"],
  },
  {
    slug: "joule-paddle-wheel",
    latex: "\\Delta T = \\frac{m g h}{m_w\\, c}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      DT,
      { key: "m", tex: "m", unit: "kg" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "h", tex: "h", unit: "m" },
      { key: "m_w", tex: "m_w", unit: "kg" },
      C,
    ],
    forms: [
      { solvesFor: "h", tex: "h = \\frac{m_w\\, c\\,\\Delta T}{m g}" },
      { solvesFor: "c", tex: "c = \\frac{m g h}{m_w\\,\\Delta T}" },
    ],
    relatedEquations: ["temperature-rise-from-work", "mechanical-equivalent-ratio", "specific-heat-equation"],
    terms: ["mechanical-equivalent-of-heat", "joule", "calorie"],
  },
  {
    slug: "mechanical-equivalent-ratio",
    latex: "J = \\frac{W}{Q}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "J", tex: "J", unit: "J/cal", value: "4.186" },
      { key: "W", tex: "W", unit: "J" },
      { key: "Q", tex: "Q", unit: "cal" },
    ],
    forms: [
      { solvesFor: "W", tex: "W = J\\,Q" },
      { solvesFor: "Q", tex: "Q = \\frac{W}{J}" },
    ],
    relatedEquations: ["calorie-in-joules", "joule-paddle-wheel", "first-law-of-thermodynamics"],
    terms: ["mechanical-equivalent-of-heat", "calorie", "joule", "work", "heat"],
  },
  {
    slug: "calorie-in-joules",
    latex: "1\\ \\text{cal} = 4.186\\ \\text{J}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [{ key: "cal", tex: "\\text{cal}", unit: "J", value: "4.186" }],
    forms: [],
    relatedEquations: ["mechanical-equivalent-ratio", "specific-heat-equation"],
    terms: ["calorie", "joule", "mechanical-equivalent-of-heat"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
    answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["mechanical-equivalent-ratio", "calorie-in-joules"],
    inputs: {
      m: { value: 70, units: "kg" },
      h: { value: 100, units: "m" },
      g: { value: 9.81, units: "m/s²" },
      k: { value: 4.186, units: "kJ/kcal" },
    },
    steps: [
      CHOICE("c"),
      { id: "W", varName: "W", canonicalExpr: "m * g * h / 1000", units: "kJ",
        inputDomain: { m: [40, 120], g: [9.7, 9.9], h: [10, 1000] }, toleranceRel: 1e-6 },
      { id: "kcal", varName: "W", canonicalExpr: "m * g * h / 1000 / k", units: "kcal",
        inputDomain: { m: [40, 120], g: [9.7, 9.9], h: [10, 1000], k: [4.18, 4.19] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "kcal",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["temperature-rise-from-work", "heating-at-constant-power"],
    inputs: {
      m: { value: 14.7, units: "kg" },
      c: { value: 4186, units: "J/(kg·K)" },
      dT: { value: 83.3, units: "K" },
      t: { value: 150, units: "min" },
    },
    steps: [
      CHOICE("a"),
      { id: "Q", varName: "Q", canonicalExpr: "m * c * dT / 1e6", units: "MJ",
        inputDomain: { m: [5, 30], c: [4100, 4250], dT: [20, 95] }, toleranceRel: 1e-6 },
      { id: "P", varName: "P", canonicalExpr: "m * c * dT / (t * 60)", units: "W",
        inputDomain: { m: [5, 30], c: [4100, 4250], dT: [20, 95], t: [30, 300] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "P",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["joule-paddle-wheel", "temperature-rise-from-work"],
    inputs: {
      m: { value: 26.3, units: "kg" },
      h: { value: 1.6, units: "m" },
      N: { value: 20, units: "" },
      g: { value: 9.81, units: "m/s²" },
      m_w: { value: 6.32, units: "kg" },
      c: { value: 4186, units: "J/(kg·K)" },
    },
    steps: [
      CHOICE("d"),
      { id: "W", varName: "W", canonicalExpr: "N * m * g * h", units: "J",
        inputDomain: { N: [1, 40], m: [5, 40], g: [9.7, 9.9], h: [0.5, 3] }, toleranceRel: 1e-6 },
      { id: "dT", varName: "ΔT", canonicalExpr: "N * m * g * h / (m_w * c) * 1000", units: "mK",
        inputDomain: { N: [1, 40], m: [5, 40], g: [9.7, 9.9], h: [0.5, 3], m_w: [2, 12], c: [4100, 4250] }, toleranceRel: 1e-6 },
      { id: "dT_one", varName: "ΔT₁", canonicalExpr: "m * g * h / (m_w * c) * 1000", units: "mK",
        inputDomain: { m: [5, 40], g: [9.7, 9.9], h: [0.5, 3], m_w: [2, 12], c: [4100, 4250] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dT",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["mechanical-equivalent-ratio", "calorie-in-joules"],
    inputs: {
      W_ftlb: { value: 6067.114, units: "ft·lb" },
      ftlb: { value: 1.35582, units: "J" },
      m_g: { value: 6316, units: "g" },
      dT_F: { value: 0.563209, units: "°F" },
    },
    steps: [
      CHOICE("b"),
      { id: "W", varName: "W", canonicalExpr: "W_ftlb * ftlb", units: "J",
        inputDomain: { W_ftlb: [1000, 10000], ftlb: [1.35, 1.36] }, toleranceRel: 1e-6 },
      { id: "Q", varName: "Q", canonicalExpr: "m_g * dT_F * 5 / 9", units: "cal",
        inputDomain: { m_g: [1000, 10000], dT_F: [0.1, 2] }, toleranceRel: 1e-6 },
      { id: "J", varName: "J", canonicalExpr: "W_ftlb * ftlb / (m_g * dT_F * 5 / 9)", units: "J/cal",
        inputDomain: { W_ftlb: [1000, 10000], ftlb: [1.35, 1.36], m_g: [1000, 10000], dT_F: [0.1, 2] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "J",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "exam",
    equationSlugs: ["temperature-rise-from-work", "heating-at-constant-power"],
    inputs: {
      P: { value: 600, units: "W" },
      m: { value: 2, units: "kg" },
      c: { value: 4186, units: "J/(kg·K)" },
      T0: { value: 20, units: "°C" },
      Tb: { value: 100, units: "°C" },
      L: { value: 2260, units: "kJ/kg" },
      t2: { value: 5, units: "min" },
    },
    steps: [
      CHOICE("b"),
      { id: "Q", varName: "Q", canonicalExpr: "m * c * (Tb - T0) / 1000", units: "kJ",
        inputDomain: { m: [0.5, 10], c: [4100, 4250], Tb: [95, 100], T0: [5, 40] }, toleranceRel: 1e-6 },
      { id: "t", varName: "t", canonicalExpr: "m * c * (Tb - T0) / P / 60", units: "min",
        inputDomain: { m: [0.5, 10], c: [4100, 4250], Tb: [95, 100], T0: [5, 40], P: [100, 2000] }, toleranceRel: 1e-6 },
      { id: "steam", varName: "m", canonicalExpr: "P * t2 * 60 / L", units: "g",
        inputDomain: { P: [100, 2000], t2: [1, 30], L: [2200, 2300] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "steam",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
