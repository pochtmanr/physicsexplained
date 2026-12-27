// Thermodynamics § 11 · the-second-law — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/the-second-law/<id>.json. Standards: docs/thermodynamics/charter.md.
// W = Q_h − Q_c is `heat-engine-work`; dS = dQ_rev/T is `clausius-entropy-definition`.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "the-second-law";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-a-ship-that-cools-the-sea`;
const P_MEDIUM = `${TOPIC}-medium-a-plant-on-warm-water`;
const P_HARD = `${TOPIC}-hard-the-free-refrigerator`;
const P_CHALLENGE = `${TOPIC}-challenge-heat-returned-for-nothing`;
const P_EXAM = `${TOPIC}-exam-an-inventors-claim`;

const EQ = { limit: "kelvin-planck-limit", inequality: "clausius-inequality" } as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  EnergyAllowsEntropyForbidsScene: {
    namespace: "energyAllowsEntropyForbids",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "a", color: "var(--color-amber)" },
      { key: "b", color: "var(--color-cyan)" },
      { key: "heat" },
      { key: "energy", color: "var(--color-mint)" },
      { key: "entropy", color: "var(--color-mint)" },
      { key: "speed" },
    ],
    controls: [{ key: "direction" }, { key: "startA" }, { key: "startB" }, { key: "scrub" }],
    formulas: [
      { key: "energy", tex: "\\Delta U_A + \\Delta U_B = 0" },
      { key: "entropy", tex: "\\Delta S = C\\,\\ln\\dfrac{T}{T_0}" },
    ],
    trySteps: 4,
    terms: ["second-law-of-thermodynamics", "irreversible-process", "entropy", "first-law-of-thermodynamics"],
    physicists: ["rudolf-clausius"],
    equations: ["first-law-of-thermodynamics", "entropy-never-decreases", "entropy-of-heat-flow"],
    problems: [],
  },
  ClausiusVsKelvinScene: {
    namespace: "clausiusVsKelvin",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "hot", color: "var(--color-red)" },
      { key: "cold", color: "var(--color-blue)" },
      { key: "work", color: "var(--color-mint)" },
      { key: "entropy", color: "var(--color-red)" },
      { key: "broken", color: "var(--color-red)" },
    ],
    controls: [{ key: "wiring" }, { key: "hotSide" }, { key: "coldSide" }],
    formulas: [
      { key: "fridge", tex: "Q_c = W\\,\\dfrac{T_c}{T_h - T_c}" },
      { key: "engine", tex: "Q_c = Q_h\\,\\dfrac{T_c}{T_h}" },
    ],
    trySteps: 4,
    terms: [
      "clausius-statement",
      "kelvin-planck-statement",
      "second-law-of-thermodynamics",
      "perpetual-motion",
    ],
    physicists: ["rudolf-clausius", "lord-kelvin", "max-planck"],
    equations: [EQ.limit, "carnot-heat-ratio"],
    problems: [P_HARD, P_CHALLENGE],
  },
  PerpetualMotionScene: {
    namespace: "perpetualMotion",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "limit", color: "var(--color-mint)" },
      { key: "work", color: "var(--color-mint)" },
      { key: "rejected", color: "var(--color-blue)" },
      { key: "real", color: "var(--color-amber)" },
    ],
    controls: [{ key: "water" }, { key: "surface" }, { key: "deep" }],
    formulas: [{ key: "limit", tex: "\\eta \\le \\dfrac{T_h - T_c}{T_h}" }],
    trySteps: 4,
    terms: ["perpetual-motion", "kelvin-planck-statement", "carnot-efficiency", "heat-reservoir"],
    physicists: ["lord-kelvin", "max-planck", "sadi-carnot"],
    equations: ["carnot-efficiency", EQ.limit, "thermal-efficiency"],
    problems: [P_EASY, P_MEDIUM],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: EQ.limit,
    latex: "W = Q_h - Q_c < Q_h",
    relatedTopicSlugs: [TOPIC, "heat-engines-and-carnot"],
    kind: "law",
    symbols: [
      { key: "W", tex: "W", unit: "J" },
      { key: "Q_h", tex: "Q_h", unit: "J" },
      { key: "Q_c", tex: "Q_c", unit: "J" },
    ],
    forms: [],
    relatedEquations: ["heat-engine-work", "carnot-efficiency", "thermal-efficiency", EQ.inequality, "entropy-never-decreases"],
    terms: ["kelvin-planck-statement", "second-law-of-thermodynamics", "heat-engine", "perpetual-motion", "clausius-statement"],
  },
  {
    // T is the temperature of the reservoir at the boundary. The entropy page teaches it.
    slug: EQ.inequality,
    latex: "\\oint \\frac{\\delta Q}{T} \\le 0",
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality", TOPIC],
    kind: "law",
    symbols: [
      { key: "dQ", tex: "\\delta Q", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["clausius-entropy-definition", "entropy-never-decreases", "carnot-efficiency", "heat-engine-work", EQ.limit],
    terms: ["clausius-inequality", "second-law-of-thermodynamics", "reversible-process", "clausius-statement", "kelvin-planck-statement"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
    answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-capacity-and-calorimetry"],
    difficulty: "easy",
    equationSlugs: [EQ.limit, "specific-heat-equation"],
    inputs: {
      P: { value: 20, units: "MW" },
      t: { value: 86400, units: "s" },
      c: { value: 4186, units: "J/(kg·K)" },
      dT: { value: 1, units: "K" },
    },
    steps: [
      CHOICE("c"),
      { id: "E", varName: "E", canonicalExpr: "P * 1e6 * t", units: "J",
        inputDomain: { P: [1, 100], t: [1000, 100000] }, toleranceRel: 1e-6 },
      { id: "m", varName: "m", canonicalExpr: "P * 1e6 * t / (c * dT)", units: "kg",
        inputDomain: { P: [1, 100], t: [1000, 100000], c: [4100, 4250], dT: [0.5, 5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "m",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-engines-and-carnot"],
    difficulty: "medium",
    equationSlugs: ["carnot-efficiency", "thermal-efficiency", EQ.limit],
    inputs: {
      Th: { value: 298.15, units: "K" },
      Tc: { value: 278.15, units: "K" },
      Q: { value: 8500, units: "kW" },
      Pg: { value: 255, units: "kW" },
      Pp: { value: 152, units: "kW" },
    },
    steps: [
      CHOICE("b"),
      { id: "eta", varName: "η", canonicalExpr: "100 * (1 - Tc / Th)", units: "%",
        inputDomain: { Tc: [270, 285], Th: [290, 310] }, toleranceRel: 1e-6 },
      { id: "Pmax", varName: "P_max", canonicalExpr: "Q * (1 - Tc / Th)", units: "kW",
        inputDomain: { Q: [1000, 10000], Tc: [270, 285], Th: [290, 310] }, toleranceRel: 1e-6 },
      { id: "net", varName: "P_net/Q", canonicalExpr: "100 * (Pg - Pp) / Q", units: "%",
        inputDomain: { Pg: [200, 400], Pp: [50, 180], Q: [5000, 10000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "net",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["carnot-heat-ratio", "heat-engine-work", EQ.limit],
    inputs: { Q: { value: 500, units: "J" }, Th: { value: 350, units: "K" }, Tc: { value: 280, units: "K" } },
    steps: [
      CHOICE("d"),
      { id: "Qc", varName: "Q_c", canonicalExpr: "Q * Tc / (Th - Tc)", units: "J",
        inputDomain: { Q: [100, 1000], Tc: [200, 290], Th: [310, 600] }, toleranceRel: 1e-6 },
      { id: "Qd", varName: "Q_d", canonicalExpr: "Q * Tc / (Th - Tc) + Q", units: "J",
        inputDomain: { Q: [100, 1000], Tc: [200, 290], Th: [310, 600] }, toleranceRel: 1e-6 },
      { id: "net", varName: "Q_net", canonicalExpr: "Q * Tc / (Th - Tc)", units: "J",
        inputDomain: { Q: [100, 1000], Tc: [200, 290], Th: [310, 600] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "net",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality"],
    difficulty: "challenge",
    equationSlugs: ["thermal-efficiency", "heat-engine-work", EQ.limit, "entropy-never-decreases"],
    inputs: { Qh: { value: 1200, units: "J" }, eta: { value: 0.35, units: "" }, Th: { value: 600, units: "K" } },
    steps: [
      CHOICE("a"),
      { id: "W", varName: "W", canonicalExpr: "eta * Qh", units: "J",
        inputDomain: { eta: [0.1, 0.6], Qh: [500, 5000] }, toleranceRel: 1e-6 },
      { id: "Qc", varName: "Q_c", canonicalExpr: "Qh * (1 - eta)", units: "J",
        inputDomain: { eta: [0.1, 0.6], Qh: [500, 5000] }, toleranceRel: 1e-6 },
      { id: "net", varName: "Q_net", canonicalExpr: "-eta * Qh", units: "J",
        inputDomain: { eta: [0.1, 0.6], Qh: [500, 5000] }, toleranceRel: 1e-6 },
      { id: "dS", varName: "ΔS", canonicalExpr: "-eta * Qh / Th", units: "J/K",
        inputDomain: { eta: [0.1, 0.6], Qh: [500, 5000], Th: [400, 900] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dS",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-engines-and-carnot", "entropy-and-the-clausius-inequality"],
    difficulty: "exam",
    equationSlugs: ["heat-engine-work", "entropy-never-decreases", "carnot-efficiency"],
    inputs: {
      Qh: { value: 2000, units: "J" },
      W: { value: 1400, units: "J" },
      Th: { value: 800, units: "K" },
      Tc: { value: 320, units: "K" },
    },
    steps: [
      CHOICE("b"),
      { id: "Qc", varName: "Q_c", canonicalExpr: "Qh - W", units: "J",
        inputDomain: { Qh: [1500, 3000], W: [100, 1400] }, toleranceRel: 1e-6 },
      { id: "dS", varName: "ΔS", canonicalExpr: "-Qh / Th + (Qh - W) / Tc", units: "J/K",
        inputDomain: { Qh: [1500, 3000], W: [100, 1400], Th: [600, 1000], Tc: [250, 400] }, toleranceRel: 1e-6 },
      { id: "Wmax", varName: "W_max", canonicalExpr: "Qh * (1 - Tc / Th)", units: "J",
        inputDomain: { Qh: [1500, 3000], Tc: [250, 400], Th: [600, 1000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Wmax",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
