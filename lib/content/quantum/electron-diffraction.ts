// Quantum § 05 · electron-diffraction — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/quantum/electron-diffraction/<id>.json. Standards: docs/quantum/charter.md.
import type { ChoiceId, Equation, Problem, ProblemStep } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "electron-diffraction";
const SOLVERS = `lib/problems/quantum/${TOPIC}`;

const P_EASY = "electron-diffraction-easy-wavelength-from-the-peak";
const P_MEDIUM = "electron-diffraction-medium-lowest-voltage";
const P_HARD = "electron-diffraction-hard-three-probes-one-wavelength";
const P_CHALLENGE = "electron-diffraction-challenge-inner-potential";
const P_EXAM = "electron-diffraction-exam-identify-the-foil";

export const guides: Readonly<Record<string, FigureGuide>> = {
  DavissonGermerScene: {
    namespace: "davissonGermer",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "wavelength", color: "var(--color-magenta)" },
      { key: "peak", color: "var(--color-magenta)" },
      { key: "path" },
      { key: "current", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "voltage" }, { key: "detector" }],
    formulas: [
      { key: "wavelength", tex: "\\lambda = \\dfrac{h}{p} \\approx \\dfrac{1.226\\ \\text{nm}}{\\sqrt{V/\\text{volt}}}" },
      { key: "rows", tex: "D\\sin\\varphi = n\\lambda,\\qquad D = 0.215\\ \\text{nm}" },
    ],
    trySteps: 3,
    terms: ["davisson-germer-experiment", "de-broglie-wavelength", "crystal-lattice", "electron-volt"],
    physicists: ["clinton-davisson", "lester-germer", "louis-de-broglie"],
    equations: ["electron-wavelength-from-voltage", "surface-row-diffraction"],
    problems: [P_EASY, P_MEDIUM],
  },
  BraggPlanesScene: {
    namespace: "braggPlanes",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "extra", color: "var(--color-amber)" },
      { key: "order" },
      { key: "intensity", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "angle" }, { key: "wavelength" }, { key: "planes" }],
    formulas: [
      { key: "law", tex: "2d\\sin\\theta = n\\lambda" },
      {
        key: "intensity",
        tex: "I = \\left(\\dfrac{\\sin(N\\delta/2)}{N\\sin(\\delta/2)}\\right)^{2},\\qquad \\delta = \\dfrac{2\\pi\\,(2d\\sin\\theta)}{\\lambda}",
      },
    ],
    trySteps: 3,
    terms: ["braggs-law", "crystal-lattice", "constructive-interference"],
    physicists: ["william-lawrence-bragg", "william-henry-bragg"],
    equations: ["bragg-law"],
    problems: [P_CHALLENGE],
  },
  ThomsonRingsScene: {
    namespace: "thomsonRings",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "wavelength" },
      { key: "ring111", color: "var(--color-cyan)" },
      { key: "ring220", color: "var(--color-cyan)" },
      { key: "product" },
    ],
    controls: [{ key: "voltage" }, { key: "crystals" }, { key: "magnet" }],
    formulas: [
      { key: "radius", tex: "r = L\\tan 2\\theta \\approx \\dfrac{\\lambda L}{d}" },
      { key: "spacing", tex: "d = \\dfrac{a}{\\sqrt{h^2 + k^2 + l^2}},\\qquad a = 0.4078\\ \\text{nm}" },
      { key: "wavelength", tex: "\\lambda = \\dfrac{h}{\\sqrt{2 m_e eV\\left(1 + \\dfrac{eV}{2 m_e c^2}\\right)}}" },
    ],
    trySteps: 3,
    terms: ["electron-diffraction", "braggs-law", "crystal-lattice", "lorentz-force"],
    physicists: ["george-paget-thomson"],
    equations: ["powder-ring-radius", "bragg-law"],
    problems: [P_EXAM],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "surface-row-diffraction",
    latex: "D \\sin\\varphi = n\\lambda",
    relatedTopicSlugs: [TOPIC, "diffraction-and-the-double-slit"],
    kind: "derived",
    symbols: [
      { key: "D", tex: "D", unit: "m" },
      { key: "phi", tex: "\\varphi", unit: "rad" },
      { key: "n", tex: "n", unit: "1" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
  },
  {
    slug: "bragg-law",
    latex: "2d \\sin\\theta = n\\lambda",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "d", tex: "d", unit: "m" },
      { key: "theta", tex: "\\theta", unit: "rad" },
      { key: "n", tex: "n", unit: "1" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
  },
  {
    slug: "powder-ring-radius",
    latex: "r = L \\tan 2\\theta \\approx \\frac{\\lambda L}{d}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "r", tex: "r", unit: "m" },
      { key: "L", tex: "L", unit: "m" },
      { key: "theta", tex: "\\theta", unit: "rad" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
      { key: "d", tex: "d", unit: "m" },
    ],
  },
  {
    slug: "wavelength-inside-crystal",
    latex: "\\lambda_{\\text{inside}} = \\frac{h}{\\sqrt{2 m_e e\\,(V + V_0)}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "lambda_inside", tex: "\\lambda_{\\text{inside}}", unit: "m" },
      { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" },
      { key: "m_e", tex: "m_e", unit: "kg", value: "9.1093837139 \\times 10^{-31}" },
      { key: "e", tex: "e", unit: "C", value: "1.602176634 \\times 10^{-19}" },
      { key: "V", tex: "V", unit: "V" },
      { key: "V0", tex: "V_0", unit: "V" },
    ],
  },
];

