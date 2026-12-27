// Thermodynamics · FIG.20 brownian-motion — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/brownian-motion/<id>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "brownian-motion";
const P_EASY = `${TOPIC}-easy-a-grain-for-half-a-minute`;
const P_MEDIUM = `${TOPIC}-medium-a-scent-in-still-air`;
const P_HARD = `${TOPIC}-hard-perrins-tracks`;
const P_CHALLENGE = `${TOPIC}-challenge-a-column-of-grains`;
const P_EXAM = `${TOPIC}-exam-sizing-a-nanoparticle`;
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const EQ = {
  axis: "brownian-mean-square-displacement",
  plane: "brownian-mean-square-displacement-plane",
  walk: "random-walk-distance",
  stokesEinstein: "stokes-einstein-relation",
  height: "grain-height-distribution",
  avogadro: "boltzmann-constant-from-gas-constant",
} as const;

export const equations: readonly Equation[] = [
  {
    slug: EQ.axis,
    latex: "\\langle x^2 \\rangle = 2 D t",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "x2", tex: "\\langle x^2 \\rangle", unit: "m²" },
      { key: "D", tex: "D", unit: "m²/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [
      { solvesFor: "D", tex: "D = \\frac{\\langle x^2 \\rangle}{2t}" },
      { solvesFor: "t", tex: "t = \\frac{\\langle x^2 \\rangle}{2D}" },
    ],
    relatedEquations: [EQ.plane, EQ.walk, EQ.stokesEinstein, "einstein-mobility-relation"],
    terms: ["brownian-motion", "diffusion", "random-walk"],
  },
  {
    slug: EQ.plane,
    latex: "\\langle r^2 \\rangle = 4 D t",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "r2", tex: "\\langle r^2 \\rangle", unit: "m²" },
      { key: "D", tex: "D", unit: "m²/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [
      { solvesFor: "D", tex: "D = \\frac{\\langle r^2 \\rangle}{4t}" },
      { solvesFor: "t", tex: "t = \\frac{\\langle r^2 \\rangle}{4D}" },
    ],
    relatedEquations: [EQ.axis, EQ.walk, EQ.stokesEinstein],
    terms: ["brownian-motion", "diffusion", "random-walk"],
  },
  {
    slug: EQ.walk,
    latex: "\\sqrt{\\langle r^2 \\rangle} = \\ell \\sqrt{N}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "r_rms", tex: "\\sqrt{\\langle r^2 \\rangle}", unit: "m" },
      { key: "l", tex: "\\ell", unit: "m" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [
      { solvesFor: "N", tex: "N = \\frac{\\langle r^2 \\rangle}{\\ell^2}" },
      { solvesFor: "l", tex: "\\ell = \\sqrt{\\frac{\\langle r^2 \\rangle}{N}}" },
    ],
    relatedEquations: [EQ.axis, EQ.plane],
    terms: ["random-walk", "diffusion", "brownian-motion"],
  },
  {
    slug: EQ.height,
    latex: "n = n_0\\, e^{-m' g h / k_B T}, \\qquad m' = \\tfrac{4}{3}\\pi r^3 (\\rho - \\rho_0)",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "n", tex: "n", unit: "1/m³" },
      { key: "n_0", tex: "n_0", unit: "1/m³" },
      { key: "m_eff", tex: "m'", unit: "kg" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.81" },
      { key: "h", tex: "h", unit: "m" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "r", tex: "r", unit: "m" },
      { key: "rho", tex: "\\rho", unit: "kg/m³" },
      { key: "rho_0", tex: "\\rho_0", unit: "kg/m³" },
    ],
    forms: [
      { solvesFor: "h", tex: "h = \\frac{k_B T}{m' g} \\ln\\frac{n_0}{n}" },
      { solvesFor: "k_B", tex: "k_B = \\frac{m' g h}{T \\ln(n_0/n)}" },
      { solvesFor: "m_eff", tex: "m' = \\frac{k_B T}{g h} \\ln\\frac{n_0}{n}" },
    ],
    relatedEquations: [EQ.stokesEinstein, EQ.avogadro],
    terms: ["brownian-motion", "boltzmann-factor", "avogadro-number", "boltzmann-constant"],
  },
  {
    slug: EQ.stokesEinstein,
    latex: "D = \\frac{k_B T}{6\\pi \\eta r}",
    relatedTopicSlugs: [TOPIC, "fluctuations-and-dissipation"],
    kind: "derived",
    symbols: [
      { key: "D", tex: "D", unit: "m²/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "eta", tex: "\\eta", unit: "Pa·s" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "k_B", tex: "k_B = \\frac{6\\pi \\eta r D}{T}" },
      { solvesFor: "r", tex: "r = \\frac{k_B T}{6\\pi \\eta D}" },
      { solvesFor: "T", tex: "T = \\frac{6\\pi \\eta r D}{k_B}" },
      { solvesFor: "eta", tex: "\\eta = \\frac{k_B T}{6\\pi r D}" },
    ],
    relatedEquations: [EQ.axis, EQ.plane, EQ.height, "einstein-mobility-relation", "drag-force-linear"],
    terms: ["einstein-relation", "diffusion", "viscosity", "stokes-law", "boltzmann-constant"],
  },
];

