// Relativity § 04 · relative-simultaneity — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/relativity/<topic>/<id>.json. Standards: docs/relativity/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "relative-simultaneity";
const SOLVERS = `lib/problems/relativity/${TOPIC}`;

const P_EASY = "relative-simultaneity-easy-clocks-on-a-fast-train";
const P_MEDIUM = "relative-simultaneity-medium-strikes-seen-from-the-train";
const P_HARD = "relative-simultaneity-hard-two-flashes-one-watch";
const P_CHALLENGE = "relative-simultaneity-challenge-turning-the-order-round";
const P_EXAM = "relative-simultaneity-exam-clocks-round-the-equator";

export const guides: Readonly<Record<string, FigureGuide>> = {
  TrainAndPlatformScene: {
    namespace: "trainAndPlatform",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "atP", color: "var(--color-cyan)" },
      { key: "frontAtT", color: "var(--color-magenta)" },
      { key: "rearAtT", color: "var(--color-magenta)" },
      { key: "length" },
      { key: "slowed" },
    ],
    controls: [{ key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "front", tex: "t_{\\text{front}} = \\dfrac{L/2}{c + v}" },
      { key: "rear", tex: "t_{\\text{rear}} = \\dfrac{L/2}{c - v}" },
    ],
    trySteps: 3,
    terms: ["simultaneity-relative", "inertial-frame", "speed-of-light", "length-contraction"],
    physicists: ["albert-einstein"],
    equations: ["light-signal-synchronisation", "relativity-of-simultaneity"],
    problems: [P_HARD],
  },
  TwoFrameLightningScene: {
    namespace: "twoFrameLightning",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "gap", color: "var(--color-magenta)" },
      { key: "tripsTrain", color: "var(--color-magenta)" },
      { key: "trips", color: "var(--color-cyan)" },
      { key: "length" },
      { key: "clocks" },
      { key: "slowed" },
    ],
    controls: [{ key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "gap", tex: "\\Delta t' = -\\,\\dfrac{\\gamma v\\,\\Delta x}{c^2}" },
      { key: "clocks", tex: "t'_{\\text{rear}} - t'_{\\text{front}} = \\dfrac{v L_0}{c^2}" },
      { key: "contraction", tex: "L = \\dfrac{L_0}{\\gamma}" },
    ],
    trySteps: 3,
    terms: ["simultaneity-relative", "two-postulates", "length-contraction", "inertial-frame"],
    physicists: ["albert-einstein"],
    equations: ["relativity-of-simultaneity", "leading-clocks-lag"],
    problems: [P_EASY, P_MEDIUM, P_HARD],
  },
  SpacetimeDiagramScene: {
    namespace: "simultaneityDiagram",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "tA", color: "var(--color-magenta)" },
      { key: "tB", color: "var(--color-magenta)" },
      { key: "gap" },
    ],
    controls: [{ key: "beta" }],
    formulas: [
      { key: "slice", tex: "ct = ct_0 + \\beta\\,(x - x_0)" },
      { key: "gap", tex: "\\Delta t' = \\gamma\\left(\\Delta t - \\dfrac{v\\,\\Delta x}{c^2}\\right)" },
    ],
    trySteps: 3,
    terms: ["spacetime", "simultaneity-relative", "lorentz-transformation", "world-line"],
    physicists: ["hermann-minkowski"],
    equations: ["time-interval-between-frames", "relativity-of-simultaneity"],
    problems: [P_MEDIUM],
  },
  SimultaneitySliderScene: {
    namespace: "simultaneitySlider",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "still", color: "var(--color-cyan)" },
      { key: "towardA", color: "var(--color-magenta)" },
      { key: "towardB", color: "var(--color-mint)" },
      { key: "link" },
      { key: "order" },
    ],
    controls: [{ key: "speed" }, { key: "delay" }],
    formulas: [
      { key: "gap", tex: "\\Delta t' = \\gamma\\left(\\Delta t - \\dfrac{v\\,\\Delta x}{c^2}\\right)" },
      { key: "limit", tex: "v = \\dfrac{c^2\\,\\Delta t}{\\Delta x} < c" },
    ],
    trySteps: 3,
    terms: ["spacelike", "timelike", "invariant-interval", "simultaneity-relative"],
    physicists: ["albert-einstein", "hermann-minkowski"],
    equations: ["time-interval-between-frames", "frame-of-simultaneity", "interval-between-events"],
    problems: [P_CHALLENGE],
  },
};

