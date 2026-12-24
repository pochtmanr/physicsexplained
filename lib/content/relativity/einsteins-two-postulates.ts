// Relativity § 04 · einsteins-two-postulates — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/relativity/<topic>/<id>.json. Standards: docs/relativity/charter.md.
import type { Equation, EquationSymbol, Problem, ProblemStep } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "einsteins-two-postulates";
const SOLVERS = `lib/problems/relativity/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-gamma-rays-from-a-fast-pion`;
const P_MEDIUM = `${TOPIC}-medium-light-clock-on-a-train`;
const P_HARD = `${TOPIC}-hard-gps-clock-speed-loss`;
const P_CHALLENGE = `${TOPIC}-challenge-lose-an-hour-a-day`;
const P_EXAM = `${TOPIC}-exam-muons-in-a-storage-ring`;

export const guides: Readonly<Record<string, FigureGuide>> = {
  Einstein1905PaperScene: {
    namespace: "einstein1905Paper",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "section" }],
    controls: [{ key: "passage" }],
    formulas: [{ key: "clock", tex: "\\tau = t\\,\\sqrt{1 - \\dfrac{v^2}{c^2}}" }],
    trySteps: 3,
    terms: ["two-postulates", "aether-luminiferous"],
    physicists: ["albert-einstein"],
    equations: ["time-dilation"],
    problems: [],
  },
  PostulateComparisonScene: {
    namespace: "postulateComparison",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "aether", color: "var(--color-amber)" },
      { key: "emission", color: "var(--color-magenta)" },
      { key: "einstein", color: "var(--color-cyan)" },
      { key: "measured" },
    ],
    controls: [{ key: "mover" }, { key: "speed" }],
    formulas: [
      { key: "observer", tex: "c' = c - v" },
      { key: "source", tex: "c' = c + k\\,v" },
    ],
    trySteps: 3,
    terms: ["two-postulates", "speed-of-light", "aether-luminiferous", "galilean-invariance"],
    physicists: ["albert-einstein"],
    equations: ["light-speed-moving-source"],
    problems: [P_EASY],
  },
  LightClockScene: {
    namespace: "lightClock",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "platform", color: "var(--color-cyan)" },
      { key: "train", color: "var(--color-magenta)" },
      { key: "path", color: "var(--color-amber)" },
      { key: "gamma" },
      { key: "slow" },
    ],
    controls: [{ key: "frame" }, { key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "triangle", tex: "\\left(\\dfrac{c\\,\\Delta t}{2}\\right)^{2} = L^2 + \\left(\\dfrac{v\\,\\Delta t}{2}\\right)^{2}" },
      { key: "dilation", tex: "\\Delta t = \\gamma\\,\\Delta\\tau" },
    ],
    trySteps: 3,
    terms: ["light-clock", "time-dilation", "proper-time"],
    physicists: ["albert-einstein"],
    equations: ["light-clock-triangle", "time-dilation", "lorentz-factor"],
    problems: [P_MEDIUM, P_EXAM],
  },
  PostulatesToGammaScene: {
    namespace: "postulatesToGamma",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "excess", color: "var(--color-cyan)" },
      { key: "lowSpeed" },
      { key: "lost" },
      { key: "recorded" },
      { key: "limit", color: "var(--color-amber)" },
    ],
    controls: [{ key: "cases" }, { key: "speed" }, { key: "view" }],
    formulas: [
      { key: "gamma", tex: "\\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}}" },
      { key: "low", tex: "\\gamma - 1 \\approx \\dfrac{v^2}{2c^2}" },
      { key: "loss", tex: "\\Delta t - \\Delta\\tau = \\Bigl(1 - \\dfrac{1}{\\gamma}\\Bigr)\\Delta t" },
    ],
    trySteps: 3,
    terms: ["time-dilation", "proper-time", "speed-of-light"],
    physicists: ["albert-einstein"],
    equations: ["lorentz-factor", "lorentz-factor-low-speed", "time-dilation"],
    problems: [P_HARD, P_CHALLENGE, P_EXAM],
  },
};

