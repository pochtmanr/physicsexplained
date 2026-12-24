// Relativity § 03 · michelson-morley — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/relativity/<topic>/<id>.json. Standards: docs/relativity/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "michelson-morley";
const SOLVERS = `lib/problems/relativity/${TOPIC}`;

const P_EASY = "michelson-morley-easy-the-trial-of-1881";
const P_MEDIUM = "michelson-morley-medium-the-swimmers-race";
const P_HARD = "michelson-morley-hard-how-much-wind-is-left";
const P_CHALLENGE = "michelson-morley-challenge-shrinking-earth";
const P_EXAM = "michelson-morley-exam-joos-at-jena";

export const guides: Readonly<Record<string, FigureGuide>> = {
  InterferometerApparatusScene: {
    namespace: "interferometerApparatus",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "angle" },
      { key: "expected", color: "var(--color-amber)" },
      { key: "change", color: "var(--color-amber)" },
      { key: "seen" },
      { key: "wind", color: "var(--color-amber)" },
    ],
    controls: [{ key: "instrument" }, { key: "turn" }],
    formulas: [
      { key: "angle", tex: "\\Delta N(\\theta) = \\dfrac{L}{\\lambda}\\,\\dfrac{v^2}{c^2}\\,\\cos 2\\theta" },
      { key: "change", tex: "\\Delta N = \\dfrac{2L}{\\lambda}\\,\\dfrac{v^2}{c^2}" },
    ],
    trySteps: 3,
    terms: ["interferometer", "michelson-morley-experiment", "aether-luminiferous"],
    physicists: ["albert-michelson", "edward-morley"],
    equations: ["fringe-shift-with-angle", "fringe-shift-on-turning"],
    problems: [P_EASY],
  },
  InterferometerArmsScene: {
    namespace: "interferometerArms",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "along", color: "var(--color-cyan)" },
      { key: "across", color: "var(--color-magenta)" },
      { key: "difference", color: "var(--color-amber)" },
      { key: "fringes" },
    ],
    controls: [{ key: "speed" }, { key: "contraction" }, { key: "scrub" }],
    formulas: [
      { key: "along", tex: "t_\\parallel = \\dfrac{2L}{c}\\,\\dfrac{1}{1 - v^2/c^2}" },
      { key: "across", tex: "t_\\perp = \\dfrac{2L}{c}\\,\\dfrac{1}{\\sqrt{1 - v^2/c^2}}" },
      { key: "contraction", tex: "L_\\parallel = L\\,\\sqrt{1 - \\dfrac{v^2}{c^2}}" },
    ],
    trySteps: 3,
    terms: ["interferometer", "aether-luminiferous", "length-contraction", "speed-of-light"],
    physicists: ["albert-michelson", "hendrik-antoon-lorentz", "george-francis-fitzgerald"],
    equations: ["round-trip-along-motion", "round-trip-across-motion", "fitzgerald-lorentz-contraction"],
    problems: [P_MEDIUM, P_CHALLENGE],
  },
  FringePredictionVsDataScene: {
    namespace: "fringePredictionVsData",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "expected", color: "var(--color-amber)" },
      { key: "noon", color: "var(--color-cyan)" },
      { key: "evening", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "wind" }, { key: "magnify" }],
    formulas: [
      { key: "wave", tex: "\\Delta N(\\varphi) = \\dfrac{L}{\\lambda}\\,\\dfrac{v^2}{c^2}\\,\\sin 2\\varphi" },
      { key: "change", tex: "\\Delta N = \\dfrac{2L}{\\lambda}\\,\\dfrac{v^2}{c^2}" },
    ],
    trySteps: 3,
    terms: ["michelson-morley-experiment", "interferometer", "aether-luminiferous"],
    physicists: ["albert-michelson", "edward-morley"],
    equations: ["fringe-shift-with-angle", "fringe-shift-on-turning"],
    problems: [P_HARD, P_EXAM],
  },
  AetherWindAttemptScene: {
    namespace: "aetherWindAttempt",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "wind", color: "var(--color-amber)" },
      { key: "change", color: "var(--color-amber)" },
      { key: "limit", color: "var(--color-mint)" },
      { key: "july" },
    ],
    controls: [{ key: "drift" }, { key: "scrub" }],
    formulas: [
      { key: "wind", tex: "\\mathbf{v} = \\mathbf{v}_{\\text{orbit}} + \\mathbf{u}" },
      { key: "change", tex: "\\Delta N = \\dfrac{2L}{\\lambda}\\,\\dfrac{v^2}{c^2}" },
    ],
    trySteps: 3,
    terms: ["aether-luminiferous", "michelson-morley-experiment"],
    physicists: ["albert-michelson", "edward-morley"],
    equations: ["fringe-shift-on-turning"],
    problems: [P_HARD],
  },
};

