// Thermodynamics · FIG.27 the-ising-model — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, messages/<locale>/scenes.json
// and messages/<locale>/problems/thermodynamics/the-ising-model/<id>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "the-ising-model";
const P_EASY = `${TOPIC}-easy-a-coupling-and-its-temperature`;
const P_MEDIUM = `${TOPIC}-medium-one-flip-by-hand`;
const P_HARD = `${TOPIC}-hard-how-much-order-is-left`;
const P_CHALLENGE = `${TOPIC}-challenge-domains-in-a-chain`;
const P_EXAM = `${TOPIC}-exam-counting-small-walls`;
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

export const equations: readonly Equation[] = [
  {
    slug: "ising-hamiltonian",
    latex: "H = -J \\sum_{\\langle ij \\rangle} \\sigma_i \\sigma_j - h \\sum_i \\sigma_i",
    relatedTopicSlugs: [TOPIC, "critical-phenomena-and-universality"],
    kind: "definition",
    symbols: [
      { key: "H", tex: "H", unit: "J" },
      { key: "J", tex: "J", unit: "J" },
      { key: "sigma", tex: "\\sigma_i", unit: "1" },
      { key: "h", tex: "h", unit: "J" },
    ],
    forms: [],
    relatedEquations: ["onsager-critical-temperature", "ising-chain-domain-wall-free-energy", "glauber-flip-probability", "partition-function-sum"],
    terms: ["ising-model", "hamiltonian", "spin", "ferromagnetism"],
  },
  {
    slug: "ising-chain-domain-wall-free-energy",
    latex: "\\Delta F = 2J - k_B T \\ln N",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "DF", tex: "\\Delta F", unit: "J" },
      { key: "J", tex: "J", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2J - \\Delta F}{k_B \\ln N}" },
      { solvesFor: "N", tex: "N = e^{(2J - \\Delta F)/(k_B T)}" },
      { solvesFor: "J", tex: "J = \\frac{\\Delta F + k_B T \\ln N}{2}" },
    ],
    relatedEquations: ["ising-chain-correlation-length", "peierls-wall-free-energy", "ising-hamiltonian", "helmholtz-free-energy", "boltzmann-entropy"],
    terms: ["ising-model", "helmholtz-free-energy", "magnetic-domain", "phase-transition"],
  },
  {
    slug: "ising-chain-correlation-length",
    latex: "\\xi = -\\frac{1}{\\ln \\tanh(J/k_B T)}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "xi", tex: "\\xi", unit: "1" },
      { key: "J", tex: "J", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{J}{k_B\\,\\operatorname{artanh}\\!\\left(e^{-1/\\xi}\\right)}" },
      { solvesFor: "J", tex: "J = k_B T\\,\\operatorname{artanh}\\!\\left(e^{-1/\\xi}\\right)" },
    ],
    relatedEquations: ["ising-chain-domain-wall-free-energy", "ising-hamiltonian", "critical-power-laws"],
    terms: ["correlation-length", "ising-model", "magnetic-domain"],
  },
  {
    slug: "peierls-wall-free-energy",
    latex: "\\Delta F = \\ell\\,(2J - k_B T \\ln \\mu)",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "DF", tex: "\\Delta F", unit: "J" },
      { key: "ell", tex: "\\ell", unit: "1" },
      { key: "J", tex: "J", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "mu", tex: "\\mu", unit: "1" },
    ],
    forms: [
      { solvesFor: "ell", tex: "\\ell = \\frac{\\Delta F}{2J - k_B T \\ln \\mu}" },
      { solvesFor: "T", tex: "T = \\frac{2J - \\Delta F/\\ell}{k_B \\ln \\mu}" },
      { solvesFor: "J", tex: "J = \\tfrac{1}{2}\\left(\\frac{\\Delta F}{\\ell} + k_B T \\ln \\mu\\right)" },
    ],
    relatedEquations: ["ising-chain-domain-wall-free-energy", "onsager-critical-temperature", "helmholtz-free-energy"],
    terms: ["ising-model", "magnetic-domain", "helmholtz-free-energy", "phase-transition"],
  },
  {
    slug: "kramers-wannier-self-duality",
    latex: "\\tanh\\!\\left(\\frac{J}{k_B T_c}\\right) = e^{-2J/k_B T_c}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "J", tex: "J", unit: "J" },
      K_B,
      { key: "T_c", tex: "T_c", unit: "K" },
    ],
    forms: [{ solvesFor: "T_c", tex: "T_c = \\frac{2J}{k_B \\ln(1 + \\sqrt{2})}" }],
    relatedEquations: ["onsager-critical-temperature", "ising-hamiltonian", "partition-function-sum"],
    terms: ["ising-model", "critical-temperature", "partition-function"],
  },
  {
    slug: "onsager-critical-temperature",
    latex: "k_B T_c = \\frac{2J}{\\ln(1 + \\sqrt{2})} \\approx 2.269\\,J",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      K_B,
      { key: "T_c", tex: "T_c", unit: "K" },
      { key: "J", tex: "J", unit: "J" },
    ],
    forms: [{ solvesFor: "J", tex: "J = \\tfrac{1}{2}\\,k_B T_c \\ln(1 + \\sqrt{2})" }],
    relatedEquations: ["kramers-wannier-self-duality", "onsager-spontaneous-magnetisation", "ising-hamiltonian", "reduced-temperature"],
    terms: ["ising-model", "critical-temperature", "curie-temperature", "phase-transition"],
  },
  {
    slug: "onsager-spontaneous-magnetisation",
    latex: "m = \\left[1 - \\sinh^{-4}\\!\\left(\\frac{2J}{k_B T}\\right)\\right]^{1/8}",
    relatedTopicSlugs: [TOPIC, "critical-phenomena-and-universality"],
    kind: "derived",
    symbols: [
      { key: "m", tex: "m", unit: "1" },
      { key: "J", tex: "J", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{2J}{k_B\\,\\operatorname{arsinh}\\!\\left[(1 - m^8)^{-1/4}\\right]}" },
      { solvesFor: "J", tex: "J = \\tfrac{1}{2}\\,k_B T\\,\\operatorname{arsinh}\\!\\left[(1 - m^8)^{-1/4}\\right]" },
    ],
    relatedEquations: ["onsager-critical-temperature", "critical-power-laws", "landau-order-parameter"],
    terms: ["ising-model", "order-parameter", "critical-exponent", "magnetization"],
  },
  {
    slug: "glauber-flip-probability",
    latex: "P_{\\text{flip}} = \\frac{1}{1 + e^{\\Delta E / k_B T}}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "P_flip", tex: "P_{\\text{flip}}", unit: "1" },
      { key: "DE", tex: "\\Delta E", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "DE", tex: "\\Delta E = k_B T \\ln\\!\\left(\\frac{1}{P_{\\text{flip}}} - 1\\right)" },
      { solvesFor: "T", tex: "T = \\frac{\\Delta E}{k_B \\ln\\!\\left(1/P_{\\text{flip}} - 1\\right)}" },
    ],
    relatedEquations: ["metropolis-acceptance-probability", "boltzmann-distribution", "ising-hamiltonian"],
    terms: ["monte-carlo-method", "ising-model", "boltzmann-factor", "boltzmann-distribution"],
  },
  {
    slug: "metropolis-acceptance-probability",
    latex: "P = \\min\\!\\left(1,\\; e^{-\\Delta E / k_B T}\\right)",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "P", tex: "P", unit: "1" },
      { key: "DE", tex: "\\Delta E", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["glauber-flip-probability", "boltzmann-distribution", "ising-hamiltonian"],
    terms: ["monte-carlo-method", "ising-model", "boltzmann-factor"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6, answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["onsager-critical-temperature", "ising-hamiltonian"],
    inputs: {
      J: { value: 2.5, units: "meV" },
      k: { value: 0.08617, units: "meV/K" },
    },
    steps: [
      { id: "Tc", varName: "T_c", canonicalExpr: "2 * J / (k * log(1 + sqrt(2)))", units: "K",
        inputDomain: { J: [1, 5], k: [0.08, 0.09] }, toleranceRel: 1e-6 },
      { id: "dE", varName: "ΔE", canonicalExpr: "8 * J", units: "meV",
        inputDomain: { J: [1, 5] }, toleranceRel: 1e-6 },
      CHOICE("b"),
    ],
    finalAnswerStepId: "Tc",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-partition-function"],
    difficulty: "medium",
    equationSlugs: ["glauber-flip-probability", "ising-hamiltonian"],
    inputs: {
      a: { value: 3, units: "" },
      d: { value: 1, units: "" },
      T: { value: 2, units: "J/k_B" },
    },
    steps: [
      { id: "dE", varName: "ΔE", canonicalExpr: "2 * (a - d)", units: "J (coupling)",
        inputDomain: { a: [2.5, 4], d: [0.1, 2] }, toleranceRel: 1e-6 },
      { id: "P", varName: "P", canonicalExpr: "1 / (1 + exp(2 * (a - d) / T))", units: "",
        inputDomain: { a: [2.5, 4], d: [0.1, 2], T: [1, 4] }, toleranceRel: 1e-6 },
      { id: "back", varName: "P_back/P", canonicalExpr: "exp(2 * (a - d) / T)", units: "",
        inputDomain: { a: [2.5, 4], d: [0.1, 2], T: [1, 4] }, toleranceRel: 1e-6 },
      CHOICE("c"),
    ],
    finalAnswerStepId: "P",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["critical-phenomena-and-universality"],
    difficulty: "hard",
    equationSlugs: ["onsager-spontaneous-magnetisation", "onsager-critical-temperature"],
    inputs: {
      T: { value: 2, units: "J/k_B" },
      m0: { value: 0.5, units: "" },
    },
    steps: [
      { id: "m", varName: "m", canonicalExpr: "(1 - sinh(2 / T)^(-4))^(1/8)", units: "",
        inputDomain: { T: [1.2, 2.2] }, toleranceRel: 1e-6 },
      { id: "up", varName: "up", canonicalExpr: "50 * (1 + (1 - sinh(2 / T)^(-4))^(1/8))", units: "%",
        inputDomain: { T: [1.2, 2.2] }, toleranceRel: 1e-6 },
      { id: "Th", varName: "T_½", canonicalExpr: "2 / asinh((1 - m0^8)^(-1/4))", units: "J/k_B",
        inputDomain: { m0: [0.3, 0.95] }, toleranceRel: 1e-6 },
      CHOICE("d"),
    ],
    finalAnswerStepId: "m",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["free-energies-and-maxwells-demon"],
    difficulty: "challenge",
    equationSlugs: ["ising-chain-domain-wall-free-energy", "ising-chain-correlation-length"],
    inputs: {
      J: { value: 4, units: "meV" },
      T: { value: 20, units: "K" },
      k: { value: 0.08617, units: "meV/K" },
      r: { value: 100, units: "" },
    },
    steps: [
      { id: "p_formula", varName: "p", canonicalExpr: "1 / (1 + exp(2 * J / (k * T)))", units: "",
        inputDomain: { J: [1, 5], k: [0.08, 0.09], T: [15, 60] }, toleranceRel: 1e-6,
        answer: { kind: "formula" } },
      { id: "L", varName: "L", canonicalExpr: "1 + exp(2 * J / (k * T))", units: "",
        inputDomain: { J: [1, 5], k: [0.08, 0.09], T: [15, 60] }, toleranceRel: 1e-6 },
      { id: "xi", varName: "ξ", canonicalExpr: "-1 / log(tanh(J / (k * T)))", units: "",
        inputDomain: { J: [1, 5], k: [0.08, 0.09], T: [15, 60] }, toleranceRel: 1e-6 },
      { id: "g", varName: "⟨σ_0σ_r⟩", canonicalExpr: "tanh(J / (k * T))^r", units: "",
        inputDomain: { J: [3, 5], k: [0.08, 0.09], T: [15, 25], r: [20, 120] }, toleranceRel: 1e-6 },
      CHOICE("a"),
    ],
    finalAnswerStepId: "xi",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-partition-function"],
    difficulty: "exam",
    equationSlugs: ["peierls-wall-free-energy", "onsager-spontaneous-magnetisation"],
    inputs: {
      T: { value: 1.2, units: "J/k_B" },
    },
    steps: [
      { id: "w4", varName: "w_4", canonicalExpr: "1000 * exp(-8 / T)", units: "10⁻³",
        inputDomain: { T: [0.9, 1.6] }, toleranceRel: 1e-6 },
      { id: "w6", varName: "w_6", canonicalExpr: "4000 * exp(-12 / T)", units: "10⁻³",
        inputDomain: { T: [0.9, 1.6] }, toleranceRel: 1e-6 },
      { id: "loss", varName: "1 − m", canonicalExpr: "2000 * exp(-8 / T) + 8000 * exp(-12 / T)", units: "10⁻³",
        inputDomain: { T: [0.9, 1.6] }, toleranceRel: 1e-6 },
      { id: "exact", varName: "1 − m", canonicalExpr: "1000 * (1 - (1 - sinh(2 / T)^(-4))^(1/8))", units: "10⁻³",
        inputDomain: { T: [0.9, 1.6] }, toleranceRel: 1e-6 },
      CHOICE("b"),
    ],
    finalAnswerStepId: "loss",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  Ising1dScene: {
    namespace: "ising1d",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "xi" },
      { key: "walls", color: "var(--color-amber)" },
      { key: "magnetisation", color: "var(--color-cyan)" },
      { key: "typical", color: "var(--color-amber)" },
      { key: "square", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "start" }, { key: "pace" }],
    formulas: [
      { key: "wall", tex: "\\Delta F = 2J - k_BT\\ln N" },
      { key: "length", tex: "\\xi = -\\dfrac{1}{\\ln\\tanh(J/k_BT)}" },
    ],
    trySteps: 4,
    terms: ["ising-model", "correlation-length", "magnetic-domain", "spin"],
    physicists: ["ernst-ising", "wilhelm-lenz"],
    equations: ["ising-chain-domain-wall-free-energy", "ising-chain-correlation-length"],
    problems: [P_CHALLENGE],
  },
  PeierlsWallScene: {
    namespace: "peierlsWall",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "chain" }, { key: "balance" }, { key: "loop" }],
    controls: [{ key: "temperature" }, { key: "places" }, { key: "steps" }],
    formulas: [
      { key: "chain", tex: "\\Delta F = 2J - k_BT\\ln N" },
      { key: "loop", tex: "\\Delta F = \\ell\\,(2J - k_BT\\ln\\mu)" },
    ],
    trySteps: 4,
    terms: ["ising-model", "magnetic-domain", "helmholtz-free-energy", "entropy"],
    physicists: ["ernst-ising"],
    equations: ["ising-chain-domain-wall-free-energy", "peierls-wall-free-energy"],
    problems: [P_CHALLENGE, P_EXAM],
  },
  Ising2dScene: {
    namespace: "ising2d",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "state" },
      { key: "magnetisation", color: "var(--color-cyan)" },
      { key: "exact", color: "var(--color-mint)" },
      { key: "xi", color: "var(--color-amber)" },
    ],
    controls: [{ key: "temperature" }, { key: "critical" }, { key: "start" }, { key: "pace" }],
    formulas: [
      { key: "energy", tex: "H = -J\\sum_{\\langle ij\\rangle}\\sigma_i\\sigma_j" },
      { key: "magnetisation", tex: "m = \\left[1 - \\sinh^{-4}\\!\\left(\\dfrac{2J}{k_BT}\\right)\\right]^{1/8}" },
      { key: "rule", tex: "P = \\dfrac{1}{1 + e^{\\Delta E/k_BT}}" },
    ],
    trySteps: 4,
    terms: ["ising-model", "monte-carlo-method", "correlation-length", "critical-temperature"],
    physicists: ["lars-onsager", "ernst-ising"],
    equations: ["ising-hamiltonian", "glauber-flip-probability", "onsager-critical-temperature"],
    problems: [P_EASY, P_MEDIUM],
  },
  IsingPhaseScene: {
    namespace: "isingPhase",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "temperature" },
      { key: "measured", color: "var(--color-cyan)" },
      { key: "exact", color: "var(--color-mint)" },
      { key: "chance", color: "var(--color-amber)" },
      { key: "steps" },
    ],
    controls: [{ key: "size" }, { key: "fresh" }],
    formulas: [
      { key: "exact", tex: "m = \\left[1 - \\sinh^{-4}\\!\\left(\\dfrac{2J}{k_BT}\\right)\\right]^{1/8}" },
      { key: "chance", tex: "\\langle|m|\\rangle = \\sqrt{\\dfrac{2}{\\pi N}}" },
    ],
    trySteps: 4,
    terms: ["order-parameter", "critical-exponent", "monte-carlo-method", "phase-transition"],
    physicists: ["lars-onsager"],
    equations: ["onsager-spontaneous-magnetisation", "onsager-critical-temperature"],
    problems: [P_HARD],
  },
};
