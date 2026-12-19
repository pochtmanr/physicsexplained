// Quantum § 05 · the-bohr-atom — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/quantum/the-bohr-atom/<id>.json. Standards: docs/quantum/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const P = "the-bohr-atom";
const ID = {
  easy: `${P}-easy-photon-from-four-to-two`,
  medium: `${P}-medium-the-violet-balmer-line`,
  hard: `${P}-hard-ionising-the-helium-ion`,
  challenge: `${P}-challenge-alpha-on-gold`,
  exam: `${P}-exam-identify-the-line`,
} as const;
const solver = (id: string) => `lib/problems/quantum/${P}/${id}.ts`;

const EQ = {
  levels: "bohr-energy-levels",
  rydberg: "rydberg-formula-hydrogen",
  radius: "bohr-orbit-radius",
  rutherford: "rutherford-impact-parameter",
} as const;

export const guides: Readonly<Record<string, FigureGuide>> = {
  RutherfordScatteringScene: {
    namespace: "rutherfordScattering",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "deflection" },
      { key: "impact" },
      { key: "headOn", color: "var(--color-amber)" },
      { key: "closest" },
      { key: "fired" },
      { key: "wide" },
      { key: "back", color: "var(--color-amber)" },
      { key: "slowMotion" },
    ],
    controls: [{ key: "mode" }, { key: "energy" }],
    formulas: [
      { key: "headOn", tex: "d = \\dfrac{k\\,(2e)(Ze)}{K}" },
      { key: "impact", tex: "b = \\dfrac{d}{2}\\cot\\dfrac{\\theta}{2}" },
      { key: "closest", tex: "r_{\\min} = \\dfrac{d}{2}\\left(1 + \\dfrac{1}{\\sin(\\theta/2)}\\right)" },
    ],
    trySteps: 4,
    terms: ["nuclear-atom", "impact-parameter", "electron-volt"],
    physicists: ["ernest-rutherford"],
    equations: [EQ.rutherford],
    problems: [ID.challenge],
  },
  BohrTransitionsScene: {
    namespace: "bohrTransitions",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "upperEnergy", color: "var(--color-magenta)" },
      { key: "lowerEnergy", color: "var(--color-magenta)" },
      { key: "photonEnergy" },
      { key: "wavelength" },
      { key: "airWavelength" },
      { key: "series" },
      { key: "slowMotion" },
    ],
    controls: [{ key: "upper" }, { key: "lower" }],
    formulas: [
      { key: "levels", tex: "E_n = -\\dfrac{13.6\\ \\mathrm{eV}}{n^2}" },
      { key: "frequency", tex: "h\\nu = E_{\\text{upper}} - E_{\\text{lower}}" },
      { key: "radius", tex: "r_n = n^2 a_0" },
    ],
    trySteps: 4,
    terms: ["bohr-model", "stationary-state", "energy-level", "quantum-number", "ground-state", "excited-state", "photon"],
    physicists: ["niels-bohr"],
    equations: [EQ.levels, EQ.radius],
    problems: [ID.easy, ID.hard],
  },
  HydrogenSeriesScene: {
    namespace: "hydrogenSeries",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "transition" },
      { key: "vacuum" },
      { key: "air" },
      { key: "energy" },
      { key: "lyman" },
      { key: "balmer" },
      { key: "paschen" },
    ],
    controls: [{ key: "series" }, { key: "upper" }],
    formulas: [
      { key: "rydberg", tex: "\\dfrac{1}{\\lambda} = R_{\\mathrm H}\\left(\\dfrac{1}{n_{\\text{lower}}^2} - \\dfrac{1}{n_{\\text{upper}}^2}\\right)" },
      { key: "reduced", tex: "R_{\\mathrm H} = \\dfrac{R_\\infty}{1 + m_e/m_p}" },
      { key: "air", tex: "\\lambda_{\\text{air}} = \\lambda_{\\text{vac}} / n_{\\text{air}}" },
    ],
    trySteps: 4,
    terms: ["rydberg-formula", "balmer-series", "spectral-line", "ionization-energy", "energy-level"],
    physicists: ["johann-balmer", "johannes-rydberg", "niels-bohr"],
    equations: [EQ.rydberg, EQ.levels],
    problems: [ID.medium, ID.exam],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: EQ.levels,
    latex: "E_n = -\\frac{m_e e^4}{8\\varepsilon_0^2 h^2}\\,\\frac{Z^2}{n^2} = -13.6\\ \\mathrm{eV}\\,\\frac{Z^2}{n^2}",
    relatedTopicSlugs: [P],
  },
  {
    slug: EQ.rydberg,
    latex: "\\frac{1}{\\lambda} = R\\,Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
    relatedTopicSlugs: [P],
  },
  {
    slug: EQ.radius,
    latex: "r_n = \\frac{n^2}{Z}\\,a_0, \\qquad a_0 = \\frac{\\varepsilon_0 h^2}{\\pi m_e e^2} \\approx 0.0529\\ \\mathrm{nm}",
    relatedTopicSlugs: [P],
  },
  {
    slug: EQ.rutherford,
    latex: "b = \\frac{d}{2}\\cot\\frac{\\theta}{2}, \\qquad d = \\frac{z Z e^2}{4\\pi\\varepsilon_0 K}",
    relatedTopicSlugs: [P],
  },
];

