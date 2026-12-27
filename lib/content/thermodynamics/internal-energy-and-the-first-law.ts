// Thermodynamics § 06 · internal-energy-and-the-first-law — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/internal-energy-and-the-first-law/<id>.json. Standards: docs/thermodynamics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "internal-energy-and-the-first-law";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-gas-lifts-a-piston`;
const P_MEDIUM = `${TOPIC}-medium-stirred-vessel-that-leaks`;
const P_HARD = `${TOPIC}-hard-two-routes-and-back`;
const P_CHALLENGE = `${TOPIC}-challenge-auditing-an-engine`;
const P_EXAM = `${TOPIC}-exam-boiling-in-the-open`;

const EQ = {
  law: "first-law-of-thermodynamics",
  step: "first-law-differential",
  cycle: "net-work-of-a-cycle",
  pressure: "heat-at-constant-pressure",
} as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  TwoRoutesSameEnergyScene: {
    namespace: "twoRoutesSameEnergy",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "heat", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "change", color: "var(--color-mint)" },
      { key: "temperature" },
    ],
    controls: [{ key: "share" }, { key: "rise" }, { key: "preset" }],
    formulas: [
      { key: "law", tex: "Q = \\Delta U + W" },
      { key: "energy", tex: "\\Delta U = \\tfrac52\\,nR\\,\\Delta T" },
    ],
    trySteps: 4,
    terms: ["internal-energy", "state-function", "heat", "work-thermodynamic", "cv-cp"],
    physicists: ["james-prescott-joule"],
    equations: [EQ.law, EQ.step],
    problems: [P_MEDIUM, P_HARD],
  },
  FirstLawAccountingScene: {
    namespace: "firstLawAccounting",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "heat", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "change", color: "var(--color-mint)" },
    ],
    controls: [{ key: "heatSlider" }, { key: "workSlider" }, { key: "process" }],
    formulas: [
      { key: "law", tex: "\\Delta U = Q - W" },
      { key: "cycle", tex: "\\oint dU = 0 \\;\\Longrightarrow\\; W_{\\text{net}} = Q_{\\text{net}}" },
    ],
    trySteps: 4,
    terms: ["first-law-of-thermodynamics", "internal-energy", "heat", "work-thermodynamic", "perpetual-motion"],
    physicists: ["rudolf-clausius"],
    equations: [EQ.law, EQ.cycle],
    problems: [P_EASY, P_CHALLENGE],
  },
  ThreeDiscoveriesTimelineScene: {
    namespace: "threeDiscoveriesTimeline",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "value" }, { key: "difference" }, { key: "today" }, { key: "noValue" }],
    controls: [{ key: "paper" }],
    formulas: [
      { key: "mayer", tex: "J = \\dfrac{g\\,h}{1000}\\ \\text{J/cal}" },
      { key: "joule", tex: "J = \\dfrac{X \\times 1.356\\ \\text{J}}{453.6 \\times \\tfrac59\\ \\text{cal}}" },
    ],
    trySteps: 3,
    terms: ["mechanical-equivalent-of-heat", "calorie", "first-law-of-thermodynamics"],
    physicists: ["julius-von-mayer", "james-prescott-joule", "hermann-von-helmholtz", "rudolf-clausius"],
    equations: ["mechanical-equivalent-ratio", "calorie-in-joules"],
    problems: [],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: EQ.law,
    latex: "\\Delta U = Q - W",
    relatedTopicSlugs: [TOPIC, "work-and-pv-diagrams", "isothermal-and-adiabatic-processes"],
    kind: "law",
    symbols: [
      { key: "DU", tex: "\\Delta U", unit: "J" },
      { key: "Q", tex: "Q", unit: "J" },
      { key: "W", tex: "W", unit: "J" },
    ],
    forms: [
      { solvesFor: "Q", tex: "Q = \\Delta U + W" },
      { solvesFor: "W", tex: "W = Q - \\Delta U" },
    ],
    relatedEquations: [EQ.step, EQ.cycle, EQ.pressure, "pv-work-integral", "isobaric-work", "heat-engine-work", "fundamental-thermodynamic-relation"],
    terms: ["first-law-of-thermodynamics", "internal-energy", "heat", "work-thermodynamic", "state-function"],
  },
  {
    slug: EQ.step,
    latex: "dU = \\delta Q - \\delta W",
    relatedTopicSlugs: [TOPIC, "isothermal-and-adiabatic-processes"],
    kind: "law",
    symbols: [
      { key: "dU", tex: "dU", unit: "J" },
      { key: "dQ", tex: "\\delta Q", unit: "J" },
      { key: "dW", tex: "\\delta W", unit: "J" },
    ],
    forms: [
      { solvesFor: "dQ", tex: "\\delta Q = dU + \\delta W" },
      { solvesFor: "dW", tex: "\\delta W = \\delta Q - dU" },
    ],
    relatedEquations: [EQ.law, EQ.cycle, "pv-work-integral", "fundamental-thermodynamic-relation"],
    terms: ["first-law-of-thermodynamics", "internal-energy", "state-function", "quasi-static-process"],
  },
  {
    slug: EQ.pressure,
    latex: "Q_P = \\Delta H = \\Delta U + P\\,\\Delta V",
    relatedTopicSlugs: [TOPIC, "phase-changes-and-latent-heat", "heat-capacity-and-calorimetry"],
    kind: "derived",
    symbols: [
      { key: "Q_P", tex: "Q_P", unit: "J" },
      { key: "DH", tex: "\\Delta H", unit: "J" },
      { key: "DU", tex: "\\Delta U", unit: "J" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "DV", tex: "\\Delta V", unit: "m³" },
    ],
    forms: [
      { solvesFor: "DU", tex: "\\Delta U = Q_P - P\\,\\Delta V" },
      { solvesFor: "DV", tex: "\\Delta V = \\frac{Q_P - \\Delta U}{P}" },
    ],
    relatedEquations: ["enthalpy-definition", EQ.law, "isobaric-work", "mayers-relation", "latent-heat-vaporisation"],
    terms: ["enthalpy", "isobaric-process", "latent-heat", "internal-energy"],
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
    equationSlugs: [EQ.law],
    inputs: { Q: { value: 750, units: "J" }, W: { value: 320, units: "J" }, C: { value: 20.8, units: "J/K" } },
    steps: [
      CHOICE("a"),
      { id: "dU", varName: "ΔU", canonicalExpr: "Q - W", units: "J",
        inputDomain: { Q: [500, 2000], W: [10, 400] }, toleranceRel: 1e-6 },
      { id: "dT", varName: "ΔT", canonicalExpr: "(Q - W) / C", units: "K",
        inputDomain: { Q: [500, 2000], W: [10, 400], C: [10, 40] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dT",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-and-the-caloric-theory"],
    difficulty: "medium",
    equationSlugs: [EQ.law, "specific-heat-equation"],
    inputs: {
      Ws: { value: 5, units: "kJ" },
      Ql: { value: 1.2, units: "kJ" },
      m: { value: 2, units: "kg" },
      c: { value: 4186, units: "J/(kg·K)" },
    },
    steps: [
      CHOICE("c"),
      { id: "W", varName: "W", canonicalExpr: "-Ws", units: "kJ", inputDomain: { Ws: [2, 20] }, toleranceRel: 1e-6 },
      { id: "dU", varName: "ΔU", canonicalExpr: "Ws - Ql", units: "kJ",
        inputDomain: { Ws: [3, 20], Ql: [0.1, 2] }, toleranceRel: 1e-6 },
      { id: "dT", varName: "ΔT", canonicalExpr: "(Ws - Ql) * 1000 / (m * c)", units: "K",
        inputDomain: { Ws: [3, 20], Ql: [0.1, 2], m: [0.5, 10], c: [4100, 4250] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dT",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["work-and-pv-diagrams"],
    difficulty: "hard",
    equationSlugs: [EQ.law, EQ.cycle],
    inputs: {
      Q1: { value: 800, units: "J" },
      W1: { value: 300, units: "J" },
      Won: { value: 150, units: "J" },
      Qout: { value: 620, units: "J" },
    },
    steps: [
      CHOICE("d"),
      { id: "dU", varName: "ΔU", canonicalExpr: "Q1 - W1", units: "J",
        inputDomain: { Q1: [600, 2000], W1: [10, 400] }, toleranceRel: 1e-6 },
      { id: "Q2", varName: "Q₂", canonicalExpr: "Q1 - W1 - Won", units: "J",
        inputDomain: { Q1: [800, 2000], W1: [10, 400], Won: [10, 300] }, toleranceRel: 1e-6 },
      { id: "W3", varName: "W₃", canonicalExpr: "Q1 - W1 - Qout", units: "J",
        inputDomain: { Q1: [1200, 2000], W1: [10, 400], Qout: [100, 700] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "W3",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-engines-and-carnot"],
    difficulty: "challenge",
    equationSlugs: [EQ.cycle, "specific-heat-equation"],
    inputs: {
      Qh: { value: 2.5, units: "MJ/min" },
      m: { value: 14, units: "kg/min" },
      c: { value: 4186, units: "J/(kg·K)" },
      dT: { value: 30, units: "K" },
      Qa: { value: 0.21, units: "MJ/min" },
      Pc: { value: 12, units: "kW" },
    },
    steps: [
      CHOICE("b"),
      { id: "Qw", varName: "Q_w", canonicalExpr: "m * c * dT / 1e6", units: "MJ/min",
        inputDomain: { m: [5, 30], c: [4100, 4250], dT: [10, 60] }, toleranceRel: 1e-6 },
      { id: "P", varName: "P", canonicalExpr: "(Qh - m * c * dT / 1e6 - Qa) * 1000 / 60", units: "kW",
        inputDomain: { Qh: [5, 10], m: [5, 15], c: [4100, 4250], dT: [10, 40], Qa: [0.1, 0.5] }, toleranceRel: 1e-6 },
      { id: "excess", varName: "ΔP", canonicalExpr: "Pc - (Qh - m * c * dT / 1e6 - Qa) * 1000 / 60", units: "kW",
        inputDomain: { Pc: [200, 300], Qh: [5, 10], m: [5, 15], c: [4100, 4250], dT: [10, 40], Qa: [0.1, 0.5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "excess",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "exam",
    equationSlugs: [EQ.pressure, EQ.law, "latent-heat-vaporisation"],
    inputs: {
      m: { value: 0.25, units: "kg" },
      L: { value: 2260, units: "kJ/kg" },
      P: { value: 101.325, units: "kPa" },
      v: { value: 1.67, units: "m³/kg" },
    },
    steps: [
      CHOICE("a"),
      { id: "Q", varName: "Q", canonicalExpr: "m * L", units: "kJ",
        inputDomain: { m: [0.1, 5], L: [2200, 2300] }, toleranceRel: 1e-6 },
      { id: "W", varName: "W", canonicalExpr: "P * m * v", units: "kJ",
        inputDomain: { P: [90, 110], m: [0.1, 5], v: [1.5, 1.9] }, toleranceRel: 1e-6 },
      { id: "dU", varName: "ΔU", canonicalExpr: "m * L - P * m * v", units: "kJ",
        inputDomain: { m: [0.1, 5], L: [2200, 2300], P: [90, 110], v: [1.5, 1.9] }, toleranceRel: 1e-6 },
      { id: "share", varName: "W/Q", canonicalExpr: "100 * P * v / L", units: "%",
        inputDomain: { P: [90, 110], v: [1.5, 1.9], L: [2200, 2300] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "share",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
