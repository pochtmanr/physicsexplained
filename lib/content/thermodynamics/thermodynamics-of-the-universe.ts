// Thermodynamics · thermodynamics-of-the-universe — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, scenes.json and
// messages/<locale>/problems/thermodynamics/thermodynamics-of-the-universe/<id>.json.
// Black-hole entropy, Hawking temperature, evaporation time and the cooling of the background light are
// entries of the relativity branch and are only cited here.
// Sources (opened 2026-12-31): Clausius 1865, web.lemoyne.edu/GIUNTA/Clausius1865.pdf; Thomson 1852 and 1862,
// zapatopi.net/kelvin/papers; entropy budget, Egan and Lineweaver, arXiv:0909.3983; negative heat capacity,
// Lynden-Bell, arXiv:cond-mat/9812172; entropy of contracting clouds and of fusion, Wallace, arXiv:0907.0659;
// eras, Adams and Laughlin, arXiv:astro-ph/9701131; cosmology, Planck 2018, arXiv:1807.06209; proton lifetime,
// Super-Kamiokande, arXiv:2010.16098; temperature of a cosmic horizon, Bousso, arXiv:hep-th/0205177.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "thermodynamics-of-the-universe";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "thermodynamics-of-the-universe-easy-entropy-of-old-light";
const P_MEDIUM = "thermodynamics-of-the-universe-medium-when-a-black-hole-starts-to-shrink";
const P_HARD = "thermodynamics-of-the-universe-hard-a-cloud-that-warms-by-losing-heat";
const P_CHALLENGE = "thermodynamics-of-the-universe-challenge-how-much-a-merger-can-give-off";
const P_EXAM = "thermodynamics-of-the-universe-exam-the-last-temperature-of-the-sky";

