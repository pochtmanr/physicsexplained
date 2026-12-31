// Thermodynamics · thermodynamics-meets-life — structure only: equations, problems, figure guides.
// Wording lives in messages/<locale>/equations/<slug>.json, scenes.json and
// messages/<locale>/problems/thermodynamics/thermodynamics-meets-life/<id>.json.
// Sources (opened 2026-12-31): Schrödinger's lectures, tcd.ie/biosciences/whatislife/about; "negative entropy" and the note to
// chapter 6, What Is Life?, text at asignaturas.df.uba.ar/f4-giribet (life.pdf); Pauling's verdict, arXiv:2102.04842; Boltzmann's sentence,
// en.wikipedia.org/wiki/Entropy_and_life (from Theoretical Physics and Philosophical Problems, 1974); metabolic rates, AnAge build 15,
// genomics.senescence.info/species; Kleiber's animals and the exponent 2/3, White and Seymour, PNAS 100 (2003), PMC153045;
// red-cell concentrations and standard free energies, en.wikipedia.org/wiki/Glycolysis; ATP turnover, BNID 105606
// and en.wikipedia.org/wiki/Adenosine_triphosphate; dissipative structures and minimum entropy production,
// nobelprize.org/prizes/chemistry/1977 (press release, biographical); cost of translation, Kempes et al.,
// arXiv:1706.05043 and PMC5686401; heat carried by rolls, Malkus and Veronis's formula as printed in a paper at seas.upenn.edu/~lior.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "thermodynamics-meets-life";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "thermodynamics-meets-life-easy-entropy-of-a-person-at-rest";
const P_MEDIUM = "thermodynamics-meets-life-medium-a-planet-in-balance";
const P_HARD = "thermodynamics-meets-life-hard-what-atp-can-pay-for";
const P_CHALLENGE = "thermodynamics-meets-life-challenge-the-price-of-an-amino-acid";
const P_EXAM = "thermodynamics-meets-life-exam-when-a-layer-turns-over";

