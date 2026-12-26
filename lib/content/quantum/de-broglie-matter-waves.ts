// Quantum § 05 · de-broglie-matter-waves — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/. Standards: docs/quantum/charter.md.
import type { Equation, Problem, ProblemStep } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "de-broglie-matter-waves";
const SOLVERS = `lib/problems/quantum/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-thermal-neutron`;
const P_MEDIUM = `${TOPIC}-medium-ball-with-an-atomic-wavelength`;
const P_HARD = `${TOPIC}-hard-electron-and-photon-of-one-wavelength`;
const P_CHALLENGE = `${TOPIC}-challenge-three-hundred-kev-electron`;
const P_EXAM = `${TOPIC}-exam-orbit-from-whole-waves`;

const EQ = {
  relation: "de-broglie-relation",
  kinetic: "matter-wavelength-from-kinetic-energy",
  voltage: "electron-wavelength-from-voltage",
  orbit: "whole-waves-around-an-orbit",
} as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  MatterWavelengthScene: {
    namespace: "matterWavelength",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "wavelength", color: "var(--color-magenta)" },
      { key: "momentum" },
      { key: "energy" },
      { key: "ratio" },
    ],
    controls: [{ key: "particle" }, { key: "speed" }],
    formulas: [
      { key: "relation", tex: "\\lambda = \\dfrac{h}{p}" },
      { key: "momentum", tex: "p = \\dfrac{m v}{\\sqrt{1 - v^2/c^2}}" },
    ],
    trySteps: 4,
    terms: ["de-broglie-wavelength", "matter-wave", "planck-constant", "electron-volt"],
    physicists: ["louis-de-broglie"],
    equations: [EQ.relation],
    problems: [P_EASY, P_MEDIUM],
  },
  WavelengthEnergyScene: {
    namespace: "wavelengthEnergy",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "light", color: "var(--color-amber)" },
      { key: "electron", color: "var(--color-cyan)" },
      { key: "slow" },
      { key: "electronSpeed" },
      { key: "neutron", color: "var(--color-mint)" },
      { key: "c60", color: "var(--color-magenta)" },
      { key: "spacing" },
    ],
    controls: [{ key: "energy" }],
    formulas: [
      { key: "full", tex: "\\lambda = \\dfrac{hc}{\\sqrt{K^2 + 2K m c^2}}" },
      { key: "slow", tex: "\\lambda \\approx \\dfrac{h}{\\sqrt{2 m K}} \\qquad (K \\ll m c^2)" },
      { key: "light", tex: "\\lambda = \\dfrac{hc}{E}" },
    ],
    trySteps: 4,
    terms: ["de-broglie-wavelength", "electron-volt", "photon"],
    physicists: ["louis-de-broglie"],
    equations: [EQ.kinetic, EQ.voltage],
    problems: [P_HARD, P_CHALLENGE],
  },
  OrbitStandingWaveScene: {
    namespace: "orbitStandingWave",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "laps", color: "var(--color-cyan)" },
      { key: "left", color: "var(--color-magenta)" },
      { key: "momentum" },
      { key: "wavelength" },
    ],
    controls: [{ key: "waves" }, { key: "examples" }, { key: "scrub" }],
    formulas: [
      { key: "closure", tex: "n\\lambda = 2\\pi r" },
      { key: "momentum", tex: "L = m v r = \\dfrac{n h}{2\\pi}" },
      { key: "left", tex: "\\left|\\dfrac{\\sin(N \\pi n)}{N \\sin(\\pi n)}\\right|" },
    ],
    trySteps: 4,
    terms: ["standing-wave", "bohr-model", "stationary-state", "angular-momentum"],
    physicists: ["louis-de-broglie", "niels-bohr"],
    equations: [EQ.orbit],
    problems: [P_EXAM],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: EQ.relation,
    latex: "\\lambda = \\frac{h}{p}",
    relatedTopicSlugs: [TOPIC, "electron-diffraction", "the-double-slit-one-at-a-time"],
    kind: "law",
    symbols: [
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "p", tex: "p", unit: "kg·m/s" },
    ],
  },
  {
    slug: EQ.kinetic,
    latex: "\\lambda = \\frac{hc}{\\sqrt{K^2 + 2K m c^2}}",
    relatedTopicSlugs: [TOPIC, "electron-diffraction"],
    kind: "derived",
    symbols: [
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
      { key: "K", tex: "K", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
    ],
  },
  {
    slug: EQ.voltage,
    latex: "\\lambda = \\frac{h}{\\sqrt{2 m_e e V}} \\approx \\frac{1.226\\ \\text{nm}}{\\sqrt{V / \\text{volt}}}",
    relatedTopicSlugs: [TOPIC, "electron-diffraction"],
    kind: "derived",
    symbols: [
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "m_e", tex: "m_e", unit: "kg", value: "9.1093837139 \\times 10^{-31}" },
      { key: "e", tex: "e", unit: "C", value: "1.602176634 \\times 10^{-19}" },
      { key: "V", tex: "V", unit: "V" },
    ],
  },
  {
    slug: EQ.orbit,
    latex: "n\\lambda = 2\\pi r \\quad\\Rightarrow\\quad L = \\frac{n h}{2\\pi}",
    relatedTopicSlugs: [TOPIC, "the-bohr-atom"],
    kind: "derived",
    symbols: [
      { key: "n", tex: "n", unit: "1" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "r", tex: "r", unit: "m" },
      { key: "L", tex: "L", unit: "J·s" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
    ],
  },
];