const C = { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" };
const V = { key: "v", tex: "v", unit: "m/s" };
const GAMMA = { key: "gamma", tex: "\\gamma", unit: "1" };
const DT = { key: "dt", tex: "\\Delta t", unit: "s" };
const DX = { key: "dx", tex: "\\Delta x", unit: "m" };
const DT_PRIME = { key: "dt_prime", tex: "\\Delta t'", unit: "s" };

export const equations: readonly Equation[] = [
  {
    slug: "light-signal-synchronisation",
    latex: "t_B = \\frac{t_A + t_A'}{2}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "t_B", tex: "t_B", unit: "s" },
      { key: "t_A", tex: "t_A", unit: "s" },
      { key: "t_A_prime", tex: "t_A'", unit: "s" },
    ],
    forms: [],
    relatedEquations: ["relativity-of-simultaneity", "leading-clocks-lag"],
    terms: ["simultaneity-relative", "speed-of-light", "inertial-frame"],
  },
  {
    slug: "relativity-of-simultaneity",
    latex: "\\Delta t' = -\\,\\frac{\\gamma v\\,\\Delta x}{c^2}",
    relatedTopicSlugs: [TOPIC, "the-lorentz-transformation"],
    kind: "derived",
    symbols: [DT_PRIME, GAMMA, V, DX, C],
    forms: [{ solvesFor: "dx", tex: "\\Delta x = -\\,\\frac{c^2\\,\\Delta t'}{\\gamma v}" }],
    relatedEquations: ["time-interval-between-frames", "leading-clocks-lag"],
    terms: ["simultaneity-relative", "two-postulates", "lorentz-transformation"],
  },
  {
    slug: "leading-clocks-lag",
    latex: "t'_{\\text{rear}} - t'_{\\text{front}} = \\frac{v L_0}{c^2}",
    relatedTopicSlugs: [TOPIC, "time-dilation"],
    kind: "derived",
    symbols: [
      { key: "t_rear", tex: "t'_{\\text{rear}}", unit: "s" },
      { key: "t_front", tex: "t'_{\\text{front}}", unit: "s" },
      V,
      { key: "L_0", tex: "L_0", unit: "m" },
      C,
    ],
    forms: [
      { solvesFor: "L_0", tex: "L_0 = \\frac{c^2\\,(t'_{\\text{rear}} - t'_{\\text{front}})}{v}" },
      { solvesFor: "v", tex: "v = \\frac{c^2\\,(t'_{\\text{rear}} - t'_{\\text{front}})}{L_0}" },
    ],
    relatedEquations: ["relativity-of-simultaneity", "light-signal-synchronisation"],
    terms: ["simultaneity-relative", "length-contraction", "time-dilation"],
  },
  {
    slug: "time-interval-between-frames",
    latex: "\\Delta t' = \\gamma\\left(\\Delta t - \\frac{v\\,\\Delta x}{c^2}\\right)",
    relatedTopicSlugs: [TOPIC, "the-lorentz-transformation"],
    kind: "derived",
    symbols: [DT_PRIME, GAMMA, DT, V, DX, C],
    forms: [{ solvesFor: "dt", tex: "\\Delta t = \\frac{\\Delta t'}{\\gamma} + \\frac{v\\,\\Delta x}{c^2}" }],
    relatedEquations: ["relativity-of-simultaneity", "frame-of-simultaneity", "interval-between-events"],
    terms: ["lorentz-transformation", "simultaneity-relative", "time-dilation"],
  },
  {
    slug: "frame-of-simultaneity",
    latex: "v = \\frac{c^2\\,\\Delta t}{\\Delta x}",
    relatedTopicSlugs: [TOPIC, "light-cones-and-causality"],
    kind: "derived",
    symbols: [V, C, DT, DX],
    forms: [{ solvesFor: "dt", tex: "\\Delta t = \\frac{v\\,\\Delta x}{c^2}" }],
    relatedEquations: ["time-interval-between-frames", "interval-between-events"],
    terms: ["simultaneity-relative", "spacelike", "timelike"],
  },
  {
    slug: "interval-between-events",
    latex: "s^2 = (c\\,\\Delta t)^2 - \\Delta x^2",
    relatedTopicSlugs: [TOPIC, "the-invariant-interval", "light-cones-and-causality"],
    kind: "derived",
    symbols: [{ key: "s2", tex: "s^2", unit: "m²" }, C, DT, DX],
    forms: [],
    relatedEquations: ["time-interval-between-frames", "frame-of-simultaneity"],
    terms: ["invariant-interval", "spacelike", "timelike", "spacetime"],
  },
];