const C = { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" };
const V = { key: "v", tex: "v", unit: "m/s" };
const L = { key: "L", tex: "L", unit: "m" };
const LAMBDA = { key: "lambda", tex: "\\lambda", unit: "m" };
const N = { key: "N", tex: "\\Delta N", unit: "1" };

export const equations: readonly Equation[] = [
  {
    slug: "round-trip-along-motion",
    latex: "t_\\parallel = \\frac{2L}{c}\\,\\frac{1}{1 - v^2/c^2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "t", tex: "t_\\parallel", unit: "s" }, L, V, C],
    forms: [
      { solvesFor: "L", tex: "L = \\frac{c\\,t_\\parallel}{2}\\left(1 - \\frac{v^2}{c^2}\\right)" },
      { solvesFor: "v", tex: "v = c\\,\\sqrt{1 - \\frac{2L}{c\\,t_\\parallel}}" },
    ],
    relatedEquations: ["round-trip-across-motion", "fringe-shift-on-turning", "fitzgerald-lorentz-contraction"],
    terms: ["interferometer", "aether-luminiferous", "speed-of-light"],
  },
  {
    slug: "round-trip-across-motion",
    latex: "t_\\perp = \\frac{2L}{c}\\,\\frac{1}{\\sqrt{1 - v^2/c^2}}",
    relatedTopicSlugs: [TOPIC, "time-dilation"],
    kind: "derived",
    symbols: [{ key: "t", tex: "t_\\perp", unit: "s" }, L, V, C],
    forms: [
      { solvesFor: "L", tex: "L = \\frac{c\\,t_\\perp}{2}\\,\\sqrt{1 - \\frac{v^2}{c^2}}" },
      { solvesFor: "v", tex: "v = c\\,\\sqrt{1 - \\left(\\frac{2L}{c\\,t_\\perp}\\right)^2}" },
    ],
    relatedEquations: ["round-trip-along-motion", "fringe-shift-on-turning", "fitzgerald-lorentz-contraction"],
    terms: ["interferometer", "aether-luminiferous", "time-dilation"],
  },
  {
    slug: "fringe-shift-on-turning",
    latex: "\\Delta N = \\frac{2L}{\\lambda}\\,\\frac{v^2}{c^2}",
    relatedTopicSlugs: [TOPIC, "maxwell-and-the-speed-of-light"],
    kind: "approximation",
    symbols: [N, L, LAMBDA, V, C],
    forms: [
      { solvesFor: "v", tex: "v = c\\,\\sqrt{\\frac{\\lambda\\,\\Delta N}{2L}}" },
      { solvesFor: "L", tex: "L = \\frac{\\lambda\\,\\Delta N}{2}\\,\\frac{c^2}{v^2}" },
    ],
    relatedEquations: ["round-trip-along-motion", "round-trip-across-motion", "fringe-shift-with-angle"],
    terms: ["michelson-morley-experiment", "interferometer", "aether-luminiferous", "wavelength"],
  },
  {
    slug: "fringe-shift-with-angle",
    latex: "\\Delta N(\\theta) = \\frac{L}{\\lambda}\\,\\frac{v^2}{c^2}\\,\\cos 2\\theta",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [N, { key: "theta", tex: "\\theta", unit: "rad" }, L, LAMBDA, V, C],
    forms: [],
    relatedEquations: ["fringe-shift-on-turning"],
    terms: ["michelson-morley-experiment", "interferometer", "wavelength"],
  },
  {
    slug: "fitzgerald-lorentz-contraction",
    latex: "L_\\parallel = L\\,\\sqrt{1 - \\frac{v^2}{c^2}}",
    relatedTopicSlugs: [TOPIC, "length-contraction"],
    kind: "derived",
    symbols: [{ key: "L_par", tex: "L_\\parallel", unit: "m" }, L, V, C],
    forms: [
      { solvesFor: "L", tex: "L = \\frac{L_\\parallel}{\\sqrt{1 - v^2/c^2}}" },
      { solvesFor: "v", tex: "v = c\\,\\sqrt{1 - \\left(\\frac{L_\\parallel}{L}\\right)^2}" },
    ],
    relatedEquations: ["round-trip-along-motion", "round-trip-across-motion"],
    terms: ["length-contraction", "aether-luminiferous", "lorentz-transformation"],
  },
  {
    slug: "fresnel-drag",
    latex: "u = \\frac{c}{n} + v\\left(1 - \\frac{1}{n^2}\\right)",
    relatedTopicSlugs: [TOPIC, "velocity-addition"],
    kind: "approximation",
    symbols: [{ key: "u", tex: "u", unit: "m/s" }, { key: "n", tex: "n", unit: "1" }, V, C],
    forms: [{ solvesFor: "v", tex: "v = \\frac{u - c/n}{1 - 1/n^2}" }],
    relatedEquations: ["fringe-shift-on-turning"],
    terms: ["refractive-index", "aether-luminiferous", "velocity-addition-relativistic"],
  },
];

const CHOICE = { varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6 };
const C_INPUT = { value: 2.998e8, units: "m/s" };
const C_DOMAIN: [number, number] = [2.9e8, 3.1e8];

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["fringe-shift-on-turning"],
    inputs: {
      L: { value: 1.2, units: "m" },
      lambda: { value: 600, units: "nm" },
      v: { value: 29.8, units: "km/s" },
      c: C_INPUT,
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "c" } },
      { id: "waves", varName: "n", canonicalExpr: "2 * L / (lambda * 1e-9)", units: "",
        inputDomain: { L: [1, 12], lambda: [400, 700] }, toleranceRel: 1e-6 },
      { id: "dN", varName: "ΔN", canonicalExpr: "2 * L / (lambda * 1e-9) * (v * 1000 / c)^2", units: "",
        inputDomain: { L: [1, 12], lambda: [400, 700], v: [10, 60], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dN",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["galilean-relativity"],
    difficulty: "medium",
    equationSlugs: ["round-trip-along-motion", "round-trip-across-motion"],
    inputs: {
      L: { value: 80, units: "m" },
      s: { value: 2.0, units: "m/s" },
      v: { value: 1.2, units: "m/s" },
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "b" } },
      { id: "along", varName: "t_∥", canonicalExpr: "L / (s - v) + L / (s + v)", units: "s",
        inputDomain: { L: [50, 100], s: [2, 3], v: [0.5, 1.5] }, toleranceRel: 1e-6 },
      { id: "across", varName: "t_⊥", canonicalExpr: "2 * L / sqrt(s^2 - v^2)", units: "s",
        inputDomain: { L: [50, 100], s: [2, 3], v: [0.5, 1.5] }, toleranceRel: 1e-6 },
      { id: "lead", varName: "Δt", canonicalExpr: "L / (s - v) + L / (s + v) - 2 * L / sqrt(s^2 - v^2)", units: "s",
        inputDomain: { L: [50, 100], s: [2, 3], v: [0.5, 1.5] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lead",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["fringe-shift-on-turning"],
    inputs: {
      L: { value: 11, units: "m" },
      lambda: { value: 550, units: "nm" },
      N1: { value: 0.02, units: "" },
      N2: { value: 0.01, units: "" },
      v_E: { value: 29.8, units: "km/s" },
      c: C_INPUT,
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "d" } },
      { id: "v1", varName: "v₁", canonicalExpr: "c * sqrt(N1 * lambda * 1e-9 / (2 * L)) / 1000", units: "km/s",
        inputDomain: { N1: [0.005, 0.05], lambda: [400, 700], L: [5, 30], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "part", varName: "v₁/v_E", canonicalExpr: "c * sqrt(N1 * lambda * 1e-9 / (2 * L)) / 1000 / v_E", units: "",
        inputDomain: { N1: [0.005, 0.05], lambda: [400, 700], L: [5, 30], v_E: [29, 31], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "v2", varName: "v₂", canonicalExpr: "c * sqrt(N2 * lambda * 1e-9 / (2 * L)) / 1000", units: "km/s",
        inputDomain: { N2: [0.005, 0.05], lambda: [400, 700], L: [5, 30], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "v2",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["length-contraction"],
    difficulty: "challenge",
    equationSlugs: ["fitzgerald-lorentz-contraction"],
    inputs: {
      L: { value: 11, units: "m" },
      D: { value: 12742, units: "km" },
      v: { value: 29.8, units: "km/s" },
      c: C_INPUT,
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "a" } },
      { id: "part", varName: "δ", canonicalExpr: "(v * 1000 / c)^2 / 2 * 1e9", units: "10⁻⁹",
        inputDomain: { v: [10, 60], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "arm", varName: "ΔL", canonicalExpr: "L * (v * 1000 / c)^2 / 2 * 1e9", units: "nm",
        inputDomain: { L: [5, 30], v: [10, 60], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "earth", varName: "ΔD", canonicalExpr: "D * 1000 * (v * 1000 / c)^2 / 2 * 100", units: "cm",
        inputDomain: { D: [12000, 13000], v: [10, 60], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "earth",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["fringe-shift-on-turning", "fringe-shift-with-angle"],
    inputs: {
      L: { value: 21, units: "m" },
      lambda: { value: 546.1, units: "nm" },
      v: { value: 29.8, units: "km/s" },
      A: { value: 0.001, units: "" },
      w: { value: 300, units: "km/s" },
      c: C_INPUT,
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "b" } },
      { id: "change", varName: "ΔN", canonicalExpr: "2 * L / (lambda * 1e-9) * (v * 1000 / c)^2", units: "",
        inputDomain: { L: [10, 30], lambda: [400, 700], v: [10, 60], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "vmax", varName: "v_max", canonicalExpr: "c * sqrt(A * lambda * 1e-9 / L) / 1000", units: "km/s",
        inputDomain: { A: [0.0005, 0.01], L: [10, 30], lambda: [400, 700], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "fast", varName: "A₃₀₀", canonicalExpr: "L / (lambda * 1e-9) * (w * 1000 / c)^2", units: "",
        inputDomain: { L: [10, 30], lambda: [400, 700], w: [100, 400], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "vmax",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
