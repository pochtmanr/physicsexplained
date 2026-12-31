// Thermodynamics · the-third-law — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, scenes.json and
// messages/<locale>/problems/thermodynamics/the-third-law/<id>.json.
// Sources (opened 2026-12-31): entropies of sulphur, SiO₂ and copper, NIST-JANAF tables S-002, S-003, O-037, O-038,
// Cu-001 (janaf.nist.gov); heat of transition of sulphur 401.3 ± 0.8 J/mol, USGS Open-File Report 99-324; γ of copper
// 0.695 mJ/(mol·K²), NSRDS-NBS 18 and en.wikipedia.org/wiki/Electron_heat_capacity; melting pressure of helium,
// osti.gov/biblio/7352669; Nernst 1905–1912, H.-G. Bartel, Physik Journal 4 (2005) no. 3, and D. Jou,
// Revista de Física 4(1) (2006) 36; the two forms of the law, arXiv:1208.4189 and arXiv:1412.3828.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "the-third-law";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "the-third-law-easy-two-crystals-of-sulphur";
const P_MEDIUM = "the-third-law-medium-electrons-or-lattice";
const P_HARD = "the-third-law-hard-steps-to-a-microkelvin";
const P_CHALLENGE = "the-third-law-challenge-the-price-of-absolute-zero";
const P_EXAM = "the-third-law-exam-molecules-either-way-round";

