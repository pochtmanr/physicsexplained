// Classical mechanics § 01 · non-inertial-frames — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/classical-mechanics/<topic>/<id>.json. Standards: docs/classical-mechanics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "non-inertial-frames";
const SOLVERS = `lib/problems/classical-mechanics/${TOPIC}`;

const P_LIFT = "non-inertial-frames-easy-apparent-weight-in-a-rising-lift";
const P_CAR = "non-inertial-frames-medium-pendulum-in-an-accelerating-car";
const P_STATION = "non-inertial-frames-hard-spin-rate-of-a-space-station";
const P_TURNTABLE = "non-inertial-frames-exam-coriolis-and-centrifugal-on-a-turntable";
const P_PARIS = "non-inertial-frames-challenge-foucault-pendulum-in-paris";

export const guides: Readonly<Record<string, FigureGuide>> = {
  CarouselScene: {
    namespace: "carousel",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "pull", color: "var(--color-mint)" },
      { key: "centrifugal", color: "var(--color-amber)" },
      { key: "coriolis", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "frame" }, { key: "omega" }, { key: "scrub" }],
    formulas: [
      { key: "centrifugal", tex: "a_{\\text{cf}} = \\Omega^2 r" },
      { key: "balance", tex: "\\mathbf P - m\\,\\mathbf\\Omega \\times (\\mathbf\\Omega \\times \\mathbf r) = 0" },
    ],
    trySteps: 3,
    terms: ["centrifugal-force", "centripetal-force", "inertial-frame", "fictitious-force"],
    physicists: ["christiaan-huygens"],
    equations: ["centrifugal-force", "centripetal-force", "rotating-frame-second-law"],
    problems: [P_STATION],
  },
  CoriolisTurntableScene: {
    namespace: "coriolisTurntable",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "v0", color: "var(--color-cyan)" },
      { key: "path" },
      { key: "coriolis", color: "var(--color-magenta)" },
      { key: "centrifugal", color: "var(--color-amber)" },
    ],
    controls: [{ key: "omega" }, { key: "scrub" }],
    formulas: [
      { key: "coriolis", tex: "\\mathbf a_C = -2\\,\\mathbf\\Omega \\times \\mathbf v_{\\text{rot}}" },
      {
        key: "path",
        tex: "\\mathbf a_{\\text{rot}} = -2\\,\\mathbf\\Omega \\times \\mathbf v_{\\text{rot}} - \\mathbf\\Omega \\times (\\mathbf\\Omega \\times \\mathbf r)",
      },
    ],
    trySteps: 3,
    terms: ["coriolis-force", "centrifugal-force", "inertial-frame", "cross-product"],
    physicists: ["gaspard-gustave-de-coriolis"],
    equations: ["coriolis-force", "centrifugal-force", "rotating-frame-second-law"],
    problems: [P_TURNTABLE],
  },
  RotatingProjectileScene: {
    namespace: "rotatingProjectile",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "spin" },
      { key: "miss", color: "var(--color-mint)" },
      { key: "centrifugal", color: "var(--color-amber)" },
      { key: "coriolis", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "radius" }, { key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "spin", tex: "\\Omega = \\sqrt{\\dfrac{g}{r}}" },
      {
        key: "motion",
        tex: "\\mathbf a_{\\text{rot}} = -2\\,\\mathbf\\Omega \\times \\mathbf v_{\\text{rot}} - \\mathbf\\Omega \\times (\\mathbf\\Omega \\times \\mathbf r)",
      },
    ],
    trySteps: 3,
    terms: ["coriolis-force", "centrifugal-force", "weight"],
    physicists: ["gaspard-gustave-de-coriolis"],
    equations: ["centrifugal-force", "coriolis-force", "rotating-frame-second-law"],
    problems: [P_STATION],
  },
  CoriolisGlobeScene: {
    namespace: "coriolisGlobe",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "vertical", color: "var(--color-magenta)" },
      { key: "accel" },
      { key: "drift", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "latitude" }],
    formulas: [
      { key: "vertical", tex: "\\Omega_\\perp = \\Omega\\sin\\varphi" },
      { key: "accel", tex: "a = 2\\,\\Omega\\,v\\sin\\varphi" },
    ],
    trySteps: 3,
    terms: ["coriolis-force", "angular-velocity", "vector"],
    physicists: ["gaspard-gustave-de-coriolis", "simeon-denis-poisson"],
    equations: ["coriolis-horizontal-acceleration", "coriolis-force"],
    problems: [P_PARIS],
  },
  FoucaultPendulumScene: {
    namespace: "foucaultPendulum",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "turned", color: "var(--color-magenta)" },
      { key: "rate" },
      { key: "period", color: "var(--color-amber)" },
    ],
    controls: [{ key: "latitude" }, { key: "scrub" }],
    formulas: [
      { key: "period", tex: "T_F = \\dfrac{23.93\\ \\text{h}}{\\sin\\varphi}" },
      { key: "rate", tex: "\\Omega_\\perp = \\Omega\\sin\\varphi" },
    ],
    trySteps: 3,
    terms: ["foucault-pendulum", "coriolis-force"],
    physicists: ["leon-foucault"],
    equations: ["foucault-period", "coriolis-horizontal-acceleration"],
    problems: [P_PARIS],
  },
};

