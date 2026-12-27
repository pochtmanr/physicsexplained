// Thermodynamics § 15 · the-arrow-of-time — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/the-arrow-of-time/<id>.json. Standards: docs/thermodynamics/charter.md.
// FIG.15c is DraggedBeadScene, whose guide is in ../figure-guides.ts. Landauer's bound is `landauer-limit`
// (free-energies-and-maxwells-demon.ts), Newton's law `newtons-second-law`, S = k ln Ω `boltzmann-entropy`.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "the-arrow-of-time";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-twelve-molecules-in-one-half`;
const P_MEDIUM = `${TOPIC}-medium-the-heat-that-could-turn-back`;
const P_HARD = `${TOPIC}-hard-waiting-for-forty-molecules`;
const P_CHALLENGE = `${TOPIC}-challenge-a-number-too-long-to-print`;
const P_EXAM = `${TOPIC}-exam-the-bead-that-ran-ahead`;

const EQ = {
  odds: "reverse-process-odds",
  dip: "entropy-dip-probability",
  recurrence: "poincare-recurrence-time",
  fluctuation: "fluctuation-theorem",
} as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  ReversibleMoviesScene: {
    namespace: "reversibleMovies",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "few", color: "var(--color-amber)" },
      { key: "crowd", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "scrub" }, { key: "direction" }, { key: "count" }],
    formulas: [{ key: "odds", tex: "\\dfrac{\\Omega_{\\text{end}}}{\\Omega_{\\text{start}}} = e^{\\Delta S/k_B}" }],
    trySteps: 4,
    terms: ["arrow-of-time", "irreversible-process", "macrostate", "multiplicity"],
    physicists: ["arthur-eddington"],
    equations: [EQ.odds, "newtons-second-law", "boltzmann-entropy"],
    problems: [P_EASY],
  },
  LoschmidtReversalScene: {
    namespace: "loschmidtReversal",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "entropy", color: "var(--color-cyan)" },
      { key: "home", color: "var(--color-mint)" },
    ],
    controls: [{ key: "scrub" }, { key: "turn", color: "var(--color-amber)" }, { key: "error" }],
    formulas: [{ key: "entropy", tex: "S = -k\\sum_i p_i \\ln p_i" }],
    trySteps: 4,
    terms: ["entropy", "loschmidt-paradox", "h-theorem", "second-law-of-thermodynamics"],
    physicists: ["josef-loschmidt", "ludwig-boltzmann"],
    equations: [EQ.odds, "entropy-never-decreases"],
    problems: [],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: EQ.odds,
    latex: "\\frac{P(A \\to B)}{P(B \\to A)} = \\frac{\\Omega_B}{\\Omega_A} = e^{(S_B - S_A)/k_B}",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [
      { key: "P_AB", tex: "P(A \\to B)", unit: "1" },
      { key: "P_BA", tex: "P(B \\to A)", unit: "1" },
      { key: "Omega_A", tex: "\\Omega_A", unit: "1" },
      { key: "Omega_B", tex: "\\Omega_B", unit: "1" },
      { key: "S_A", tex: "S_A", unit: "J/K" },
      { key: "S_B", tex: "S_B", unit: "J/K" },
      K_B,
    ],
    forms: [
      { solvesFor: "S_B", tex: "S_B - S_A = k_B\\ln\\frac{P(A \\to B)}{P(B \\to A)}" },
    ],
    relatedEquations: ["boltzmann-entropy", EQ.dip, EQ.fluctuation, "entropy-never-decreases", "newtons-second-law"],
    terms: ["arrow-of-time", "loschmidt-paradox", "macrostate", "microstate", "second-law-of-thermodynamics"],
  },
  {
    slug: EQ.dip,
    latex: "P \\approx e^{-(S_{\\text{max}} - S)/k_B}",
    relatedTopicSlugs: [TOPIC, "microstates-and-macrostates"],
    kind: "approximation",
    symbols: [
      { key: "P", tex: "P", unit: "1" },
      { key: "S_max", tex: "S_{\\text{max}}", unit: "J/K" },
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
    ],
    forms: [{ solvesFor: "S", tex: "S = S_{\\text{max}} + k_B\\ln P" }],
    relatedEquations: ["boltzmann-entropy", "two-state-macrostate-probability", EQ.odds, EQ.recurrence],
    terms: ["fluctuation", "fundamental-postulate-of-statistical-mechanics", "entropy", "past-hypothesis"],
  },
  {
    // An order-of-magnitude estimate, on the page and in the strings.
    slug: EQ.recurrence,
    latex: "t_{\\text{rec}} \\sim \\tau_0\\,e^{S/k_B} = \\tau_0\\,\\Omega",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "t_rec", tex: "t_{\\text{rec}}", unit: "s" },
      { key: "tau0", tex: "\\tau_0", unit: "s" },
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
      { key: "Omega", tex: "\\Omega", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["boltzmann-entropy", "entropy-never-decreases", EQ.dip],
    terms: ["poincare-recurrence", "arrow-of-time", "multiplicity", "loschmidt-paradox"],
  },
  {
    slug: EQ.fluctuation,
    latex: "\\frac{P(+S)}{P(-S)} = e^{S/k_B}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "P_plus", tex: "P(+S)", unit: "K/J" },
      { key: "P_minus", tex: "P(-S)", unit: "K/J" },
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
    ],
    forms: [{ solvesFor: "S", tex: "S = k_B\\ln\\frac{P(+S)}{P(-S)}" }],
    relatedEquations: [EQ.odds, "entropy-never-decreases", "landauer-limit"],
    terms: ["fluctuation", "arrow-of-time", "second-law-of-thermodynamics", "brownian-motion"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
    answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["microstates-and-macrostates"],
    difficulty: "easy",
    equationSlugs: [EQ.dip, "boltzmann-entropy"],
    inputs: { N: { value: 12, units: "" } },
    steps: [
      CHOICE("d"),
      { id: "s", varName: "ΔS/k_B", canonicalExpr: "N * log(2)", units: "",
        inputDomain: { N: [2, 30] }, toleranceRel: 1e-6 },
      { id: "P", varName: "P", canonicalExpr: "2^(-N)", units: "",
        inputDomain: { N: [2, 12] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "P",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    // Energies in zeptojoules (10⁻²¹ J), so that the answers are ordinary numbers.
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality"],
    difficulty: "medium",
    equationSlugs: ["entropy-of-heat-flow", EQ.odds],
    inputs: {
      Q: { value: 100, units: "zJ" },
      Th: { value: 310, units: "K" },
      Tc: { value: 290, units: "K" },
      k: { value: 0.01380649, units: "zJ/K" },
    },
    steps: [
      CHOICE("a"),
      { id: "dS", varName: "ΔS", canonicalExpr: "Q / Tc - Q / Th", units: "zJ/K",
        inputDomain: { Q: [50, 500], Tc: [250, 290], Th: [300, 350] }, toleranceRel: 1e-6 },
      { id: "s", varName: "ΔS/k_B", canonicalExpr: "(Q / Tc - Q / Th) / k", units: "",
        inputDomain: { Q: [50, 500], Tc: [250, 290], Th: [300, 350], k: [0.01, 0.02] }, toleranceRel: 1e-6 },
      { id: "odds", varName: "odds", canonicalExpr: "exp((Q / Tc - Q / Th) / k)", units: "",
        inputDomain: { Q: [50, 200], Tc: [270, 290], Th: [300, 320], k: [0.01, 0.02] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "odds",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-maxwell-boltzmann-distribution"],
    difficulty: "hard",
    equationSlugs: [EQ.recurrence, EQ.dip],
    inputs: {
      N: { value: 40, units: "" },
      L: { value: 0.1, units: "m" },
      v: { value: 476, units: "m/s" },
      Y: { value: 31557600, units: "s/yr" },
    },
    steps: [
      CHOICE("b"),
      { id: "tau", varName: "τ", canonicalExpr: "1000 * L / v", units: "ms",
        inputDomain: { L: [0.05, 0.5], v: [300, 600] }, toleranceRel: 1e-6 },
      { id: "t", varName: "t", canonicalExpr: "2^N * L / v", units: "s",
        inputDomain: { N: [10, 40], L: [0.05, 0.5], v: [300, 600] }, toleranceRel: 1e-6 },
      { id: "years", varName: "t", canonicalExpr: "2^N * L / (v * Y)", units: "years",
        inputDomain: { N: [30, 50], L: [0.05, 0.5], v: [300, 600], Y: [30000000, 32000000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "years",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality", "boltzmanns-entropy-formula"],
    difficulty: "challenge",
    equationSlugs: ["entropy-change-isothermal-ideal-gas", EQ.odds],
    inputs: {
      R: { value: 8.314462618, units: "J/(mol·K)" },
      k: { value: 1.380649e-23, units: "J/K" },
      d: { value: 5000, units: "" },
      h: { value: 1e-4, units: "m" },
      ly: { value: 9.461e15, units: "m" },
    },
    steps: [
      CHOICE("c"),
      { id: "dS", varName: "ΔS", canonicalExpr: "R * log(2)", units: "J/K",
        inputDomain: { R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "digits", varName: "D", canonicalExpr: "R * log(2) / (k * log(10))", units: "",
        inputDomain: { R: [8, 8.6], k: [1.2e-23, 1.5e-23] }, toleranceRel: 1e-6 },
      { id: "height", varName: "H", canonicalExpr: "R * log(2) / (k * log(10)) * h / (d * ly)", units: "ly",
        inputDomain: { R: [8, 8.6], k: [1.2e-23, 1.5e-23], h: [5e-5, 2e-4], d: [2000, 6000], ly: [9.4e15, 9.5e15] },
        toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "height",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["brownian-motion"],
    difficulty: "exam",
    equationSlugs: [EQ.fluctuation],
    inputs: {
      W: { value: 10, units: "zJ" },
      T: { value: 303, units: "K" },
      k: { value: 0.01380649, units: "zJ/K" },
    },
    steps: [
      CHOICE("b"),
      { id: "s", varName: "S/k_B", canonicalExpr: "-W / (k * T)", units: "",
        inputDomain: { W: [2, 30], T: [280, 320], k: [0.01, 0.02] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "r", canonicalExpr: "exp(-W / (k * T))", units: "",
        inputDomain: { W: [2, 20], T: [280, 320], k: [0.01, 0.02] }, toleranceRel: 1e-6 },
      { id: "p", varName: "p", canonicalExpr: "1 / (1 + exp(W / (k * T)))", units: "",
        inputDomain: { W: [2, 20], T: [280, 320], k: [0.01, 0.02] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "p",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
