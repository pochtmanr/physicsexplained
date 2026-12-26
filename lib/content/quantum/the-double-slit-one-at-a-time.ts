// Quantum § 05 · the-double-slit-one-at-a-time — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/. Standards: docs/quantum/charter.md.
import type { Equation, Problem, ProblemStep } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "the-double-slit-one-at-a-time";
const SOLVERS = `lib/problems/quantum/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-jonsson-fringes`;
const P_MEDIUM = `${TOPIC}-medium-two-unequal-slits`;
const P_HARD = `${TOPIC}-hard-one-electron-in-flight`;
const P_CHALLENGE = `${TOPIC}-challenge-ninety-percent-of-a-path`;
const P_EXAM = `${TOPIC}-exam-fullerenes-and-giants`;

const EQ = {
  spacing: "matter-fringe-spacing",
  sum: "two-path-probability",
  contrast: "fringe-visibility-contrast",
  duality: "path-visibility-duality",
} as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  ElectronBuildupScene: {
    namespace: "electronBuildup",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "electrons", color: "var(--color-cyan)" },
      { key: "labTime" },
      { key: "fringe", color: "var(--color-mint)" },
      { key: "bars", color: "var(--color-cyan)" },
      { key: "added", color: "var(--color-amber)" },
    ],
    controls: [{ key: "cover" }, { key: "frames" }, { key: "time" }],
    formulas: [
      { key: "wavelength", tex: "\\lambda = \\dfrac{h}{p} = \\dfrac{h}{\\sqrt{2 m_e K}}" },
      { key: "open", tex: "P = |\\psi_1 + \\psi_2|^2" },
      { key: "fringe", tex: "\\Delta\\theta = \\dfrac{\\lambda}{d}" },
    ],
    trySteps: 3,
    terms: ["matter-wave", "probability-amplitude", "de-broglie-wavelength"],
    physicists: ["akira-tonomura", "claus-jonsson", "richard-feynman"],
    equations: [EQ.spacing, EQ.sum],
    problems: [P_EASY, P_HARD],
  },
  TwoPathPhasorScene: {
    namespace: "twoPathPhasor",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "arrows" },
      { key: "pathDifference" },
      { key: "phase", color: "var(--color-mint)" },
      { key: "added", color: "var(--color-cyan)" },
      { key: "squares", color: "var(--color-amber)" },
    ],
    controls: [{ key: "point" }, { key: "spacing" }, { key: "jump" }],
    formulas: [
      { key: "phase", tex: "\\varphi = \\dfrac{2\\pi}{\\lambda}\\,d\\sin\\theta \\approx \\dfrac{2\\pi d\\,y}{\\lambda L}" },
      { key: "sum", tex: "|\\psi_1 + \\psi_2|^2 = |\\psi_1|^2 + |\\psi_2|^2 + 2|\\psi_1||\\psi_2|\\cos\\varphi" },
      { key: "squares", tex: "P_1 + P_2 = |\\psi_1|^2 + |\\psi_2|^2" },
    ],
    trySteps: 3,
    terms: ["probability-amplitude", "matter-wave"],
    physicists: ["claus-jonsson", "richard-feynman"],
    equations: [EQ.sum, EQ.spacing],
    problems: [P_MEDIUM, P_EASY],
  },
  WhichPathScene: {
    namespace: "whichPath",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "distinguishability", color: "var(--color-amber)" },
      { key: "visibility", color: "var(--color-cyan)" },
      { key: "guess" },
      { key: "limit", color: "var(--color-mint)" },
      { key: "hits" },
      { key: "pattern", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "record" }, { key: "sort" }],
    formulas: [
      { key: "duality", tex: "D^2 + V^2 \\le 1" },
      { key: "pattern", tex: "P = 2A^2\\,(1 + V\\cos\\varphi)" },
      { key: "guess", tex: "p_{\\text{right}} = \\tfrac{1}{2}(1 + D)" },
    ],
    trySteps: 3,
    terms: ["which-path-information", "fringe-visibility", "complementarity", "quantum-eraser"],
    physicists: ["niels-bohr"],
    equations: [EQ.duality, EQ.contrast],
    problems: [P_CHALLENGE, P_MEDIUM],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: EQ.spacing,
    latex: "\\Delta y = \\frac{\\lambda L}{d},\\qquad \\lambda = \\frac{h}{p}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "Dy", tex: "\\Delta y", unit: "m" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "L", tex: "L", unit: "m" },
      { key: "d", tex: "d", unit: "m" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "p", tex: "p", unit: "kg·m/s" },
    ],
  },
  {
    slug: EQ.sum,
    latex: "P = |\\psi_1 + \\psi_2|^2 = P_1 + P_2 + 2\\sqrt{P_1 P_2}\\,\\cos\\varphi",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "P", tex: "P", unit: "1" },
      { key: "P1", tex: "P_1", unit: "1" },
      { key: "P2", tex: "P_2", unit: "1" },
      { key: "phi", tex: "\\varphi", unit: "rad" },
    ],
  },
  {
    slug: EQ.contrast,
    latex: "V = \\frac{P_{\\max} - P_{\\min}}{P_{\\max} + P_{\\min}}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "V", tex: "V", unit: "1" },
      { key: "P_max", tex: "P_{\\max}", unit: "1" },
      { key: "P_min", tex: "P_{\\min}", unit: "1" },
    ],
  },
  {
    slug: EQ.duality,
    latex: "D^2 + V^2 \\le 1",
    relatedTopicSlugs: [TOPIC],
  },
  {
    slug: "two-slit-phase-difference",
    latex: "\\varphi = \\frac{2\\pi}{\\lambda}\\,d\\sin\\theta",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "phi", tex: "\\varphi", unit: "rad" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "d", tex: "d", unit: "m" },
      { key: "theta", tex: "\\theta", unit: "rad" },
    ],
  },
];