const CHOICE = { varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6 };
const C_INPUT = { value: 2.998e8, units: "m/s" };
const C_DOMAIN = [2.99e8, 3.01e8] as const;
const ROOT = "sqrt(1 - beta^2)";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["leading-clocks-lag"],
    inputs: { V: { value: 320, units: "km/h" }, L_0: { value: 200, units: "m" }, c: C_INPUT },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "c" } },
      { id: "v", varName: "v", canonicalExpr: "V / 3.6", units: "m/s", inputDomain: { V: [50, 600] }, toleranceRel: 1e-6 },
      { id: "offset", varName: "Δt′", canonicalExpr: "V / 3.6 * L_0 / c^2 * 1e12", units: "ps",
        inputDomain: { V: [50, 600], L_0: [50, 500], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "offset",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["length-contraction"],
    difficulty: "medium",
    equationSlugs: ["relativity-of-simultaneity"],
    inputs: { beta: { value: 0.8, units: "" }, dx: { value: 450, units: "m" }, c: C_INPUT },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "a" } },
      { id: "gamma", varName: "γ", canonicalExpr: `1 / ${ROOT}`, units: "", inputDomain: { beta: [0.1, 0.95] }, toleranceRel: 1e-6 },
      { id: "gap", varName: "|Δt′|", canonicalExpr: `beta * dx / (c * ${ROOT}) * 1e6`, units: "µs",
        inputDomain: { beta: [0.1, 0.95], dx: [100, 1000], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "L_0", varName: "L₀", canonicalExpr: `dx / ${ROOT}`, units: "m",
        inputDomain: { beta: [0.1, 0.95], dx: [100, 1000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "gap",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["time-dilation"],
    difficulty: "hard",
    equationSlugs: ["relativity-of-simultaneity", "leading-clocks-lag"],
    inputs: { beta: { value: 0.6, units: "" }, L_0: { value: 900, units: "m" }, c: C_INPUT },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "d" } },
      { id: "L", varName: "L", canonicalExpr: `L_0 * ${ROOT}`, units: "m",
        inputDomain: { beta: [0.1, 0.95], L_0: [100, 1000] }, toleranceRel: 1e-6 },
      { id: "t_front", varName: "t_front", canonicalExpr: `L_0 * ${ROOT} / (2 * c * (1 + beta)) * 1e6`, units: "µs",
        inputDomain: { beta: [0.1, 0.95], L_0: [100, 1000], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "t_rear", varName: "t_rear", canonicalExpr: `L_0 * ${ROOT} / (2 * c * (1 - beta)) * 1e6`, units: "µs",
        inputDomain: { beta: [0.1, 0.95], L_0: [100, 1000], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "watch", varName: "Δτ", canonicalExpr: "beta * L_0 / c * 1e6", units: "µs",
        inputDomain: { beta: [0.1, 0.95], L_0: [100, 1000], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "watch",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-invariant-interval", "light-cones-and-causality"],
    difficulty: "challenge",
    equationSlugs: ["frame-of-simultaneity", "time-interval-between-frames", "interval-between-events"],
    inputs: { dt: { value: 2.0, units: "µs" }, dx: { value: 900, units: "m" }, beta: { value: 0.8, units: "" }, c: C_INPUT },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "b" } },
      { id: "beta_s", varName: "β", canonicalExpr: "c * dt * 1e-6 / dx", units: "",
        inputDomain: { c: C_DOMAIN, dt: [0.5, 2.5], dx: [800, 1500] }, toleranceRel: 1e-6 },
      { id: "dt_prime", varName: "Δt′", canonicalExpr: `(dt - beta * dx / c * 1e6) / ${ROOT}`, units: "µs",
        inputDomain: { c: C_DOMAIN, dt: [0.5, 1.5], dx: [900, 1500], beta: [0.6, 0.95] }, toleranceRel: 1e-6 },
      { id: "distance", varName: "Δx′", canonicalExpr: "sqrt(dx^2 - (c * dt * 1e-6)^2)", units: "m",
        inputDomain: { c: C_DOMAIN, dt: [0.5, 2.5], dx: [800, 1500] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "distance",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["gps-as-relativity"],
    difficulty: "exam",
    equationSlugs: ["leading-clocks-lag"],
    inputs: {
      omega: { value: 7.292e-5, units: "rad/s" },
      R: { value: 6.378e6, units: "m" },
      N: { value: 36, units: "" },
      c: C_INPUT,
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "a" } },
      { id: "v", varName: "v", canonicalExpr: "omega * R", units: "m/s",
        inputDomain: { omega: [7e-5, 7.5e-5], R: [6e6, 6.5e6] }, toleranceRel: 1e-6 },
      { id: "d", varName: "d", canonicalExpr: "2 * PI * R / N / 1000", units: "km",
        inputDomain: { R: [6e6, 6.5e6], N: [10, 60] }, toleranceRel: 1e-6 },
      { id: "step", varName: "δ", canonicalExpr: "omega * R * (2 * PI * R / N) / c^2 * 1e9", units: "ns",
        inputDomain: { omega: [7e-5, 7.5e-5], R: [6e6, 6.5e6], N: [10, 60], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "total", varName: "Δt", canonicalExpr: "2 * PI * omega * R^2 / c^2 * 1e9", units: "ns",
        inputDomain: { omega: [7e-5, 7.5e-5], R: [6e6, 6.5e6], c: C_DOMAIN }, toleranceRel: 1e-6 },
      { id: "error", varName: "e", canonicalExpr: "2 * PI * omega * R^2 / c", units: "m",
        inputDomain: { omega: [7e-5, 7.5e-5], R: [6e6, 6.5e6], c: C_DOMAIN }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "total",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