const C: EquationSymbol = { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" };
const V: EquationSymbol = { key: "v", tex: "v", unit: "m/s" };
const GAMMA: EquationSymbol = { key: "gamma", tex: "\\gamma", unit: "1" };
const DT: EquationSymbol = { key: "dt", tex: "\\Delta t", unit: "s" };

export const equations: readonly Equation[] = [
  {
    slug: "light-speed-moving-source",
    latex: "c' = c + k\\,v, \\qquad k = 0",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [{ key: "c_prime", tex: "c'", unit: "m/s" }, C, { key: "k", tex: "k", unit: "1" }, V],
    forms: [{ solvesFor: "k", tex: "k = \\frac{c' - c}{v}" }],
    relatedEquations: ["lorentz-factor"],
    terms: ["two-postulates", "speed-of-light"],
  },
  {
    slug: "light-clock-triangle",
    latex: "\\left(\\frac{c\\,\\Delta t}{2}\\right)^{2} = L^2 + \\left(\\frac{v\\,\\Delta t}{2}\\right)^{2}",
    relatedTopicSlugs: [TOPIC, "time-dilation"],
    kind: "derived",
    symbols: [C, DT, { key: "L", tex: "L", unit: "m" }, V],
    forms: [{ solvesFor: "dt", tex: "\\Delta t = \\frac{2L/c}{\\sqrt{1 - v^2/c^2}}" }],
    relatedEquations: ["time-dilation", "lorentz-factor"],
    terms: ["light-clock", "time-dilation"],
  },
  {
    slug: "time-dilation",
    latex: "\\Delta t = \\gamma\\,\\Delta\\tau",
    relatedTopicSlugs: [TOPIC, "time-dilation"],
    kind: "derived",
    symbols: [DT, GAMMA, { key: "dtau", tex: "\\Delta\\tau", unit: "s" }],
    forms: [
      { solvesFor: "dtau", tex: "\\Delta\\tau = \\frac{\\Delta t}{\\gamma} = \\Delta t\\,\\sqrt{1 - \\frac{v^2}{c^2}}" },
      { solvesFor: "gamma", tex: "\\gamma = \\frac{\\Delta t}{\\Delta\\tau}" },
    ],
    relatedEquations: ["lorentz-factor", "light-clock-triangle"],
    terms: ["time-dilation", "proper-time", "light-clock"],
  },
  {
    slug: "lorentz-factor",
    latex: "\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}",
    relatedTopicSlugs: [TOPIC, "time-dilation", "length-contraction", "the-lorentz-transformation"],
    kind: "definition",
    symbols: [GAMMA, V, C],
    forms: [{ solvesFor: "v", tex: "v = c\\,\\sqrt{1 - \\frac{1}{\\gamma^2}}" }],
    relatedEquations: ["time-dilation", "lorentz-factor-low-speed"],
    terms: ["time-dilation", "length-contraction", "lorentz-transformation"],
  },
  {
    slug: "lorentz-factor-low-speed",
    latex: "\\gamma - 1 \\approx \\frac{v^2}{2c^2}",
    relatedTopicSlugs: [TOPIC, "time-dilation"],
    kind: "approximation",
    symbols: [GAMMA, V, C],
    forms: [{ solvesFor: "v", tex: "v \\approx c\\,\\sqrt{2(\\gamma - 1)}" }],
    relatedEquations: ["lorentz-factor", "time-dilation"],
    terms: ["time-dilation"],
  },
];

const approach = (correct: "a" | "b" | "c" | "d"): ProblemStep => ({
  id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
  answer: { kind: "choice", correct },
});
const C_DOMAIN = [2.9e8, 3.1e8] as const;
const c = { value: 2.998e8, units: "m/s" };

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["light-speed-moving-source"],
    inputs: { d: { value: 31.45, units: "m" }, beta: { value: 0.99975, units: "" }, c },
    steps: [
      approach("c"),
      { id: "t_light", varName: "t", canonicalExpr: "d / c * 1e9", units: "ns",
        inputDomain: { d: [10, 100], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "t_thrown", varName: "t_e", canonicalExpr: "d / (c * (1 + beta)) * 1e9", units: "ns",
        inputDomain: { d: [10, 100], beta: [0.1, 0.999], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "t_light",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["time-dilation"],
    difficulty: "medium",
    equationSlugs: ["light-clock-triangle", "time-dilation", "lorentz-factor"],
    inputs: { L: { value: 0.3, units: "m" }, beta: { value: 0.6, units: "" }, c },
    steps: [
      approach("b"),
      { id: "tau", varName: "Δτ", canonicalExpr: "2 * L / c * 1e9", units: "ns",
        inputDomain: { L: [0.1, 2], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "t", varName: "Δt", canonicalExpr: "2 * L / c * 1e9 / sqrt(1 - beta^2)", units: "ns",
        inputDomain: { L: [0.1, 2], beta: [0.1, 0.9], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "x", varName: "Δx", canonicalExpr: "2 * L * beta / sqrt(1 - beta^2)", units: "m",
        inputDomain: { L: [0.1, 2], beta: [0.1, 0.9] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "t",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["time-dilation"],
    difficulty: "hard",
    equationSlugs: ["lorentz-factor-low-speed", "time-dilation"],
    inputs: { v: { value: 3874, units: "m/s" }, day: { value: 86400, units: "s" }, c },
    steps: [
      approach("d"),
      { id: "excess", varName: "γ − 1", canonicalExpr: "v^2 / (2 * c^2) * 1e11", units: "10⁻¹¹",
        inputDomain: { v: [1000, 10000], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "loss", varName: "δ", canonicalExpr: "v^2 / (2 * c^2) * day * 1e6", units: "µs",
        inputDomain: { v: [1000, 10000], c: C_DOMAIN, day: [80000, 90000] }, toleranceRel: 1e-6 },
      { id: "range", varName: "d", canonicalExpr: "v^2 / (2 * c) * day / 1000", units: "km",
        inputDomain: { v: [1000, 10000], c: C_DOMAIN, day: [80000, 90000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "loss",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["time-dilation"],
    difficulty: "challenge",
    equationSlugs: ["time-dilation", "lorentz-factor"],
    inputs: { T: { value: 24, units: "h" }, lost: { value: 1, units: "h" } },
    steps: [
      approach("a"),
      { id: "gamma", varName: "γ", canonicalExpr: "T / (T - lost)", units: "",
        inputDomain: { T: [20, 30], lost: [0.5, 10] }, toleranceRel: 1e-6 },
      { id: "beta", varName: "v/c", canonicalExpr: "sqrt(1 - ((T - lost) / T)^2)", units: "",
        inputDomain: { T: [20, 30], lost: [0.5, 10] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "beta",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["time-dilation"],
    difficulty: "exam",
    equationSlugs: ["time-dilation", "lorentz-factor"],
    inputs: {
      g: { value: 29.3, units: "" },
      t0: { value: 2.197, units: "µs" },
      R: { value: 7, units: "m" },
      c,
    },
    steps: [
      approach("c"),
      { id: "beta", varName: "v/c", canonicalExpr: "sqrt(1 - 1 / g^2)", units: "",
        inputDomain: { g: [2, 100] }, toleranceRel: 1e-6, answer: { kind: "numeric", sigFigs: 4 } },
      { id: "t_lab", varName: "Δt", canonicalExpr: "g * t0", units: "µs",
        inputDomain: { g: [2, 100], t0: [1, 5] }, toleranceRel: 1e-6 },
      { id: "turns", varName: "N", canonicalExpr: "sqrt(1 - 1 / g^2) * c * g * t0 * 1e-6 / (2 * PI * R)", units: "",
        inputDomain: { g: [2, 100], t0: [1, 5], R: [2, 20], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "turns_newton", varName: "N₀", canonicalExpr: "sqrt(1 - 1 / g^2) * c * t0 * 1e-6 / (2 * PI * R)", units: "",
        inputDomain: { g: [2, 100], t0: [1, 5], R: [2, 20], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "turns",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