export const equations: readonly Equation[] = [
  {
    slug: "nernst-heat-theorem",
    latex: "\\lim_{T \\to 0} \\Delta S = 0",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "DS", tex: "\\Delta S", unit: "J/K" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["third-law-absolute-entropy", "boltzmann-entropy", "cooling-step-sequence", "gibbs-free-energy-change"],
    terms: ["nernst-theorem", "third-law-of-thermodynamics", "absolute-zero", "entropy"],
  },
  {
    slug: "third-law-absolute-entropy",
    latex: "S(T) = \\int_0^T \\frac{C_p(T')}{T'}\\,dT'",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S(T)", unit: "J/(mol·K)" },
      { key: "T", tex: "T", unit: "K" },
      { key: "C_p", tex: "C_p", unit: "J/(mol·K)" },
    ],
    forms: [],
    relatedEquations: ["nernst-heat-theorem", "absolute-entropy-with-transitions", "clausius-entropy-definition", "debye-t3-law", "residual-entropy-of-ice"],
    terms: ["third-law-of-thermodynamics", "entropy", "molar-heat-capacity", "nernst-theorem"],
  },
  {
    slug: "absolute-entropy-with-transitions",
    latex: "S(T) = \\int_0^T \\frac{C_p(T')}{T'}\\,dT' + \\sum_i \\frac{L_i}{T_i}",
    relatedTopicSlugs: [TOPIC, "phase-changes-and-latent-heat"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S(T)", unit: "J/(mol·K)" },
      { key: "T", tex: "T", unit: "K" },
      { key: "C_p", tex: "C_p", unit: "J/(mol·K)" },
      { key: "L_i", tex: "L_i", unit: "J/mol" },
      { key: "T_i", tex: "T_i", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["third-law-absolute-entropy", "latent-heat-from-entropy-change", "nernst-heat-theorem"],
    terms: ["third-law-of-thermodynamics", "entropy", "latent-heat", "phase-transition"],
  },
  {
    slug: "classical-solid-entropy",
    latex: "S(T) = S(T_0) + 3R\\,\\ln\\frac{T}{T_0}",
    relatedTopicSlugs: [TOPIC, "equipartition-and-degrees-of-freedom"],
    kind: "approximation",
    symbols: [
      { key: "S", tex: "S(T)", unit: "J/(mol·K)" },
      { key: "S0", tex: "S(T_0)", unit: "J/(mol·K)" },
      R,
      { key: "T", tex: "T", unit: "K" },
      { key: "T0", tex: "T_0", unit: "K" },
    ],
    forms: [{ solvesFor: "T", tex: "T = T_0\\,e^{\\left(S(T) - S(T_0)\\right)/3R}" }],
    relatedEquations: ["dulong-petit-law", "third-law-absolute-entropy", "debye-t3-law"],
    terms: ["dulong-petit-law", "molar-heat-capacity", "third-law-of-thermodynamics"],
  },
  {
    slug: "least-work-to-absolute-zero",
    latex: "W_{\\min} = T_h\\,S(T_h) - \\left[H(T_h) - H(0)\\right]",
    relatedTopicSlugs: [TOPIC, "refrigerators-and-heat-pumps"],
    kind: "derived",
    symbols: [
      { key: "W_min", tex: "W_{\\min}", unit: "J/mol" },
      { key: "T_h", tex: "T_h", unit: "K" },
      { key: "S_h", tex: "S(T_h)", unit: "J/(mol·K)" },
      { key: "H_h", tex: "H(T_h)", unit: "J/mol" },
      { key: "H0", tex: "H(0)", unit: "J/mol" },
    ],
    forms: [],
    relatedEquations: ["carnot-cop-refrigerator", "third-law-absolute-entropy", "nernst-heat-theorem"],
    terms: ["absolute-zero", "enthalpy", "entropy", "coefficient-of-performance"],
  },
  {
    slug: "residual-entropy-from-ways",
    latex: "S_0 = R\\,\\ln w",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [{ key: "S0", tex: "S_0", unit: "J/(mol·K)" }, R, { key: "w", tex: "w", unit: "1" }],
    forms: [{ solvesFor: "w", tex: "w = e^{S_0/R}" }],
    relatedEquations: ["residual-entropy-of-ice", "boltzmann-entropy", "nernst-heat-theorem"],
    terms: ["residual-entropy", "multiplicity", "boltzmann-entropy-formula"],
  },
  {
    slug: "cooling-step-sequence",
    latex: "T_n = T_0 \\cdot r^n > 0 \\quad \\text{for every finite } n",
    relatedTopicSlugs: [TOPIC, "the-approach-to-absolute-zero"],
    kind: "derived",
    symbols: [
      { key: "T_n", tex: "T_n", unit: "K" },
      { key: "T0", tex: "T_0", unit: "K" },
      { key: "r", tex: "r", unit: "1" },
      { key: "n", tex: "n", unit: "1" },
    ],
    forms: [
      { solvesFor: "n", tex: "n = \\frac{\\ln(T_n/T_0)}{\\ln r}" },
      { solvesFor: "r", tex: "r = \\left(\\frac{T_n}{T_0}\\right)^{1/n}" },
      { solvesFor: "T0", tex: "T_0 = \\frac{T_n}{r^n}" },
    ],
    relatedEquations: ["nernst-heat-theorem", "adiabatic-demagnetisation-temperature", "demagnetisation-with-residual-field"],
    terms: ["third-law-of-thermodynamics", "absolute-zero", "adiabatic-demagnetisation"],
  },
  {
    slug: "residual-entropy-of-ice",
    latex: "S_0 = R\\ln\\tfrac{3}{2} \\approx 3.37\\ \\mathrm{J\\,mol^{-1}\\,K^{-1}}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [{ key: "S0", tex: "S_0", unit: "J/(mol·K)" }, R],
    forms: [],
    relatedEquations: ["residual-entropy-from-ways", "boltzmann-entropy", "nernst-heat-theorem", "third-law-absolute-entropy"],
    terms: ["residual-entropy", "third-law-of-thermodynamics", "multiplicity", "entropy"],
  },
  {
    slug: "debye-t3-law",
    latex: "C_v = \\frac{12\\pi^4}{5}\\,R\\left(\\frac{T}{\\theta_D}\\right)^{3}",
    relatedTopicSlugs: [TOPIC, "equipartition-and-degrees-of-freedom"],
    kind: "approximation",
    symbols: [
      { key: "C_v", tex: "C_v", unit: "J/(mol·K)" },
      R,
      { key: "T", tex: "T", unit: "K" },
      { key: "theta_D", tex: "\\theta_D", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\theta_D\\left(\\frac{5\\,C_v}{12\\pi^4 R}\\right)^{1/3}" },
      { solvesFor: "theta_D", tex: "\\theta_D = T\\left(\\frac{12\\pi^4 R}{5\\,C_v}\\right)^{1/3}" },
    ],
    relatedEquations: ["dulong-petit-law", "electronic-heat-capacity", "third-law-absolute-entropy", "harmonic-oscillator-partition-function"],
    terms: ["debye-temperature", "phonon", "molar-heat-capacity", "third-law-of-thermodynamics"],
  },
  {
    slug: "electronic-heat-capacity",
    latex: "C_v = \\gamma T",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "C_v", tex: "C_v", unit: "J/(mol·K)" },
      { key: "gamma", tex: "\\gamma", unit: "J/(mol·K²)" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "gamma", tex: "\\gamma = \\frac{C_v}{T}" },
      { solvesFor: "T", tex: "T = \\frac{C_v}{\\gamma}" },
    ],
    relatedEquations: ["debye-t3-law", "third-law-absolute-entropy"],
    terms: ["molar-heat-capacity", "third-law-of-thermodynamics", "electrical-conductor"],
  },
];

