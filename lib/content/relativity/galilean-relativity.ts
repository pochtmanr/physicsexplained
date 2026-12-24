// Relativity § 04 · galilean-relativity — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/relativity/<topic>/<id>.json. Standards: docs/relativity/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "galilean-relativity";
const SOLVERS = `lib/problems/relativity/${TOPIC}`;

const P_EASY = "galilean-relativity-easy-stone-from-the-mast";
const P_MEDIUM = "galilean-relativity-medium-there-and-back-on-a-river";
const P_HARD = "galilean-relativity-hard-collision-from-a-boat";
const P_CHALLENGE = "galilean-relativity-challenge-acceleration-from-a-dropped-ball";
const P_EXAM = "galilean-relativity-exam-sound-and-light-on-a-train";

export const guides: Readonly<Record<string, FigureGuide>> = {
  ShipCabinDropScene: {
    namespace: "shipCabinDrop",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "fall" },
      { key: "miss", color: "var(--color-magenta)" },
      { key: "stone", color: "var(--color-cyan)" },
      { key: "ship" },
      { key: "tilt", color: "var(--color-amber)" },
      { key: "slow" },
    ],
    controls: [{ key: "speed" }, { key: "acceleration" }, { key: "scrub" }],
    formulas: [
      { key: "shore", tex: "x = vt, \\qquad y = h - \\tfrac{1}{2}gt^2" },
      { key: "cabin", tex: "x' = -\\tfrac{1}{2}at^2, \\qquad y' = h - \\tfrac{1}{2}gt^2" },
      { key: "miss", tex: "d = \\dfrac{a}{g}\\,h" },
    ],
    trySteps: 3,
    terms: ["galilean-invariance", "inertial-frame", "fictitious-force", "parabola"],
    physicists: ["galileo-galilei"],
    equations: ["accelerating-cabin-miss", "galilean-transformation", "fictitious-force-linear"],
    problems: [P_EASY, P_CHALLENGE],
  },
  InertialFramesScene: {
    namespace: "inertialFrames",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "angle" }, { key: "period" }, { key: "distance" }],
    controls: [{ key: "view" }, { key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "swing", tex: "\\theta(t) = \\theta_0\\cos\\!\\left(\\sqrt{g/L}\\;t\\right)" },
      { key: "track", tex: "x = vt + L\\sin\\theta" },
    ],
    trySteps: 3,
    terms: ["inertial-frame", "galilean-invariance"],
    physicists: ["isaac-newton", "galileo-galilei"],
    equations: ["galilean-acceleration-invariance", "newtons-second-law"],
    problems: [],
  },
  GalileanBoatScene: {
    namespace: "galileanBoat",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "shore", color: "var(--color-cyan)" },
      { key: "bankDistance", color: "var(--color-cyan)" },
      { key: "waterDistance", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "boat" }, { key: "current" }, { key: "scrub" }],
    formulas: [
      { key: "sum", tex: "u = u' + v" },
      { key: "positions", tex: "x = x' + vt" },
    ],
    trySteps: 3,
    terms: ["galilean-transformation", "velocity", "inertial-frame"],
    physicists: ["galileo-galilei"],
    equations: ["galilean-velocity-addition", "galilean-transformation"],
    problems: [P_MEDIUM],
  },
  MaxwellNotGalileanScene: {
    namespace: "maxwellNotGalilean",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "along" },
      { key: "against" },
      { key: "measured", color: "var(--color-amber)" },
      { key: "slow" },
    ],
    controls: [{ key: "wave" }, { key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "galileo", tex: "c'_{\\text{along}} = c - v, \\qquad c'_{\\text{against}} = c + v" },
      { key: "light", tex: "c'_{\\text{along}} = c'_{\\text{against}} = c" },
    ],
    trySteps: 3,
    terms: ["speed-of-light", "aether-luminiferous", "wave-equation", "galilean-invariance"],
    physicists: ["james-clerk-maxwell", "albert-einstein"],
    equations: ["wave-speed-in-moving-frame", "em-wave-equation-1d", "galilean-velocity-addition"],
    problems: [P_EXAM],
  },
};

