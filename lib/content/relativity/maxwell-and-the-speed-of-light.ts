// Relativity § 04 · maxwell-and-the-speed-of-light — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/relativity/<topic>/<id>.json. Standards: docs/relativity/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "maxwell-and-the-speed-of-light";
const SOLVERS = `lib/problems/relativity/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-fizeaus-first-eclipse`;
const P_MEDIUM = `${TOPIC}-medium-hertz-nodes`;
const P_HARD = `${TOPIC}-hard-foucaults-image-shift`;
const P_CHALLENGE = `${TOPIC}-challenge-one-way-and-return`;
const P_EXAM = `${TOPIC}-exam-wave-in-polyethylene`;

export const guides: Readonly<Record<string, FigureGuide>> = {
  FizeauWheelScene: {
    namespace: "fizeauWheel",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "away" },
      { key: "shift", color: "var(--color-magenta)" },
      { key: "returned", color: "var(--color-amber)" },
      { key: "speed" },
      { key: "slowed" },
    ],
    controls: [{ key: "turns" }],
    formulas: [
      { key: "away", tex: "\\Delta t = \\dfrac{2L}{c}" },
      { key: "speed", tex: "c = \\dfrac{4NLn}{2k-1}" },
    ],
    trySteps: 3,
    terms: ["speed-of-light"],
    physicists: ["hippolyte-fizeau"],
    equations: ["fizeau-toothed-wheel"],
    problems: [P_EASY],
  },
  FoucaultRotatingMirrorScene: {
    namespace: "foucaultMirror",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "away" },
      { key: "turned", color: "var(--color-magenta)" },
      { key: "shift", color: "var(--color-amber)" },
      { key: "slit" },
      { key: "speed" },
      { key: "enlarged" },
    ],
    controls: [{ key: "turns" }, { key: "distance" }],
    formulas: [
      { key: "turned", tex: "\\Delta\\theta = 2\\pi n\\cdot\\dfrac{2L}{c}" },
      { key: "shift", tex: "d = 2\\,\\Delta\\theta\\,r = \\dfrac{8\\pi n L r}{c}" },
    ],
    trySteps: 3,
    terms: ["rotating-mirror", "speed-of-light"],
    physicists: ["leon-foucault"],
    equations: ["foucault-rotating-mirror"],
    problems: [P_HARD],
  },
  CFromMuEpsilonScene: {
    namespace: "cFromMuEpsilon",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "vacuum" },
      { key: "speed", color: "var(--color-amber)" },
      { key: "wavelength" },
      { key: "slowed" },
    ],
    controls: [{ key: "eps", color: "var(--color-cyan)" }, { key: "mu", color: "var(--color-magenta)" }],
    formulas: [
      { key: "vacuum", tex: "c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}}" },
      { key: "medium", tex: "v = \\dfrac{1}{\\sqrt{\\mu\\varepsilon}},\\qquad \\lambda = \\dfrac{v}{f}" },
      { key: "ratio", tex: "E = vB" },
    ],
    trySteps: 3,
    terms: ["permittivity", "magnetic-permeability", "plane-wave-term", "transverse-wave-em"],
    physicists: ["james-clerk-maxwell"],
    equations: ["speed-of-light-from-constants", "plane-wave-field-ratio", "em-wave-equation-1d"],
    problems: [P_EXAM],
  },
  HertzSparkGapScene: {
    namespace: "hertzStandingWaves",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "wavelength", color: "var(--color-cyan)" },
      { key: "spacing" },
      { key: "signal", color: "var(--color-amber)" },
      { key: "speed" },
      { key: "marks", color: "var(--color-mint)" },
      { key: "slowed" },
    ],
    controls: [{ key: "frequency" }, { key: "position" }],
    formulas: [
      { key: "sum", tex: "E = E_0\\sin(kx)\\cos(\\omega t)" },
      { key: "speed", tex: "v = \\lambda f = 2af" },
    ],
    trySteps: 3,
    terms: ["standing-wave", "node", "antinode", "wavelength", "frequency"],
    physicists: ["heinrich-hertz"],
    equations: ["speed-from-standing-wave"],
    problems: [P_MEDIUM],
  },
};