const APPROACH = (correct: "a" | "b" | "c" | "d"): ProblemStep => ({
  id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
  answer: { kind: "choice", correct },
});
const RADIUS = "n^2 * hc^2 / (4 * PI^2 * mc2 * ke2)";
const ORBIT_DOMAIN = { n: [1, 6], hc: [1239, 1241], mc2: [510000, 512000], ke2: [1.43, 1.45] } as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: [EQ.relation],
    inputs: {
      m: { value: 1.675e-27, units: "kg" },
      v: { value: 2200, units: "m/s" },
      h: { value: 6.626e-34, units: "J·s" },
    },
    steps: [
      APPROACH("c"),
      { id: "p", varName: "p", canonicalExpr: "m * v * 1e24", units: "10⁻²⁴ kg·m/s",
        inputDomain: { m: [1.6e-27, 1.7e-27], v: [100, 10000] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: "h / (m * v) * 1e9", units: "nm",
        inputDomain: { h: [6.6e-34, 6.65e-34], m: [1.6e-27, 1.7e-27], v: [100, 10000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: [EQ.relation],
    inputs: {
      m: { value: 0.145, units: "kg" },
      lambda: { value: 0.1, units: "nm" },
      h: { value: 6.626e-34, units: "J·s" },
      year: { value: 3.156e7, units: "s" },
    },
    steps: [
      APPROACH("b"),
      { id: "v", varName: "v", canonicalExpr: "h / (m * lambda * 1e-9) * 1e23", units: "10⁻²³ m/s",
        inputDomain: { h: [6.6e-34, 6.65e-34], m: [0.05, 1], lambda: [0.05, 1] }, toleranceRel: 1e-6 },
      { id: "t", varName: "t", canonicalExpr: "m * (lambda * 1e-9)^2 / (h * year)", units: "years",
        inputDomain: { h: [6.6e-34, 6.65e-34], m: [0.05, 1], lambda: [0.05, 1], year: [3.15e7, 3.16e7] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "t",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: [EQ.relation, "photon-momentum"],
    inputs: {
      lambda: { value: 0.1, units: "nm" },
      hc: { value: 1239.84, units: "eV·nm" },
      mc2: { value: 511000, units: "eV" },
    },
    steps: [
      APPROACH("a"),
      { id: "E_photon", varName: "E", canonicalExpr: "hc / lambda / 1000", units: "keV",
        inputDomain: { hc: [1239, 1241], lambda: [0.05, 1] }, toleranceRel: 1e-6 },
      { id: "K", varName: "K", canonicalExpr: "hc^2 / (2 * mc2 * lambda^2)", units: "eV",
        inputDomain: { hc: [1239, 1241], mc2: [510000, 512000], lambda: [0.05, 1] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "E/K", canonicalExpr: "2 * mc2 * lambda / hc", units: "",
        inputDomain: { hc: [1239, 1241], mc2: [510000, 512000], lambda: [0.05, 1] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: [EQ.kinetic, EQ.voltage],
    inputs: {
      K: { value: 300, units: "keV" },
      mc2: { value: 511.0, units: "keV" },
      hc: { value: 1239.84, units: "eV·nm" },
    },
    steps: [
      APPROACH("d"),
      { id: "pc", varName: "pc", canonicalExpr: "sqrt(K^2 + 2 * K * mc2)", units: "keV",
        inputDomain: { K: [50, 2000], mc2: [510, 512] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: "hc / sqrt(K^2 + 2 * K * mc2)", units: "pm",
        inputDomain: { hc: [1239, 1241], K: [50, 2000], mc2: [510, 512] }, toleranceRel: 1e-6 },
      { id: "excess", varName: "excess", canonicalExpr: "(sqrt(1 + K / (2 * mc2)) - 1) * 100", units: "%",
        inputDomain: { K: [50, 2000], mc2: [510, 512] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-bohr-atom"],
    difficulty: "exam",
    equationSlugs: [EQ.orbit, EQ.relation, "bohr-orbit-radius"],
    inputs: {
      n: { value: 2, units: "" },
      hc: { value: 1239.84, units: "eV·nm" },
      mc2: { value: 511000, units: "eV" },
      ke2: { value: 1.44, units: "eV·nm" },
    },
    steps: [
      APPROACH("b"),
      { id: "r", varName: "r", canonicalExpr: RADIUS, units: "nm", inputDomain: ORBIT_DOMAIN, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: `2 * PI * ${RADIUS} / n`, units: "nm", inputDomain: ORBIT_DOMAIN, toleranceRel: 1e-6 },
      { id: "K", varName: "K", canonicalExpr: `ke2 / (2 * ${RADIUS})`, units: "eV", inputDomain: ORBIT_DOMAIN, toleranceRel: 1e-6 },
      { id: "E_total", varName: "E_n", canonicalExpr: `-ke2 / (2 * ${RADIUS})`, units: "eV", inputDomain: ORBIT_DOMAIN, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "E_total",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
