// Quantum § 05 · wave-packets-and-group-velocity — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/quantum/wave-packets-and-group-velocity/<id>.json. Standards: docs/quantum/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "wave-packets-and-group-velocity";
const SOLVERS = `lib/problems/quantum/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-narrowest-range-of-waves`;
const P_MEDIUM = `${TOPIC}-medium-crest-and-packet`;
const P_HARD = `${TOPIC}-hard-c60-behind-a-slit`;
const P_CHALLENGE = `${TOPIC}-challenge-best-starting-width`;
const P_EXAM = `${TOPIC}-exam-hundred-volt-pulse`;

export const guides: Readonly<Record<string, FigureGuide>> = {
  PacketBuilderScene: {
    namespace: "packetBuilder",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "sigmaX", color: "var(--color-amber)" },
      { key: "sigmaK", color: "var(--color-magenta)" },
      { key: "product" },
      { key: "copies" },
    ],
    controls: [{ key: "count" }, { key: "spread" }, { key: "shape" }],
    formulas: [
      { key: "sum", tex: "\\psi(x) = \\sum_j a_j\\, e^{i k_j x}" },
      { key: "copies", tex: "L = \\dfrac{2\\pi}{\\delta k}" },
      { key: "limit", tex: "\\sigma_x\\,\\sigma_k \\ge \\tfrac{1}{2}" },
    ],
    trySteps: 4,
    terms: ["wave-packet", "superposition-principle", "wavenumber", "beats", "fourier-series"],
    physicists: ["joseph-fourier"],
    equations: ["packet-width-limit"],
    problems: [P_EASY],
  },
  PhaseGroupScene: {
    namespace: "phaseGroup",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "packetSpeed", color: "var(--color-amber)" },
      { key: "crestSpeed", color: "var(--color-magenta)" },
      { key: "restSpeed", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "clock" }, { key: "wavelength" }, { key: "kind" }],
    formulas: [
      { key: "group", tex: "v_g = \\dfrac{d\\omega}{dk} = \\dfrac{\\hbar k}{m} = v" },
      { key: "phase", tex: "v_p = \\dfrac{\\omega}{k} = \\dfrac{\\hbar k}{2m} = \\dfrac{v}{2}" },
      { key: "light", tex: "\\omega = ck \\;\\Rightarrow\\; v_p = v_g = c" },
    ],
    trySteps: 3,
    terms: ["group-velocity", "phase-velocity", "dispersion-relation", "dispersion", "matter-wave"],
    physicists: ["louis-de-broglie"],
    equations: ["matter-group-velocity", "matter-dispersion-relation"],
    problems: [P_MEDIUM, P_EXAM],
  },
  PacketSpreadingScene: {
    namespace: "packetSpreading",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "width", color: "var(--color-cyan)" },
      { key: "doubling", color: "var(--color-amber)" },
      { key: "speedSpread" },
    ],
    controls: [{ key: "body" }, { key: "time" }, { key: "start" }],
    formulas: [
      { key: "speeds", tex: "\\Delta v = \\dfrac{\\hbar\\,\\sigma_k}{m} = \\dfrac{\\hbar}{2m\\sigma_0}" },
      { key: "width", tex: "\\sigma(t) = \\sigma_0\\sqrt{1 + \\Bigl(\\dfrac{\\hbar t}{2m\\sigma_0^2}\\Bigr)^2}" },
      { key: "doubling", tex: "t_2 = \\dfrac{2\\sqrt3\\, m\\sigma_0^2}{\\hbar}" },
    ],
    trySteps: 3,
    terms: ["wave-packet-spreading", "wave-packet", "matter-wave-interferometry"],
    physicists: ["hendrik-antoon-lorentz"],
    equations: ["packet-spreading"],
    problems: [P_HARD, P_CHALLENGE],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "matter-dispersion-relation",
    latex: "\\omega = \\frac{\\hbar k^2}{2m}",
    relatedTopicSlugs: [TOPIC, "de-broglie-matter-waves"],
    kind: "derived",
    symbols: [
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "k", tex: "k", unit: "rad/m" },
      { key: "m", tex: "m", unit: "kg" },
    ],
  },
  {
    slug: "matter-group-velocity",
    latex: "v_g = \\frac{d\\omega}{dk} = \\frac{\\hbar k}{m} = \\frac{p}{m}",
    relatedTopicSlugs: [TOPIC, "de-broglie-matter-waves", "dispersion-and-group-velocity"],
    kind: "derived",
    symbols: [
      { key: "v_g", tex: "v_g", unit: "m/s" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "k", tex: "k", unit: "rad/m" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "p", tex: "p", unit: "kg·m/s" },
    ],
  },
  {
    slug: "packet-width-limit",
    latex: "\\sigma_x\\,\\sigma_k \\ge \\frac{1}{2}",
    relatedTopicSlugs: [TOPIC],
  },
  {
    slug: "packet-spreading",
    latex: "\\sigma(t) = \\sigma_0 \\sqrt{1 + \\left(\\frac{\\hbar t}{2 m \\sigma_0^2}\\right)^2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "sigma", tex: "\\sigma", unit: "m" },
      { key: "sigma0", tex: "\\sigma_0", unit: "m" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "t", tex: "t", unit: "s" },
      { key: "m", tex: "m", unit: "kg" },
    ],
  },
  {
    slug: "matter-wave-phase-velocity",
    latex: "v_p = \\frac{c^2}{v}",
    relatedTopicSlugs: [TOPIC, "de-broglie-matter-waves"],
    kind: "derived",
    symbols: [
      { key: "v_p", tex: "v_p", unit: "m/s" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
  },
  {
    slug: "momentum-wavenumber-relation",
    latex: "p = \\hbar k",
    relatedTopicSlugs: [TOPIC, "de-broglie-matter-waves"],
    kind: "law",
    symbols: [
      { key: "p", tex: "p", unit: "kg·m/s" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "k", tex: "k", unit: "rad/m" },
    ],
  },
  {
    slug: "energy-angular-frequency-relation",
    latex: "E = \\hbar\\omega",
    relatedTopicSlugs: [TOPIC, "de-broglie-matter-waves"],
    kind: "law",
    symbols: [
      { key: "E", tex: "E", unit: "J" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
    ],
  },
  {
    slug: "matter-phase-velocity-slow",
    latex: "v_p = \\frac{\\omega}{k} = \\frac{\\hbar k}{2m} = \\frac{v}{2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v_p", tex: "v_p", unit: "m/s" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "k", tex: "k", unit: "rad/m" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
  },
  {
    slug: "packet-velocity-spread",
    latex: "\\Delta v = \\frac{\\hbar}{2m\\sigma_0}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "Dv", tex: "\\Delta v", unit: "m/s" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "sigma0", tex: "\\sigma_0", unit: "m" },
    ],
  },
  {
    slug: "packet-doubling-time",
    latex: "t_2 = \\frac{2\\sqrt{3}\\,m\\sigma_0^2}{\\hbar}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "t2", tex: "t_2", unit: "s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "sigma0", tex: "\\sigma_0", unit: "m" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
    ],
  },
];