const FRAME_SPEED = { key: "v", tex: "v", unit: "m/s" };
const FRAME_VELOCITY = { key: "v", tex: "\\mathbf v", unit: "m/s" };

export const equations: readonly Equation[] = [
  {
    slug: "galilean-transformation",
    latex: "x' = x - vt, \\qquad y' = y, \\qquad z' = z, \\qquad t' = t",
    relatedTopicSlugs: [TOPIC, "the-lorentz-transformation"],
    kind: "approximation",
    symbols: [
      { key: "x", tex: "x", unit: "m" },
      { key: "xp", tex: "x'", unit: "m" },
      { key: "y", tex: "y", unit: "m" },
      { key: "yp", tex: "y'", unit: "m" },
      { key: "t", tex: "t", unit: "s" },
      { key: "tp", tex: "t'", unit: "s" },
      FRAME_SPEED,
    ],
    forms: [
      { solvesFor: "x", tex: "x = x' + vt" },
      { solvesFor: "v", tex: "v = \\frac{x - x'}{t}" },
    ],
    relatedEquations: ["galilean-velocity-addition", "galilean-acceleration-invariance"],
    terms: ["galilean-transformation", "galilean-invariance", "inertial-frame", "absolute-time"],
  },
  {
    slug: "galilean-velocity-addition",
    latex: "u = u' + v",
    relatedTopicSlugs: [TOPIC, "velocity-addition"],
    kind: "approximation",
    symbols: [
      { key: "u", tex: "u", unit: "m/s" },
      { key: "up", tex: "u'", unit: "m/s" },
      FRAME_SPEED,
    ],
    forms: [
      { solvesFor: "up", tex: "u' = u - v" },
      { solvesFor: "v", tex: "v = u - u'" },
    ],
    relatedEquations: ["galilean-transformation", "wave-speed-in-moving-frame", "relative-velocity-1d"],
    terms: ["galilean-transformation", "velocity"],
  },
  {
    slug: "galilean-acceleration-invariance",
    latex: "\\mathbf a' = \\mathbf a",
    relatedTopicSlugs: [TOPIC, "newtons-three-laws", "non-inertial-frames"],
    kind: "derived",
    symbols: [
      { key: "a", tex: "\\mathbf a", unit: "m/s²" },
      { key: "ap", tex: "\\mathbf a'", unit: "m/s²" },
    ],
    forms: [],
    relatedEquations: ["galilean-transformation", "newtons-second-law", "fictitious-force-linear"],
    terms: ["acceleration", "galilean-invariance", "inertial-frame"],
  },
  {
    slug: "accelerating-cabin-miss",
    latex: "d = \\frac{a}{g}\\,h",
    relatedTopicSlugs: [TOPIC, "non-inertial-frames"],
    kind: "derived",
    symbols: [
      { key: "d", tex: "d", unit: "m" },
      { key: "a", tex: "a", unit: "m/s²" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "h", tex: "h", unit: "m" },
    ],
    forms: [
      { solvesFor: "a", tex: "a = \\frac{d}{h}\\,g" },
      { solvesFor: "h", tex: "h = \\frac{g}{a}\\,d" },
    ],
    relatedEquations: ["accelerating-frame-tilt", "fictitious-force-linear", "free-fall-time"],
    terms: ["fictitious-force", "inertial-frame", "acceleration"],
  },
  {
    slug: "momentum-in-moving-frame",
    latex: "\\mathbf P' = \\mathbf P - M\\mathbf v",
    relatedTopicSlugs: [TOPIC, "momentum-and-collisions"],
    kind: "derived",
    symbols: [
      { key: "P", tex: "\\mathbf P", unit: "kg·m/s" },
      { key: "Pp", tex: "\\mathbf P'", unit: "kg·m/s" },
      { key: "M", tex: "M", unit: "kg" },
      FRAME_VELOCITY,
    ],
    forms: [{ solvesFor: "P", tex: "\\mathbf P = \\mathbf P' + M\\mathbf v" }],
    relatedEquations: ["momentum-conservation", "galilean-velocity-addition", "linear-momentum"],
    terms: ["momentum", "center-of-mass", "galilean-invariance"],
  },
  {
    slug: "wave-speed-in-moving-frame",
    latex: "c'_{\\text{along}} = c - v, \\qquad c'_{\\text{against}} = c + v",
    relatedTopicSlugs: [TOPIC, "maxwell-and-the-speed-of-light", "michelson-morley"],
    kind: "approximation",
    symbols: [
      { key: "c_along", tex: "c'_{\\text{along}}", unit: "m/s" },
      { key: "c_against", tex: "c'_{\\text{against}}", unit: "m/s" },
      { key: "c", tex: "c", unit: "m/s" },
      FRAME_SPEED,
    ],
    forms: [
      { solvesFor: "v", tex: "v = \\frac{c'_{\\text{against}} - c'_{\\text{along}}}{2}" },
      { solvesFor: "c", tex: "c = \\frac{c'_{\\text{against}} + c'_{\\text{along}}}{2}" },
    ],
    relatedEquations: ["galilean-velocity-addition"],
    terms: ["wave-equation", "galilean-transformation", "speed-of-light", "aether-luminiferous"],
  },
];

