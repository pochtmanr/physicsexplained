// Quantum § 05 · the-franck-hertz-experiment — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/quantum/the-franck-hertz-experiment/<id>.json. Standards: docs/quantum/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const P = "the-franck-hertz-experiment";
const ID = {
  easy: `${P}-easy-wavelength-of-the-glow`,
  medium: `${P}-medium-counting-dips`,
  hard: `${P}-hard-speed-before-a-collision`,
  challenge: `${P}-challenge-mean-free-path-from-spacings`,
  exam: `${P}-exam-reading-a-recorded-curve`,
} as const;
const solver = (id: string) => `lib/problems/quantum/${P}/${id}.ts`;

const EQ = {
  dips: "franck-hertz-dip-voltage",
  spacing: "franck-hertz-dip-spacing",
  photon: "photon-energy", // defined by the-photoelectric-effect
} as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  FranckHertzTubeScene: {
    namespace: "franckHertzTube",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "voltage", color: "var(--color-cyan)" },
      { key: "collisions", color: "var(--color-magenta)" },
      { key: "current" },
      { key: "photon", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "accelerate" }, { key: "retard", color: "var(--color-amber)" }],
    formulas: [
      { key: "gain", tex: "K(x) = e\\,U\\,\\dfrac{x}{L}" },
      { key: "zones", tex: "x_n \\approx n\\,\\dfrac{E_a}{e\\,U}\\,L" },
      { key: "collector", tex: "K_{\\text{grid}} > e\\,U_r" },
    ],
    trySteps: 4,
    terms: ["inelastic-collision", "elastic-collision", "excited-state", "electron-volt", "mean-free-path"],
    physicists: ["james-franck", "gustav-hertz"],
    equations: [EQ.dips, EQ.photon],
    problems: [ID.hard],
  },
  FranckHertzCurveScene: {
    namespace: "franckHertzCurve",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "firstDip", color: "var(--color-magenta)" },
      { key: "spacing", color: "var(--color-magenta)" },
      { key: "growth" },
      { key: "current", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "level" }, { key: "mfp" }, { key: "contact" }, { key: "cursor", color: "var(--color-amber)" }],
    formulas: [
      { key: "dips", tex: "U_n = U_c + \\dfrac{n\\,E_a}{e}" },
      {
        key: "spacing",
        tex: "\\Delta U(n) = \\left[1 + \\dfrac{\\lambda}{L}\\,(2n-1)\\right]\\dfrac{E_a}{e}",
      },
    ],
    trySteps: 4,
    terms: ["energy-level", "excited-state", "mean-free-path", "electron-volt"],
    physicists: ["james-franck", "gustav-hertz"],
    equations: [EQ.dips, EQ.spacing],
    problems: [ID.medium, ID.challenge, ID.exam],
  },
  MercuryLevelsScene: {
    namespace: "mercuryLevels",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "electronEnergy", color: "var(--color-cyan)" },
      { key: "reach" },
      { key: "resonance", color: "var(--color-magenta)" },
      { key: "metastable", color: "var(--color-magenta)" },
      { key: "singlet", color: "var(--color-magenta)" },
      { key: "ionisation" },
    ],
    controls: [{ key: "energy", color: "var(--color-cyan)" }, { key: "hydrogen" }],
    formulas: [
      { key: "photon", tex: "\\lambda = \\dfrac{hc}{E_{\\text{upper}} - E_{\\text{lower}}}" },
      { key: "resonance", tex: "\\dfrac{1239.84\\ \\text{eV nm}}{4.8865\\ \\text{eV}} = 253.73\\ \\text{nm (vacuum)}" },
    ],
    trySteps: 3,
    terms: ["energy-level", "ground-state", "excited-state", "ionization-energy", "spectral-line", "photon", "bohr-model"],
    physicists: ["niels-bohr", "james-franck"],
    equations: [EQ.photon],
    problems: [ID.easy, ID.exam],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: EQ.dips,
    latex: "U_n = U_c + \\frac{n\\,E_a}{e}, \\qquad \\Delta U = \\frac{E_a}{e}",
    relatedTopicSlugs: [P],
    kind: "derived",
    symbols: [
      { key: "U_n", tex: "U_n", unit: "V" },
      { key: "U_c", tex: "U_c", unit: "V" },
      { key: "n", tex: "n", unit: "1" },
      { key: "E_a", tex: "E_a", unit: "J" },
      { key: "e", tex: "e", unit: "C", value: "1.602176634 \\times 10^{-19}" },
      { key: "DU", tex: "\\Delta U", unit: "V" },
    ],
  },
  {
    slug: EQ.spacing,
    latex: "\\Delta U(n) = U_n - U_{n-1} = \\left[1 + \\frac{\\lambda}{L}\\,(2n-1)\\right]\\frac{E_a}{e}",
    relatedTopicSlugs: [P],
    kind: "derived",
    symbols: [
      { key: "DU", tex: "\\Delta U", unit: "V" },
      { key: "n", tex: "n", unit: "1" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "L", tex: "L", unit: "m" },
      { key: "E_a", tex: "E_a", unit: "J" },
      { key: "e", tex: "e", unit: "C", value: "1.602176634 \\times 10^{-19}" },
    ],
  },
];