const OMEGA = { key: "Omega", tex: "\\Omega", unit: "rad/s" };
const OMEGA_VECTOR = { key: "Omega", tex: "\\mathbf\\Omega", unit: "rad/s" };
const MASS = { key: "m", tex: "m", unit: "kg" };
const LATITUDE = { key: "phi", tex: "\\varphi", unit: "°" };

export const equations: readonly Equation[] = [
  {
    slug: "fictitious-force-linear",
    latex: "\\mathbf F_{\\text{fict}} = -m\\,\\mathbf a_{\\text{frame}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "F_fict", tex: "\\mathbf F_{\\text{fict}}", unit: "N" },
      MASS,
      { key: "a_frame", tex: "\\mathbf a_{\\text{frame}}", unit: "m/s²" },
    ],
    forms: [],
    relatedEquations: ["newtons-second-law", "accelerating-frame-tilt", "rotating-frame-second-law"],
    terms: ["fictitious-force", "inertial-frame"],
  },
  {
    slug: "accelerating-frame-tilt",
    latex: "\\tan\\theta = \\frac{a}{g}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "theta", tex: "\\theta", unit: "°" },
      { key: "a", tex: "a", unit: "m/s²" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
    ],
    forms: [{ solvesFor: "a", tex: "a = g\\tan\\theta" }],
    relatedEquations: ["fictitious-force-linear"],
    terms: ["fictitious-force", "weight"],
  },
  {
    slug: "rotating-frame-derivative",
    latex:
      "\\left(\\frac{d\\mathbf A}{dt}\\right)_{\\text{in}} = \\left(\\frac{d\\mathbf A}{dt}\\right)_{\\text{rot}} + \\mathbf\\Omega \\times \\mathbf A",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "A", tex: "\\mathbf A", unit: "any" },
      { key: "dA_in", tex: "(d\\mathbf A/dt)_{\\text{in}}", unit: "unit of A per s" },
      { key: "dA_rot", tex: "(d\\mathbf A/dt)_{\\text{rot}}", unit: "unit of A per s" },
      OMEGA_VECTOR,
    ],
    forms: [],
    relatedEquations: ["rotating-frame-second-law", "coriolis-force"],
    terms: ["cross-product", "angular-velocity", "inertial-frame"],
  },
  {
    slug: "rotating-frame-second-law",
    latex:
      "m\\,\\mathbf a_{\\text{rot}} = \\mathbf F - 2m\\,\\mathbf\\Omega \\times \\mathbf v_{\\text{rot}} - m\\,\\mathbf\\Omega \\times (\\mathbf\\Omega \\times \\mathbf r) - m\\,\\frac{d\\mathbf\\Omega}{dt} \\times \\mathbf r",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      MASS,
      { key: "a_rot", tex: "\\mathbf a_{\\text{rot}}", unit: "m/s²" },
      { key: "F", tex: "\\mathbf F", unit: "N" },
      OMEGA_VECTOR,
      { key: "v_rot", tex: "\\mathbf v_{\\text{rot}}", unit: "m/s" },
      { key: "r", tex: "\\mathbf r", unit: "m" },
      { key: "dOmega_dt", tex: "d\\mathbf\\Omega/dt", unit: "rad/s²" },
    ],
    forms: [],
    relatedEquations: ["newtons-second-law", "rotating-frame-derivative", "coriolis-force", "centrifugal-force", "euler-force", "fictitious-force-linear"],
    terms: ["fictitious-force", "coriolis-force", "centrifugal-force", "inertial-frame"],
  },
  {
    slug: "centrifugal-force",
    latex: "F_{\\text{cf}} = m\\,\\Omega^2 r",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "F_cf", tex: "F_{\\text{cf}}", unit: "N" }, MASS, OMEGA, { key: "r", tex: "r", unit: "m" }],
    forms: [
      { solvesFor: "Omega", tex: "\\Omega = \\sqrt{\\frac{F_{\\text{cf}}}{m\\,r}}" },
      { solvesFor: "r", tex: "r = \\frac{F_{\\text{cf}}}{m\\,\\Omega^2}" },
      { solvesFor: "m", tex: "m = \\frac{F_{\\text{cf}}}{\\Omega^2 r}" },
    ],
    relatedEquations: ["rotating-frame-second-law", "centripetal-force", "coriolis-force", "angular-speed-from-period"],
    terms: ["centrifugal-force", "fictitious-force", "centripetal-force"],
  },
  {
    slug: "coriolis-force",
    latex: "\\mathbf F_{\\text{C}} = -2m\\,\\mathbf\\Omega \\times \\mathbf v_{\\text{rot}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "F_C", tex: "\\mathbf F_{\\text{C}}", unit: "N" },
      MASS,
      OMEGA_VECTOR,
      { key: "v_rot", tex: "\\mathbf v_{\\text{rot}}", unit: "m/s" },
    ],
    forms: [],
    relatedEquations: ["rotating-frame-second-law", "centrifugal-force", "coriolis-horizontal-acceleration", "rotating-frame-derivative", "foucault-period"],
    terms: ["coriolis-force", "fictitious-force", "cross-product"],
  },
  {
    slug: "euler-force",
    latex: "\\mathbf F_{\\text{E}} = -m\\,\\frac{d\\mathbf\\Omega}{dt} \\times \\mathbf r",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "F_E", tex: "\\mathbf F_{\\text{E}}", unit: "N" },
      MASS,
      { key: "dOmega_dt", tex: "d\\mathbf\\Omega/dt", unit: "rad/s²" },
      { key: "r", tex: "\\mathbf r", unit: "m" },
    ],
    forms: [],
    relatedEquations: ["rotating-frame-second-law"],
    terms: ["fictitious-force", "angular-velocity"],
  },
  {
    slug: "coriolis-horizontal-acceleration",
    latex: "a = 2\\,\\Omega\\,v\\sin\\varphi",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "a", tex: "a", unit: "m/s²" },
      { ...OMEGA, value: "7.2921 \\times 10^{-5}" },
      { key: "v", tex: "v", unit: "m/s" },
      LATITUDE,
    ],
    forms: [
      { solvesFor: "v", tex: "v = \\frac{a}{2\\,\\Omega\\sin\\varphi}" },
      { solvesFor: "phi", tex: "\\varphi = \\arcsin\\frac{a}{2\\,\\Omega\\,v}" },
    ],
    relatedEquations: ["coriolis-force", "foucault-period"],
    terms: ["coriolis-force", "angular-velocity"],
  },
  {
    slug: "foucault-period",
    latex: "T_F = \\frac{T_{\\text{sid}}}{\\sin\\varphi}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "T_F", tex: "T_F", unit: "h" },
      { key: "T_sid", tex: "T_{\\text{sid}}", unit: "h", value: "23.9345" },
      LATITUDE,
    ],
    forms: [{ solvesFor: "phi", tex: "\\varphi = \\arcsin\\frac{T_{\\text{sid}}}{T_F}" }],
    relatedEquations: ["coriolis-horizontal-acceleration", "coriolis-force"],
    terms: ["foucault-pendulum", "coriolis-force"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: P_LIFT,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["fictitious-force-linear", "weight-equation"],
    inputs: { m: { value: 70, units: "kg" }, a: { value: 2, units: "m/s²" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "F_fict", varName: "F_fict", canonicalExpr: "m * a", units: "N",
        inputDomain: { m: [35, 140], a: [1, 4] }, toleranceRel: 1e-6 },
      { id: "F_N", varName: "F_N", canonicalExpr: "m * (g + a)", units: "N",
        inputDomain: { m: [35, 140], a: [1, 4], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "F_N",
    solverPath: `${SOLVERS}/${P_LIFT}.ts`,
  },
  {
    id: P_CAR,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["fictitious-force-linear", "accelerating-frame-tilt", "weight-equation"],
    inputs: { m: { value: 0.2, units: "kg" }, a: { value: 3, units: "m/s²" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "theta", varName: "theta", canonicalExpr: "atan(a / g)", units: "rad",
        inputDomain: { a: [1.5, 6], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
      { id: "F_T", varName: "F_T", canonicalExpr: "m * sqrt(g^2 + a^2)", units: "N",
        inputDomain: { m: [0.1, 0.4], a: [1.5, 6], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "F_T",
    solverPath: `${SOLVERS}/${P_CAR}.ts`,
  },
  {
    id: P_STATION,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["centrifugal-force", "angular-speed-from-period", "tangential-speed"],
    inputs: { r: { value: 100, units: "m" }, g: { value: 9.80665, units: "m/s²" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "omega", varName: "Omega", canonicalExpr: "sqrt(g / r)", units: "rad/s",
        inputDomain: { r: [50, 200], g: [9.8, 9.8] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "T", varName: "T", canonicalExpr: "2 * PI * sqrt(r / g)", units: "s",
        inputDomain: { r: [50, 200], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
      { id: "v", varName: "v", canonicalExpr: "sqrt(g * r)", units: "m/s",
        inputDomain: { r: [50, 200], g: [9.8, 9.8] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T",
    solverPath: `${SOLVERS}/${P_STATION}.ts`,
  },
  {
    id: P_TURNTABLE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["coriolis-force", "centrifugal-force"],
    inputs: { m: { value: 0.1, units: "kg" }, Omega: { value: 3, units: "rad/s" }, v: { value: 2, units: "m/s" }, r: { value: 0.5, units: "m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "F_cor", varName: "F_cor", canonicalExpr: "2 * m * Omega * v", units: "N",
        inputDomain: { m: [0.05, 0.2], Omega: [1.5, 6], v: [1, 4] }, toleranceRel: 1e-6 },
      { id: "F_cf", varName: "F_cf", canonicalExpr: "m * Omega^2 * r", units: "N",
        inputDomain: { m: [0.05, 0.2], Omega: [1.5, 6], r: [0.25, 1] }, toleranceRel: 1e-6 },
      { id: "a_cor", varName: "a_cor", canonicalExpr: "2 * Omega * v", units: "m/s²",
        inputDomain: { Omega: [1.5, 6], v: [1, 4] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "F_cor",
    solverPath: `${SOLVERS}/${P_TURNTABLE}.ts`,
  },
  {
    id: P_PARIS,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["foucault-period"],
    inputs: { T_day: { value: 23.93, units: "h" }, lat: { value: 0.8526, units: "rad" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "T_F", varName: "T_F", canonicalExpr: "T_day / sin(lat)", units: "h",
        inputDomain: { T_day: [11.96, 47.86], lat: [0.4263, 1.705] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "rate", varName: "rate", canonicalExpr: "360 * sin(lat) / T_day", units: "°/h",
        inputDomain: { T_day: [11.96, 47.86], lat: [0.4263, 1.705] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T_F",
    solverPath: `${SOLVERS}/${P_PARIS}.ts`,
  },
];