const CHOICE = { varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6 } as const;
const HBAR = { value: 1.055e-34, units: "J·s" };
const ELECTRON = { value: 9.109e-31, units: "kg" };
const HBAR_RANGE: [number, number] = [1.05e-34, 1.06e-34];
const ELECTRON_RANGE: [number, number] = [9.1e-31, 9.12e-31];

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["packet-width-limit"],
    inputs: { sigma_x: { value: 0.2, units: "nm" }, lambda: { value: 1.0, units: "nm" } },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "c" } },
      { id: "sigma_k", varName: "σ_k", canonicalExpr: "1 / (2 * sigma_x)", units: "nm⁻¹",
        inputDomain: { sigma_x: [0.1, 10] }, toleranceRel: 1e-6 },
      { id: "fraction", varName: "σ_k/k₀", canonicalExpr: "lambda / (4 * PI * sigma_x)", units: "",
        inputDomain: { sigma_x: [0.1, 10], lambda: [0.1, 1] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "fraction",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["de-broglie-matter-waves"],
    difficulty: "medium",
    equationSlugs: ["matter-group-velocity", "matter-dispersion-relation"],
    inputs: {
      lambda: { value: 0.5, units: "nm" },
      D: { value: 100, units: "nm" },
      hbar: HBAR,
      m: ELECTRON,
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "a" } },
      { id: "k", varName: "k", canonicalExpr: "2 * PI / lambda", units: "nm⁻¹",
        inputDomain: { lambda: [0.1, 10] }, toleranceRel: 1e-6 },
      { id: "v_g", varName: "v_g", canonicalExpr: "hbar * 2 * PI / (lambda * 1e-9) / m / 1e6", units: "10⁶ m/s",
        inputDomain: { lambda: [0.1, 10], hbar: HBAR_RANGE, m: ELECTRON_RANGE }, toleranceRel: 1e-6 },
      { id: "passed", varName: "N", canonicalExpr: "D / (2 * lambda)", units: "",
        inputDomain: { D: [10, 1000], lambda: [0.1, 10] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "passed",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-double-slit-one-at-a-time"],
    difficulty: "hard",
    equationSlugs: ["packet-spreading", "packet-width-limit"],
    inputs: {
      sigma_0: { value: 15.9, units: "nm" },
      M: { value: 1.196e-24, units: "kg" },
      v: { value: 200, units: "m/s" },
      L: { value: 1.2, units: "m" },
      hbar: HBAR,
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "b" } },
      { id: "dv", varName: "Δv", canonicalExpr: "hbar / (2 * M * sigma_0 * 1e-9) * 1000", units: "mm/s",
        inputDomain: { hbar: HBAR_RANGE, M: [1e-25, 1e-23], sigma_0: [5, 100] }, toleranceRel: 1e-6 },
      { id: "t", varName: "t", canonicalExpr: "L / v * 1000", units: "ms",
        inputDomain: { L: [0.1, 3], v: [50, 500] }, toleranceRel: 1e-6 },
      { id: "sigma", varName: "σ", units: "µm",
        canonicalExpr: "sqrt((sigma_0 * 1e-3)^2 + (hbar / (2 * M * sigma_0 * 1e-9) * L / v * 1e6)^2)",
        inputDomain: { hbar: HBAR_RANGE, M: [1e-25, 1e-23], sigma_0: [5, 100], L: [0.1, 3], v: [50, 500] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "sigma",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["packet-spreading"],
    inputs: { t: { value: 1, units: "ns" }, hbar: HBAR, m: ELECTRON },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "d" } },
      { id: "sigma_0", varName: "σ₀", canonicalExpr: "sqrt(hbar * t * 1e-9 / (2 * m)) * 1e6", units: "µm",
        inputDomain: { hbar: HBAR_RANGE, t: [0.01, 1000], m: ELECTRON_RANGE }, toleranceRel: 1e-6 },
      { id: "sigma_t", varName: "σ(t)", canonicalExpr: "sqrt(hbar * t * 1e-9 / m) * 1e6", units: "µm",
        inputDomain: { hbar: HBAR_RANGE, t: [0.01, 1000], m: ELECTRON_RANGE }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "sigma_t",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["de-broglie-matter-waves"],
    difficulty: "exam",
    equationSlugs: ["matter-group-velocity", "matter-dispersion-relation", "packet-spreading"],
    inputs: {
      V: { value: 100, units: "V" },
      sigma_0: { value: 1, units: "nm" },
      e: { value: 1.602e-19, units: "C" },
      m: ELECTRON,
      hbar: HBAR,
      c: { value: 2.998e8, units: "m/s" },
    },
    steps: [
      { ...CHOICE, id: "approach", answer: { kind: "choice", correct: "b" } },
      { id: "v_g", varName: "v_g", canonicalExpr: "sqrt(2 * e * V / m) / 1e6", units: "10⁶ m/s",
        inputDomain: { e: [1.6e-19, 1.605e-19], V: [1, 1000], m: ELECTRON_RANGE }, toleranceRel: 1e-6 },
      { id: "v_p", varName: "v_p", canonicalExpr: "sqrt(2 * e * V / m) / 2 / 1e6", units: "10⁶ m/s",
        inputDomain: { e: [1.6e-19, 1.605e-19], V: [1, 1000], m: ELECTRON_RANGE }, toleranceRel: 1e-6 },
      { id: "v_rest", varName: "c²/v", canonicalExpr: "c / sqrt(2 * e * V / m)", units: "c",
        inputDomain: { c: [2.99e8, 3e8], e: [1.6e-19, 1.605e-19], V: [1, 1000], m: ELECTRON_RANGE }, toleranceRel: 1e-6 },
      { id: "t_2", varName: "t₂", canonicalExpr: "2 * sqrt(3) * m * (sigma_0 * 1e-9)^2 / hbar * 1e15", units: "fs",
        inputDomain: { m: ELECTRON_RANGE, sigma_0: [0.1, 100], hbar: HBAR_RANGE }, toleranceRel: 1e-6 },
      { id: "d", varName: "d", canonicalExpr: "sqrt(2 * e * V / m) * 2 * sqrt(3) * m * (sigma_0 * 1e-9)^2 / hbar * 1e9", units: "nm",
        inputDomain: { e: [1.6e-19, 1.605e-19], V: [1, 1000], m: ELECTRON_RANGE, sigma_0: [0.1, 100], hbar: HBAR_RANGE }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "d",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
