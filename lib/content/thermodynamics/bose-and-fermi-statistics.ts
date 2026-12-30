// Thermodynamics · bose-and-fermi-statistics — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, scenes.json and
// messages/<locale>/problems/thermodynamics/bose-and-fermi-statistics/<id>.json.
// Sources of the figures' numbers (opened 2026-12-30): electron densities and Fermi energies of metals,
// hyperphysics.phy-astr.gsu.edu/hbase/Tables/fermi.html (Ashcroft and Mermin); rubidium, Anderson et al.,
// Science 269, 198 (1995); liquid helium, white dwarfs and the Sun's centre, Wikipedia.
import type { Equation, EquationSymbol, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { H, K_B } from "./constants";

const TOPIC = "bose-and-fermi-statistics";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "bose-and-fermi-statistics-easy-two-particles-in-five-states";
const P_MEDIUM = "bose-and-fermi-statistics-medium-one-level-three-laws";
const P_HARD = "bose-and-fermi-statistics-hard-the-fermi-sea-of-sodium";
const P_CHALLENGE = "bose-and-fermi-statistics-challenge-helium-at-the-edge";
const P_EXAM = "bose-and-fermi-statistics-exam-electrons-that-store-no-heat";

const T: EquationSymbol = { key: "T", tex: "T", unit: "K" };
const EPS: EquationSymbol = { key: "eps", tex: "\\varepsilon", unit: "J" };
const MU: EquationSymbol = { key: "mu", tex: "\\mu", unit: "J" };

export const equations: readonly Equation[] = [
  {
    slug: "identical-particle-counting",
    latex: "\\Omega_{\\text{bosons}} = \\binom{N+g-1}{N}, \\qquad \\Omega_{\\text{fermions}} = \\binom{g}{N}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "Omega_B", tex: "\\Omega_{\\text{bosons}}", unit: "1" },
      { key: "Omega_F", tex: "\\Omega_{\\text{fermions}}", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      { key: "g", tex: "g", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["identical-molecules-multiplicity", "boltzmann-entropy", "bose-einstein-distribution", "fermi-dirac-distribution"],
    terms: ["microstate", "bose-einstein-distribution", "fermi-dirac-distribution", "spin"],
  },
  {
    slug: "fermi-dirac-distribution",
    latex: "\\langle n\\rangle_{\\text{FD}} = \\frac{1}{e^{(\\varepsilon-\\mu)/k_BT} + 1}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [{ key: "n", tex: "\\langle n\\rangle_{\\text{FD}}", unit: "1" }, EPS, MU, K_B, T],
    forms: [
      { solvesFor: "eps", tex: "\\varepsilon = \\mu + k_BT\\,\\ln\\!\\left(\\frac{1}{\\langle n\\rangle} - 1\\right)" },
      { solvesFor: "mu", tex: "\\mu = \\varepsilon - k_BT\\,\\ln\\!\\left(\\frac{1}{\\langle n\\rangle} - 1\\right)" },
      { solvesFor: "T", tex: "T = \\frac{\\varepsilon-\\mu}{k_B \\ln(1/\\langle n\\rangle - 1)}" },
    ],
    relatedEquations: ["bose-einstein-distribution", "boltzmann-distribution", "fermi-energy", "free-electron-heat-capacity"],
    terms: ["fermi-dirac-distribution", "chemical-potential", "grand-canonical-ensemble", "spin"],
  },
  {
    slug: "bose-einstein-distribution",
    latex: "\\langle n\\rangle_{\\text{BE}} = \\frac{1}{e^{(\\varepsilon-\\mu)/k_BT} - 1}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [{ key: "n", tex: "\\langle n\\rangle_{\\text{BE}}", unit: "1" }, EPS, MU, K_B, T],
    forms: [
      { solvesFor: "eps", tex: "\\varepsilon = \\mu + k_BT\\,\\ln\\!\\left(\\frac{1}{\\langle n\\rangle} + 1\\right)" },
      { solvesFor: "mu", tex: "\\mu = \\varepsilon - k_BT\\,\\ln\\!\\left(\\frac{1}{\\langle n\\rangle} + 1\\right)" },
      { solvesFor: "T", tex: "T = \\frac{\\varepsilon-\\mu}{k_B \\ln(1/\\langle n\\rangle + 1)}" },
    ],
    relatedEquations: ["fermi-dirac-distribution", "boltzmann-distribution", "degeneracy-parameter", "harmonic-oscillator-partition-function"],
    terms: ["bose-einstein-distribution", "chemical-potential", "grand-canonical-ensemble", "photon", "bose-einstein-condensate"],
  },
  {
    slug: "degeneracy-parameter",
    latex: "n\\lambda^3 = \\frac{n h^3}{(2\\pi m k_BT)^{3/2}}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "D", tex: "n\\lambda^3", unit: "1" },
      { key: "n", tex: "n", unit: "1/m³" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
      H,
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      T,
    ],
    forms: [
      { solvesFor: "n", tex: "n = (n\\lambda^3)\\,\\frac{(2\\pi m k_BT)^{3/2}}{h^3}" },
      { solvesFor: "T", tex: "T = \\frac{h^2}{2\\pi m k_B}\\left(\\frac{n}{n\\lambda^3}\\right)^{2/3}" },
    ],
    relatedEquations: ["thermal-de-broglie-wavelength", "sackur-tetrode-thermal-wavelength", "bose-einstein-distribution", "fermi-dirac-distribution"],
    terms: ["thermal-de-broglie-wavelength", "chemical-potential", "bose-einstein-condensate"],
  },
  {
    slug: "fermi-energy",
    latex: "E_F = \\frac{\\hbar^2}{2m}\\left(3\\pi^2 n\\right)^{2/3}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "E_F", tex: "E_F", unit: "J" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "n", tex: "n", unit: "1/m³" },
    ],
    forms: [
      { solvesFor: "n", tex: "n = \\frac{1}{3\\pi^2}\\left(\\frac{2mE_F}{\\hbar^2}\\right)^{3/2}" },
      { solvesFor: "m", tex: "m = \\frac{\\hbar^2}{2E_F}\\left(3\\pi^2 n\\right)^{2/3}" },
    ],
    relatedEquations: ["fermi-dirac-distribution", "free-electron-heat-capacity", "degeneracy-parameter"],
    terms: ["fermi-dirac-distribution", "spin", "energy-level", "chemical-potential"],
  },
  {
    slug: "free-electron-heat-capacity",
    latex: "C_{\\text{el}} = \\frac{\\pi^2}{2}\\, N k_B\\, \\frac{T}{T_F}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "C_el", tex: "C_{\\text{el}}", unit: "J/K" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      T,
      { key: "T_F", tex: "T_F", unit: "K" },
    ],
    forms: [
      { solvesFor: "T_F", tex: "T_F = \\frac{\\pi^2}{2}\\,\\frac{N k_B T}{C_{\\text{el}}}" },
      { solvesFor: "T", tex: "T = \\frac{2}{\\pi^2}\\,\\frac{C_{\\text{el}}\\,T_F}{N k_B}" },
    ],
    relatedEquations: ["fermi-energy", "fermi-dirac-distribution", "electronic-heat-capacity", "debye-t3-law"],
    terms: ["specific-heat-capacity", "fermi-dirac-distribution", "dulong-petit-law"],
  },
];

const choice = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6, answer: { kind: "choice", correct } }) as const;