export const equations: readonly Equation[] = [
  {
    slug: "open-system-entropy-balance",
    latex: "\\frac{dS}{dt} = \\dot S_{\\text{in}} - \\dot S_{\\text{out}} + \\sigma, \\qquad \\sigma \\ge 0",
    relatedTopicSlugs: [TOPIC, "entropy-and-the-clausius-inequality"],
    kind: "law",
    symbols: [
      { key: "dSdt", tex: "\\frac{dS}{dt}", unit: "W/K" },
      { key: "S_in", tex: "\\dot S_{\\text{in}}", unit: "W/K" },
      { key: "S_out", tex: "\\dot S_{\\text{out}}", unit: "W/K" },
      { key: "sigma", tex: "\\sigma", unit: "W/K" },
    ],
    forms: [{ solvesFor: "sigma", tex: "\\sigma = \\frac{dS}{dt} + \\dot S_{\\text{out}} - \\dot S_{\\text{in}}" }],
    relatedEquations: ["entropy-never-decreases", "clausius-entropy-definition", "radiation-entropy-flow", "entropy-of-heat-flow"],
    terms: ["entropy", "second-law-of-thermodynamics", "thermodynamic-system", "dissipative-structure"],
  },
  {
    slug: "radiation-entropy-flow",
    latex: "\\dot S = \\frac{4}{3}\\,\\frac{P}{T}",
    relatedTopicSlugs: [TOPIC, "how-heat-travels"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "\\dot S", unit: "W/K" },
      { key: "P", tex: "P", unit: "W" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\tfrac34\\,T\\,\\dot S" },
      { solvesFor: "T", tex: "T = \\frac{4P}{3\\,\\dot S}" },
    ],
    relatedEquations: ["stefan-boltzmann-law", "planetary-entropy-export", "open-system-entropy-balance", "clausius-entropy-definition"],
    terms: ["thermal-radiation", "entropy", "black-body"],
  },
  {
    slug: "planetary-entropy-export",
    latex: "\\frac{\\dot S_{\\text{out}}}{\\dot S_{\\text{in}}} = \\frac{T_{\\text{star}}}{T_{\\text{planet}}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "S_out", tex: "\\dot S_{\\text{out}}", unit: "W/K" },
      { key: "S_in", tex: "\\dot S_{\\text{in}}", unit: "W/K" },
      { key: "T_star", tex: "T_{\\text{star}}", unit: "K" },
      { key: "T_planet", tex: "T_{\\text{planet}}", unit: "K" },
    ],
    forms: [{ solvesFor: "T_planet", tex: "T_{\\text{planet}} = T_{\\text{star}}\\,\\frac{\\dot S_{\\text{in}}}{\\dot S_{\\text{out}}}" }],
    relatedEquations: ["radiation-entropy-flow", "stefan-boltzmann-law", "open-system-entropy-balance"],
    terms: ["thermal-radiation", "entropy", "black-body"],
  },
  {
    slug: "metabolic-scaling-law",
    latex: "P = P_0\\left(\\frac{M}{M_0}\\right)^{b}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "P", tex: "P", unit: "W" },
      { key: "P_0", tex: "P_0", unit: "W" },
      { key: "M", tex: "M", unit: "kg" },
      { key: "M_0", tex: "M_0", unit: "kg" },
      { key: "b", tex: "b", unit: "1" },
    ],
    forms: [
      { solvesFor: "M", tex: "M = M_0\\left(\\frac{P}{P_0}\\right)^{1/b}" },
      { solvesFor: "b", tex: "b = \\frac{\\ln(P/P_0)}{\\ln(M/M_0)}" },
    ],
    relatedEquations: ["open-system-entropy-balance", "net-radiative-power"],
    terms: ["heat", "entropy"],
  },
  {
    slug: "reaction-free-energy",
    latex: "\\Delta G = \\Delta G^{\\circ} + RT\\,\\ln Q",
    relatedTopicSlugs: [TOPIC, "free-energies-and-maxwells-demon"],
    kind: "law",
    symbols: [
      { key: "DG", tex: "\\Delta G", unit: "J/mol" },
      { key: "DG0", tex: "\\Delta G^{\\circ}", unit: "J/mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
      { key: "Q", tex: "Q", unit: "1" },
    ],
    forms: [
      { solvesFor: "Q", tex: "Q = e^{\\left(\\Delta G - \\Delta G^{\\circ}\\right)/RT}" },
      { solvesFor: "DG0", tex: "\\Delta G^{\\circ} = \\Delta G - RT\\,\\ln Q" },
    ],
    relatedEquations: ["gibbs-free-energy-change", "coupled-reactions-free-energy", "chemical-potential-ideal-gas", "gibbs-free-energy"],
    terms: ["gibbs-free-energy", "entropy"],
  },
  {
    slug: "coupled-reactions-free-energy",
    latex: "\\Delta G_{\\text{total}} = \\Delta G_1 + \\Delta G_2 < 0",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "DG_total", tex: "\\Delta G_{\\text{total}}", unit: "J/mol" },
      { key: "DG_1", tex: "\\Delta G_1", unit: "J/mol" },
      { key: "DG_2", tex: "\\Delta G_2", unit: "J/mol" },
    ],
    forms: [],
    relatedEquations: ["reaction-free-energy", "gibbs-free-energy-change"],
    terms: ["gibbs-free-energy", "second-law-of-thermodynamics"],
  },
  {
    slug: "rayleigh-number",
    latex: "\\mathrm{Ra} = \\frac{g\\,\\beta\\,\\Delta T\\,d^{3}}{\\nu\\,\\alpha}",
    relatedTopicSlugs: [TOPIC, "how-heat-travels"],
    kind: "definition",
    symbols: [
      { key: "Ra", tex: "\\mathrm{Ra}", unit: "1" },
      { key: "g", tex: "g", unit: "m/s²" },
      { key: "beta", tex: "\\beta", unit: "1/K" },
      { key: "DT", tex: "\\Delta T", unit: "K" },
      { key: "d", tex: "d", unit: "m" },
      { key: "nu", tex: "\\nu", unit: "m²/s" },
      { key: "alpha", tex: "\\alpha", unit: "m²/s" },
    ],
    forms: [
      { solvesFor: "DT", tex: "\\Delta T = \\frac{\\mathrm{Ra}\\,\\nu\\,\\alpha}{g\\,\\beta\\,d^{3}}" },
      { solvesFor: "d", tex: "d = \\left(\\frac{\\mathrm{Ra}\\,\\nu\\,\\alpha}{g\\,\\beta\\,\\Delta T}\\right)^{1/3}" },
    ],
    relatedEquations: ["fouriers-law", "entropy-of-heat-flow"],
    terms: ["convection", "dissipative-structure", "buoyancy"],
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
    equationSlugs: ["open-system-entropy-balance", "clausius-entropy-definition"],
    inputs: {
      P: { value: 83, units: "W" },
      T: { value: 293, units: "K" },
      t: { value: 24, units: "h" },
      L: { value: 334, units: "kJ/kg" },
      T_m: { value: 273, units: "K" },
    },
    steps: [
      { id: "flow", varName: "Ṡ", canonicalExpr: "P / T", units: "W/K",
        inputDomain: { P: [50, 150], T: [270, 310] }, toleranceRel: 1e-6 },
      { id: "day", varName: "ΔS", canonicalExpr: "P / T * t * 3600 / 1000", units: "kJ/K",
        inputDomain: { P: [50, 150], T: [270, 310], t: [1, 48] }, toleranceRel: 1e-6 },
      { id: "ice", varName: "m", canonicalExpr: "P / T * t * 3600 / 1000 * T_m / L", units: "kg",
        inputDomain: { P: [50, 150], T: [270, 310], t: [1, 48], T_m: [270, 275], L: [300, 350] }, toleranceRel: 1e-6 },
      choice("b"),
    ],
    finalAnswerStepId: "day",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["how-heat-travels"],
    difficulty: "medium",
    equationSlugs: ["planetary-entropy-export", "radiation-entropy-flow", "stefan-boltzmann-law"],
    inputs: {
      S: { value: 590, units: "W/m²" },
      A: { value: 0.25, units: "" },
      sigma: { value: 5.67e-8, units: "W/(m²·K⁴)" },
      T_s: { value: 5772, units: "K" },
    },
    steps: [
      { id: "absorbed", varName: "q", canonicalExpr: "S * (1 - A) / 4", units: "W/m²",
        inputDomain: { S: [300, 2000], A: [0.1, 0.8] }, toleranceRel: 1e-6 },
      { id: "temperature", varName: "T", canonicalExpr: "(S * (1 - A) / (4 * sigma))^(1/4)", units: "K",
        inputDomain: { S: [300, 2000], A: [0.1, 0.8], sigma: [5.6e-8, 5.8e-8] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "Ṡ_out/Ṡ_in", canonicalExpr: "T_s / (S * (1 - A) / (4 * sigma))^(1/4)", units: "",
        inputDomain: { T_s: [3000, 7000], S: [300, 2000], A: [0.1, 0.8], sigma: [5.6e-8, 5.8e-8] }, toleranceRel: 1e-6 },
      choice("d"),
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["free-energies-and-maxwells-demon"],
    difficulty: "hard",
    equationSlugs: ["reaction-free-energy", "coupled-reactions-free-energy"],
    inputs: {
      c_T: { value: 3.0, units: "mmol/L" },
      c_D: { value: 0.6, units: "mmol/L" },
      c_P: { value: 4.0, units: "mmol/L" },
      G_0: { value: -30.5, units: "kJ/mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
      T: { value: 310, units: "K" },
    },
    steps: [
      { id: "quotient", varName: "Q", canonicalExpr: "c_D * c_P / c_T * 1e-3", units: "",
        inputDomain: { c_D: [0.1, 1], c_P: [1, 10], c_T: [1, 10] }, toleranceRel: 1e-6 },
      { id: "gibbs", varName: "ΔG", canonicalExpr: "G_0 + R * T / 1000 * log(c_D * c_P / c_T * 1e-3)", units: "kJ/mol",
        inputDomain: { G_0: [-32, -28], R: [8.3, 8.32], T: [290, 320], c_D: [0.1, 1], c_P: [1, 10], c_T: [1, 10] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "r", canonicalExpr: "exp(-(G_0 + R * T / 1000 * log(c_D * c_P / c_T * 1e-3)) / (R * T / 1000))", units: "",
        inputDomain: { G_0: [-32, -28], R: [8.3, 8.32], T: [290, 320], c_D: [0.1, 1], c_P: [1, 10], c_T: [1, 10] }, toleranceRel: 1e-6 },
      choice("a"),
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["free-energies-and-maxwells-demon"],
    difficulty: "challenge",
    equationSlugs: ["landauer-limit", "reaction-free-energy"],
    inputs: {
      k: { value: 1.380649e-23, units: "J/K" },
      T: { value: 310, units: "K" },
      M: { value: 20, units: "" },
      n: { value: 4, units: "" },
      G: { value: 50, units: "kJ/mol" },
      N_A: { value: 6.022e23, units: "1/mol" },
      N: { value: 300, units: "" },
    },
    steps: [
      { id: "least", varName: "E_min", canonicalExpr: "1e21 * k * T * log(M)", units: "10⁻²¹ J",
        inputDomain: { k: [1.3e-23, 1.4e-23], T: [290, 320], M: [2, 64] }, toleranceRel: 1e-6 },
      { id: "spent", varName: "E", canonicalExpr: "1e21 * n * G * 1000 / N_A", units: "10⁻²¹ J",
        inputDomain: { n: [1, 6], G: [30, 60], N_A: [6e23, 6.1e23] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "E/E_min", canonicalExpr: "n * G * 1000 / N_A / (k * T * log(M))", units: "",
        inputDomain: { n: [1, 6], G: [30, 60], N_A: [6e23, 6.1e23], k: [1.3e-23, 1.4e-23], T: [290, 320], M: [2, 64] }, toleranceRel: 1e-6 },
      { id: "protein", varName: "E_N", canonicalExpr: "1e18 * N * n * G * 1000 / N_A", units: "10⁻¹⁸ J",
        inputDomain: { N: [100, 500], n: [1, 6], G: [30, 60], N_A: [6e23, 6.1e23] }, toleranceRel: 1e-6 },
      choice("c"),
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["how-heat-travels", "entropy-and-the-clausius-inequality"],
    difficulty: "exam",
    equationSlugs: ["rayleigh-number", "entropy-of-heat-flow", "fouriers-law"],
    inputs: {
      Ra: { value: 1708, units: "" },
      nu: { value: 1.0e-6, units: "m²/s" },
      alpha: { value: 1.43e-7, units: "m²/s" },
      g: { value: 9.81, units: "m/s²" },
      beta: { value: 2.07e-4, units: "1/K" },
      d: { value: 0.004, units: "m" },
      k: { value: 0.598, units: "W/(m·K)" },
      T: { value: 293, units: "K" },
    },
    steps: [
      { id: "formula", varName: "ΔT", canonicalExpr: "Ra * nu * alpha / (g * beta * d^3)", units: "K",
        inputDomain: { Ra: [600, 2000], nu: [1, 3], alpha: [1, 3], g: [9, 10], beta: [1, 3], d: [1, 3] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "threshold", varName: "ΔT", canonicalExpr: "Ra * nu * alpha / (g * beta * d^3)", units: "K",
        inputDomain: { Ra: [600, 2000], nu: [1, 3], alpha: [1, 3], g: [9, 10], beta: [1, 3], d: [1, 3] }, toleranceRel: 1e-6 },
      { id: "flux", varName: "q", canonicalExpr: "k * Ra * nu * alpha / (g * beta * d^4)", units: "W/m²",
        inputDomain: { k: [0.1, 1], Ra: [600, 2000], nu: [1, 3], alpha: [1, 3], g: [9, 10], beta: [1, 3], d: [1, 3] }, toleranceRel: 1e-6 },
      { id: "entropy", varName: "σ", canonicalExpr: "1000 * k / d * (Ra * nu * alpha / (g * beta * d^3))^2 / T^2", units: "mW/(m²·K)",
        inputDomain: { k: [0.1, 1], Ra: [600, 2000], nu: [1, 3], alpha: [1, 3], g: [9, 10], beta: [1, 3], d: [1, 3], T: [280, 310] }, toleranceRel: 1e-6 },
      choice("b"),
    ],
    finalAnswerStepId: "entropy",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  SunEarthEntropyScene: {
    namespace: "sunEarthEntropy",
    prose: { before: 0, after: 2 },
    readouts: [
      { key: "power" },
      { key: "temperature", color: "var(--color-cyan)" },
      { key: "entropyIn", color: "var(--color-amber)" },
      { key: "entropyOut", color: "var(--color-magenta)" },
      { key: "ratio" },
    ],
    controls: [{ key: "albedo" }, { key: "distance" }],
    formulas: [
      { key: "flow", tex: "\\dot S = \\dfrac{4P}{3T}" },
      { key: "ratio", tex: "\\dfrac{\\dot S_{\\text{out}}}{\\dot S_{\\text{in}}} = \\dfrac{T_{\\text{Sun}}}{T_{\\text{planet}}}" },
    ],
    trySteps: 3,
    terms: ["thermal-radiation", "entropy", "black-body"],
    physicists: ["ludwig-boltzmann"],
    equations: ["planetary-entropy-export", "radiation-entropy-flow", "stefan-boltzmann-law"],
    problems: [P_MEDIUM],
  },
  MetabolicScalingScene: {
    namespace: "metabolicScaling",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "power", color: "var(--color-cyan)" },
      { key: "perKilogram" },
      { key: "scatter", color: "var(--color-amber)" },
    ],
    controls: [{ key: "exponent" }, { key: "mass" }],
    formulas: [
      { key: "law", tex: "P = P_0\\left(\\dfrac{M}{M_0}\\right)^{b}" },
      { key: "specific", tex: "\\dfrac{P}{M} \\propto M^{\\,b-1}" },
    ],
    trySteps: 3,
    terms: ["heat", "entropy"],
    physicists: [],
    equations: ["metabolic-scaling-law", "open-system-entropy-balance"],
    problems: [P_EASY],
  },
  AtpCouplingScene: {
    namespace: "atpCoupling",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "uphill", color: "var(--color-magenta)" },
      { key: "atp", color: "var(--color-amber)" },
      { key: "total", color: "var(--color-mint)" },
      { key: "direction" },
      { key: "equilibrium" },
      { key: "highest" },
    ],
    controls: [{ key: "atpRatio" }, { key: "productRatio" }],
    formulas: [
      { key: "reaction", tex: "\\Delta G = \\Delta G^{\\circ} + RT\\,\\ln Q" },
      { key: "sum", tex: "\\Delta G_{\\text{total}} = \\Delta G_1 + \\Delta G_2 < 0" },
    ],
    trySteps: 3,
    terms: ["gibbs-free-energy"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["reaction-free-energy", "coupled-reactions-free-energy", "gibbs-free-energy-change"],
    problems: [P_HARD],
  },
  BenardCellsScene: {
    namespace: "benardCells",
    prose: { before: 0, after: 2 },
    readouts: [
      { key: "rayleigh" },
      { key: "threshold" },
      { key: "pattern" },
      { key: "gain" },
      { key: "entropy", color: "var(--color-mint)" },
    ],
    controls: [{ key: "difference" }],
    formulas: [
      { key: "rayleigh", tex: "\\mathrm{Ra} = \\dfrac{g\\,\\beta\\,\\Delta T\\,d^{3}}{\\nu\\,\\alpha}" },
      { key: "entropy", tex: "\\sigma = \\dot Q\\left(\\dfrac{1}{T_c} - \\dfrac{1}{T_h}\\right)" },
    ],
    trySteps: 4,
    terms: ["dissipative-structure", "convection"],
    physicists: ["ilya-prigogine", "john-william-strutt-rayleigh"],
    equations: ["rayleigh-number", "entropy-of-heat-flow", "open-system-entropy-balance"],
    problems: [P_EXAM],
  },
};
