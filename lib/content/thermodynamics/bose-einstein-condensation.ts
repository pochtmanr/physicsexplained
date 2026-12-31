// Thermodynamics · bose-einstein-condensation — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, scenes.json and
// messages/<locale>/problems/thermodynamics/bose-einstein-condensation/<id>.json.
// Sources (opened 2026-12-31): 5 June 1995, 10:54, about 2,000 atoms, aps.org/apsnews/2004/06/june-5-1995-first-bose-einstein-condensate;
// Cornell and Wieman, and Ketterle, Nobel lectures (2001), nobelprize.org; trap formulas and the JILA trap of 1996
// (40,000 atoms, levels about 9 nK apart), Dalfovo et al., arXiv:cond-mat/9806038; measured T_c 0.94(5) of the ideal value,
// Ensher et al., Phys. Rev. Lett. 77, 4984 (1996), abstract; Einstein's papers and his letter to Ehrenfest, arXiv:1004.5567;
// laser cooling to 20 µK, density and the sixth power of the cloud's size, Anderson et al., Science 269, 198 (1995), full text;
// helium, S. Balibar, arXiv:physics/0611119; condensate in helium 7.25 ± 0.75 %, quoted in arXiv:cond-mat/0109291.
import type { Equation, EquationSymbol, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { H, K_B } from "./constants";

const TOPIC = "bose-einstein-condensation";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "bose-einstein-condensation-easy-two-hundred-nanokelvin";
const P_MEDIUM = "bose-einstein-condensation-medium-crowded-enough-for-rubidium";
const P_HARD = "bose-einstein-condensation-hard-a-trap-for-sodium";
const P_CHALLENGE = "bose-einstein-condensation-challenge-a-thermometer-in-free-flight";
const P_EXAM = "bose-einstein-condensation-exam-hydrogen-in-a-box";

const T: EquationSymbol = { key: "T", tex: "T", unit: "K" };
const T_C: EquationSymbol = { key: "T_c", tex: "T_c", unit: "K" };
const M: EquationSymbol = { key: "m", tex: "m", unit: "kg" };
const N: EquationSymbol = { key: "N", tex: "N", unit: "1" };
const N_0: EquationSymbol = { key: "N0", tex: "N_0", unit: "1" };
const HBAR: EquationSymbol = { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" };
const OMEGA: EquationSymbol = { key: "omega", tex: "\\omega", unit: "rad/s" };

export const equations: readonly Equation[] = [
  {
    slug: "excited-state-capacity",
    latex: "N_{\\text{exc}}^{\\max} = 2.612\\,\\frac{V}{\\lambda^3}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "N_exc", tex: "N_{\\text{exc}}^{\\max}", unit: "1" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "lambda", tex: "\\lambda", unit: "m" },
    ],
    forms: [
      { solvesFor: "lambda", tex: "\\lambda = \\left(\\frac{2.612\\,V}{N_{\\text{exc}}^{\\max}}\\right)^{1/3}" },
      { solvesFor: "V", tex: "V = \\frac{N_{\\text{exc}}^{\\max}\\,\\lambda^3}{2.612}" },
    ],
    relatedEquations: ["bose-einstein-distribution", "degeneracy-parameter", "thermal-de-broglie-wavelength", "bose-condensation-temperature"],
    terms: ["bose-einstein-condensate", "thermal-de-broglie-wavelength", "ground-state", "chemical-potential"],
  },
  {
    slug: "bose-condensation-temperature",
    latex: "T_c = \\frac{h^2}{2\\pi m k_B}\\left(\\frac{n}{2.612}\\right)^{2/3}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [T_C, H, M, K_B, { key: "n", tex: "n", unit: "1/m³" }],
    forms: [
      { solvesFor: "n", tex: "n = 2.612\\,\\frac{(2\\pi m k_BT_c)^{3/2}}{h^3}" },
      { solvesFor: "m", tex: "m = \\frac{h^2}{2\\pi k_BT_c}\\left(\\frac{n}{2.612}\\right)^{2/3}" },
    ],
    relatedEquations: ["excited-state-capacity", "condensate-fraction-box", "degeneracy-parameter", "trapped-condensation-temperature"],
    terms: ["bose-einstein-condensate", "phase-transition", "thermal-de-broglie-wavelength"],
  },
  {
    slug: "condensate-fraction-box",
    latex: "\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3/2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [N_0, N, T, T_C],
    forms: [
      { solvesFor: "T", tex: "T = T_c\\left(1 - \\frac{N_0}{N}\\right)^{2/3}" },
      { solvesFor: "T_c", tex: "T_c = T\\left(1 - \\frac{N_0}{N}\\right)^{-2/3}" },
    ],
    relatedEquations: ["bose-condensation-temperature", "excited-state-capacity", "condensate-fraction-trap"],
    terms: ["bose-einstein-condensate", "ground-state", "phase-transition"],
  },
  {
    slug: "trapped-condensation-temperature",
    latex: "k_BT_c = \\hbar\\omega\\left(\\frac{N}{1.202}\\right)^{1/3} \\approx 0.94\\,\\hbar\\omega\\,N^{1/3}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [K_B, T_C, HBAR, OMEGA, N],
    forms: [
      { solvesFor: "T_c", tex: "T_c = \\frac{\\hbar\\omega}{k_B}\\left(\\frac{N}{1.202}\\right)^{1/3}" },
      { solvesFor: "N", tex: "N = 1.202\\left(\\frac{k_BT_c}{\\hbar\\omega}\\right)^{3}" },
      { solvesFor: "omega", tex: "\\omega = \\frac{k_BT_c}{\\hbar}\\left(\\frac{1.202}{N}\\right)^{1/3}" },
    ],
    relatedEquations: ["condensate-fraction-trap", "bose-condensation-temperature", "harmonic-oscillator-partition-function"],
    terms: ["bose-einstein-condensate", "phase-transition", "energy-level"],
  },
  {
    slug: "condensate-fraction-trap",
    latex: "\\frac{N_0}{N} = 1 - \\left(\\frac{T}{T_c}\\right)^{3}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [N_0, N, T, T_C],
    forms: [
      { solvesFor: "T", tex: "T = T_c\\left(1 - \\frac{N_0}{N}\\right)^{1/3}" },
      { solvesFor: "T_c", tex: "T_c = T\\left(1 - \\frac{N_0}{N}\\right)^{-1/3}" },
    ],
    relatedEquations: ["trapped-condensation-temperature", "condensate-fraction-box"],
    terms: ["bose-einstein-condensate", "ground-state", "evaporative-cooling"],
  },
  {
    slug: "time-of-flight-width",
    latex: "\\sigma^2 = \\frac{k_BT}{m}\\left(\\frac{1}{\\omega^2} + t^2\\right)",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "sigma", tex: "\\sigma", unit: "m" }, K_B, T, M, OMEGA, { key: "t", tex: "t", unit: "s" }],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m\\,\\sigma^2}{k_B\\left(1/\\omega^2 + t^2\\right)}" },
      { solvesFor: "t", tex: "t = \\sqrt{\\frac{m\\,\\sigma^2}{k_BT} - \\frac{1}{\\omega^2}}" },
    ],
    relatedEquations: ["condensate-fraction-trap", "trapped-condensation-temperature"],
    terms: ["bose-einstein-condensate", "evaporative-cooling", "laser-cooling"],
  },
];