const LIGHT_SPEED = { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" } as const;
const MU = { key: "mu0", tex: "\\mu_0", unit: "N/A²", value: "1.25663706127 \\times 10^{-6}" } as const;
const EPSILON = { key: "eps0", tex: "\\varepsilon_0", unit: "F/m", value: "8.8541878188 \\times 10^{-12}" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "fizeau-toothed-wheel",
    latex: "c = \\frac{4 N L n}{2k - 1}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "c", tex: "c", unit: "m/s" },
      { key: "N", tex: "N", unit: "1" },
      { key: "L", tex: "L", unit: "m" },
      { key: "n", tex: "n", unit: "1/s" },
      { key: "k", tex: "k", unit: "1" },
    ],
    forms: [
      { solvesFor: "n", tex: "n = \\frac{(2k - 1)\\,c}{4 N L}" },
      { solvesFor: "L", tex: "L = \\frac{(2k - 1)\\,c}{4 N n}" },
    ],
    relatedEquations: ["foucault-rotating-mirror"],
    terms: ["speed-of-light"],
  },
  {
    slug: "foucault-rotating-mirror",
    latex: "c = \\frac{8\\pi\\, n L r}{d}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "c", tex: "c", unit: "m/s" },
      { key: "n", tex: "n", unit: "1/s" },
      { key: "L", tex: "L", unit: "m" },
      { key: "r", tex: "r", unit: "m" },
      { key: "d", tex: "d", unit: "m" },
    ],
    forms: [
      { solvesFor: "d", tex: "d = \\frac{8\\pi\\, n L r}{c}" },
      { solvesFor: "n", tex: "n = \\frac{c\\, d}{8\\pi\\, L r}" },
    ],
    relatedEquations: ["fizeau-toothed-wheel"],
    terms: ["rotating-mirror", "speed-of-light"],
  },
  {
    slug: "speed-of-light-from-constants",
    latex: "c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}",
    relatedTopicSlugs: [TOPIC, "deriving-the-em-wave-equation"],
    kind: "derived",
    symbols: [LIGHT_SPEED, MU, EPSILON],
    forms: [
      { solvesFor: "eps0", tex: "\\varepsilon_0 = \\frac{1}{\\mu_0 c^2}" },
      { solvesFor: "mu0", tex: "\\mu_0 = \\frac{1}{\\varepsilon_0 c^2}" },
    ],
    relatedEquations: ["em-wave-equation-1d", "plane-wave-field-ratio"],
    terms: ["speed-of-light", "permittivity", "magnetic-permeability"],
  },
  {
    slug: "plane-wave-field-ratio",
    latex: "E = cB",
    relatedTopicSlugs: [TOPIC, "plane-waves-and-polarization"],
    kind: "derived",
    symbols: [
      { key: "E", tex: "E", unit: "V/m" },
      LIGHT_SPEED,
      { key: "B", tex: "B", unit: "T" },
    ],
    forms: [{ solvesFor: "B", tex: "B = \\frac{E}{c}" }],
    relatedEquations: ["speed-of-light-from-constants", "em-wave-equation-1d"],
    terms: ["plane-wave-term", "transverse-wave-em"],
  },
  {
    slug: "em-wave-equation-1d",
    latex: "\\frac{\\partial^2 E}{\\partial x^2} = \\mu_0\\varepsilon_0\\,\\frac{\\partial^2 E}{\\partial t^2} = \\frac{1}{c^2}\\,\\frac{\\partial^2 E}{\\partial t^2}",
    relatedTopicSlugs: [TOPIC, "galilean-relativity", "deriving-the-em-wave-equation"],
    kind: "derived",
    symbols: [
      { key: "E", tex: "E", unit: "V/m" },
      { key: "x", tex: "x", unit: "m" },
      { key: "t", tex: "t", unit: "s" },
      MU,
      EPSILON,
      LIGHT_SPEED,
    ],
    forms: [],
    relatedEquations: ["speed-of-light-from-constants", "plane-wave-field-ratio", "wave-speed-in-moving-frame"],
    terms: ["em-wave-equation-term", "wave-equation", "displacement-current"],
  },
  {
    slug: "speed-from-standing-wave",
    latex: "v = 2 a f",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v", tex: "v", unit: "m/s" },
      { key: "a", tex: "a", unit: "m" },
      { key: "f", tex: "f", unit: "Hz" },
    ],
    forms: [
      { solvesFor: "a", tex: "a = \\frac{v}{2f}" },
      { solvesFor: "f", tex: "f = \\frac{v}{2a}" },
    ],
    relatedEquations: ["speed-of-light-from-constants"],
    terms: ["standing-wave", "node", "wavelength", "frequency"],
  },
];