const HBAR = 1.0546e-34;
const M_E = 9.109e-31;
const EV = 1.602e-19;

/** Number per m³ from density (kg/m³) and molar mass (g/mol), one particle per atom. */
const DENSITY = "(rho * N_A / (M * 1e-3))";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["identical-particle-counting"],
    inputs: { g: { value: 5, units: "" } },
    steps: [
      choice("c"),
      { id: "bosons", varName: "Ω_B", canonicalExpr: "g * (g + 1) / 2", units: "", inputDomain: { g: [3, 20] }, toleranceRel: 1e-6 },
      { id: "fermions", varName: "Ω_F", canonicalExpr: "g * (g - 1) / 2", units: "", inputDomain: { g: [3, 20] }, toleranceRel: 1e-6 },
      { id: "share", varName: "P", canonicalExpr: "2 / (g + 1)", units: "", inputDomain: { g: [3, 20] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "share",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["fermi-dirac-distribution", "bose-einstein-distribution"],
    inputs: { d: { value: 0.05, units: "eV" }, T: { value: 300, units: "K" }, k: { value: 8.617e-5, units: "eV/K" } },
    steps: [
      choice("a"),
      { id: "x", varName: "x", canonicalExpr: "d / (k * T)", units: "", inputDomain: { d: [0.02, 0.2], k: [8.6e-5, 8.63e-5], T: [200, 600] }, toleranceRel: 1e-6 },
      { id: "fd", varName: "n_FD", canonicalExpr: "1 / (exp(d / (k * T)) + 1)", units: "", inputDomain: { d: [0.02, 0.2], k: [8.6e-5, 8.63e-5], T: [200, 600] }, toleranceRel: 1e-6 },
      { id: "be", varName: "n_BE", canonicalExpr: "1 / (exp(d / (k * T)) - 1)", units: "", inputDomain: { d: [0.02, 0.2], k: [8.6e-5, 8.63e-5], T: [200, 600] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "n_BE/n_FD", canonicalExpr: "(exp(d / (k * T)) + 1) / (exp(d / (k * T)) - 1)", units: "", inputDomain: { d: [0.02, 0.2], k: [8.6e-5, 8.63e-5], T: [200, 600] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["fermi-energy"],
    inputs: {
      rho: { value: 968, units: "kg/m³" },
      M: { value: 22.99, units: "g/mol" },
      N_A: { value: 6.022e23, units: "1/mol" },
      hbar: { value: HBAR, units: "J·s" },
      m: { value: M_E, units: "kg" },
      e: { value: EV, units: "J/eV" },
      k_B: { value: 1.381e-23, units: "J/K" },
    },
    steps: [
      choice("d"),
      { id: "n", varName: "n", canonicalExpr: `${DENSITY} / 1e28`, units: "10²⁸ m⁻³", inputDomain: { rho: [500, 5000], M: [5, 100], N_A: [6.02e23, 6.03e23] }, toleranceRel: 1e-6 },
      { id: "E_F", varName: "E_F", canonicalExpr: `hbar^2 / (2 * m) * (3 * PI^2 * ${DENSITY})^(2/3) / e`, units: "eV",
        inputDomain: { hbar: [1.05e-34, 1.06e-34], m: [9e-31, 9.2e-31], rho: [500, 5000], M: [5, 100], N_A: [6.02e23, 6.03e23], e: [1.6e-19, 1.61e-19] }, toleranceRel: 1e-6 },
      { id: "T_F", varName: "T_F", canonicalExpr: `hbar^2 / (2 * m) * (3 * PI^2 * ${DENSITY})^(2/3) / k_B`, units: "K",
        inputDomain: { hbar: [1.05e-34, 1.06e-34], m: [9e-31, 9.2e-31], rho: [500, 5000], M: [5, 100], N_A: [6.02e23, 6.03e23], k_B: [1.38e-23, 1.39e-23] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T_F",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-partition-function"],
    difficulty: "challenge",
    equationSlugs: ["degeneracy-parameter", "thermal-de-broglie-wavelength"],
    inputs: {
      rho: { value: 125, units: "kg/m³" },
      m: { value: 6.646e-27, units: "kg" },
      T: { value: 4.22, units: "K" },
      h: { value: 6.626e-34, units: "J·s" },
      k_B: { value: 1.381e-23, units: "J/K" },
    },
    steps: [
      choice("b"),
      { id: "n", varName: "n", canonicalExpr: "rho / m / 1e28", units: "10²⁸ m⁻³", inputDomain: { rho: [50, 200], m: [5e-27, 8e-27] }, toleranceRel: 1e-6 },
      { id: "lambda", varName: "λ", canonicalExpr: "h / sqrt(2 * PI * m * k_B * T) * 1e9", units: "nm",
        inputDomain: { h: [6.6e-34, 6.65e-34], m: [5e-27, 8e-27], k_B: [1.38e-23, 1.39e-23], T: [1, 10] }, toleranceRel: 1e-6 },
      { id: "D", varName: "nλ³", canonicalExpr: "rho / m * (h / sqrt(2 * PI * m * k_B * T))^3", units: "",
        inputDomain: { rho: [50, 200], h: [6.6e-34, 6.65e-34], m: [5e-27, 8e-27], k_B: [1.38e-23, 1.39e-23], T: [1, 10] }, toleranceRel: 1e-6 },
      { id: "T_c", varName: "T_c", canonicalExpr: "h^2 / (2 * PI * m * k_B) * (rho / m / 2.612)^(2/3)", units: "K",
        inputDomain: { rho: [50, 200], h: [6.6e-34, 6.65e-34], m: [5e-27, 8e-27], k_B: [1.38e-23, 1.39e-23] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T_c",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["equipartition-and-degrees-of-freedom"],
    difficulty: "exam",
    equationSlugs: ["fermi-energy", "free-electron-heat-capacity"],
    inputs: {
      E_F: { value: 7.0, units: "eV" },
      T: { value: 300, units: "K" },
      k: { value: 8.617e-5, units: "eV/K" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      choice("c"),
      { id: "T_F", varName: "T_F", canonicalExpr: "E_F / k", units: "K", inputDomain: { E_F: [2, 12], k: [8.6e-5, 8.63e-5] }, toleranceRel: 1e-6 },
      { id: "C_el", varName: "C_el", canonicalExpr: "PI^2 / 2 * R * T * k / E_F", units: "J/(mol·K)", inputDomain: { E_F: [2, 12], k: [8.6e-5, 8.63e-5], R: [8.3, 8.32], T: [100, 600] }, toleranceRel: 1e-6 },
      { id: "suppression", varName: "C_classical/C_el", canonicalExpr: "3 * E_F / (PI^2 * k * T)", units: "", inputDomain: { E_F: [2, 12], k: [8.6e-5, 8.63e-5], T: [100, 600] }, toleranceRel: 1e-6 },
      { id: "share", varName: "C_el/3R", canonicalExpr: "PI^2 * k * T / (6 * E_F) * 100", units: "%", inputDomain: { E_F: [2, 12], k: [8.6e-5, 8.63e-5], T: [100, 600] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "share",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  BoseCountingScene: {
    namespace: "boseCounting",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "classical", color: "var(--color-amber)" },
      { key: "bosons", color: "var(--color-cyan)" },
      { key: "fermions", color: "var(--color-magenta)" },
      { key: "together", color: "var(--color-mint)" },
    ],
    controls: [{ key: "case" }],
    formulas: [
      { key: "classical", tex: "\\Omega = g^N" },
      { key: "bosons", tex: "\\Omega_{\\text{bosons}} = \\dbinom{N+g-1}{N}" },
      { key: "fermions", tex: "\\Omega_{\\text{fermions}} = \\dbinom{g}{N}" },
    ],
    trySteps: 3,
    terms: ["microstate", "spin", "bose-einstein-distribution", "fermi-dirac-distribution"],
    physicists: ["satyendra-nath-bose", "albert-einstein"],
    equations: ["identical-particle-counting"],
    problems: [P_EASY],
  },
  QuantumDistributionsScene: {
    namespace: "quantumDistributions",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "bosons", color: "var(--color-cyan)" },
      { key: "classical", color: "var(--color-amber)" },
      { key: "fermions", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "level" }, { key: "axis" }],
    formulas: [
      { key: "bosons", tex: "\\langle n\\rangle = \\dfrac{1}{e^{x} - 1},\\qquad x = \\dfrac{\\varepsilon-\\mu}{k_BT}" },
      { key: "fermions", tex: "\\langle n\\rangle = \\dfrac{1}{e^{x} + 1}" },
      { key: "classical", tex: "\\langle n\\rangle = e^{-x}" },
    ],
    trySteps: 4,
    terms: ["bose-einstein-distribution", "fermi-dirac-distribution", "chemical-potential", "grand-canonical-ensemble"],
    physicists: ["satyendra-nath-bose", "paul-dirac"],
    equations: ["bose-einstein-distribution", "fermi-dirac-distribution", "boltzmann-distribution"],
    problems: [P_MEDIUM],
  },
  FermiSeaScene: {
    namespace: "fermiSea",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "states", color: "var(--color-cyan)" },
      { key: "fermi" },
      { key: "mu", color: "var(--color-amber)" },
      { key: "ratio" },
      { key: "excited", color: "var(--color-red)" },
      { key: "heat" },
    ],
    controls: [{ key: "temperature" }, { key: "metal" }],
    formulas: [
      { key: "fermi", tex: "E_F = \\dfrac{\\hbar^2}{2m}\\left(3\\pi^2 n\\right)^{2/3}" },
      { key: "states", tex: "g(E) = \\dfrac{1}{2\\pi^2}\\left(\\dfrac{2m}{\\hbar^2}\\right)^{3/2}\\sqrt{E}" },
      { key: "heat", tex: "C_{\\text{el}} \\approx \\dfrac{\\pi^2}{2}\\,N k_B\\,\\dfrac{T}{T_F}" },
    ],
    trySteps: 4,
    terms: ["fermi-dirac-distribution", "chemical-potential", "energy-level", "specific-heat-capacity"],
    physicists: [],
    equations: ["fermi-energy", "free-electron-heat-capacity", "fermi-dirac-distribution"],
    problems: [P_HARD, P_EXAM],
  },
  DegeneracyMapScene: {
    namespace: "degeneracyMap",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "wavelength" },
      { key: "spacing" },
      { key: "degeneracy", color: "var(--color-purple)" },
      { key: "verdict" },
    ],
    controls: [{ key: "temperature" }, { key: "gas" }],
    formulas: [
      { key: "wavelength", tex: "\\lambda = \\dfrac{h}{\\sqrt{2\\pi m k_BT}}" },
      { key: "degeneracy", tex: "n\\lambda^3 = \\dfrac{n h^3}{(2\\pi m k_BT)^{3/2}}" },
    ],
    trySteps: 4,
    terms: ["thermal-de-broglie-wavelength", "bose-einstein-condensate"],
    physicists: ["albert-einstein"],
    equations: ["degeneracy-parameter", "thermal-de-broglie-wavelength"],
    problems: [P_CHALLENGE],
  },
};