const choice = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6, answer: { kind: "choice", correct } }) as const;

const H_IN = { value: 6.626e-34, units: "J·s" };
const KB_IN = { value: 1.381e-23, units: "J/K" };
const H_DOM: [number, number] = [6.6e-34, 6.65e-34];
const KB_DOM: [number, number] = [1.38e-23, 1.39e-23];
const MEAN_F = "(f_r^2 * f_z)^(1/3)";
const T_FLIGHT = "m * ((s_2 * 1e-6)^2 - (s_1 * 1e-6)^2) / (k_B * ((t_2 * 1e-3)^2 - (t_1 * 1e-3)^2)) * 1e9";

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["condensate-fraction-trap", "condensate-fraction-box"],
    inputs: {
      N: { value: 40000, units: "" },
      T_c: { value: 289, units: "nK" },
      T: { value: 200, units: "nK" },
    },
    steps: [
      { id: "ratio", varName: "T/T_c", canonicalExpr: "T / T_c", units: "", inputDomain: { T: [50, 250], T_c: [260, 400] }, toleranceRel: 1e-6 },
      { id: "share", varName: "N₀/N", canonicalExpr: "1 - (T / T_c)^3", units: "", inputDomain: { T: [50, 250], T_c: [260, 400] }, toleranceRel: 1e-6 },
      { id: "number", varName: "N₀", canonicalExpr: "N * (1 - (T / T_c)^3)", units: "",
        inputDomain: { N: [1000, 100000], T: [50, 250], T_c: [260, 400] }, toleranceRel: 1e-6 },
      choice("b"),
    ],
    finalAnswerStepId: "number",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["bose-and-fermi-statistics"],
    difficulty: "medium",
    equationSlugs: ["bose-condensation-temperature", "excited-state-capacity", "thermal-de-broglie-wavelength"],
    inputs: {
      T: { value: 170, units: "nK" },
      m: { value: 1.443e-25, units: "kg" },
      h: H_IN,
      k_B: KB_IN,
      n_air: { value: 2.45e19, units: "cm⁻³" },
    },
    steps: [
      { id: "lambda", varName: "λ", canonicalExpr: "h / sqrt(2 * PI * m * k_B * T * 1e-9) * 1e9", units: "nm",
        inputDomain: { h: H_DOM, m: [1e-25, 2e-25], k_B: KB_DOM, T: [50, 500] }, toleranceRel: 1e-6 },
      { id: "density", varName: "n", canonicalExpr: "2.612 * (2 * PI * m * k_B * T * 1e-9)^(3/2) / h^3 / 1e19", units: "10¹³ cm⁻³",
        inputDomain: { h: H_DOM, m: [1e-25, 2e-25], k_B: KB_DOM, T: [50, 500] }, toleranceRel: 1e-6 },
      { id: "thin", varName: "n_air/n", canonicalExpr: "n_air / (2.612 * (2 * PI * m * k_B * T * 1e-9)^(3/2) / h^3 / 1e6) / 1e5", units: "10⁵",
        inputDomain: { n_air: [2e19, 3e19], h: H_DOM, m: [1e-25, 2e-25], k_B: KB_DOM, T: [50, 500] }, toleranceRel: 1e-6 },
      choice("d"),
    ],
    finalAnswerStepId: "density",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-approach-to-absolute-zero"],
    difficulty: "hard",
    equationSlugs: ["trapped-condensation-temperature"],
    inputs: {
      f_r: { value: 100, units: "Hz" },
      f_z: { value: 283, units: "Hz" },
      N: { value: 1e5, units: "" },
      T_x: { value: 500, units: "nK" },
      h: H_IN,
      k_B: KB_IN,
    },
    steps: [
      { id: "mean", varName: "f", canonicalExpr: MEAN_F, units: "Hz", inputDomain: { f_r: [50, 200], f_z: [100, 500] }, toleranceRel: 1e-6 },
      { id: "critical", varName: "T_c", canonicalExpr: `h * ${MEAN_F} / k_B * (N / 1.202)^(1/3) * 1e9`, units: "nK",
        inputDomain: { h: H_DOM, f_r: [50, 200], f_z: [100, 500], k_B: KB_DOM, N: [1e4, 1e6] }, toleranceRel: 1e-6 },
      { id: "atoms", varName: "N", canonicalExpr: `1.202 * (k_B * T_x * 1e-9 / (h * ${MEAN_F}))^3 / 1e5`, units: "10⁵",
        inputDomain: { k_B: KB_DOM, T_x: [200, 1000], h: H_DOM, f_r: [50, 200], f_z: [100, 500] }, toleranceRel: 1e-6 },
      choice("a"),
    ],
    finalAnswerStepId: "atoms",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["the-maxwell-boltzmann-distribution"],
    difficulty: "challenge",
    equationSlugs: ["time-of-flight-width", "condensate-fraction-trap"],
    inputs: {
      s_1: { value: 47.1, units: "µm" },
      t_1: { value: 10, units: "ms" },
      s_2: { value: 140.8, units: "µm" },
      t_2: { value: 30, units: "ms" },
      m: { value: 1.443e-25, units: "kg" },
      k_B: KB_IN,
      T_c: { value: 289, units: "nK" },
    },
    steps: [
      choice("c"),
      { id: "speed", varName: "v", canonicalExpr: "sqrt((s_2^2 - s_1^2) / (t_2^2 - t_1^2))", units: "mm/s",
        inputDomain: { s_1: [20, 60], s_2: [100, 200], t_1: [5, 12], t_2: [20, 40] }, toleranceRel: 1e-6 },
      { id: "temperature", varName: "T", canonicalExpr: T_FLIGHT, units: "nK",
        inputDomain: { s_1: [20, 60], s_2: [100, 200], t_1: [5, 12], t_2: [20, 40], m: [1e-25, 2e-25], k_B: KB_DOM }, toleranceRel: 1e-6 },
      { id: "share", varName: "N₀/N", canonicalExpr: `1 - (${T_FLIGHT} / T_c)^3`, units: "",
        inputDomain: { s_1: [40, 50], s_2: [120, 140], t_1: [8, 12], t_2: [29, 32], m: [1.4e-25, 1.45e-25], k_B: KB_DOM, T_c: [280, 400] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "share",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["bose-and-fermi-statistics"],
    difficulty: "exam",
    equationSlugs: ["excited-state-capacity", "bose-condensation-temperature", "condensate-fraction-box"],
    inputs: {
      n: { value: 1.8e20, units: "1/m³" },
      m: { value: 1.674e-27, units: "kg" },
      h: H_IN,
      k_B: KB_IN,
    },
    steps: [
      { id: "formula", varName: "T_c", canonicalExpr: "h^2 / (2 * PI * m * k_B) * (n / 2.612)^(2/3)", units: "K",
        inputDomain: { h: H_DOM, m: [1e-27, 2e-27], k_B: KB_DOM, n: [1e20, 3e20] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "critical", varName: "T_c", canonicalExpr: "h^2 / (2 * PI * m * k_B) * (n / 2.612)^(2/3) * 1e6", units: "µK",
        inputDomain: { h: H_DOM, m: [1e-27, 2e-27], k_B: KB_DOM, n: [1e20, 3e20] }, toleranceRel: 1e-6 },
      { id: "half", varName: "N₀/N", canonicalExpr: "1 - 0.5^(3/2)", units: "", inputDomain: {}, toleranceRel: 1e-6 },
      { id: "ninety", varName: "T", canonicalExpr: "h^2 / (2 * PI * m * k_B) * (n / 2.612)^(2/3) * 0.1^(2/3) * 1e6", units: "µK",
        inputDomain: { h: H_DOM, m: [1e-27, 2e-27], k_B: KB_DOM, n: [1e20, 3e20] }, toleranceRel: 1e-6 },
      choice("d"),
    ],
    finalAnswerStepId: "ninety",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  DeBroglieOverlapScene: {
    namespace: "deBroglieOverlap",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "wavelength", color: "var(--color-cyan)" },
      { key: "degeneracy" },
      { key: "critical" },
      { key: "condensed", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "spacing" }],
    formulas: [
      { key: "wavelength", tex: "\\lambda = \\dfrac{h}{\\sqrt{2\\pi m k_BT}}" },
      { key: "criterion", tex: "n\\lambda^3 = 2.612" },
    ],
    trySteps: 4,
    terms: ["thermal-de-broglie-wavelength", "wave-packet", "bose-einstein-condensate"],
    physicists: ["louis-de-broglie", "albert-einstein"],
    equations: ["thermal-de-broglie-wavelength", "degeneracy-parameter", "bose-condensation-temperature"],
    problems: [P_MEDIUM],
  },
  CondensateFractionScene: {
    namespace: "condensateFraction",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "box", color: "var(--color-cyan)" },
      { key: "trap", color: "var(--color-magenta)" },
      { key: "boxTc", color: "var(--color-cyan)" },
      { key: "trapTc", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "temperature" }, { key: "density" }, { key: "atoms" }, { key: "frequency" }],
    formulas: [
      { key: "box", tex: "\\dfrac{N_0}{N} = 1 - \\left(\\dfrac{T}{T_c}\\right)^{3/2}" },
      { key: "trap", tex: "\\dfrac{N_0}{N} = 1 - \\left(\\dfrac{T}{T_c}\\right)^{3}" },
      { key: "boxTc", tex: "T_c = \\dfrac{h^2}{2\\pi m k_B}\\left(\\dfrac{n}{2.612}\\right)^{2/3}" },
      { key: "trapTc", tex: "T_c = \\dfrac{hf}{k_B}\\left(\\dfrac{N}{1.202}\\right)^{1/3}" },
    ],
    trySteps: 4,
    terms: ["bose-einstein-condensate", "phase-transition", "ground-state"],
    physicists: ["albert-einstein"],
    equations: ["condensate-fraction-box", "condensate-fraction-trap", "bose-condensation-temperature", "trapped-condensation-temperature"],
    problems: [P_EASY, P_HARD, P_EXAM],
  },
  BecTimeOfFlightScene: {
    namespace: "becTimeOfFlight",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "share", color: "var(--color-mint)" },
      { key: "thermal", color: "var(--color-amber)" },
      { key: "condensate", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "flight" }],
    formulas: [
      { key: "width", tex: "\\sigma^2 = \\dfrac{k_BT}{m}\\left(\\dfrac{1}{\\omega^2} + t^2\\right)" },
      { key: "ground", tex: "\\sigma_0^2 = \\dfrac{\\hbar\\omega}{2m}\\left(\\dfrac{1}{\\omega^2} + t^2\\right)" },
    ],
    trySteps: 4,
    terms: ["bose-einstein-condensate", "evaporative-cooling", "wave-packet-spreading"],
    physicists: ["eric-cornell", "carl-wieman", "wolfgang-ketterle"],
    equations: ["time-of-flight-width", "condensate-fraction-trap"],
    problems: [P_CHALLENGE],
  },
};