const approach = (correct: "a" | "b" | "c" | "d") =>
  ({
    id: "approach",
    varName: "approach",
    canonicalExpr: "0",
    units: "",
    inputDomain: {},
    toleranceRel: 1e-6,
    answer: { kind: "choice", correct },
  }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["fizeau-toothed-wheel"],
    inputs: { N: { value: 720, units: "" }, L: { value: 8633, units: "m" }, n: { value: 12.6, units: "1/s" } },
    steps: [
      approach("c"),
      { id: "t", varName: "t", canonicalExpr: "1 / (2 * N * n) * 1e6", units: "µs",
        inputDomain: { N: [100, 1000], n: [5, 50] }, toleranceRel: 1e-6 },
      { id: "c", varName: "c", canonicalExpr: "4 * N * L * n / 1000", units: "km/s",
        inputDomain: { N: [100, 1000], L: [1000, 20000], n: [5, 50] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "c",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["index-of-refraction"],
    difficulty: "medium",
    equationSlugs: ["speed-from-standing-wave"],
    inputs: { x3: { value: 98, units: "cm" }, c: { value: 299792, units: "km/s" }, n_p: { value: 1.69, units: "" } },
    steps: [
      approach("a"),
      { id: "lambda", varName: "λ", canonicalExpr: "2 * x3 / 3", units: "cm",
        inputDomain: { x3: [50, 200] }, toleranceRel: 1e-6 },
      { id: "f", varName: "f", canonicalExpr: "c / (2 * x3 / 3) / 10", units: "MHz",
        inputDomain: { x3: [50, 200], c: [290000, 310000] }, toleranceRel: 1e-6 },
      { id: "lambda_p", varName: "λ_p", canonicalExpr: "2 * x3 / 3 / n_p", units: "cm",
        inputDomain: { x3: [50, 200], n_p: [1.1, 3] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda_p",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["foucault-rotating-mirror"],
    inputs: {
      n: { value: 400, units: "1/s" },
      L: { value: 20.24, units: "m" },
      r: { value: 1.026, units: "m" },
      d: { value: 0.7, units: "mm" },
      e: { value: 0.01, units: "mm" },
    },
    steps: [
      approach("d"),
      { id: "dtheta", varName: "Δθ", canonicalExpr: "d / (2 * r)", units: "mrad",
        inputDomain: { d: [0.1, 2], r: [0.5, 3] }, toleranceRel: 1e-6 },
      { id: "c", varName: "c", canonicalExpr: "8 * PI * n * L * r / d", units: "km/s",
        inputDomain: { n: [100, 1000], L: [5, 50], r: [0.5, 3], d: [0.1, 2] }, toleranceRel: 1e-6 },
      { id: "dc", varName: "Δc", canonicalExpr: "8 * PI * n * L * r / d * e / d", units: "km/s",
        inputDomain: { n: [100, 1000], L: [5, 50], r: [0.5, 3], d: [0.1, 2], e: [0.001, 0.05] }, toleranceRel: 0.03 },
    ],
    finalAnswerStepId: "c",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["michelson-morley", "galilean-relativity"],
    difficulty: "challenge",
    equationSlugs: ["round-trip-along-motion", "wave-speed-in-moving-frame"],
    inputs: { L: { value: 8633, units: "m" }, u: { value: 29.8, units: "km/s" }, c: { value: 299792, units: "km/s" } },
    steps: [
      approach("b"),
      { id: "one_way", varName: "δt₁", canonicalExpr: "L * u / (c * (c - u)) * 1e6", units: "ns",
        inputDomain: { L: [1000, 20000], u: [10, 100], c: [290000, 310000] }, toleranceRel: 1e-6 },
      { id: "round", varName: "δt₂", canonicalExpr: "2 * L / c * u^2 / (c^2 - u^2) * 1e9", units: "ps",
        inputDomain: { L: [1000, 20000], u: [10, 100], c: [290000, 310000] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "δt₂/T", canonicalExpr: "u^2 / (c^2 - u^2) * 1e8", units: "10⁻⁸",
        inputDomain: { u: [10, 100], c: [290000, 310000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["plane-waves-and-polarization"],
    difficulty: "exam",
    equationSlugs: ["speed-of-light-from-constants", "plane-wave-field-ratio"],
    inputs: {
      eps_r: { value: 2.25, units: "" },
      f: { value: 100, units: "MHz" },
      E: { value: 3, units: "V/m" },
      c: { value: 299792458, units: "m/s" },
    },
    steps: [
      approach("c"),
      { id: "v", varName: "v", canonicalExpr: "c / sqrt(eps_r) / 1000", units: "km/s",
        inputDomain: { c: [2.9e8, 3.1e8], eps_r: [1, 10] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: "c / sqrt(eps_r) / (f * 1e6)", units: "m",
        inputDomain: { c: [2.9e8, 3.1e8], eps_r: [1, 10], f: [10, 1000] }, toleranceRel: 1e-6 },
      { id: "B", varName: "B", canonicalExpr: "E * sqrt(eps_r) / c * 1e9", units: "nT",
        inputDomain: { E: [0.1, 100], eps_r: [1, 10], c: [2.9e8, 3.1e8] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "B",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
