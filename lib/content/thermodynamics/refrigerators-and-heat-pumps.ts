// Thermodynamics · refrigerators-and-heat-pumps — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/refrigerators-and-heat-pumps/<id>.json.
// The energy balance Q_h = Q_c + W is `heat-engine-work` (heat-engines-and-carnot.ts).
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "refrigerators-and-heat-pumps";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = `${TOPIC}-easy-a-freezer-and-its-limit`;
const P_MEDIUM = `${TOPIC}-medium-heating-a-house-in-winter`;
const P_HARD = `${TOPIC}-hard-a-lap-of-isobutane`;
const P_CHALLENGE = `${TOPIC}-challenge-a-refrigerator-in-a-hot-kitchen`;
const P_EXAM = `${TOPIC}-exam-heat-pump-or-boiler`;

/** Every problem starts by choosing the right idea. */
const CHOICE = { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6 } as const;

export const equations: readonly Equation[] = [
  {
    slug: "cop-refrigerator",
    latex: "\\mathrm{COP}_{\\text{fridge}} = \\frac{Q_c}{W}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "COP", tex: "\\mathrm{COP}_{\\text{fridge}}", unit: "1" },
      { key: "Q_c", tex: "Q_c", unit: "J" },
      { key: "W", tex: "W", unit: "J" },
    ],
    forms: [
      { solvesFor: "Q_c", tex: "Q_c = \\mathrm{COP}_{\\text{fridge}}\\,W" },
      { solvesFor: "W", tex: "W = \\frac{Q_c}{\\mathrm{COP}_{\\text{fridge}}}" },
    ],
    relatedEquations: ["carnot-cop-refrigerator", "cop-heat-pump", "cop-pump-fridge-relation", "heat-engine-work"],
    terms: ["coefficient-of-performance", "refrigerator", "vapour-compression-cycle"],
  },
  {
    slug: "cop-heat-pump",
    latex: "\\mathrm{COP}_{\\text{pump}} = \\frac{Q_h}{W}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "COP", tex: "\\mathrm{COP}_{\\text{pump}}", unit: "1" },
      { key: "Q_h", tex: "Q_h", unit: "J" },
      { key: "W", tex: "W", unit: "J" },
    ],
    forms: [
      { solvesFor: "Q_h", tex: "Q_h = \\mathrm{COP}_{\\text{pump}}\\,W" },
      { solvesFor: "W", tex: "W = \\frac{Q_h}{\\mathrm{COP}_{\\text{pump}}}" },
    ],
    relatedEquations: ["carnot-cop-heat-pump", "cop-refrigerator", "cop-pump-fridge-relation", "heat-engine-work"],
    terms: ["coefficient-of-performance", "heat-pump"],
  },
  {
    slug: "carnot-cop-refrigerator",
    latex: "\\mathrm{COP}_{\\text{fridge}} \\le \\frac{T_c}{T_h - T_c}",
    relatedTopicSlugs: [TOPIC, "the-third-law", "the-approach-to-absolute-zero"],
    kind: "law",
    symbols: [
      { key: "COP_max", tex: "\\mathrm{COP}_{\\text{fridge}}^{\\max}", unit: "1" },
      { key: "T_c", tex: "T_c", unit: "K" },
      { key: "T_h", tex: "T_h", unit: "K" },
    ],
    forms: [
      { solvesFor: "COP_max", tex: "\\mathrm{COP}_{\\text{fridge}}^{\\max} = \\frac{T_c}{T_h - T_c}" },
      { solvesFor: "T_c", tex: "T_c = \\frac{\\mathrm{COP}_{\\text{fridge}}^{\\max}\\,T_h}{1 + \\mathrm{COP}_{\\text{fridge}}^{\\max}}" },
      { solvesFor: "T_h", tex: "T_h = T_c\\,\\frac{1 + \\mathrm{COP}_{\\text{fridge}}^{\\max}}{\\mathrm{COP}_{\\text{fridge}}^{\\max}}" },
    ],
    relatedEquations: ["cop-refrigerator", "carnot-cop-heat-pump", "carnot-heat-ratio", "carnot-efficiency"],
    terms: ["coefficient-of-performance", "reverse-carnot-cycle", "refrigerator", "third-law-of-thermodynamics"],
  },
  {
    slug: "carnot-cop-heat-pump",
    latex: "\\mathrm{COP}_{\\text{pump}} \\le \\frac{T_h}{T_h - T_c}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "COP_max", tex: "\\mathrm{COP}_{\\text{pump}}^{\\max}", unit: "1" },
      { key: "T_h", tex: "T_h", unit: "K" },
      { key: "T_c", tex: "T_c", unit: "K" },
    ],
    forms: [
      { solvesFor: "COP_max", tex: "\\mathrm{COP}_{\\text{pump}}^{\\max} = \\frac{T_h}{T_h - T_c}" },
      { solvesFor: "T_c", tex: "T_c = T_h\\left(1 - \\frac{1}{\\mathrm{COP}_{\\text{pump}}^{\\max}}\\right)" },
      { solvesFor: "T_h", tex: "T_h = \\frac{\\mathrm{COP}_{\\text{pump}}^{\\max}\\,T_c}{\\mathrm{COP}_{\\text{pump}}^{\\max} - 1}" },
    ],
    relatedEquations: ["cop-heat-pump", "carnot-cop-refrigerator", "carnot-heat-ratio", "carnot-efficiency"],
    terms: ["coefficient-of-performance", "reverse-carnot-cycle", "heat-pump"],
  },
  {
    slug: "cop-pump-fridge-relation",
    latex: "\\mathrm{COP}_{\\text{pump}} = \\mathrm{COP}_{\\text{fridge}} + 1",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "COP_pump", tex: "\\mathrm{COP}_{\\text{pump}}", unit: "1" },
      { key: "COP_fridge", tex: "\\mathrm{COP}_{\\text{fridge}}", unit: "1" },
    ],
    forms: [{ solvesFor: "COP_fridge", tex: "\\mathrm{COP}_{\\text{fridge}} = \\mathrm{COP}_{\\text{pump}} - 1" }],
    relatedEquations: ["cop-refrigerator", "cop-heat-pump", "heat-engine-work"],
    terms: ["coefficient-of-performance", "heat-pump", "refrigerator"],
  },
  {
    slug: "vapour-compression-cop",
    latex: "\\mathrm{COP}_{\\text{fridge}} = \\frac{h_1 - h_3}{h_2 - h_1}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "COP", tex: "\\mathrm{COP}_{\\text{fridge}}", unit: "1" },
      { key: "h_1", tex: "h_1", unit: "J/kg" },
      { key: "h_2", tex: "h_2", unit: "J/kg" },
      { key: "h_3", tex: "h_3", unit: "J/kg" },
    ],
    forms: [{ solvesFor: "h_2", tex: "h_2 = h_1 + \\frac{h_1 - h_3}{\\mathrm{COP}_{\\text{fridge}}}" }],
    relatedEquations: ["cop-refrigerator", "carnot-cop-refrigerator", "heat-engine-work"],
    terms: ["vapour-compression-cycle", "enthalpy", "refrigerant", "coefficient-of-performance"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-engines-and-carnot"],
    difficulty: "easy",
    equationSlugs: ["heat-engine-work", "cop-refrigerator", "cop-heat-pump", "carnot-cop-refrigerator"],
    inputs: {
      Qc: { value: 1500, units: "J" },
      W: { value: 600, units: "J" },
      Tc: { value: 255, units: "K" },
      Th: { value: 298, units: "K" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "c" } },
      { id: "Qh", varName: "Q_h", canonicalExpr: "Qc + W", units: "J",
        inputDomain: { Qc: [1000, 3000], W: [300, 900] }, toleranceRel: 1e-6 },
      { id: "cop_fridge", varName: "COP_fridge", canonicalExpr: "Qc / W", units: "",
        inputDomain: { Qc: [1000, 3000], W: [300, 900] }, toleranceRel: 1e-6 },
      { id: "cop_pump", varName: "COP_pump", canonicalExpr: "(Qc + W) / W", units: "",
        inputDomain: { Qc: [1000, 3000], W: [300, 900] }, toleranceRel: 1e-6 },
      { id: "cop_max", varName: "COP_max", canonicalExpr: "Tc / (Th - Tc)", units: "",
        inputDomain: { Th: [290, 320], Tc: [250, 280] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "cop_max",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["heat-engines-and-carnot"],
    difficulty: "medium",
    equationSlugs: ["carnot-cop-heat-pump", "cop-heat-pump", "heat-engine-work"],
    inputs: {
      Q: { value: 8, units: "kW" },
      Th: { value: 308, units: "K" },
      Tc: { value: 273, units: "K" },
      share: { value: 40, units: "%" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "a" } },
      { id: "limit", varName: "COP_max", canonicalExpr: "Th / (Th - Tc)", units: "",
        inputDomain: { Th: [290, 320], Tc: [250, 280] }, toleranceRel: 1e-6 },
      { id: "cop", varName: "COP_pump", canonicalExpr: "share / 100 * Th / (Th - Tc)", units: "",
        inputDomain: { share: [30, 60], Th: [290, 320], Tc: [250, 280] }, toleranceRel: 1e-6 },
      { id: "P", varName: "P", canonicalExpr: "Q * 100 * (Th - Tc) / (share * Th)", units: "kW",
        inputDomain: { Q: [4, 12], share: [30, 60], Th: [290, 320], Tc: [250, 280] }, toleranceRel: 1e-6 },
      { id: "Q_out", varName: "Q_c", canonicalExpr: "Q * (1 - 100 * (Th - Tc) / (share * Th))", units: "kW",
        inputDomain: { Q: [4, 12], share: [50, 60], Th: [290, 300], Tc: [265, 280] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Q_out",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "hard",
    equationSlugs: ["vapour-compression-cop", "cop-refrigerator", "heat-engine-work"],
    inputs: {
      h1: { value: 408.5, units: "kJ/kg" },
      h2: { value: 525.2, units: "kJ/kg" },
      h3: { value: 183.8, units: "kJ/kg" },
      hl: { value: 31.9, units: "kJ/kg" },
      load: { value: 120, units: "W" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "d" } },
      { id: "q", varName: "q_c", canonicalExpr: "h1 - h3", units: "kJ/kg",
        inputDomain: { h1: [380, 450], h3: [150, 220] }, toleranceRel: 1e-6 },
      { id: "w", varName: "w", canonicalExpr: "h2 - h1", units: "kJ/kg",
        inputDomain: { h2: [500, 560], h1: [380, 450] }, toleranceRel: 1e-6 },
      { id: "cop", varName: "COP_fridge", canonicalExpr: "(h1 - h3) / (h2 - h1)", units: "",
        inputDomain: { h1: [380, 450], h2: [500, 560], h3: [150, 220] }, toleranceRel: 1e-6 },
      { id: "m", varName: "mass flow", canonicalExpr: "load / (h1 - h3)", units: "g/s",
        inputDomain: { load: [80, 200], h1: [380, 450], h3: [150, 220] }, toleranceRel: 1e-6 },
      { id: "P", varName: "P", canonicalExpr: "load * (h2 - h1) / (h1 - h3)", units: "W",
        inputDomain: { load: [80, 200], h1: [380, 450], h2: [500, 560], h3: [150, 220] }, toleranceRel: 1e-6 },
      { id: "x", varName: "vapour share", canonicalExpr: "100 * (h3 - hl) / (h1 - hl)", units: "%",
        inputDomain: { h1: [380, 450], h3: [150, 220], hl: [20, 50] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "x",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["how-heat-travels"],
    difficulty: "challenge",
    equationSlugs: ["carnot-cop-refrigerator", "cop-refrigerator"],
    inputs: {
      K: { value: 1.5, units: "W/K" },
      Tc: { value: 278, units: "K" },
      T1: { value: 293, units: "K" },
      T2: { value: 308, units: "K" },
      share: { value: 30, units: "%" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "b" } },
      { id: "P_formula", varName: "P", canonicalExpr: "K * (T1 - Tc)^2 / (share / 100 * Tc)", units: "W",
        inputDomain: { K: [1, 3], T1: [290, 300], Tc: [270, 280], share: [20, 60] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
      { id: "Q1", varName: "heat leaking in", canonicalExpr: "K * (T1 - Tc)", units: "W",
        inputDomain: { K: [1, 3], T1: [290, 300], Tc: [270, 280] }, toleranceRel: 1e-6 },
      { id: "P1", varName: "P at 293 K", canonicalExpr: "100 * K * (T1 - Tc)^2 / (share * Tc)", units: "W",
        inputDomain: { K: [1, 3], T1: [290, 300], Tc: [270, 280], share: [20, 60] }, toleranceRel: 1e-6 },
      { id: "P2", varName: "P at 308 K", canonicalExpr: "100 * K * (T2 - Tc)^2 / (share * Tc)", units: "W",
        inputDomain: { K: [1, 3], T2: [302, 312], Tc: [270, 280], share: [20, 60] }, toleranceRel: 1e-6 },
      { id: "ratio", varName: "P ratio", canonicalExpr: "((T2 - Tc) / (T1 - Tc))^2", units: "",
        inputDomain: { T1: [290, 300], T2: [302, 312], Tc: [270, 280] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "ratio",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["engine-cycles"],
    difficulty: "exam",
    equationSlugs: ["carnot-cop-heat-pump", "cop-heat-pump", "thermal-efficiency"],
    inputs: {
      F: { value: 100, units: "MJ" },
      eta: { value: 40, units: "%" },
      b: { value: 95, units: "%" },
      share: { value: 40, units: "%" },
      Th: { value: 318, units: "K" },
      Tc: { value: 273, units: "K" },
    },
    steps: [
      { ...CHOICE, answer: { kind: "choice", correct: "a" } },
      { id: "cop", varName: "COP_pump", canonicalExpr: "share / 100 * Th / (Th - Tc)", units: "",
        inputDomain: { share: [30, 60], Th: [290, 320], Tc: [250, 280] }, toleranceRel: 1e-6 },
      { id: "Q_boiler", varName: "Q_boiler", canonicalExpr: "F * b / 100", units: "MJ",
        inputDomain: { F: [50, 200], b: [85, 99] }, toleranceRel: 1e-6 },
      { id: "Q_pump", varName: "Q_pump", canonicalExpr: "F * eta / 100 * share / 100 * Th / (Th - Tc)", units: "MJ",
        inputDomain: { F: [50, 200], eta: [30, 60], share: [30, 60], Th: [290, 320], Tc: [250, 280] }, toleranceRel: 1e-6 },
      { id: "eta_min", varName: "η_min", canonicalExpr: "100 * b * (Th - Tc) / (share * Th)", units: "%",
        inputDomain: { b: [85, 99], share: [30, 60], Th: [290, 320], Tc: [250, 280] }, toleranceRel: 1e-6 },
      { id: "T_even", varName: "T_c", canonicalExpr: "Th * (1 - share * eta / (100 * b))", units: "K",
        inputDomain: { Th: [300, 325], share: [30, 60], eta: [30, 60], b: [85, 99] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "T_even",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  ReverseCarnotScene: {
    namespace: "reverseCarnot",
    prose: { before: 3, after: 0 },
    readouts: [
      { key: "gas" },
      { key: "heatIn", color: "var(--color-blue)" },
      { key: "work", color: "var(--color-amber)" },
      { key: "heatOut" },
      { key: "limits" },
      { key: "real" },
    ],
    controls: [{ key: "cold" }, { key: "hot" }, { key: "share" }, { key: "scrub" }],
    formulas: [
      { key: "areas", tex: "Q_c = T_c\\,\\Delta S, \\quad Q_h = T_h\\,\\Delta S, \\quad W = (T_h - T_c)\\,\\Delta S" },
      { key: "fridge", tex: "\\mathrm{COP}_{\\text{fridge}} = \\dfrac{Q_c}{W} \\le \\dfrac{T_c}{T_h - T_c}" },
      { key: "pump", tex: "\\mathrm{COP}_{\\text{pump}} = \\dfrac{Q_h}{W} = \\mathrm{COP}_{\\text{fridge}} + 1" },
    ],
    trySteps: 4,
    terms: ["reverse-carnot-cycle", "coefficient-of-performance", "refrigerator", "heat-pump", "reversible-process", "heat-reservoir"],
    physicists: ["sadi-carnot", "rudolf-clausius"],
    equations: ["heat-engine-work", "carnot-cop-refrigerator", "carnot-cop-heat-pump", "cop-pump-fridge-relation", "carnot-heat-ratio"],
    problems: [P_EASY, P_CHALLENGE],
  },
  VapourCompressionScene: {
    namespace: "vapourCompression",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "heatIn", color: "var(--color-blue)" },
      { key: "work", color: "var(--color-amber)" },
      { key: "heatOut", color: "var(--color-red)" },
      { key: "cop" },
      { key: "share" },
      { key: "pressures" },
      { key: "discharge" },
      { key: "flash" },
      { key: "gwp" },
      { key: "ozone" },
      { key: "hazard" },
    ],
    controls: [{ key: "fluid" }, { key: "cold" }, { key: "hot" }],
    formulas: [
      { key: "cop", tex: "\\mathrm{COP}_{\\text{fridge}} = \\dfrac{h_1 - h_3}{h_2 - h_1}, \\quad h_4 = h_3" },
      { key: "balance", tex: "Q_h = Q_c + W" },
    ],
    trySteps: 4,
    terms: ["vapour-compression-cycle", "refrigerant", "refrigerator", "latent-heat-of-vaporisation", "enthalpy", "joule-thomson-effect"],
    physicists: ["jacob-perkins", "thomas-midgley", "mario-molina", "sherwood-rowland"],
    equations: ["vapour-compression-cop", "cop-refrigerator", "carnot-cop-refrigerator", "heat-engine-work"],
    problems: [P_HARD],
  },
  HeatPumpSeasonScene: {
    namespace: "heatPumpSeason",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "real", color: "var(--color-cyan)" },
      { key: "limit" },
      { key: "electricity" },
      { key: "heater" },
      { key: "demand", color: "var(--color-amber)" },
      { key: "season" },
    ],
    controls: [{ key: "source" }, { key: "outdoor" }, { key: "water" }],
    formulas: [
      { key: "limit", tex: "\\mathrm{COP}_{\\text{pump}} \\le \\dfrac{T_h}{T_h - T_c}" },
      { key: "season", tex: "\\overline{\\mathrm{COP}} = \\Bigl(\\sum_i \\dfrac{q_i}{\\mathrm{COP}_i}\\Bigr)^{-1}" },
    ],
    trySteps: 4,
    terms: ["heat-pump", "coefficient-of-performance"],
    physicists: ["lord-kelvin"],
    equations: ["cop-heat-pump", "carnot-cop-heat-pump", "cop-pump-fridge-relation"],
    problems: [P_MEDIUM, P_EXAM],
  },
};
