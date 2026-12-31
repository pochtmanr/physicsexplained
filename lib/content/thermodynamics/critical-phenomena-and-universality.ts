// Thermodynamics · critical-phenomena-and-universality — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, scenes.json and
// messages/<locale>/problems/thermodynamics/critical-phenomena-and-universality/<id>.json.
// Sources of the figures' numbers (opened 2026-12-30): saturation densities and critical constants, NIST Chemistry
// WebBook (webbook.nist.gov/chemistry/fluid); ξ₀ and Γ of CO₂, Huber et al., J. Phys. Chem. Ref. Data 45, 013102 (2016);
// exponents and amplitude ratios, Pelissetto and Vicari, arXiv:cond-mat/0012164, tables 3, 7 and 11.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "critical-phenomena-and-universality";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "critical-phenomena-and-universality-easy-xenon-five-degrees-below";
const P_MEDIUM = "critical-phenomena-and-universality-medium-an-exponent-from-two-temperatures";
const P_HARD = "critical-phenomena-and-universality-hard-the-critical-point-from-two-constants";
const P_CHALLENGE = "critical-phenomena-and-universality-challenge-patches-as-long-as-light";
const P_EXAM = "critical-phenomena-and-universality-exam-two-wells";

export const equations: readonly Equation[] = [
  {
    slug: "reduced-temperature",
    latex: "t = \\frac{T - T_c}{T_c}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "t", tex: "t", unit: "1" },
      { key: "T", tex: "T", unit: "K" },
      { key: "T_c", tex: "T_c", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = T_c\\,(1 + t)" },
      { solvesFor: "T_c", tex: "T_c = \\frac{T}{1 + t}" },
    ],
    relatedEquations: ["critical-power-laws", "landau-free-energy"],
    terms: ["critical-point", "critical-exponent"],
  },
  {
    slug: "critical-power-laws",
    latex:
      "\\rho_{\\text{liq}} - \\rho_{\\text{gas}} \\sim (-t)^{\\beta}, \\qquad \\chi \\sim |t|^{-\\gamma}, \\qquad \\xi \\sim |t|^{-\\nu}",
    relatedTopicSlugs: [TOPIC, "the-ising-model"],
    kind: "law",
    symbols: [
      { key: "Drho", tex: "\\rho_{\\text{liq}} - \\rho_{\\text{gas}}", unit: "kg/m³" },
      { key: "chi", tex: "\\chi", unit: "1/Pa" },
      { key: "xi", tex: "\\xi", unit: "m" },
      { key: "t", tex: "t", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "nu", tex: "\\nu", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["reduced-temperature", "critical-correlation-length", "rushbrooke-scaling-relation", "widom-scaling-relation", "landau-order-parameter"],
    terms: ["critical-exponent", "order-parameter", "universality", "critical-opalescence"],
  },
  {
    slug: "rushbrooke-scaling-relation",
    latex: "\\alpha + 2\\beta + \\gamma = 2",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "alpha", tex: "\\alpha", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [
      { solvesFor: "alpha", tex: "\\alpha = 2 - 2\\beta - \\gamma" },
      { solvesFor: "beta", tex: "\\beta = \\frac{2 - \\alpha - \\gamma}{2}" },
      { solvesFor: "gamma", tex: "\\gamma = 2 - \\alpha - 2\\beta" },
    ],
    relatedEquations: ["widom-scaling-relation", "hyperscaling-relation", "critical-power-laws"],
    terms: ["critical-exponent", "universality"],
  },
  {
    slug: "widom-scaling-relation",
    latex: "\\gamma = \\beta\\,(\\delta - 1)",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "delta", tex: "\\delta", unit: "1" },
    ],
    forms: [
      { solvesFor: "delta", tex: "\\delta = 1 + \\frac{\\gamma}{\\beta}" },
      { solvesFor: "beta", tex: "\\beta = \\frac{\\gamma}{\\delta - 1}" },
    ],
    relatedEquations: ["rushbrooke-scaling-relation", "hyperscaling-relation", "critical-power-laws"],
    terms: ["critical-exponent", "universality"],
  },
  {
    slug: "hyperscaling-relation",
    latex: "2 - \\alpha = d\\,\\nu",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "alpha", tex: "\\alpha", unit: "1" },
      { key: "d", tex: "d", unit: "1" },
      { key: "nu", tex: "\\nu", unit: "1" },
    ],
    forms: [
      { solvesFor: "alpha", tex: "\\alpha = 2 - d\\,\\nu" },
      { solvesFor: "nu", tex: "\\nu = \\frac{2 - \\alpha}{d}" },
      { solvesFor: "d", tex: "d = \\frac{2 - \\alpha}{\\nu}" },
    ],
    relatedEquations: ["rushbrooke-scaling-relation", "widom-scaling-relation"],
    terms: ["critical-exponent", "mean-field-theory", "renormalisation-group"],
  },
  {
    slug: "landau-free-energy",
    latex: "F(m) = F_0 + a\\,t\\,m^2 + b\\,m^4 + \\dots",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "F", tex: "F", unit: "J" },
      { key: "F0", tex: "F_0", unit: "J" },
      { key: "a", tex: "a", unit: "J" },
      { key: "t", tex: "t", unit: "1" },
      { key: "m", tex: "m", unit: "1" },
      { key: "b", tex: "b", unit: "J" },
    ],
    forms: [],
    relatedEquations: ["landau-order-parameter", "reduced-temperature", "helmholtz-free-energy"],
    terms: ["order-parameter", "mean-field-theory", "phase-transition"],
  },
  {
    slug: "landau-order-parameter",
    latex: "m = \\pm\\sqrt{-\\frac{a\\,t}{2b}} \\qquad (t < 0)",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "m", tex: "m", unit: "1" },
      { key: "a", tex: "a", unit: "J" },
      { key: "t", tex: "t", unit: "1" },
      { key: "b", tex: "b", unit: "J" },
    ],
    forms: [{ solvesFor: "t", tex: "t = -\\frac{2 b\\, m^2}{a}" }],
    relatedEquations: ["landau-free-energy", "critical-power-laws", "onsager-spontaneous-magnetisation"],
    terms: ["order-parameter", "mean-field-theory", "critical-exponent"],
  },
  {
    slug: "critical-correlation-length",
    latex: "\\xi = \\xi_0\\,|t|^{-\\nu}",
    relatedTopicSlugs: [TOPIC, "the-ising-model"],
    kind: "law",
    symbols: [
      { key: "xi", tex: "\\xi", unit: "m" },
      { key: "xi0", tex: "\\xi_0", unit: "m" },
      { key: "t", tex: "t", unit: "1" },
      { key: "nu", tex: "\\nu", unit: "1" },
    ],
    forms: [
      { solvesFor: "t", tex: "|t| = \\left(\\frac{\\xi_0}{\\xi}\\right)^{1/\\nu}" },
      { solvesFor: "xi0", tex: "\\xi_0 = \\xi\\,|t|^{\\nu}" },
      { solvesFor: "nu", tex: "\\nu = \\frac{\\ln(\\xi/\\xi_0)}{\\ln(1/|t|)}" },
    ],
    relatedEquations: ["critical-power-laws", "reduced-temperature", "critical-exponent-from-rescaling", "hyperscaling-relation"],
    terms: ["correlation-length", "critical-exponent", "critical-opalescence"],
  },
  {
    slug: "van-der-waals-critical-point",
    latex: "V_c = 3b, \\qquad P_c = \\frac{a}{27b^2}, \\qquad T_c = \\frac{8a}{27Rb}",
    relatedTopicSlugs: [TOPIC, "the-ideal-gas-law"],
    kind: "derived",
    symbols: [
      { key: "V_c", tex: "V_c", unit: "m³/mol" },
      { key: "P_c", tex: "P_c", unit: "Pa" },
      { key: "T_c", tex: "T_c", unit: "K" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      { key: "b", tex: "b", unit: "m³/mol" },
      R,
    ],
    forms: [
      { solvesFor: "a", tex: "a = \\frac{27R^2T_c^2}{64P_c}" },
      { solvesFor: "b", tex: "b = \\frac{RT_c}{8P_c}" },
    ],
    relatedEquations: ["van-der-waals-equation", "law-of-corresponding-states", "compressibility-factor"],
    terms: ["critical-point", "van-der-waals-equation", "mean-field-theory"],
  },
  {
    slug: "law-of-corresponding-states",
    latex: "\\left(P_r + \\frac{3}{V_r^2}\\right)(3V_r - 1) = 8T_r",
    relatedTopicSlugs: [TOPIC, "the-ideal-gas-law"],
    kind: "derived",
    symbols: [
      { key: "P_r", tex: "P_r", unit: "1" },
      { key: "V_r", tex: "V_r", unit: "1" },
      { key: "T_r", tex: "T_r", unit: "1" },
    ],
    forms: [
      { solvesFor: "P_r", tex: "P_r = \\frac{8T_r}{3V_r - 1} - \\frac{3}{V_r^2}" },
      { solvesFor: "T_r", tex: "T_r = \\frac18\\left(P_r + \\frac{3}{V_r^2}\\right)(3V_r - 1)" },
    ],
    relatedEquations: ["van-der-waals-equation", "van-der-waals-critical-point", "compressibility-factor"],
    terms: ["critical-point", "van-der-waals-equation", "universality", "coexistence-curve"],
  },
  {
    slug: "critical-exponent-from-rescaling",
    latex: "\\nu = \\frac{\\ln b}{\\ln \\lambda}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "nu", tex: "\\nu", unit: "1" },
      { key: "b", tex: "b", unit: "1" },
      { key: "lambda", tex: "\\lambda", unit: "1" },
    ],
    forms: [
      { solvesFor: "lambda", tex: "\\lambda = b^{1/\\nu}" },
      { solvesFor: "b", tex: "b = \\lambda^{\\nu}" },
    ],
    relatedEquations: ["critical-correlation-length", "critical-power-laws", "hyperscaling-relation"],
    terms: ["renormalisation-group", "critical-exponent", "correlation-length", "universality"],
  },
];