const choice = (correct: ChoiceId): ProblemStep => ({
  id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
  answer: { kind: "choice", correct },
});

const LAMBDA_IN = "2 * d * cos(tilt * PI / 180)";
const LAMBDA_FAST = "h / sqrt(2 * m * q * V * 1000 * (1 + V / (2 * mc2))) * 1e12";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["de-broglie-matter-waves"],
    difficulty: "easy",
    equationSlugs: ["surface-row-diffraction", "electron-wavelength-from-voltage"],
    inputs: {
      D: { value: 0.215, units: "nm" },
      phi: { value: 50, units: "°" },
      V: { value: 54, units: "V" },
      k: { value: 1.2264, units: "nm·V^½" },
    },
    steps: [
      choice("c"),
      { id: "lambda_meas", varName: "λ_meas", canonicalExpr: "D * sin(phi * PI / 180)", units: "nm",
        inputDomain: { D: [0.1, 0.5], phi: [10, 85] }, toleranceRel: 1e-6 },
      { id: "lambda_pred", varName: "λ_pred", canonicalExpr: "k / sqrt(V)", units: "nm",
        inputDomain: { k: [1.22, 1.23], V: [20, 400] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda_meas",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["surface-row-diffraction", "electron-wavelength-from-voltage"],
    inputs: { D: { value: 0.215, units: "nm" }, k: { value: 1.2264, units: "nm·V^½" } },
    steps: [
      choice("a"),
      { id: "lambda_max", varName: "λ_max", canonicalExpr: "D", units: "nm",
        inputDomain: { D: [0.1, 0.5] }, toleranceRel: 1e-6 },
      { id: "V_min", varName: "V_min", canonicalExpr: "(k / D)^2", units: "V",
        inputDomain: { D: [0.1, 0.5], k: [1.22, 1.23] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "V_min",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["de-broglie-matter-waves", "the-momentum-of-light"],
    difficulty: "hard",
    equationSlugs: ["photon-momentum", "electron-wavelength-from-voltage"],
    inputs: {
      lambda: { value: 0.165, units: "nm" },
      hc: { value: 1239.84, units: "eV·nm" },
      mc2_e: { value: 511.0, units: "keV" },
      mc2_n: { value: 939.57, units: "MeV" },
    },
    steps: [
      choice("b"),
      { id: "E_x", varName: "E_X", canonicalExpr: "hc / lambda / 1000", units: "keV",
        inputDomain: { hc: [1239, 1241], lambda: [0.05, 0.5] }, toleranceRel: 1e-6 },
      { id: "K_e", varName: "K_e", canonicalExpr: "(hc / lambda)^2 / (2 * mc2_e * 1000)", units: "eV",
        inputDomain: { hc: [1239, 1241], lambda: [0.05, 0.5], mc2_e: [510, 512] }, toleranceRel: 1e-6 },
      { id: "K_n", varName: "K_n", canonicalExpr: "(hc / lambda)^2 / (2 * mc2_n * 1e6) * 1000", units: "meV",
        inputDomain: { hc: [1239, 1241], lambda: [0.05, 0.5], mc2_n: [939, 940] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "K_n",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["bragg-law", "electron-wavelength-from-voltage"],
    inputs: {
      d: { value: 0.08075, units: "nm" },
      tilt: { value: 22.0, units: "°" },
      V: { value: 54, units: "V" },
      k: { value: 1.2264, units: "nm·V^½" },
    },
    steps: [
      choice("d"),
      { id: "lambda_in", varName: "λ_in", canonicalExpr: LAMBDA_IN, units: "nm",
        inputDomain: { d: [0.05, 0.12], tilt: [5, 40] }, toleranceRel: 1e-6 },
      { id: "V_in", varName: "V_in", canonicalExpr: `(k / (${LAMBDA_IN}))^2`, units: "V",
        inputDomain: { d: [0.05, 0.12], tilt: [5, 40], k: [1.22, 1.23] }, toleranceRel: 1e-6 },
      { id: "V_0", varName: "V₀", canonicalExpr: `(k / (${LAMBDA_IN}))^2 - V`, units: "V",
        inputDomain: { d: [0.06, 0.082], tilt: [15, 30], k: [1.22, 1.23], V: [40, 56] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "V_0",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["powder-ring-radius", "bragg-law", "electron-wavelength-from-voltage"],
    inputs: {
      V: { value: 50.0, units: "kV" },
      L: { value: 32.5, units: "cm" },
      r_1: { value: 8.34, units: "mm" },
      r_2: { value: 9.63, units: "mm" },
      h: { value: 6.626e-34, units: "J·s" },
      m: { value: 9.109e-31, units: "kg" },
      q: { value: 1.602e-19, units: "C" },
      mc2: { value: 511.0, units: "keV" },
    },
    steps: [
      { id: "ratio", varName: "(r₂/r₁)²", canonicalExpr: "(r_2 / r_1)^2", units: "",
        inputDomain: { r_1: [5, 9], r_2: [9, 15] }, toleranceRel: 1e-6 },
      choice("b"),
      { id: "lambda", varName: "λ", canonicalExpr: LAMBDA_FAST, units: "pm",
        inputDomain: { V: [10, 200], h: [6.6e-34, 6.65e-34], m: [9.1e-31, 9.12e-31], q: [1.6e-19, 1.61e-19], mc2: [510, 512] }, toleranceRel: 1e-6 },
      { id: "d", varName: "d", canonicalExpr: `(${LAMBDA_FAST}) * L / r_1 / 100`, units: "nm",
        inputDomain: { V: [10, 200], h: [6.6e-34, 6.65e-34], m: [9.1e-31, 9.12e-31], q: [1.6e-19, 1.61e-19], mc2: [510, 512], L: [20, 50], r_1: [5, 9] }, toleranceRel: 1e-6 },
      { id: "a", varName: "a", canonicalExpr: `sqrt(3) * (${LAMBDA_FAST}) * L / r_1 / 100`, units: "nm",
        inputDomain: { V: [10, 200], h: [6.6e-34, 6.65e-34], m: [9.1e-31, 9.12e-31], q: [1.6e-19, 1.61e-19], mc2: [510, 512], L: [20, 50], r_1: [5, 9] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "a",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