const KB = { key: "k_B", tex: "k_B", unit: "J/K", value: "1.380649 \\times 10^{-23}" } as const;
const SIGMA = { key: "sigma", tex: "\\sigma", unit: "W/(m²·K⁴)", value: "5.670374 \\times 10^{-8}" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "temperature-in-an-expanding-universe",
    latex: "T = T_0\\,a^{-3(\\gamma - 1)}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "T", tex: "T", unit: "K" },
      { key: "T0", tex: "T_0", unit: "K" },
      { key: "a", tex: "a", unit: "1" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [
      { solvesFor: "a", tex: "a = \\left(\\frac{T_0}{T}\\right)^{\\frac{1}{3(\\gamma - 1)}}" },
      { solvesFor: "T0", tex: "T_0 = T\\,a^{3(\\gamma - 1)}" },
    ],
    relatedEquations: ["adiabatic-temperature-volume", "cmb-temperature-redshift", "entropy-density-of-radiation"],
    terms: ["adiabatic-process", "scale-factor", "cosmic-microwave-background"],
  },
  {
    slug: "entropy-density-of-radiation",
    latex: "s = \\frac{16\\,\\sigma T^3}{3c}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "s", tex: "s", unit: "J/(K·m³)" },
      SIGMA,
      { key: "T", tex: "T", unit: "K" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [{ solvesFor: "T", tex: "T = \\left(\\frac{3c\\,s}{16\\,\\sigma}\\right)^{1/3}" }],
    relatedEquations: ["stefan-boltzmann-law", "cmb-temperature-redshift", "temperature-in-an-expanding-universe", "clausius-entropy-definition"],
    terms: ["entropy", "black-body", "cosmic-microwave-background"],
  },
  {
    slug: "energy-of-a-self-gravitating-gas",
    latex: "E = -\\tfrac{3}{2}\\,N k_B T",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "E", tex: "E", unit: "J" }, { key: "N", tex: "N", unit: "1" }, KB, { key: "T", tex: "T", unit: "K" }],
    forms: [
      { solvesFor: "T", tex: "T = -\\frac{2E}{3 N k_B}" },
      { solvesFor: "N", tex: "N = -\\frac{2E}{3 k_B T}" },
    ],
    relatedEquations: ["entropy-of-a-contracting-cloud", "equipartition-energy", "hawking-temperature"],
    terms: ["equipartition-theorem", "temperature", "thermal-equilibrium"],
  },
  {
    slug: "entropy-of-a-contracting-cloud",
    latex: "\\Delta S = \\tfrac{3}{2}\\,N k_B\\left[\\frac{T_2 - T_1}{T_s} - \\ln\\frac{T_2}{T_1}\\right]",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "DS", tex: "\\Delta S", unit: "J/K" },
      { key: "N", tex: "N", unit: "1" },
      KB,
      { key: "T1", tex: "T_1", unit: "K" },
      { key: "T2", tex: "T_2", unit: "K" },
      { key: "Ts", tex: "T_s", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["energy-of-a-self-gravitating-gas", "clausius-entropy-definition", "entropy-never-decreases", "entropy-of-heat-flow"],
    terms: ["entropy", "second-law-of-thermodynamics", "heat-reservoir"],
  },
  {
    slug: "entropy-made-by-a-black-hole",
    latex: "\\frac{dS}{dt} = \\sigma A\\,T_H^3\\left(x^4 - \\tfrac{4}{3}x^3 + \\tfrac{1}{3}\\right)",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "dSdt", tex: "dS/dt", unit: "W/K" },
      SIGMA,
      { key: "A", tex: "A", unit: "m²" },
      { key: "T_H", tex: "T_H", unit: "K" },
      { key: "x", tex: "x", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["hawking-temperature", "bekenstein-hawking-entropy", "horizon-area", "stefan-boltzmann-law", "entropy-density-of-radiation", "entropy-never-decreases"],
    terms: ["hawking-radiation", "bekenstein-hawking-entropy", "second-law-of-thermodynamics", "black-body"],
  },
  {
    slug: "cosmic-horizon-temperature",
    latex: "T = \\frac{\\hbar H}{2\\pi k_B}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "T", tex: "T", unit: "K" },
      { key: "hbar", tex: "\\hbar", unit: "J·s", value: "1.054571817 \\times 10^{-34}" },
      { key: "H", tex: "H", unit: "1/s" },
      KB,
    ],
    forms: [{ solvesFor: "H", tex: "H = \\frac{2\\pi k_B T}{\\hbar}" }],
    relatedEquations: ["hawking-temperature", "hawking-temperature-from-surface-gravity", "bekenstein-hawking-entropy", "friedmann-equation", "hubble-law"],
    terms: ["cosmological-constant", "hawking-radiation", "temperature"],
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
    equationSlugs: ["entropy-density-of-radiation", "cmb-temperature-redshift"],
    inputs: {
      T: { value: 2.725, units: "K" },
      sigma: { value: 5.67e-8, units: "W/(m²·K⁴)" },
      c: { value: 2.998e8, units: "m/s" },
      k_B: { value: 1.381e-23, units: "J/K" },
    },
    steps: [
      { id: "density", varName: "s", canonicalExpr: "16 * sigma * T^3 / (3 * c) * 1e14", units: "10⁻¹⁴ J/(K·m³)",
        inputDomain: { sigma: [5e-8, 6e-8], T: [1, 10], c: [2.9e8, 3.1e8] }, toleranceRel: 1e-6 },
      { id: "number", varName: "s/k_B", canonicalExpr: "16 * sigma * T^3 / (3 * c * k_B)", units: "1/m³",
        inputDomain: { sigma: [5e-8, 6e-8], T: [1, 10], c: [2.9e8, 3.1e8], k_B: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      choice("b"),
    ],
    finalAnswerStepId: "number",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["hawking-radiation"],
    difficulty: "medium",
    equationSlugs: ["hawking-temperature", "temperature-in-an-expanding-universe"],
    inputs: {
      hbar: { value: 1.0546e-34, units: "J·s" },
      c: { value: 2.998e8, units: "m/s" },
      G: { value: 6.674e-11, units: "m³/(kg·s²)" },
      k_B: { value: 1.381e-23, units: "J/K" },
      M: { value: 1.989e30, units: "kg" },
      T_0: { value: 2.725, units: "K" },
    },
    steps: [
      { id: "temperature", varName: "T_H", canonicalExpr: "hbar * c^3 / (8 * pi * G * M * k_B) * 1e9", units: "nK",
        inputDomain: { hbar: [1e-34, 1.1e-34], c: [2.9e8, 3.1e8], G: [6e-11, 7e-11], M: [1e30, 4e30], k_B: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      { id: "growth", varName: "a", canonicalExpr: "T_0 * 8 * pi * G * M * k_B / (hbar * c^3)", units: "",
        inputDomain: { T_0: [2, 4], hbar: [1e-34, 1.1e-34], c: [2.9e8, 3.1e8], G: [6e-11, 7e-11], M: [1e30, 4e30], k_B: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      { id: "today", varName: "M_0", canonicalExpr: "hbar * c^3 / (8 * pi * G * k_B * T_0)", units: "kg",
        inputDomain: { T_0: [2, 4], hbar: [1e-34, 1.1e-34], c: [2.9e8, 3.1e8], G: [6e-11, 7e-11], k_B: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      choice("d"),
    ],
    finalAnswerStepId: "growth",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["entropy-and-the-clausius-inequality"],
    difficulty: "hard",
    equationSlugs: ["energy-of-a-self-gravitating-gas", "entropy-of-a-contracting-cloud"],
    inputs: {
      N: { value: 2.0e57, units: "" },
      T_1: { value: 1.0e5, units: "K" },
      T_2: { value: 2.0e5, units: "K" },
      T_s: { value: 3000, units: "K" },
      k_B: { value: 1.381e-23, units: "J/K" },
    },
    steps: [
      { id: "heat", varName: "Q", canonicalExpr: "1.5 * N * k_B * (T_2 - T_1)", units: "J",
        inputDomain: { N: [1e57, 4e57], k_B: [1.3e-23, 1.4e-23], T_2: [2e5, 4e5], T_1: [5e4, 1.5e5] }, toleranceRel: 1e-6 },
      { id: "cloud", varName: "ΔS_cloud", canonicalExpr: "-1.5 * N * k_B * log(T_2 / T_1)", units: "J/K",
        inputDomain: { N: [1e57, 4e57], k_B: [1.3e-23, 1.4e-23], T_2: [2e5, 4e5], T_1: [5e4, 1.5e5] }, toleranceRel: 1e-6 },
      { id: "total", varName: "ΔS", canonicalExpr: "1.5 * N * k_B * ((T_2 - T_1) / T_s - log(T_2 / T_1))", units: "J/K",
        inputDomain: { N: [1e57, 4e57], k_B: [1.3e-23, 1.4e-23], T_2: [2e5, 4e5], T_1: [5e4, 1.5e5], T_s: [2000, 6000] }, toleranceRel: 1e-6 },
      choice("a"),
    ],
    finalAnswerStepId: "total",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["black-hole-thermodynamics"],
    difficulty: "challenge",
    equationSlugs: ["bekenstein-hawking-entropy", "entropy-never-decreases"],
    inputs: {
      s_1: { value: 1.05e77, units: "" },
      m_1: { value: 30, units: "" },
      m_2: { value: 40, units: "" },
      m_f: { value: 67, units: "" },
    },
    steps: [
      { id: "before", varName: "S/k_B", canonicalExpr: "s_1 * (m_1^2 + m_2^2)", units: "",
        inputDomain: { s_1: [1e77, 1.1e77], m_1: [10, 50], m_2: [10, 50] }, toleranceRel: 1e-6 },
      { id: "least", varName: "m_min", canonicalExpr: "sqrt(m_1^2 + m_2^2)", units: "",
        inputDomain: { m_1: [10, 50], m_2: [10, 50] }, toleranceRel: 1e-6 },
      { id: "fraction", varName: "f", canonicalExpr: "1 - sqrt(m_1^2 + m_2^2) / (m_1 + m_2)", units: "",
        inputDomain: { m_1: [10, 50], m_2: [10, 50] }, toleranceRel: 1e-6 },
      { id: "made", varName: "ΔS/k_B", canonicalExpr: "s_1 * (m_f^2 - m_1^2 - m_2^2)", units: "",
        inputDomain: { s_1: [1e77, 1.1e77], m_f: [80, 95], m_1: [10, 50], m_2: [10, 50] }, toleranceRel: 1e-6 },
      choice("c"),
    ],
    finalAnswerStepId: "fraction",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["hawking-radiation"],
    difficulty: "exam",
    equationSlugs: ["cosmic-horizon-temperature", "hawking-temperature", "cmb-temperature-redshift"],
    inputs: {
      hbar: { value: 1.0546e-34, units: "J·s" },
      H: { value: 1.81e-18, units: "1/s" },
      k_B: { value: 1.381e-23, units: "J/K" },
      T_0: { value: 2.725, units: "K" },
    },
    steps: [
      { id: "formula", varName: "T", canonicalExpr: "hbar * H / (2 * pi * k_B)", units: "K",
        inputDomain: { hbar: [1, 2], H: [1, 3], k_B: [1, 2] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "floor", varName: "T", canonicalExpr: "hbar * H / (2 * pi * k_B) * 1e30", units: "10⁻³⁰ K",
        inputDomain: { hbar: [1e-34, 1.1e-34], H: [1e-18, 3e-18], k_B: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      { id: "growth", varName: "a", canonicalExpr: "T_0 * 2 * pi * k_B / (hbar * H)", units: "",
        inputDomain: { T_0: [2, 4], hbar: [1e-34, 1.1e-34], H: [1e-18, 3e-18], k_B: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      { id: "time", varName: "t", canonicalExpr: "log(T_0 * 2 * pi * k_B / (hbar * H)) / H / 3.156e16", units: "10⁹ years",
        inputDomain: { T_0: [2, 4], hbar: [1e-34, 1.1e-34], H: [1e-18, 3e-18], k_B: [1.3e-23, 1.4e-23] }, toleranceRel: 1e-6 },
      choice("b"),
    ],
    finalAnswerStepId: "time",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  CosmicEntropyBudgetScene: {
    namespace: "cosmicEntropyBudget",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "holes", color: "var(--color-magenta)" },
      { key: "radiation", color: "var(--color-amber)" },
      { key: "matter", color: "var(--color-cyan)" },
      { key: "horizon", color: "var(--color-mint)" },
      { key: "entropy" },
      { key: "share" },
      { key: "ratio" },
    ],
    controls: [{ key: "choose" }, { key: "region" }],
    formulas: [
      { key: "light", tex: "s = \\dfrac{16\\,\\sigma T^3}{3c}" },
      { key: "holes", tex: "S_{\\mathrm{BH}} = \\dfrac{k_B}{4}\\,\\dfrac{A}{\\ell_P^2}" },
    ],
    trySteps: 4,
    terms: ["entropy", "cosmic-microwave-background", "bekenstein-hawking-entropy"],
    physicists: ["jacob-bekenstein", "stephen-hawking"],
    equations: ["entropy-density-of-radiation", "bekenstein-hawking-entropy"],
    problems: [P_EASY],
  },
  GravityClumpingScene: {
    namespace: "gravityClumping",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "temperature" },
      { key: "separation" },
      { key: "places", color: "var(--color-cyan)" },
      { key: "speeds", color: "var(--color-amber)" },
      { key: "total", color: "var(--color-mint)" },
    ],
    controls: [{ key: "gravity" }, { key: "start" }],
    formulas: [
      { key: "places", tex: "\\Delta S_{x} = -k_B\\,\\Delta\\sum_i p_i \\ln p_i" },
      { key: "speeds", tex: "\\Delta S_{v} = \\tfrac32 k_B \\ln\\dfrac{T}{T_0}" },
    ],
    trySteps: 4,
    terms: ["entropy", "temperature", "past-hypothesis"],
    physicists: ["roger-penrose"],
    equations: ["energy-of-a-self-gravitating-gas", "entropy-of-a-contracting-cloud"],
    problems: [P_HARD],
  },
  HawkingVersusCmbScene: {
    namespace: "hawkingVersusCmb",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "holeTemperature", color: "var(--color-magenta)" },
      { key: "in" },
      { key: "out" },
      { key: "state" },
      { key: "balance" },
      { key: "made", color: "var(--color-mint)" },
      { key: "age" },
    ],
    controls: [{ key: "mass" }, { key: "sky" }, { key: "preset" }],
    formulas: [
      { key: "temperature", tex: "T_H = \\dfrac{\\hbar c^3}{8\\pi G M k_B}" },
      { key: "made", tex: "\\dfrac{dS}{dt} = \\sigma A\\,T_H^3\\left(x^4 - \\tfrac43 x^3 + \\tfrac13\\right)" },
    ],
    trySteps: 4,
    terms: ["hawking-radiation", "cosmic-microwave-background", "bekenstein-hawking-entropy"],
    physicists: ["stephen-hawking", "jacob-bekenstein"],
    equations: ["hawking-temperature", "entropy-made-by-a-black-hole", "cmb-temperature-redshift"],
    problems: [P_MEDIUM, P_CHALLENGE],
  },
  FarFutureTimelineScene: {
    namespace: "farFutureTimeline",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "era" },
      { key: "stars", color: "var(--color-amber)" },
      { key: "remnants", color: "var(--color-cyan)" },
      { key: "holes", color: "var(--color-magenta)" },
      { key: "sky", color: "var(--color-mint)" },
      { key: "gone", color: "var(--color-magenta)" },
      { key: "floor" },
    ],
    controls: [{ key: "time" }, { key: "protons" }],
    formulas: [
      { key: "lifetime", tex: "\\tau = \\dfrac{5120\\,\\pi\\,G^2 M^3}{\\hbar\\,c^4}" },
      { key: "floor", tex: "T = \\dfrac{\\hbar H}{2\\pi k_B}" },
    ],
    trySteps: 4,
    terms: ["heat-death", "hawking-radiation", "cosmological-constant"],
    physicists: ["lord-kelvin", "stephen-hawking"],
    equations: ["black-hole-evaporation-time", "cosmic-horizon-temperature", "temperature-in-an-expanding-universe"],
    problems: [P_EXAM],
  },
};