const choice = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6, answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality"],
    difficulty: "easy",
    equationSlugs: ["nernst-heat-theorem", "third-law-absolute-entropy"],
    inputs: {
      S_m: { value: 38.103, units: "J/(mol·K)" },
      S_r: { value: 37.015, units: "J/(mol·K)" },
      T: { value: 368.3, units: "K" },
      n: { value: 2.0, units: "mol" },
    },
    steps: [
      { id: "gap", varName: "ΔS", canonicalExpr: "S_m - S_r", units: "J/(mol·K)",
        inputDomain: { S_m: [38, 42], S_r: [30, 36] }, toleranceRel: 1e-6 },
      { id: "heat", varName: "Q", canonicalExpr: "n * T * (S_m - S_r)", units: "J",
        inputDomain: { S_m: [38, 42], S_r: [30, 36], T: [300, 400], n: [1, 5] }, toleranceRel: 1e-6 },
      choice("c"),
    ],
    finalAnswerStepId: "heat",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["equipartition-and-degrees-of-freedom"],
    difficulty: "medium",
    equationSlugs: ["debye-t3-law", "electronic-heat-capacity"],
    inputs: {
      T: { value: 2.0, units: "K" },
      gamma: { value: 0.695, units: "mJ/(mol·K²)" },
      theta: { value: 343, units: "K" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      { id: "electrons", varName: "C_el", canonicalExpr: "gamma * T", units: "mJ/(mol·K)",
        inputDomain: { gamma: [0.5, 2], T: [1, 5] }, toleranceRel: 1e-6 },
      { id: "lattice", varName: "C_lat", canonicalExpr: "12 * pi^4 / 5 * R * (T / theta)^3 * 1e3", units: "mJ/(mol·K)",
        inputDomain: { R: [8.3, 8.32], T: [1, 5], theta: [200, 500] }, toleranceRel: 1e-6 },
      { id: "equal", varName: "T_eq", canonicalExpr: "sqrt(5 * gamma * 1e-3 * theta^3 / (12 * pi^4 * R))", units: "K",
        inputDomain: { gamma: [0.5, 2], theta: [200, 500], R: [8.3, 8.32] }, toleranceRel: 1e-6 },
      choice("a"),
    ],
    finalAnswerStepId: "equal",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-approach-to-absolute-zero"],
    difficulty: "hard",
    equationSlugs: ["cooling-step-sequence", "demagnetisation-with-residual-field"],
    inputs: {
      T_0: { value: 100, units: "mK" },
      B: { value: 0.1, units: "T" },
      b: { value: 0.041, units: "T" },
      n: { value: 3, units: "" },
      T_x: { value: 0.001, units: "mK" },
    },
    steps: [
      { id: "ratio", varName: "r", canonicalExpr: "b / sqrt(B^2 + b^2)", units: "",
        inputDomain: { b: [0.01, 0.1], B: [0.1, 1] }, toleranceRel: 1e-6 },
      { id: "third", varName: "T_n", canonicalExpr: "T_0 * (b / sqrt(B^2 + b^2))^n", units: "mK",
        inputDomain: { T_0: [50, 200], b: [0.01, 0.1], B: [0.1, 1], n: [1, 4] }, toleranceRel: 1e-6 },
      { id: "count", varName: "n_x", canonicalExpr: "log(T_x / T_0) / log(b / sqrt(B^2 + b^2))", units: "",
        inputDomain: { T_x: [0.0005, 0.01], T_0: [50, 200], b: [0.01, 0.1], B: [0.1, 1] }, toleranceRel: 1e-6 },
      choice("d"),
    ],
    finalAnswerStepId: "count",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["refrigerators-and-heat-pumps"],
    difficulty: "challenge",
    equationSlugs: ["least-work-to-absolute-zero", "nernst-heat-theorem"],
    inputs: {
      T_h: { value: 298.15, units: "K" },
      S: { value: 33.164, units: "J/(mol·K)" },
      H: { value: 5.007, units: "kJ/mol" },
      m: { value: 1.0, units: "kg" },
      M: { value: 63.55, units: "g/mol" },
      L: { value: 334, units: "kJ/kg" },
    },
    steps: [
      { id: "heat", varName: "Q_h", canonicalExpr: "T_h * S / 1e3", units: "kJ/mol",
        inputDomain: { T_h: [250, 350], S: [20, 50] }, toleranceRel: 1e-6 },
      { id: "work", varName: "W", canonicalExpr: "T_h * S / 1e3 - H", units: "kJ/mol",
        inputDomain: { T_h: [280, 350], S: [30, 50], H: [3, 6] }, toleranceRel: 1e-6 },
      { id: "block", varName: "W_block", canonicalExpr: "m * 1e3 / M * (T_h * S / 1e3 - H)", units: "kJ",
        inputDomain: { m: [0.5, 3], M: [50, 80], T_h: [280, 350], S: [30, 50], H: [3, 6] }, toleranceRel: 1e-6 },
      { id: "ice", varName: "m_ice", canonicalExpr: "m * 1e3 / M * (T_h * S / 1e3 - H) / L", units: "kg",
        inputDomain: { m: [0.5, 3], M: [50, 80], T_h: [280, 350], S: [30, 50], H: [3, 6], L: [300, 350] }, toleranceRel: 1e-6 },
      choice("b"),
    ],
    finalAnswerStepId: "block",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["boltzmanns-entropy-formula"],
    difficulty: "exam",
    equationSlugs: ["residual-entropy-from-ways", "residual-entropy-of-ice"],
    inputs: {
      R: { value: 8.314, units: "J/(mol·K)" },
      w: { value: 2, units: "" },
      S_m: { value: 4.6, units: "J/(mol·K)" },
      N: { value: 100, units: "" },
    },
    steps: [
      { id: "formula", varName: "S_0", canonicalExpr: "R * log(w)", units: "J/(mol·K)",
        inputDomain: { R: [8.3, 8.32], w: [1.2, 6] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "random", varName: "S_0", canonicalExpr: "R * log(w)", units: "J/(mol·K)",
        inputDomain: { R: [8.3, 8.32], w: [1.2, 6] }, toleranceRel: 1e-6 },
      { id: "ways", varName: "w_m", canonicalExpr: "exp(S_m / R)", units: "",
        inputDomain: { S_m: [2, 8], R: [8.3, 8.32] }, toleranceRel: 1e-6 },
      { id: "powers", varName: "log₁₀Ω", canonicalExpr: "N * S_m / (R * log(10))", units: "",
        inputDomain: { N: [50, 200], S_m: [2, 8], R: [8.3, 8.32] }, toleranceRel: 1e-6 },
      choice("c"),
    ],
    finalAnswerStepId: "ways",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  ThirdLawEntropyScene: {
    namespace: "thirdLawEntropy",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "first", color: "var(--color-cyan)" },
      { key: "second", color: "var(--color-amber)" },
      { key: "difference", color: "var(--color-mint)" },
      { key: "floor" },
    ],
    controls: [{ key: "pair" }, { key: "temperature" }],
    formulas: [
      { key: "gain", tex: "S(T) - S(0) = \\int_0^T \\dfrac{C_p}{T'}\\,dT'" },
      { key: "gap", tex: "\\lim_{T \\to 0} \\Delta S = 0" },
    ],
    trySteps: 4,
    terms: ["nernst-theorem", "third-law-of-thermodynamics", "residual-entropy", "entropy"],
    physicists: ["walther-nernst", "max-planck"],
    equations: ["nernst-heat-theorem", "third-law-absolute-entropy", "classical-solid-entropy"],
    problems: [P_EASY],
  },
  UnattainabilityScene: {
    namespace: "unattainability",
    prose: { before: 2, after: 2 },
    readouts: [{ key: "temperature", color: "var(--color-amber)" }, { key: "ratio" }, { key: "drop" }, { key: "toMicro" }],
    controls: [{ key: "steps" }, { key: "field" }, { key: "salt" }, { key: "axis" }],
    formulas: [
      { key: "ratio", tex: "r = \\dfrac{b}{\\sqrt{B^2 + b^2}}" },
      { key: "sequence", tex: "T_n = T_0\\, r^n > 0" },
    ],
    trySteps: 4,
    terms: ["absolute-zero", "adiabatic-demagnetisation", "nernst-theorem"],
    physicists: ["walther-nernst", "william-giauque"],
    equations: ["cooling-step-sequence", "demagnetisation-with-residual-field", "nernst-heat-theorem"],
    problems: [P_HARD],
  },
  IceRulesScene: {
    namespace: "iceRules",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "obeying" },
      { key: "proton" },
      { key: "free" },
      { key: "allowed", color: "var(--color-cyan)" },
      { key: "share" },
      { key: "ways", color: "var(--color-cyan)" },
      { key: "pauling", color: "var(--color-mint)" },
    ],
    controls: [{ key: "size" }, { key: "placing" }],
    formulas: [
      { key: "count", tex: "\\Omega \\approx \\left(4 \\cdot \\tfrac{6}{16}\\right)^{N} = \\left(\\tfrac32\\right)^{N}" },
      { key: "entropy", tex: "S_0 = R\\ln\\tfrac32 = 3.37\\ \\text{J/(mol·K)}" },
    ],
    trySteps: 4,
    terms: ["residual-entropy", "multiplicity", "microstate"],
    physicists: ["linus-pauling", "william-giauque"],
    equations: ["residual-entropy-of-ice", "residual-entropy-from-ways", "boltzmann-entropy"],
    problems: [P_EXAM],
  },
};