const APPROACH = { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6 } as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: [EQ.stokesEinstein, EQ.axis],
    inputs: {
      k: { value: 1.381, units: "10⁻²³ J/K" },
      T: { value: 293, units: "K" },
      eta: { value: 1, units: "mPa·s" },
      r: { value: 0.5, units: "µm" },
      t: { value: 30, units: "s" },
    },
    steps: [
      { id: "D", varName: "D", canonicalExpr: "k * T / (60 * pi * eta * r)", units: "10⁻¹³ m²/s",
        inputDomain: { k: [1.3, 1.5], T: [275, 350], eta: [0.5, 5], r: [0.2, 1] }, toleranceRel: 1e-6 },
      { id: "x", varName: "√⟨x²⟩", canonicalExpr: "sqrt(2 * t * k * T / (600 * pi * eta * r))", units: "µm",
        inputDomain: { k: [1.3, 1.5], T: [275, 350], eta: [0.5, 5], r: [0.2, 1], t: [10, 100] }, toleranceRel: 1e-6 },
      { ...APPROACH, answer: { kind: "choice", correct: "b" } },
    ],
    finalAnswerStepId: "x",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["pressure-from-molecular-collisions"],
    difficulty: "medium",
    equationSlugs: [EQ.axis, EQ.walk],
    inputs: {
      D: { value: 1, units: "10⁻⁵ m²/s" },
      L: { value: 5, units: "m" },
      t: { value: 1, units: "h" },
    },
    steps: [
      { ...APPROACH, answer: { kind: "choice", correct: "d" } },
      { id: "days", varName: "t", canonicalExpr: "L^2 / (2 * D) * 10^5 / 86400", units: "days",
        inputDomain: { L: [1, 10], D: [0.5, 3] }, toleranceRel: 1e-6 },
      { id: "x", varName: "√⟨x²⟩ in an hour", canonicalExpr: "100 * sqrt(2 * D * 3600 * t / 10^5)", units: "cm",
        inputDomain: { D: [0.5, 3], t: [0.5, 5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "days",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: [EQ.axis, EQ.stokesEinstein, EQ.avogadro],
    inputs: {
      x2: { value: 50.2, units: "µm²" },
      t: { value: 30, units: "s" },
      eta: { value: 1.1, units: "mPa·s" },
      r: { value: 0.212, units: "µm" },
      T: { value: 290, units: "K" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      { id: "D", varName: "D", canonicalExpr: "x2 / (2 * t)", units: "µm²/s",
        inputDomain: { x2: [10, 200], t: [10, 120] }, toleranceRel: 1e-6 },
      { id: "k", varName: "k", canonicalExpr: "600 * pi * eta * r * x2 / (2 * t * T)", units: "10⁻²³ J/K",
        inputDomain: { x2: [10, 200], t: [10, 120], eta: [0.5, 5], r: [0.1, 1], T: [275, 350] }, toleranceRel: 1e-6 },
      { id: "N", varName: "N_A", canonicalExpr: "R * 2 * t * T / (600 * pi * eta * r * x2)", units: "10²³ /mol",
        inputDomain: { x2: [10, 200], t: [10, 120], eta: [0.5, 5], r: [0.1, 1], T: [275, 350], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { ...APPROACH, answer: { kind: "choice", correct: "a" } },
    ],
    finalAnswerStepId: "N",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-maxwell-boltzmann-distribution"],
    difficulty: "challenge",
    equationSlugs: [EQ.height, EQ.avogadro],
    inputs: {
      r: { value: 0.212, units: "µm" },
      drho: { value: 206.7, units: "kg/m³" },
      g: { value: 9.81, units: "m/s²" },
      T: { value: 293, units: "K" },
      R: { value: 8.314, units: "J/(mol·K)" },
      h: { value: 90, units: "µm" },
      n_0: { value: 100, units: "" },
      n: { value: 12, units: "" },
    },
    steps: [
      { id: "w", varName: "m′g", canonicalExpr: "4/3 * pi * r^3 * drho * g / 10", units: "10⁻¹⁷ N",
        inputDomain: { r: [0.1, 0.5], drho: [50, 300], g: [9.7, 9.9] }, toleranceRel: 1e-6 },
      { id: "H", varName: "H", canonicalExpr: "h / log(n_0 / n)", units: "µm",
        inputDomain: { h: [10, 100], n_0: [90, 110], n: [5, 50] }, toleranceRel: 1e-6 },
      { id: "N", varName: "N_A", canonicalExpr: "R * T * log(n_0 / n) / (4/3 * pi * r^3 * drho * g * h) * 10", units: "10²³ /mol",
        inputDomain: { r: [0.1, 0.5], drho: [50, 300], g: [9.7, 9.9], h: [10, 100], n_0: [90, 110], n: [5, 50], T: [275, 350], R: [8, 8.6] },
        toleranceRel: 1e-6 },
      { ...APPROACH, answer: { kind: "choice", correct: "c" } },
    ],
    finalAnswerStepId: "N",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["fluctuations-and-dissipation"],
    difficulty: "exam",
    equationSlugs: [EQ.plane, EQ.stokesEinstein],
    inputs: {
      r2: { value: 9.8, units: "µm²" },
      t: { value: 0.5, units: "s" },
      k: { value: 1.381, units: "10⁻²³ J/K" },
      T: { value: 298, units: "K" },
      eta: { value: 0.89, units: "mPa·s" },
      n: { value: 400, units: "" },
    },
    steps: [
      { id: "D", varName: "D", canonicalExpr: "r2 / (4 * t)", units: "µm²/s",
        inputDomain: { r2: [1, 50], t: [0.1, 2] }, toleranceRel: 1e-6 },
      { id: "r", varName: "r", canonicalExpr: "10 * k * T * 4 * t / (6 * pi * eta * r2)", units: "nm",
        inputDomain: { r2: [1, 50], t: [0.1, 2], k: [1.3, 1.5], T: [275, 350], eta: [0.5, 5] }, toleranceRel: 1e-6 },
      { id: "dr", varName: "Δr", canonicalExpr: "10 * k * T * 4 * t / (6 * pi * eta * r2) / sqrt(n)", units: "nm",
        inputDomain: { r2: [1, 50], t: [0.1, 2], k: [1.3, 1.5], T: [275, 350], eta: [0.5, 5], n: [50, 1000] }, toleranceRel: 1e-6 },
      { ...APPROACH, answer: { kind: "choice", correct: "b" } },
    ],
    finalAnswerStepId: "r",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  BrownianWalkScene: {
    namespace: "brownianWalk",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "distance", color: "var(--color-magenta)" },
      { key: "typical", color: "var(--color-amber)" },
      { key: "length", color: "var(--color-cyan)" },
      { key: "apparent" },
    ],
    controls: [{ key: "every" }, { key: "grain" }, { key: "run" }],
    formulas: [
      { key: "ring", tex: "\\sqrt{\\langle r^2 \\rangle} = \\sqrt{4Dt}" },
      { key: "coefficient", tex: "D = \\dfrac{k_BT}{6\\pi\\eta r}" },
    ],
    trySteps: 4,
    terms: ["brownian-motion", "random-walk", "diffusion"],
    physicists: ["robert-brown", "marian-smoluchowski", "jean-baptiste-perrin"],
    equations: [EQ.plane, EQ.walk],
    problems: [P_EASY],
  },
  BrownianEnsembleScene: {
    namespace: "brownianEnsemble",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "formula", color: "var(--color-amber)" },
      { key: "measured", color: "var(--color-cyan)" },
      { key: "count" },
      { key: "boltzmann" },
      { key: "avogadro" },
    ],
    controls: [
      { key: "radius" },
      { key: "viscosity" },
      { key: "temperature" },
      { key: "grains" },
      { key: "fresh" },
      { key: "run" },
    ],
    formulas: [
      { key: "spread", tex: "\\langle r^2 \\rangle = 4Dt" },
      { key: "boltzmann", tex: "k_B = \\dfrac{6\\pi\\eta r D}{T}" },
      { key: "error", tex: "\\dfrac{\\Delta D}{D} = \\dfrac{1}{\\sqrt n}" },
    ],
    trySteps: 4,
    terms: ["diffusion", "einstein-relation", "boltzmann-constant", "avogadro-number", "viscosity"],
    physicists: ["albert-einstein", "jean-baptiste-perrin"],
    equations: [EQ.plane, EQ.stokesEinstein, EQ.avogadro],
    problems: [P_HARD, P_EXAM],
  },
};