const APPROACH = {
  id: "approach",
  varName: "approach",
  canonicalExpr: "0",
  units: "",
  inputDomain: {},
  toleranceRel: 1e-6,
} as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["free-fall-time", "galilean-velocity-addition"],
    inputs: { h: { value: 20, units: "m" }, v: { value: 5, units: "m/s" }, g: { value: 9.81, units: "m/s²" } },
    steps: [
      { ...APPROACH, answer: { kind: "choice", correct: "c" } },
      { id: "T", varName: "T", canonicalExpr: "sqrt(2 * h / g)", units: "s",
        inputDomain: { h: [1, 50], g: [9.7, 9.9] }, toleranceRel: 1e-6 },
      { id: "x", varName: "x", canonicalExpr: "v * sqrt(2 * h / g)", units: "m",
        inputDomain: { v: [1, 20], h: [1, 50], g: [9.7, 9.9] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "x",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["michelson-morley"],
    difficulty: "medium",
    equationSlugs: ["galilean-velocity-addition"],
    inputs: { L: { value: 1600, units: "m" }, w: { value: 5, units: "m/s" }, v: { value: 3, units: "m/s" } },
    steps: [
      { ...APPROACH, answer: { kind: "choice", correct: "a" } },
      { id: "u_down", varName: "u_down", canonicalExpr: "w + v", units: "m/s",
        inputDomain: { w: [5, 12], v: [1, 4] }, toleranceRel: 1e-6 },
      { id: "u_up", varName: "u_up", canonicalExpr: "w - v", units: "m/s",
        inputDomain: { w: [5, 12], v: [1, 4] }, toleranceRel: 1e-6 },
      { id: "t_total", varName: "t", canonicalExpr: "L / (w + v) + L / (w - v)", units: "s",
        inputDomain: { L: [100, 5000], w: [5, 12], v: [1, 4] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "t_total",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["momentum-and-collisions"],
    difficulty: "hard",
    equationSlugs: ["momentum-in-moving-frame", "galilean-velocity-addition"],
    inputs: { m1: { value: 0.2, units: "kg" }, m2: { value: 0.1, units: "kg" }, u1: { value: 3, units: "m/s" } },
    steps: [
      { ...APPROACH, answer: { kind: "choice", correct: "d" } },
      { id: "V", varName: "V", canonicalExpr: "m1 * u1 / (m1 + m2)", units: "m/s",
        inputDomain: { m1: [0.1, 1], m2: [0.1, 1], u1: [1, 10] }, toleranceRel: 1e-6 },
      { id: "u1_boat", varName: "u₁′", canonicalExpr: "u1 - m1 * u1 / (m1 + m2)", units: "m/s",
        inputDomain: { m1: [0.1, 1], m2: [0.1, 1], u1: [1, 10] }, toleranceRel: 1e-6 },
      { id: "w1", varName: "w₁", canonicalExpr: "2 * m1 * u1 / (m1 + m2) - u1", units: "m/s",
        inputDomain: { m1: [0.1, 1], m2: [0.1, 1], u1: [1, 10] }, toleranceRel: 1e-6 },
      { id: "w2", varName: "w₂", canonicalExpr: "2 * m1 * u1 / (m1 + m2)", units: "m/s",
        inputDomain: { m1: [0.1, 1], m2: [0.1, 1], u1: [1, 10] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "w2",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["non-inertial-frames"],
    difficulty: "challenge",
    equationSlugs: ["accelerating-cabin-miss", "free-fall-time"],
    inputs: {
      h: { value: 1.8, units: "m" },
      d: { value: 0.22, units: "m" },
      v: { value: 12, units: "m/s" },
      g: { value: 9.81, units: "m/s²" },
    },
    steps: [
      { ...APPROACH, answer: { kind: "choice", correct: "b" } },
      { id: "T", varName: "T", canonicalExpr: "sqrt(2 * h / g)", units: "s",
        inputDomain: { h: [1, 3], g: [9.7, 9.9] }, toleranceRel: 1e-6 },
      { id: "a", varName: "a", canonicalExpr: "g * d / h", units: "m/s²",
        inputDomain: { h: [1, 3], d: [0.05, 0.5], g: [9.7, 9.9] }, toleranceRel: 1e-6 },
      { id: "s", varName: "s", canonicalExpr: "v * sqrt(2 * h / g) + d", units: "m",
        inputDomain: { v: [5, 30], h: [1, 3], d: [0.05, 0.5], g: [9.7, 9.9] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "s",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["maxwell-and-the-speed-of-light", "michelson-morley"],
    difficulty: "exam",
    equationSlugs: ["wave-speed-in-moving-frame"],
    inputs: {
      v: { value: 80, units: "m/s" },
      c_s: { value: 343, units: "m/s" },
      L: { value: 100, units: "m" },
      c: { value: 2.998e8, units: "m/s" },
    },
    steps: [
      { ...APPROACH, answer: { kind: "choice", correct: "a" } },
      { id: "s_along", varName: "c′", canonicalExpr: "c_s - v", units: "m/s",
        inputDomain: { c_s: [330, 350], v: [10, 100] }, toleranceRel: 1e-6 },
      { id: "t_out", varName: "t_out", canonicalExpr: "L / (c_s - v)", units: "s",
        inputDomain: { L: [10, 200], c_s: [330, 350], v: [10, 100] }, toleranceRel: 1e-6 },
      { id: "t_total", varName: "t", canonicalExpr: "L / (c_s - v) + L / (c_s + v)", units: "s",
        inputDomain: { L: [10, 200], c_s: [330, 350], v: [10, 100] }, toleranceRel: 1e-6 },
      { id: "excess_sound", varName: "δ_sound", canonicalExpr: "100 * (1 / (1 - (v / c_s)^2) - 1)", units: "%",
        inputDomain: { c_s: [330, 350], v: [10, 100] }, toleranceRel: 1e-6 },
      { id: "excess_light", varName: "δ_light", canonicalExpr: "(v / c)^2 * 1e14", units: "10⁻¹⁴",
        inputDomain: { c: [2.99e8, 3e8], v: [10, 100] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "excess_light",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
