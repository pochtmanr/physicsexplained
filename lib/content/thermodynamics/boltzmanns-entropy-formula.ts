// Thermodynamics · boltzmanns-entropy-formula — (FIG.14) structure only: guides, equations, problems.
// Wording lives in messages/<locale>/{scenes.json,equations,problems}.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { H, K_B } from "./constants";

const TOPIC = "boltzmanns-entropy-formula";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-a-hundred-tiny-magnets`;
const P_MEDIUM = `${TOPIC}-medium-one-joule-per-kelvin`;
const P_HARD = `${TOPIC}-hard-helium-meets-argon`;
const P_CHALLENGE = `${TOPIC}-challenge-what-the-swaps-leave-over`;
const P_EXAM = `${TOPIC}-exam-the-entropy-of-helium`;

export const equations: readonly Equation[] = [
  {
    slug: "boltzmann-entropy",
    latex: "S = k_B \\ln \\Omega",
    relatedTopicSlugs: [TOPIC, "microstates-and-macrostates", "the-arrow-of-time", "the-third-law"],
    kind: "law",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
      { key: "Omega", tex: "\\Omega", unit: "1" },
    ],
    forms: [{ solvesFor: "Omega", tex: "\\Omega = e^{S/k_B}" }],
    relatedEquations: ["binomial-multiplicity", "entropy-additivity", "sackur-tetrode-equation", "clausius-entropy-definition"],
    terms: ["boltzmann-entropy-formula", "entropy", "multiplicity", "boltzmann-constant"],
  },
  {
    slug: "entropy-additivity",
    latex: "S = k_B\\ln(\\Omega_1\\Omega_2) = S_1 + S_2",
    relatedTopicSlugs: [TOPIC, "microstates-and-macrostates"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
      { key: "Omega_1", tex: "\\Omega_1", unit: "1" },
      { key: "Omega_2", tex: "\\Omega_2", unit: "1" },
      { key: "S_1", tex: "S_1", unit: "J/K" },
      { key: "S_2", tex: "S_2", unit: "J/K" },
    ],
    forms: [
      { solvesFor: "S_1", tex: "S_1 = S - S_2" },
      { solvesFor: "Omega_1", tex: "\\Omega_1 = \\frac{e^{S/k_B}}{\\Omega_2}" },
    ],
    relatedEquations: ["boltzmann-entropy", "identical-molecules-multiplicity"],
    terms: ["extensive-quantity", "entropy", "multiplicity", "boltzmann-entropy-formula"],
  },
  {
    slug: "identical-molecules-multiplicity",
    latex: "\\Omega = \\frac{M^N}{N!}",
    relatedTopicSlugs: [TOPIC, "the-partition-function"],
    kind: "approximation",
    symbols: [
      { key: "Omega", tex: "\\Omega", unit: "1" },
      { key: "M", tex: "M", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [{ solvesFor: "M", tex: "M = (\\Omega\\, N!)^{1/N}" }],
    relatedEquations: ["boltzmann-entropy", "entropy-of-mixing", "sackur-tetrode-equation", "binomial-multiplicity"],
    terms: ["gibbs-paradox", "multiplicity", "entropy-of-mixing"],
  },
  {
    slug: "sackur-tetrode-equation",
    latex:
      "S = N k_B\\left[\\ln\\!\\left(\\frac{V}{N}\\left(\\frac{4\\pi m U}{3 N h^2}\\right)^{3/2}\\right) + \\frac{5}{2}\\right]",
    relatedTopicSlugs: [TOPIC, "the-partition-function"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "V", tex: "V", unit: "m³" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "U", tex: "U", unit: "J" },
      H,
    ],
    forms: [
      {
        solvesFor: "V",
        tex: "V = N\\left(\\frac{3 N h^2}{4\\pi m U}\\right)^{3/2} e^{S/(N k_B) - 5/2}",
      },
      {
        solvesFor: "U",
        tex: "U = \\frac{3 N h^2}{4\\pi m}\\left(\\frac{N}{V}\\right)^{2/3} e^{\\frac{2S}{3 N k_B} - \\frac{5}{3}}",
      },
    ],
    relatedEquations: ["boltzmann-entropy", "sackur-tetrode-thermal-wavelength", "ideal-gas-law-molecular"],
    terms: ["entropy", "boltzmann-entropy-formula", "phase-space"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["microstates-and-macrostates"],
    difficulty: "easy",
    equationSlugs: ["boltzmann-entropy", "entropy-additivity"],
    inputs: {
      N: { value: 100, units: "" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "ln", varName: "ln Ω", canonicalExpr: "N * log(2)", units: "",
        inputDomain: { N: [50, 200] }, toleranceRel: 1e-6 },
      { id: "S", varName: "S", canonicalExpr: "N * log(2) * k / 10", units: "10⁻²² J/K",
        inputDomain: { N: [50, 200], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
    ],
    finalAnswerStepId: "S",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality"],
    difficulty: "medium",
    equationSlugs: ["boltzmann-entropy", "entropy-change-isothermal-ideal-gas"],
    inputs: {
      DS: { value: 1, units: "J/K" },
      n: { value: 1, units: "mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "r", varName: "V₂/V₁", canonicalExpr: "exp(DS / (n * R))", units: "",
        inputDomain: { DS: [0.5, 3], n: [0.5, 2], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "p", varName: "power of ten", canonicalExpr: "10 * DS / (k * log(10))", units: "10²²",
        inputDomain: { DS: [0.5, 3], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "p",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality"],
    difficulty: "hard",
    equationSlugs: ["entropy-of-mixing", "identical-molecules-multiplicity", "entropy-additivity"],
    inputs: {
      n_1: { value: 0.5, units: "mol" },
      n_2: { value: 1.5, units: "mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      { id: "DS_he", varName: "ΔS of helium", canonicalExpr: "n_1 * R * log((n_1 + n_2) / n_1)", units: "J/K",
        inputDomain: { n_1: [0.2, 1], n_2: [1, 2], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "DS_ar", varName: "ΔS of argon", canonicalExpr: "n_2 * R * log((n_1 + n_2) / n_2)", units: "J/K",
        inputDomain: { n_1: [0.2, 1], n_2: [1, 2], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "DS", varName: "ΔS in total", canonicalExpr: "R * (n_1 * log((n_1 + n_2) / n_1) + n_2 * log((n_1 + n_2) / n_2))", units: "J/K",
        inputDomain: { n_1: [0.2, 1], n_2: [1, 2], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
    ],
    finalAnswerStepId: "DS",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["microstates-and-macrostates"],
    difficulty: "challenge",
    equationSlugs: ["identical-molecules-multiplicity", "boltzmann-entropy", "binomial-multiplicity"],
    inputs: {
      N: { value: 1000000, units: "" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
    },
    steps: [
      { id: "L", varName: "ln, numbered molecules", canonicalExpr: "2 * N * log(2) / 10^6", units: "10⁶",
        inputDomain: { N: [500000, 2000000] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "l", varName: "ln of the remainder", canonicalExpr: "log(pi * N) / 2", units: "",
        inputDomain: { N: [500000, 2000000] }, toleranceRel: 1e-6 },
      { id: "S", varName: "S of the remainder", canonicalExpr: "k * log(pi * N) / 20", units: "10⁻²² J/K",
        inputDomain: { N: [500000, 2000000], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "S",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-partition-function"],
    difficulty: "exam",
    equationSlugs: ["sackur-tetrode-equation", "ideal-gas-law-molecular"],
    inputs: {
      m: { value: 6.646, units: "10⁻²⁷ kg" },
      T: { value: 300, units: "K" },
      P: { value: 100, units: "kPa" },
      h: { value: 6.626, units: "10⁻³⁴ J·s" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      { id: "lam", varName: "λ", canonicalExpr: "1000 * h / sqrt(2 * pi * m * k * T)", units: "pm",
        inputDomain: { m: [5, 60], T: [200, 500], h: [6, 7], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "v", varName: "v", canonicalExpr: "10 * k * T / P", units: "nm³",
        inputDomain: { T: [200, 500], P: [80, 120], k: [1.3, 1.5] }, toleranceRel: 1e-6 },
      { id: "S", varName: "S per mole", canonicalExpr: "R * (log(10 * k * T / P * (2 * pi * m * k * T)^(3/2) / h^3) + 5/2)", units: "J/(mol·K)",
        inputDomain: { m: [5, 60], T: [200, 500], P: [80, 120], h: [6, 7], k: [1.3, 1.5], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
    ],
    finalAnswerStepId: "S",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  MultiplyAddScene: {
    namespace: "multiplyAdd",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "omegaA", color: "var(--color-cyan)" },
      { key: "omegaB", color: "var(--color-amber)" },
      { key: "omega", color: "var(--color-mint)" },
      { key: "sum" },
      { key: "joined", color: "var(--color-mint)" },
      { key: "entropy" },
    ],
    controls: [{ key: "coinsA" }, { key: "coinsB" }, { key: "pair" }],
    formulas: [
      { key: "product", tex: "\\Omega = \\Omega_A\\,\\Omega_B" },
      { key: "sum", tex: "k_B\\ln\\Omega = k_B\\ln\\Omega_A + k_B\\ln\\Omega_B" },
    ],
    trySteps: 4,
    terms: ["multiplicity", "extensive-quantity", "boltzmann-entropy-formula", "boltzmann-constant"],
    physicists: ["ludwig-boltzmann", "max-planck"],
    equations: ["entropy-additivity", "boltzmann-entropy"],
    problems: [P_EASY],
  },
  MultiplicityToEntropyScene: {
    namespace: "multiplicityToEntropy",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "room", color: "var(--color-amber)" },
      { key: "swaps", color: "var(--color-blue)" },
      { key: "change", color: "var(--color-mint)" },
      { key: "growth" },
      { key: "even" },
    ],
    controls: [{ key: "wall" }, { key: "gases" }, { key: "amount" }],
    formulas: [
      { key: "mixing", tex: "\\Delta S = 2Nk_B\\ln 2" },
      { key: "swaps", tex: "\\Omega = \\dfrac{M^N}{N!}" },
    ],
    trySteps: 4,
    terms: ["gibbs-paradox", "entropy-of-mixing", "multiplicity", "entropy"],
    physicists: ["josiah-willard-gibbs", "ludwig-boltzmann"],
    equations: ["identical-molecules-multiplicity", "entropy-of-mixing", "boltzmann-entropy"],
    problems: [P_HARD, P_CHALLENGE],
  },
};
