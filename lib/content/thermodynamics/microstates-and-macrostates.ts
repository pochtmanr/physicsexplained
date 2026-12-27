// Thermodynamics · microstates-and-macrostates — (FIG.13) structure only: guides, equations, problems.
// Wording lives in messages/<locale>/{scenes.json,equations,problems}.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "microstates-and-macrostates";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-eight-molecules`;
const P_MEDIUM = `${TOPIC}-medium-ten-thousand-tosses`;
const P_HARD = `${TOPIC}-hard-waiting-for-an-empty-half`;
const P_CHALLENGE = `${TOPIC}-challenge-two-small-solids`;
const P_EXAM = `${TOPIC}-exam-heat-that-flows-back`;

export const equations: readonly Equation[] = [
  {
    slug: "binomial-multiplicity",
    latex: "\\Omega(N,k) = \\binom{N}{k} = \\frac{N!}{k!\\,(N-k)!}",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [
      { key: "Omega", tex: "\\Omega", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      { key: "k", tex: "k", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["two-state-macrostate-probability", "boltzmann-entropy", "binomial-standard-deviation"],
    terms: ["multiplicity", "microstate", "macrostate"],
  },
  {
    slug: "two-state-macrostate-probability",
    latex: "P(N,k) = \\frac{1}{2^N}\\binom{N}{k}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "P", tex: "P", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      { key: "k", tex: "k", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["binomial-multiplicity", "binomial-standard-deviation", "relative-fluctuation-of-a-count"],
    terms: ["fundamental-postulate-of-statistical-mechanics", "macrostate", "multiplicity"],
  },
  {
    slug: "binomial-standard-deviation",
    latex: "\\sigma = \\sqrt{N/4} = \\frac{\\sqrt{N}}{2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "sigma", tex: "\\sigma", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [{ solvesFor: "N", tex: "N = 4\\sigma^2" }],
    relatedEquations: ["relative-fluctuation-of-a-count", "two-state-macrostate-probability"],
    terms: ["fluctuation", "macrostate", "multiplicity"],
  },
  {
    slug: "relative-fluctuation-of-a-count",
    latex: "\\frac{\\sigma}{\\langle k\\rangle} = \\frac{1}{\\sqrt{N}}",
    relatedTopicSlugs: [TOPIC, "fluctuations-and-dissipation"],
    kind: "derived",
    symbols: [
      { key: "ratio", tex: "\\frac{\\sigma}{\\langle k\\rangle}", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [{ solvesFor: "N", tex: "N = \\left(\\frac{\\langle k\\rangle}{\\sigma}\\right)^{2}" }],
    relatedEquations: ["binomial-standard-deviation", "relative-energy-fluctuation"],
    terms: ["fluctuation", "macrostate", "second-law-of-thermodynamics"],
  },
  {
    slug: "energy-quanta-multiplicity",
    latex: "\\Omega(N,q) = \\binom{q+N-1}{q} = \\frac{(q+N-1)!}{q!\\,(N-1)!}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "Omega", tex: "\\Omega", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      { key: "q", tex: "q", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["binomial-multiplicity", "boltzmann-entropy", "temperature-from-entropy"],
    terms: ["multiplicity", "microstate", "macrostate", "microcanonical-ensemble"],
  },
  {
    slug: "temperature-from-entropy",
    latex: "\\frac{1}{T} = \\frac{\\partial S}{\\partial U}",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula", "what-is-temperature"],
    kind: "definition",
    symbols: [
      { key: "T", tex: "T", unit: "K" },
      { key: "S", tex: "S", unit: "J/K" },
      { key: "U", tex: "U", unit: "J" },
    ],
    forms: [{ solvesFor: "T", tex: "T = \\left(\\frac{\\partial S}{\\partial U}\\right)^{-1}" }],
    relatedEquations: ["clausius-entropy-definition", "boltzmann-entropy", "energy-quanta-multiplicity"],
    terms: ["temperature", "entropy", "thermal-equilibrium", "internal-energy"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-second-law"],
    difficulty: "easy",
    equationSlugs: ["binomial-multiplicity", "two-state-macrostate-probability"],
    inputs: {
      N: { value: 8, units: "" },
      k: { value: 4, units: "" },
    },
    steps: [
      { id: "Omega_all", varName: "number of all microstates", canonicalExpr: "2^N", units: "",
        inputDomain: { N: [4, 12] }, toleranceRel: 1e-6 },
      { id: "Omega_even", varName: "ways to have 4 in each half", canonicalExpr: "combinations(N, k)", units: "",
        inputDomain: { N: [8, 8], k: [4, 4] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "P_even", varName: "P(4 and 4)", canonicalExpr: "combinations(N, k) / 2^N", units: "",
        inputDomain: { N: [8, 8], k: [4, 4] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "P_even",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["fluctuations-and-dissipation"],
    difficulty: "medium",
    equationSlugs: ["binomial-standard-deviation", "relative-fluctuation-of-a-count"],
    inputs: {
      N: { value: 10000, units: "" },
      k: { value: 5067, units: "" },
      r: { value: 0.001, units: "" },
    },
    steps: [
      { id: "sigma", varName: "σ", canonicalExpr: "sqrt(N) / 2", units: "",
        inputDomain: { N: [1000, 50000] }, toleranceRel: 1e-6 },
      { id: "z", varName: "distance from the mean, in units of σ", canonicalExpr: "(2 * k - N) / sqrt(N)", units: "",
        inputDomain: { N: [9000, 10000], k: [5100, 5400] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "N_new", varName: "N for a spread of 0.1 % of the mean", canonicalExpr: "1 / r^2", units: "",
        inputDomain: { r: [0.0005, 0.01] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "N_new",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-arrow-of-time"],
    difficulty: "hard",
    equationSlugs: ["two-state-macrostate-probability", "relative-fluctuation-of-a-count"],
    inputs: {
      N: { value: 60, units: "" },
      tau: { value: 1e-9, units: "s" },
      t_U: { value: 4.35e17, units: "s" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "t_wait", varName: "mean waiting time", canonicalExpr: "2^N * tau", units: "s",
        inputDomain: { N: [20, 60], tau: [1e-10, 1e-8] }, toleranceRel: 1e-6 },
      { id: "N_U", varName: "N for a wait of the age of the universe", canonicalExpr: "log(t_U / tau) / log(2)", units: "",
        inputDomain: { tau: [1e-10, 1e-8], t_U: [1e17, 9e17] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "N_U",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["boltzmanns-entropy-formula"],
    difficulty: "challenge",
    equationSlugs: ["energy-quanta-multiplicity", "binomial-multiplicity"],
    inputs: {
      N_A: { value: 3, units: "" },
      N_B: { value: 6, units: "" },
      q: { value: 6, units: "" },
      q_A: { value: 2, units: "" },
    },
    steps: [
      { id: "Omega_all", varName: "number of all microstates", canonicalExpr: "combinations(q + N_A + N_B - 1, q)", units: "",
        inputDomain: { N_A: [3, 3], N_B: [6, 6], q: [6, 6] }, toleranceRel: 1e-6 },
      { id: "Omega_hot", varName: "ways with all quanta in A", canonicalExpr: "combinations(q + N_A - 1, q)", units: "",
        inputDomain: { N_A: [3, 3], q: [6, 6] }, toleranceRel: 1e-6 },
      { id: "Omega_2", varName: "ways with 2 quanta in A", canonicalExpr: "combinations(q_A + N_A - 1, q_A) * combinations(q - q_A + N_B - 1, q - q_A)", units: "",
        inputDomain: { N_A: [3, 3], N_B: [6, 6], q: [6, 6], q_A: [2, 2] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "ratio", varName: "ratio of the two chances", canonicalExpr: "combinations(q_A + N_A - 1, q_A) * combinations(q - q_A + N_B - 1, q - q_A) / combinations(q + N_A - 1, q)", units: "",
        inputDomain: { N_A: [3, 3], N_B: [6, 6], q: [6, 6], q_A: [2, 2] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-second-law", "boltzmanns-entropy-formula"],
    difficulty: "exam",
    equationSlugs: ["temperature-from-entropy", "boltzmann-entropy"],
    inputs: {
      Q: { value: 1e-18, units: "J" },
      T_h: { value: 310, units: "K" },
      T_c: { value: 300, units: "K" },
      k_B: { value: 1.381e-23, units: "J/K" },
    },
    steps: [
      { id: "DS_c", varName: "ΔS of the cold body, divided by k_B", canonicalExpr: "Q / (k_B * T_c)", units: "",
        inputDomain: { Q: [5e-19, 3e-18], k_B: [1.37e-23, 1.39e-23], T_c: [280, 305] }, toleranceRel: 1e-6 },
      { id: "DS_h", varName: "ΔS of the warm body, divided by k_B", canonicalExpr: "-Q / (k_B * T_h)", units: "",
        inputDomain: { Q: [5e-19, 3e-18], k_B: [1.37e-23, 1.39e-23], T_h: [306, 330] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "ratio", varName: "factor for the number of microstates", canonicalExpr: "exp(Q / k_B * (1 / T_c - 1 / T_h))", units: "",
        inputDomain: { Q: [5e-19, 3e-18], k_B: [1.37e-23, 1.39e-23], T_c: [280, 305], T_h: [306, 330] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  CoinMultiplicityScene: {
    namespace: "coinMultiplicity",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "throws", color: "var(--color-cyan)" },
      { key: "last", color: "var(--color-magenta)" },
      { key: "ways" },
      { key: "spread" },
      { key: "expected", color: "var(--color-amber)" },
      { key: "relative", color: "var(--color-amber)" },
    ],
    controls: [{ key: "coins" }, { key: "view" }, { key: "run" }],
    formulas: [
      { key: "ways", tex: "\\Omega(N,k) = \\dfrac{N!}{k!\\,(N-k)!}" },
      { key: "spread", tex: "\\sigma = \\dfrac{\\sqrt N}{2}, \\qquad \\dfrac{\\sigma}{N/2} = \\dfrac{1}{\\sqrt N}" },
    ],
    trySteps: 4,
    terms: ["microstate", "macrostate", "multiplicity", "fluctuation"],
    physicists: ["ludwig-boltzmann"],
    equations: ["binomial-multiplicity", "binomial-standard-deviation", "relative-fluctuation-of-a-count"],
    problems: [P_MEDIUM],
  },
  TwoBoxGasScene: {
    namespace: "twoBoxGas",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "now" },
      { key: "counts", color: "var(--color-cyan)" },
      { key: "spread", color: "var(--color-amber)" },
      { key: "all" },
    ],
    controls: [{ key: "molecules" }, { key: "run" }],
    formulas: [
      { key: "chance", tex: "P(N,k) = \\dfrac{1}{2^N}\\dbinom{N}{k}" },
      { key: "swing", tex: "\\dfrac{\\sigma}{N} = \\dfrac{1}{2\\sqrt N}" },
    ],
    trySteps: 4,
    terms: ["fluctuation", "macrostate", "fundamental-postulate-of-statistical-mechanics", "thermal-equilibrium"],
    physicists: ["ludwig-boltzmann"],
    equations: ["two-state-macrostate-probability", "relative-fluctuation-of-a-count"],
    problems: [P_EASY, P_HARD],
  },
  EnergySharingScene: {
    namespace: "energySharing",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "split" },
      { key: "tA", color: "var(--color-red)" },
      { key: "tB", color: "var(--color-cyan)" },
      { key: "waysA", color: "var(--color-red)" },
      { key: "waysB", color: "var(--color-cyan)" },
      { key: "both", color: "var(--color-amber)" },
      { key: "peak", color: "var(--color-mint)" },
      { key: "flow" },
    ],
    controls: [{ key: "start" }, { key: "sizes" }, { key: "quanta" }, { key: "run" }],
    formulas: [
      { key: "ways", tex: "\\Omega(N,q) = \\dfrac{(q+N-1)!}{q!\\,(N-1)!}" },
      { key: "slope", tex: "\\dfrac{1}{T} = \\dfrac{\\partial S}{\\partial U}" },
    ],
    trySteps: 4,
    terms: ["multiplicity", "thermal-equilibrium", "temperature", "microcanonical-ensemble"],
    physicists: ["ludwig-boltzmann", "albert-einstein"],
    equations: ["energy-quanta-multiplicity", "temperature-from-entropy", "boltzmann-entropy"],
    problems: [P_CHALLENGE, P_EXAM],
  },
};