export const problems: readonly Problem[] = [
  {
    id: ID.easy,
    primaryTopicSlug: P,
    relatedTopicSlugs: ["the-photoelectric-effect"],
    difficulty: "easy",
    equationSlugs: [EQ.photon],
    inputs: { E: { value: 4.9, units: "eV" }, hc: { value: 1239.84, units: "eV·nm" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "lambda", varName: "λ", canonicalExpr: "hc / E", units: "nm",
        inputDomain: { E: [4, 7], hc: [1239, 1241] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda",
    solverPath: solver(ID.easy),
  },
  {
    id: ID.medium,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: [EQ.dips],
    inputs: {
      E_a: { value: 4.89, units: "eV" },
      U_c: { value: 2.1, units: "V" },
      U_max: { value: 30, units: "V" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "U_1", varName: "U_1", canonicalExpr: "U_c + E_a", units: "V",
        inputDomain: { U_c: [0, 3], E_a: [4.5, 5.5] }, toleranceRel: 1e-6 },
      { id: "N", varName: "N", canonicalExpr: "floor((U_max - U_c) / E_a)", units: "",
        inputDomain: { U_c: [0, 3], E_a: [4.5, 5.5], U_max: [20, 60] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "N",
    solverPath: solver(ID.medium),
  },
  {
    id: ID.hard,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: [EQ.dips],
    inputs: {
      E_a: { value: 4.89, units: "eV" },
      U: { value: 12, units: "V" },
      e: { value: 1.602e-19, units: "C" },
      m_e: { value: 9.109e-31, units: "kg" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "v", varName: "v", canonicalExpr: "sqrt(2 * E_a * e / m_e)", units: "m/s",
        inputDomain: { E_a: [4.5, 5.5], e: [1.6e-19, 1.61e-19], m_e: [9.1e-31, 9.12e-31] }, toleranceRel: 1e-6 },
      { id: "K", varName: "K", canonicalExpr: "U - 2 * E_a", units: "eV",
        inputDomain: { U: [10, 14], E_a: [4.5, 5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "K",
    solverPath: solver(ID.hard),
  },
  {
    id: ID.challenge,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: [EQ.spacing],
    inputs: {
      E_a: { value: 4.67, units: "eV" },
      dU: { value: 5.03, units: "V" },
      n: { value: 12, units: "" },
      L: { value: 7, units: "mm" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "ratio", varName: "λ/L", canonicalExpr: "(dU / E_a - 1) / (2 * n - 1)", units: "",
        inputDomain: { dU: [4.8, 5.5], E_a: [4.5, 4.8], n: [3, 15] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: "(dU / E_a - 1) / (2 * n - 1) * L * 1000", units: "µm",
        inputDomain: { dU: [4.8, 5.5], E_a: [4.5, 4.8], n: [3, 15], L: [3, 15] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda",
    solverPath: solver(ID.challenge),
  },
  {
    id: ID.exam,
    primaryTopicSlug: P,
    relatedTopicSlugs: ["the-bohr-atom"],
    difficulty: "exam",
    equationSlugs: [EQ.dips, EQ.photon],
    inputs: {
      U_1: { value: 7, units: "V" },
      U_5: { value: 26.6, units: "V" },
      hc: { value: 1239.84, units: "eV·nm" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "E_a", varName: "E_a", canonicalExpr: "(U_5 - U_1) / 4", units: "eV",
        inputDomain: { U_1: [5, 9], U_5: [24, 30] }, toleranceRel: 1e-6 },
      { id: "U_c", varName: "U_c", canonicalExpr: "U_1 - (U_5 - U_1) / 4", units: "V",
        inputDomain: { U_1: [5, 9], U_5: [24, 30] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: "hc / ((U_5 - U_1) / 4)", units: "nm",
        inputDomain: { U_1: [5, 9], U_5: [24, 30], hc: [1239, 1241] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda",
    solverPath: solver(ID.exam),
  },
];