const choice = (id: string, correct: "a" | "b" | "c" | "d"): ProblemStep => ({
  id, varName: id, canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
  answer: { kind: "choice", correct },
});

const BETA = "sqrt(1 - 1 / (1 + K / mc2)^2)";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: [EQ.spacing],
    inputs: {
      lambda: { value: 5.36, units: "pm" },
      L: { value: 0.35, units: "m" },
      d: { value: 2.0, units: "µm" },
      M: { value: 100, units: "" },
    },
    steps: [
      choice("approach", "b"),
      { id: "dy", varName: "Δy", canonicalExpr: "lambda * L / d", units: "µm",
        inputDomain: { lambda: [1, 50], L: [0.1, 2], d: [0.2, 10] }, toleranceRel: 1e-6 },
      { id: "image", varName: "Y", canonicalExpr: "M * lambda * L / d / 1000", units: "mm",
        inputDomain: { M: [10, 2000], lambda: [1, 50], L: [0.1, 2], d: [0.2, 10] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "image",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: [EQ.sum, EQ.contrast],
    inputs: { R1: { value: 100, units: "1/min" }, R2: { value: 25, units: "1/min" } },
    steps: [
      choice("approach", "c"),
      { id: "R_max", varName: "R_max", canonicalExpr: "(sqrt(R1) + sqrt(R2))^2", units: "1/min",
        inputDomain: { R1: [50, 200], R2: [5, 40] }, toleranceRel: 1e-6 },
      { id: "R_min", varName: "R_min", canonicalExpr: "(sqrt(R1) - sqrt(R2))^2", units: "1/min",
        inputDomain: { R1: [50, 200], R2: [5, 40] }, toleranceRel: 1e-6 },
      { id: "V", varName: "V", canonicalExpr: "2 * sqrt(R1 * R2) / (R1 + R2)", units: "",
        inputDomain: { R1: [50, 200], R2: [5, 40] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "V",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: [],
    inputs: {
      K: { value: 50.0, units: "keV" },
      mc2: { value: 511.0, units: "keV" },
      R: { value: 1000, units: "1/s" },
      L: { value: 1.5, units: "m" },
      c: { value: 2.998e8, units: "m/s" },
    },
    steps: [
      choice("approach", "a"),
      { id: "beta", varName: "v/c", canonicalExpr: BETA, units: "",
        inputDomain: { K: [10, 300], mc2: [510, 512] }, toleranceRel: 1e-6 },
      { id: "gap", varName: "s", canonicalExpr: `c * ${BETA} / R / 1000`, units: "km",
        inputDomain: { c: [2.99e8, 3e8], K: [10, 300], mc2: [510, 512], R: [100, 5000] }, toleranceRel: 1e-6 },
      { id: "N", varName: "N", canonicalExpr: `R * L / (c * ${BETA}) * 1e5`, units: "10⁻⁵",
        inputDomain: { R: [100, 5000], L: [0.5, 3], c: [2.99e8, 3e8], K: [10, 300], mc2: [510, 512] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "N",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: [EQ.duality, EQ.contrast],
    inputs: { w: { value: 0.9, units: "" } },
    steps: [
      choice("approach", "d"),
      { id: "D", varName: "D", canonicalExpr: "2 * w - 1", units: "",
        inputDomain: { w: [0.55, 0.98] }, toleranceRel: 1e-6 },
      { id: "V", varName: "V", canonicalExpr: "sqrt(1 - (2 * w - 1)^2)", units: "",
        inputDomain: { w: [0.55, 0.98] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "P_min/P_max", canonicalExpr: "(1 - sqrt(1 - (2 * w - 1)^2)) / (1 + sqrt(1 - (2 * w - 1)^2))", units: "",
        inputDomain: { w: [0.6, 0.98] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["de-broglie-relation", EQ.spacing],
    inputs: {
      m: { value: 720, units: "u" },
      v: { value: 220, units: "m/s" },
      d: { value: 100, units: "nm" },
      L: { value: 1.25, units: "m" },
      M: { value: 25000, units: "u" },
      lambda_M: { value: 53, units: "fm" },
      h: { value: 6.626e-34, units: "J·s" },
      u: { value: 1.6605e-27, units: "kg" },
    },
    steps: [
      choice("approach", "b"),
      { id: "lambda", varName: "λ", canonicalExpr: "h / (m * u * v) * 1e12", units: "pm",
        inputDomain: { h: [6.6e-34, 6.65e-34], m: [100, 2000], u: [1.66e-27, 1.661e-27], v: [50, 500] }, toleranceRel: 1e-6 },
      { id: "dy", varName: "Δy", canonicalExpr: "h / (m * u * v) * L / (d * 1e-9) * 1e6", units: "µm",
        inputDomain: { h: [6.6e-34, 6.65e-34], m: [100, 2000], u: [1.66e-27, 1.661e-27], v: [50, 500], L: [0.5, 2], d: [50, 300] }, toleranceRel: 1e-6 },
      choice("photon", "c"),
      { id: "v_M", varName: "v_M", canonicalExpr: "h / (M * u * lambda_M * 1e-15)", units: "m/s",
        inputDomain: { h: [6.6e-34, 6.65e-34], M: [5000, 50000], u: [1.66e-27, 1.661e-27], lambda_M: [20, 200] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "v_M",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