export const problems: readonly Problem[] = [
  {
    id: ID.easy,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: [EQ.levels],
    inputs: { E_R: { value: 13.6, units: "eV" }, n_u: { value: 4, units: "" }, n_l: { value: 2, units: "" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "E_u", varName: "E_4", canonicalExpr: "-E_R / n_u^2", units: "eV",
        inputDomain: { E_R: [13, 14], n_u: [2, 8] }, toleranceRel: 1e-6 },
      { id: "E_l", varName: "E_2", canonicalExpr: "-E_R / n_l^2", units: "eV",
        inputDomain: { E_R: [13, 14], n_l: [1, 4] }, toleranceRel: 1e-6 },
      { id: "dE", varName: "E_photon", canonicalExpr: "E_R * (1 / n_l^2 - 1 / n_u^2)", units: "eV",
        inputDomain: { E_R: [13, 14], n_l: [1, 3], n_u: [4, 8] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dE",
    solverPath: solver(ID.easy),
  },
  {
    id: ID.medium,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: [EQ.rydberg],
    inputs: { R_H: { value: 1.0968e7, units: "m⁻¹" }, n_u: { value: 5, units: "" }, n_l: { value: 2, units: "" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "inv_lambda", varName: "1/λ", canonicalExpr: "R_H * (1 / n_l^2 - 1 / n_u^2)", units: "m⁻¹",
        inputDomain: { R_H: [1.09e7, 1.1e7], n_l: [1, 3], n_u: [4, 8] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: "1e9 / (R_H * (1 / n_l^2 - 1 / n_u^2))", units: "nm",
        inputDomain: { R_H: [1.09e7, 1.1e7], n_l: [1, 3], n_u: [4, 8] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda",
    solverPath: solver(ID.medium),
  },
  {
    id: ID.hard,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: [EQ.levels],
    inputs: {
      E_R: { value: 13.6, units: "eV" },
      Z: { value: 2, units: "" },
      n: { value: 2, units: "" },
      hc: { value: 1239.84, units: "eV·nm" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "E_ion", varName: "E_ion", canonicalExpr: "Z^2 * E_R / n^2", units: "eV",
        inputDomain: { E_R: [13, 14], Z: [1, 3], n: [1, 5] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ_max", canonicalExpr: "hc * n^2 / (Z^2 * E_R)", units: "nm",
        inputDomain: { E_R: [13, 14], Z: [1, 3], n: [1, 5], hc: [1239, 1241] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "lambda",
    solverPath: solver(ID.hard),
  },
  {
    id: ID.challenge,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: [EQ.rutherford],
    inputs: {
      K: { value: 7.7, units: "MeV" },
      Z: { value: 79, units: "" },
      z: { value: 2, units: "" },
      ke2: { value: 1.44, units: "MeV·fm" },
      theta: { value: 60, units: "°" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "d", varName: "d", canonicalExpr: "ke2 * z * Z / K", units: "fm",
        inputDomain: { ke2: [1.43, 1.45], z: [1, 2], Z: [10, 92], K: [2, 10] }, toleranceRel: 1e-6 },
      { id: "b", varName: "b", canonicalExpr: "ke2 * z * Z / K / 2 * cot(theta * PI / 360)", units: "fm",
        inputDomain: { ke2: [1.43, 1.45], z: [1, 2], Z: [10, 92], K: [2, 10], theta: [10, 170] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "b",
    solverPath: solver(ID.challenge),
  },
  {
    id: ID.exam,
    primaryTopicSlug: P,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: [EQ.rydberg, EQ.radius],
    inputs: {
      lambda: { value: 486.3, units: "nm" },
      R_H: { value: 1.0968e7, units: "m⁻¹" },
      a_0: { value: 0.0529, units: "nm" },
      v_1: { value: 2.19e6, units: "m/s" },
    },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "n_u", varName: "n_upper", canonicalExpr: "1 / sqrt(1 / 4 - 1 / (R_H * lambda * 1e-9))", units: "",
        inputDomain: { R_H: [1.09e7, 1.1e7], lambda: [380, 660] }, toleranceRel: 1e-6 },
      { id: "r", varName: "r", canonicalExpr: "round(1 / sqrt(1 / 4 - 1 / (R_H * lambda * 1e-9)))^2 * a_0", units: "nm",
        inputDomain: { R_H: [1.09e7, 1.1e7], lambda: [380, 660], a_0: [0.0529, 0.053] }, toleranceRel: 1e-6 },
      { id: "v", varName: "v", canonicalExpr: "v_1 / round(1 / sqrt(1 / 4 - 1 / (R_H * lambda * 1e-9)))", units: "m/s",
        inputDomain: { R_H: [1.09e7, 1.1e7], lambda: [380, 660], v_1: [2.18e6, 2.2e6] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "v",
    solverPath: solver(ID.exam),
  },
];