const choice = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6, answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["reduced-temperature"],
    inputs: {
      T_c: { value: 289.7, units: "K" },
      T: { value: 283.9, units: "K" },
      rho_l: { value: 1646, units: "kg/m³" },
      rho_g: { value: 622, units: "kg/m³" },
      rho_c: { value: 1103, units: "kg/m³" },
    },
    steps: [
      choice("b"),
      { id: "distance", varName: "-t", canonicalExpr: "(T_c - T) / T_c", units: "",
        inputDomain: { T_c: [280, 300], T: [250, 279] }, toleranceRel: 1e-6 },
      { id: "gap", varName: "Δρ", canonicalExpr: "rho_l - rho_g", units: "kg/m³",
        inputDomain: { rho_l: [1200, 2000], rho_g: [300, 900] }, toleranceRel: 1e-6 },
      { id: "reduced", varName: "Δρ/ρ_c", canonicalExpr: "(rho_l - rho_g) / rho_c", units: "",
        inputDomain: { rho_l: [1200, 2000], rho_g: [300, 900], rho_c: [900, 1200] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "reduced",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["critical-power-laws", "reduced-temperature"],
    inputs: {
      T_c: { value: 190.56, units: "K" },
      T_1: { value: 171.51, units: "K" },
      T_2: { value: 188.66, units: "K" },
      l_1: { value: 306.05, units: "kg/m³" },
      g_1: { value: 41.61, units: "kg/m³" },
      l_2: { value: 222.03, units: "kg/m³" },
      g_2: { value: 105.5, units: "kg/m³" },
    },
    steps: [
      choice("d"),
      { id: "gaps", varName: "Δρ₁/Δρ₂", canonicalExpr: "(l_1 - g_1) / (l_2 - g_2)", units: "",
        inputDomain: { l_1: [300, 330], g_1: [30, 60], l_2: [210, 250], g_2: [90, 120] }, toleranceRel: 1e-6 },
      { id: "distances", varName: "t₁/t₂", canonicalExpr: "(T_c - T_1) / (T_c - T_2)", units: "",
        inputDomain: { T_c: [190, 195], T_1: [150, 175], T_2: [180, 189] }, toleranceRel: 1e-6 },
      { id: "beta", varName: "β", canonicalExpr: "log((l_1 - g_1) / (l_2 - g_2)) / log((T_c - T_1) / (T_c - T_2))", units: "",
        inputDomain: { l_1: [300, 330], g_1: [30, 60], l_2: [210, 250], g_2: [90, 120], T_c: [190, 195], T_1: [150, 175], T_2: [180, 189] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "beta",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-ideal-gas-law"],
    difficulty: "hard",
    equationSlugs: ["van-der-waals-critical-point", "van-der-waals-equation"],
    inputs: {
      a: { value: 0.364, units: "Pa·m⁶/mol²" },
      b: { value: 42.7, units: "10⁻⁶ m³/mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
      M: { value: 44.01, units: "g/mol" },
      rho_c: { value: 467.6, units: "kg/m³" },
    },
    steps: [
      choice("c"),
      { id: "T_c", varName: "T_c", canonicalExpr: "8 * a / (27 * R * b * 1e-6)", units: "K",
        inputDomain: { a: [0.1, 0.6], b: [20, 60], R: [8.3, 8.32] }, toleranceRel: 1e-6 },
      { id: "P_c", varName: "P_c", canonicalExpr: "a / (27 * (b * 1e-6)^2) / 1e6", units: "MPa",
        inputDomain: { a: [0.1, 0.6], b: [20, 60] }, toleranceRel: 1e-6 },
      { id: "V_c", varName: "V_c", canonicalExpr: "3 * b", units: "cm³/mol",
        inputDomain: { b: [20, 60] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "V_c/V_measured", canonicalExpr: "3 * b * rho_c / (M * 1e3)", units: "",
        inputDomain: { b: [20, 60], rho_c: [200, 1200], M: [16, 140] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["critical-correlation-length", "reduced-temperature"],
    inputs: {
      T_c: { value: 304.13, units: "K" },
      xi_0: { value: 0.15, units: "nm" },
      nu: { value: 0.63, units: "" },
      d: { value: 1.0, units: "K" },
      L: { value: 250, units: "nm" },
    },
    steps: [
      choice("a"),
      { id: "xi", varName: "ξ", canonicalExpr: "xi_0 * (d / T_c)^(-nu)", units: "nm",
        inputDomain: { xi_0: [0.1, 0.3], T_c: [280, 320], nu: [0.5, 0.7], d: [0.1, 5] }, toleranceRel: 1e-6 },
      { id: "dT", varName: "ΔT", canonicalExpr: "T_c * (xi_0 / L)^(1 / nu) * 1e3", units: "mK",
        inputDomain: { xi_0: [0.1, 0.3], T_c: [280, 320], nu: [0.5, 0.7], L: [100, 500] }, toleranceRel: 1e-6 },
      { id: "growth", varName: "V₂/V₁", canonicalExpr: "(L / (xi_0 * (d / T_c)^(-nu)))^3", units: "",
        inputDomain: { xi_0: [0.1, 0.3], T_c: [280, 320], nu: [0.5, 0.7], d: [0.1, 5], L: [100, 500] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dT",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["landau-free-energy", "landau-order-parameter", "critical-power-laws"],
    inputs: {
      a: { value: 2.0, units: "J" },
      b: { value: 0.5, units: "J" },
      s: { value: 0.04, units: "" },
      n: { value: 4, units: "" },
      beta: { value: 0.326, units: "" },
    },
    steps: [
      { id: "m_formula", varName: "m", canonicalExpr: "sqrt(a * s / (2 * b))", units: "",
        inputDomain: { a: [1, 3], b: [0.2, 1], s: [0.01, 0.1] }, toleranceRel: 1e-6,
        answer: { kind: "formula" } },
      { id: "m", varName: "m", canonicalExpr: "sqrt(a * s / (2 * b))", units: "",
        inputDomain: { a: [1, 3], b: [0.2, 1], s: [0.01, 0.1] }, toleranceRel: 1e-6 },
      { id: "hump", varName: "ΔF", canonicalExpr: "a^2 * s^2 / (4 * b) * 1e3", units: "mJ",
        inputDomain: { a: [1, 3], b: [0.2, 1], s: [0.01, 0.1] }, toleranceRel: 1e-6 },
      { id: "real", varName: "Δρ₂/Δρ₁", canonicalExpr: "n^beta", units: "",
        inputDomain: { n: [2, 10], beta: [0.3, 0.5] }, toleranceRel: 1e-6 },
      choice("b"),
    ],
    finalAnswerStepId: "real",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  CriticalOpalescenceScene: {
    namespace: "criticalOpalescence",
    prose: { before: 2, after: 2 },
    readouts: [{ key: "xi" }, { key: "scattered" }, { key: "light", color: "var(--color-green)" }, { key: "lifetime" }, { key: "gap" }, { key: "sag" }],
    controls: [{ key: "distance" }, { key: "side" }],
    formulas: [
      { key: "xi", tex: "\\xi = \\xi_0\\,|t|^{-\\nu}" },
      { key: "lifetime", tex: "\\tau = \\dfrac{6\\pi\\eta\\,\\xi^3}{k_BT}" },
    ],
    trySteps: 4,
    terms: ["critical-opalescence", "correlation-length", "critical-point"],
    physicists: ["marian-smoluchowski", "albert-einstein"],
    equations: ["critical-correlation-length", "critical-power-laws"],
    problems: [P_CHALLENGE],
  },
  CriticalExponentScene: {
    namespace: "criticalExponent",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "points", color: "var(--color-cyan)" },
      { key: "ising", color: "var(--color-mint)" },
      { key: "mean", color: "var(--color-red)" },
      { key: "critical" },
      { key: "fitted" },
      { key: "constant" },
    ],
    controls: [{ key: "axes" }, { key: "fluid" }],
    formulas: [
      { key: "law", tex: "\\dfrac{\\rho_{\\text{liq}} - \\rho_{\\text{gas}}}{\\rho_c} = B\\,(-t)^{\\beta}" },
      { key: "mean", tex: "\\beta = \\tfrac12" },
    ],
    trySteps: 4,
    terms: ["critical-exponent", "universality", "coexistence-curve", "order-parameter"],
    physicists: ["johannes-van-der-waals"],
    equations: ["critical-power-laws", "reduced-temperature"],
    problems: [P_EASY, P_MEDIUM],
  },
  LandauFreeEnergyScene: {
    namespace: "landauFreeEnergy",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "energy", color: "var(--color-cyan)" }, { key: "order", color: "var(--color-magenta)" }, { key: "barrier", color: "var(--color-amber)" }],
    controls: [{ key: "temperature" }, { key: "well" }],
    formulas: [
      { key: "energy", tex: "F = F_0 + a\\,t\\,m^2 + b\\,m^4" },
      { key: "order", tex: "m = \\pm\\sqrt{-\\dfrac{a\\,t}{2b}}" },
    ],
    trySteps: 4,
    terms: ["order-parameter", "mean-field-theory", "phase-transition"],
    physicists: ["lev-landau"],
    equations: ["landau-free-energy", "landau-order-parameter"],
    problems: [P_EXAM],
  },
  RgFlowScene: {
    namespace: "rgFlow",
    prose: { before: 1, after: 2 },
    readouts: [{ key: "models", color: "var(--color-cyan)" }, { key: "fixed", color: "var(--color-mint)" }, { key: "spread" }, { key: "reach" }],
    controls: [{ key: "step" }, { key: "offset" }],
    formulas: [
      { key: "map", tex: "t \\to 1.6\\,t,\\qquad u \\to 0.4\\,u" },
      { key: "nu", tex: "\\nu = \\dfrac{\\ln b}{\\ln\\lambda}" },
    ],
    trySteps: 4,
    terms: ["renormalisation-group", "universality", "critical-exponent"],
    physicists: ["kenneth-wilson"],
    equations: ["critical-exponent-from-rescaling", "critical-correlation-length"],
    problems: [],
  },
};
