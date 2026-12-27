// Thermodynamics § 16 · the-ideal-gas-law — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/the-ideal-gas-law/<id>.json. Standards: docs/thermodynamics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B, N_A, R } from "./constants";

const TOPIC = "the-ideal-gas-law";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-boyles-last-reading`;
const P_MEDIUM = `${TOPIC}-medium-the-tyre-after-the-motorway`;
const P_HARD = `${TOPIC}-hard-how-empty-is-a-vacuum`;
const P_CHALLENGE = `${TOPIC}-challenge-what-a-hot-air-balloon-lifts`;
const P_EXAM = `${TOPIC}-exam-the-hydrogen-tank-that-holds-less`;

/** Molar mass, as it appears in the density of a gas. */
const M = { key: "M", tex: "M", unit: "kg/mol" };

export const guides: Readonly<Record<string, FigureGuide>> = {
  BoyleTubeScene: {
    namespace: "boyleTube",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "air", color: "var(--color-cyan)" },
      { key: "mercury" },
      { key: "pressure", color: "var(--color-cyan)" },
      { key: "law", color: "var(--color-amber)" },
    ],
    controls: [{ key: "pour" }, { key: "graph" }],
    formulas: [
      { key: "boyle", tex: "P V = \\text{const}" },
      { key: "pressure", tex: "P = h + 29\\tfrac{1}{8}\\ \\text{in}" },
    ],
    trySteps: 4,
    terms: ["boyles-law", "pressure", "isothermal-process"],
    physicists: ["robert-boyle"],
    equations: ["boyles-law", "ideal-gas-law"],
    problems: [P_EASY],
  },
  GasLawLinesScene: {
    namespace: "gasLawLines",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "volume" }, { key: "ideal" }, { key: "zero" }],
    controls: [{ key: "temperature" }, { key: "amount" }, { key: "pressure" }, { key: "gas" }],
    formulas: [
      { key: "charles", tex: "\\dfrac{V}{T} = \\text{const}" },
      { key: "zero", tex: "t_0 = -100\\,\\dfrac{V_0}{V_{100} - V_0}\\ {}^\\circ\\text{C}" },
      { key: "ideal", tex: "V = \\dfrac{nRT}{P}" },
    ],
    trySteps: 4,
    terms: ["charles-law", "absolute-zero", "kelvin-scale", "ideal-gas-law"],
    physicists: ["joseph-louis-gay-lussac", "jacques-charles", "amedeo-avogadro"],
    equations: ["charles-law", "avogadros-law", "combined-gas-law", "ideal-gas-law"],
    problems: [P_MEDIUM],
  },
  IdealVsRealGasScene: {
    namespace: "idealVsRealGas",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "real", color: "var(--color-cyan)" },
      { key: "vdw", color: "var(--color-magenta)" },
      { key: "ideal", color: "var(--color-amber)" },
    ],
    controls: [{ key: "pressure" }, { key: "temperature" }, { key: "gas" }],
    formulas: [
      { key: "z", tex: "Z = \\dfrac{PV}{nRT}" },
      { key: "vdw", tex: "\\left(P + \\dfrac{a n^2}{V^2}\\right)(V - nb) = nRT" },
    ],
    trySteps: 4,
    terms: ["compressibility-factor", "van-der-waals-equation", "critical-point", "ideal-gas-law"],
    physicists: ["johannes-van-der-waals", "thomas-andrews"],
    equations: ["compressibility-factor", "van-der-waals-equation", "boyle-temperature"],
    problems: [P_EXAM],
  },
};

export const equations: readonly Equation[] = [
  {
    slug: "boyles-law",
    latex: "P V = \\text{constant} \\quad (T \\text{ fixed}) \\quad\\Longrightarrow\\quad P_1 V_1 = P_2 V_2",
    relatedTopicSlugs: [TOPIC, "work-and-pv-diagrams", "isothermal-and-adiabatic-processes"],
    kind: "law",
    symbols: [
      { key: "P1", tex: "P_1", unit: "Pa" },
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "P2", tex: "P_2", unit: "Pa" },
      { key: "V2", tex: "V_2", unit: "m³" },
    ],
    forms: [
      { solvesFor: "P2", tex: "P_2 = \\frac{P_1 V_1}{V_2}" },
      { solvesFor: "V2", tex: "V_2 = \\frac{P_1 V_1}{P_2}" },
    ],
    relatedEquations: ["charles-law", "combined-gas-law", "ideal-gas-law", "adiabatic-pressure-volume", "isothermal-work-ideal-gas"],
    terms: ["boyles-law", "isothermal-process", "pressure", "ideal-gas-law"],
  },
  {
    slug: "charles-law",
    latex: "\\frac{V}{T} = \\text{constant} \\quad (P \\text{ fixed}) \\quad\\Longrightarrow\\quad \\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "T1", tex: "T_1", unit: "K" },
      { key: "V2", tex: "V_2", unit: "m³" },
      { key: "T2", tex: "T_2", unit: "K" },
    ],
    forms: [
      { solvesFor: "V2", tex: "V_2 = V_1\\,\\frac{T_2}{T_1}" },
      { solvesFor: "T2", tex: "T_2 = T_1\\,\\frac{V_2}{V_1}" },
    ],
    relatedEquations: ["boyles-law", "avogadros-law", "combined-gas-law", "ideal-gas-law", "celsius-to-kelvin"],
    terms: ["charles-law", "isobaric-process", "absolute-zero", "kelvin-scale"],
  },
  {
    slug: "ideal-gas-law",
    latex: "PV = nRT",
    relatedTopicSlugs: [TOPIC, "pressure-from-molecular-collisions", "work-and-pv-diagrams"],
    kind: "law",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "n", tex: "n", unit: "mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{nRT}{V}" },
      { solvesFor: "V", tex: "V = \\frac{nRT}{P}" },
      { solvesFor: "n", tex: "n = \\frac{PV}{RT}" },
      { solvesFor: "T", tex: "T = \\frac{PV}{nR}" },
    ],
    relatedEquations: ["ideal-gas-law-molecular", "combined-gas-law", "avogadros-law", "ideal-gas-density", "compressibility-factor", "van-der-waals-equation"],
    terms: ["ideal-gas-law", "gas-constant", "mole", "boyles-law", "charles-law", "pressure"],
  },
  {
    slug: "ideal-gas-law-molecular",
    latex: "PV = N k_B T",
    relatedTopicSlugs: [TOPIC, "pressure-from-molecular-collisions", "boltzmanns-entropy-formula"],
    kind: "law",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{N k_B T}{V}" },
      { solvesFor: "V", tex: "V = \\frac{N k_B T}{P}" },
      { solvesFor: "N", tex: "N = \\frac{PV}{k_B T}" },
      { solvesFor: "T", tex: "T = \\frac{PV}{N k_B}" },
    ],
    relatedEquations: ["ideal-gas-law", "ideal-gas-number-density", "boltzmann-constant-from-gas-constant", "kinetic-theory-pressure", "mean-kinetic-energy-temperature"],
    terms: ["ideal-gas-law", "boltzmann-constant", "kinetic-theory"],
  },
  {
    slug: "boltzmann-constant-from-gas-constant",
    latex: "k_B = \\frac{R}{N_A}",
    relatedTopicSlugs: [TOPIC, "brownian-motion"],
    kind: "definition",
    symbols: [K_B, R, N_A],
    forms: [
      { solvesFor: "R", tex: "R = N_A\\,k_B" },
      { solvesFor: "N_A", tex: "N_A = \\frac{R}{k_B}" },
    ],
    relatedEquations: ["ideal-gas-law", "ideal-gas-law-molecular", "stokes-einstein-relation"],
    terms: ["boltzmann-constant", "gas-constant", "avogadro-number"],
  },
  {
    slug: "compressibility-factor",
    latex: "Z = \\frac{PV}{nRT}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "Z", tex: "Z", unit: "1" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "n", tex: "n", unit: "mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{Z\\,nRT}{V}" },
      { solvesFor: "V", tex: "V = \\frac{Z\\,nRT}{P}" },
    ],
    relatedEquations: ["ideal-gas-law", "van-der-waals-equation", "boyle-temperature"],
    terms: ["compressibility-factor", "ideal-gas-law"],
  },
  {
    slug: "van-der-waals-equation",
    latex: "\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT",
    relatedTopicSlugs: [TOPIC, "critical-phenomena-and-universality", "the-approach-to-absolute-zero"],
    kind: "approximation",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      { key: "n", tex: "n", unit: "mol" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "b", tex: "b", unit: "m³/mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{nRT}{V - nb} - \\frac{a n^2}{V^2}" },
      { solvesFor: "T", tex: "T = \\frac{1}{nR}\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb)" },
    ],
    relatedEquations: ["ideal-gas-law", "compressibility-factor", "boyle-temperature", "joule-thomson-coefficient", "joule-thomson-inversion-temperature"],
    terms: ["van-der-waals-equation", "compressibility-factor", "ideal-gas-law", "critical-point", "mean-field-theory"],
  },
  {
    slug: "avogadros-law",
    latex: "\\frac{V}{n} = \\text{constant} \\quad (P, T \\text{ fixed}) \\quad\\Longrightarrow\\quad \\frac{V_1}{n_1} = \\frac{V_2}{n_2}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "n1", tex: "n_1", unit: "mol" },
      { key: "V2", tex: "V_2", unit: "m³" },
      { key: "n2", tex: "n_2", unit: "mol" },
    ],
    forms: [
      { solvesFor: "V2", tex: "V_2 = V_1\\,\\frac{n_2}{n_1}" },
      { solvesFor: "n2", tex: "n_2 = n_1\\,\\frac{V_2}{V_1}" },
    ],
    relatedEquations: ["ideal-gas-law", "boyles-law", "charles-law", "ideal-gas-number-density"],
    terms: ["avogadro-number", "mole", "ideal-gas-law"],
  },
  {
    slug: "combined-gas-law",
    latex: "\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "P1", tex: "P_1", unit: "Pa" },
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "T1", tex: "T_1", unit: "K" },
      { key: "P2", tex: "P_2", unit: "Pa" },
      { key: "V2", tex: "V_2", unit: "m³" },
      { key: "T2", tex: "T_2", unit: "K" },
    ],
    forms: [
      { solvesFor: "P2", tex: "P_2 = P_1\\,\\frac{V_1}{V_2}\\,\\frac{T_2}{T_1}" },
      { solvesFor: "V2", tex: "V_2 = V_1\\,\\frac{P_1}{P_2}\\,\\frac{T_2}{T_1}" },
      { solvesFor: "T2", tex: "T_2 = T_1\\,\\frac{P_2 V_2}{P_1 V_1}" },
    ],
    relatedEquations: ["ideal-gas-law", "boyles-law", "charles-law"],
    terms: ["ideal-gas-law", "boyles-law", "charles-law", "equation-of-state"],
  },
  {
    slug: "ideal-gas-number-density",
    latex: "\\frac{N}{V} = \\frac{P}{k_B T}",
    relatedTopicSlugs: [TOPIC, "pressure-from-molecular-collisions"],
    kind: "derived",
    symbols: [
      { key: "N", tex: "N", unit: "1" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "P", tex: "P", unit: "Pa" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{N}{V}\\,k_B T" },
      { solvesFor: "T", tex: "T = \\frac{PV}{N k_B}" },
    ],
    relatedEquations: ["ideal-gas-law-molecular", "ideal-gas-density", "avogadros-law"],
    terms: ["ideal-gas-law", "boltzmann-constant", "pressure", "mean-free-path"],
  },
  {
    slug: "ideal-gas-density",
    latex: "\\rho = \\frac{P M}{R T}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "rho", tex: "\\rho", unit: "kg/m³" },
      { key: "P", tex: "P", unit: "Pa" },
      M,
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "M", tex: "M = \\frac{\\rho R T}{P}" },
      { solvesFor: "T", tex: "T = \\frac{P M}{\\rho R}" },
      { solvesFor: "P", tex: "P = \\frac{\\rho R T}{M}" },
    ],
    relatedEquations: ["ideal-gas-law", "ideal-gas-number-density", "speed-of-sound-in-a-gas"],
    terms: ["ideal-gas-law", "gas-constant", "mole"],
  },
  {
    // The van der Waals estimate: 426 K for nitrogen, where measurements give about 325 K.
    slug: "boyle-temperature",
    latex: "T_B = \\frac{a}{R b}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "T_B", tex: "T_B", unit: "K" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      { key: "b", tex: "b", unit: "m³/mol" },
      R,
    ],
    forms: [{ solvesFor: "a", tex: "a = R\\,b\\,T_B" }],
    relatedEquations: ["van-der-waals-equation", "compressibility-factor", "joule-thomson-inversion-temperature"],
    terms: ["compressibility-factor", "van-der-waals-equation", "boyles-law"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
    answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    // Boyle's 25th reading: lengths in inches, pressures in inches of mercury.
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["isothermal-and-adiabatic-processes"],
    difficulty: "easy",
    equationSlugs: ["boyles-law"],
    inputs: {
      L1: { value: 12, units: "in" },
      L2: { value: 3, units: "in" },
      A: { value: 29.125, units: "inHg" },
      h: { value: 88.4375, units: "inHg" },
    },
    steps: [
      CHOICE("c"),
      { id: "P", varName: "P", canonicalExpr: "h + A", units: "inHg",
        inputDomain: { h: [20, 100], A: [28, 31] }, toleranceRel: 1e-6 },
      { id: "Pb", varName: "P_law", canonicalExpr: "A * L1 / L2", units: "inHg",
        inputDomain: { A: [28, 31], L1: [8, 14], L2: [2, 6] }, toleranceRel: 1e-6 },
      { id: "off", varName: "δ", canonicalExpr: "100 * ((h + A) * L2 / (A * L1) - 1)", units: "%",
        inputDomain: { h: [90, 100], A: [28, 29], L1: [8, 10], L2: [4, 6] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "off",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["what-is-temperature"],
    difficulty: "medium",
    equationSlugs: ["combined-gas-law", "ideal-gas-law"],
    inputs: {
      g: { value: 220, units: "kPa" },
      A: { value: 101, units: "kPa" },
      T1: { value: 283.15, units: "K" },
      T2: { value: 323.15, units: "K" },
    },
    steps: [
      CHOICE("a"),
      { id: "P1", varName: "P₁", canonicalExpr: "g + A", units: "kPa",
        inputDomain: { g: [150, 300], A: [90, 110] }, toleranceRel: 1e-6 },
      { id: "P2", varName: "P₂", canonicalExpr: "(g + A) * T2 / T1", units: "kPa",
        inputDomain: { g: [150, 300], A: [90, 110], T1: [260, 295], T2: [300, 350] }, toleranceRel: 1e-6 },
      { id: "g2", varName: "P_gauge", canonicalExpr: "(g + A) * T2 / T1 - A", units: "kPa",
        inputDomain: { g: [150, 300], A: [90, 110], T1: [260, 295], T2: [300, 350] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "g2",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["pressure-from-molecular-collisions"],
    difficulty: "hard",
    equationSlugs: ["ideal-gas-number-density", "ideal-gas-law-molecular"],
    inputs: {
      P: { value: 1e-8, units: "Pa" },
      T: { value: 300, units: "K" },
      k: { value: 1.380649e-23, units: "J/K" },
      A: { value: 101325, units: "Pa" },
    },
    steps: [
      CHOICE("d"),
      { id: "n", varName: "N/V", canonicalExpr: "P / (k * T) * 1e-6", units: "1/cm³",
        inputDomain: { P: [1e-9, 1e-7], T: [280, 320], k: [1.2e-23, 1.5e-23] }, toleranceRel: 1e-6 },
      { id: "d", varName: "d", canonicalExpr: "1e6 * (k * T / P)^(1/3)", units: "µm",
        inputDomain: { P: [1e-9, 1e-7], T: [280, 320], k: [1.2e-23, 1.5e-23] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "r", canonicalExpr: "(A / P)^(1/3)", units: "",
        inputDomain: { P: [1e-9, 1e-7], A: [90000, 110000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["ideal-gas-density", "ideal-gas-law"],
    inputs: {
      V: { value: 2800, units: "m³" },
      P: { value: 101325, units: "Pa" },
      M: { value: 0.02896, units: "kg/mol" },
      R: { value: 8.314462618, units: "J/(mol·K)" },
      To: { value: 288, units: "K" },
      Ti: { value: 373, units: "K" },
    },
    steps: [
      CHOICE("b"),
      { id: "ro", varName: "ρ_out", canonicalExpr: "P * M / (R * To)", units: "kg/m³",
        inputDomain: { P: [90000, 110000], M: [0.02, 0.04], R: [8, 8.6], To: [260, 300] }, toleranceRel: 1e-6 },
      { id: "ri", varName: "ρ_in", canonicalExpr: "P * M / (R * Ti)", units: "kg/m³",
        inputDomain: { P: [90000, 110000], M: [0.02, 0.04], R: [8, 8.6], Ti: [340, 400] }, toleranceRel: 1e-6 },
      { id: "m", varName: "m", canonicalExpr: "V * P * M / R * (1 / To - 1 / Ti)", units: "kg",
        inputDomain: { V: [1000, 4000], P: [90000, 110000], M: [0.02, 0.04], R: [8, 8.6], To: [260, 300], Ti: [340, 400] },
        toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "m",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["compressibility-factor", "ideal-gas-law"],
    inputs: {
      P: { value: 7e7, units: "Pa" },
      V: { value: 0.125, units: "m³" },
      T: { value: 300, units: "K" },
      Z: { value: 1.449, units: "" },
      M: { value: 0.002016, units: "kg/mol" },
      R: { value: 8.314462618, units: "J/(mol·K)" },
    },
    steps: [
      CHOICE("c"),
      { id: "ideal", varName: "m_ideal", canonicalExpr: "P * V * M / (R * T)", units: "kg",
        inputDomain: { P: [3e7, 8e7], V: [0.05, 0.2], M: [0.002, 0.004], R: [8, 8.6], T: [270, 330] }, toleranceRel: 1e-6 },
      { id: "m", varName: "m", canonicalExpr: "P * V * M / (Z * R * T)", units: "kg",
        inputDomain: { P: [3e7, 8e7], V: [0.05, 0.2], M: [0.002, 0.004], R: [8, 8.6], T: [270, 330], Z: [1.1, 1.6] },
        toleranceRel: 1e-6 },
      { id: "less", varName: "δ", canonicalExpr: "100 * (1 - 1 / Z)", units: "%",
        inputDomain: { Z: [1.1, 1.6] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "less",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
