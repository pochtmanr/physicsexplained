// Thermodynamics · the-clausius-clapeyron-relation (FIG.25) — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/thermodynamics/the-clausius-clapeyron-relation/<id>.json. Standards: docs/thermodynamics/charter.md.
// The slope formula itself is `clausius-clapeyron-relation` (phase-changes-and-latent-heat.ts).
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "the-clausius-clapeyron-relation";
const SOLVERS = `lib/problems/thermodynamics/${TOPIC}`;

const P_EASY = "the-clausius-clapeyron-relation-easy-pressure-under-a-skate";
const P_MEDIUM = "the-clausius-clapeyron-relation-medium-tea-in-the-andes";
const P_HARD = "the-clausius-clapeyron-relation-hard-latent-heat-from-two-pressures";
const P_CHALLENGE = "the-clausius-clapeyron-relation-challenge-under-the-antarctic-ice";
const P_EXAM = "the-clausius-clapeyron-relation-exam-the-pressure-cooker";

export const equations: readonly Equation[] = [
  {
    slug: "latent-heat-from-entropy-change",
    latex: "L = T\\,\\Delta S",
    relatedTopicSlugs: [TOPIC, "phase-changes-and-latent-heat"],
    kind: "derived",
    symbols: [
      { key: "L", tex: "L", unit: "J/mol" },
      { key: "T", tex: "T", unit: "K" },
      { key: "DS", tex: "\\Delta S", unit: "J/(mol·K)" },
    ],
    forms: [
      { solvesFor: "DS", tex: "\\Delta S = \\frac{L}{T}" },
      { solvesFor: "T", tex: "T = \\frac{L}{\\Delta S}" },
    ],
    relatedEquations: ["clausius-clapeyron-relation", "clausius-entropy-definition", "gibbs-free-energy-change", "latent-heat-fusion"],
    terms: ["latent-heat", "entropy", "phase-transition", "coexistence-curve"],
  },
  {
    slug: "vapour-pressure-curve",
    latex: "\\ln P = \\text{const} - \\frac{L}{RT}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "L", tex: "L", unit: "J/mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["boiling-point-at-pressure", "vapour-pressure-slope", "clausius-clapeyron-relation", "latent-heat-vaporisation", "arrhenius-equation"],
    terms: ["clausius-clapeyron-relation", "latent-heat-of-vaporisation", "vapour-pressure", "phase-diagram"],
  },
  {
    slug: "boiling-point-at-pressure",
    latex: "T_b = \\left(\\frac{1}{T_0} - \\frac{R}{L}\\ln\\frac{P}{P_0}\\right)^{-1}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "T_b", tex: "T_b", unit: "K" },
      { key: "T0", tex: "T_0", unit: "K" },
      R,
      { key: "L", tex: "L", unit: "J/mol" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "P0", tex: "P_0", unit: "Pa" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = P_0 \\exp\\!\\left[\\frac{L}{R}\\left(\\frac{1}{T_0} - \\frac{1}{T_b}\\right)\\right]" },
      { solvesFor: "L", tex: "L = \\frac{R\\ln(P/P_0)}{1/T_0 - 1/T_b}" },
    ],
    relatedEquations: ["vapour-pressure-curve", "clausius-clapeyron-relation", "latent-heat-vaporisation"],
    terms: ["clausius-clapeyron-relation", "latent-heat-of-vaporisation", "atmospheric-pressure", "phase-diagram"],
  },
  {
    slug: "melting-point-shift-with-pressure",
    latex: "\\Delta T_{\\text{melt}} \\approx \\frac{T\\,\\Delta V}{L}\\,\\Delta P",
    relatedTopicSlugs: [TOPIC, "phase-changes-and-latent-heat"],
    kind: "approximation",
    symbols: [
      { key: "DT", tex: "\\Delta T_{\\text{melt}}", unit: "K" },
      { key: "T", tex: "T", unit: "K" },
      { key: "DV", tex: "\\Delta V", unit: "m³/kg" },
      { key: "L", tex: "L", unit: "J/kg" },
      { key: "DP", tex: "\\Delta P", unit: "Pa" },
    ],
    forms: [{ solvesFor: "DP", tex: "\\Delta P \\approx \\frac{L\\,\\Delta T_{\\text{melt}}}{T\\,\\Delta V}" }],
    relatedEquations: ["clausius-clapeyron-relation", "latent-heat-fusion", "latent-heat-from-entropy-change"],
    terms: ["clausius-clapeyron-relation", "latent-heat-of-fusion", "phase-diagram", "premelting"],
  },
  {
    slug: "vapour-pressure-slope",
    latex: "\\frac{dP}{dT} \\approx \\frac{L\\,P}{R\\,T^2}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "dPdT", tex: "\\frac{dP}{dT}", unit: "Pa/K" },
      { key: "L", tex: "L", unit: "J/mol" },
      { key: "P", tex: "P", unit: "Pa" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [{ solvesFor: "L", tex: "L \\approx \\frac{R\\,T^2}{P}\\,\\frac{dP}{dT}" }],
    relatedEquations: ["clausius-clapeyron-relation", "vapour-pressure-curve", "boiling-point-at-pressure"],
    terms: ["vapour-pressure", "clausius-clapeyron-relation", "latent-heat-of-vaporisation"],
  },
];

const CHOICE = (correct: "a" | "b" | "c" | "d") =>
  ({ id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
    answer: { kind: "choice", correct } }) as const;

export const problems: readonly Problem[] = [
  {
    // Newtons per square millimetre are megapascals.
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "easy",
    equationSlugs: ["melting-point-shift-with-pressure"],
    inputs: {
      m: { value: 70, units: "kg" },
      g: { value: 9.81, units: "m/s²" },
      A: { value: 200, units: "mm²" },
      s: { value: 13.5, units: "MPa/K" },
    },
    steps: [
      CHOICE("b"),
      { id: "p", varName: "p", canonicalExpr: "m * g / A", units: "MPa",
        inputDomain: { m: [40, 120], g: [9.7, 9.9], A: [100, 400] }, toleranceRel: 1e-6 },
      { id: "shift", varName: "ΔT", canonicalExpr: "m * g / (A * s)", units: "K",
        inputDomain: { m: [40, 120], g: [9.7, 9.9], A: [100, 400], s: [12, 15] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "shift",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "medium",
    equationSlugs: ["boiling-point-at-pressure"],
    inputs: {
      P: { value: 65, units: "kPa" },
      P0: { value: 101.325, units: "kPa" },
      T0: { value: 373.15, units: "K" },
      L: { value: 40650, units: "J/mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      CHOICE("d"),
      { id: "ln", varName: "x", canonicalExpr: "log(P0 / P)", units: "",
        inputDomain: { P0: [90, 110], P: [40, 80] }, toleranceRel: 1e-6 },
      { id: "Tb", varName: "T_b", canonicalExpr: "1 / (1 / T0 + R / L * log(P0 / P))", units: "K",
        inputDomain: { P0: [90, 110], P: [40, 80], T0: [360, 380], L: [35000, 45000], R: [8, 8.6] }, toleranceRel: 1e-6 },
      { id: "celsius", varName: "t_b", canonicalExpr: "1 / (1 / T0 + R / L * log(P0 / P)) - 273.15", units: "°C",
        inputDomain: { P0: [90, 110], P: [40, 80], T0: [360, 380], L: [35000, 45000], R: [8, 8.6] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "celsius",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "hard",
    equationSlugs: ["vapour-pressure-curve", "latent-heat-from-entropy-change"],
    inputs: {
      P1: { value: 47.4, units: "kPa" },
      P2: { value: 101.4, units: "kPa" },
      T1: { value: 353.15, units: "K" },
      T2: { value: 373.15, units: "K" },
      R: { value: 8.314, units: "J/(mol·K)" },
      M: { value: 0.018015, units: "kg/mol" },
    },
    steps: [
      CHOICE("a"),
      { id: "L", varName: "L", canonicalExpr: "R * log(P2 / P1) / (1 / T1 - 1 / T2)", units: "J/mol",
        inputDomain: { R: [8, 8.6], P1: [40, 55], P2: [90, 110], T1: [345, 358], T2: [368, 380] }, toleranceRel: 1e-6 },
      { id: "perKg", varName: "l", canonicalExpr: "R * log(P2 / P1) / (1 / T1 - 1 / T2) / M / 1000", units: "kJ/kg",
        inputDomain: { R: [8, 8.6], P1: [40, 55], P2: [90, 110], T1: [345, 358], T2: [368, 380], M: [0.015, 0.05] }, toleranceRel: 1e-6 },
      { id: "dS", varName: "ΔS", canonicalExpr: "R * log(P2 / P1) / (1 / T1 - 1 / T2) / T2", units: "J/(mol·K)",
        inputDomain: { R: [8, 8.6], P1: [40, 55], P2: [90, 110], T1: [345, 358], T2: [368, 380] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "dS",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    // Pressures in megapascals.
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "challenge",
    equationSlugs: ["clausius-clapeyron-relation", "melting-point-shift-with-pressure"],
    inputs: {
      h: { value: 3750, units: "m" },
      ri: { value: 917, units: "kg/m³" },
      rw: { value: 1000, units: "kg/m³" },
      g: { value: 9.81, units: "m/s²" },
      L: { value: 334000, units: "J/kg" },
      T: { value: 273.15, units: "K" },
    },
    steps: [
      CHOICE("c"),
      { id: "p", varName: "p", canonicalExpr: "ri * g * h / 10^6", units: "MPa",
        inputDomain: { ri: [900, 930], g: [9.7, 9.9], h: [2000, 5000] }, toleranceRel: 1e-6 },
      { id: "slope", varName: "s", canonicalExpr: "L / (T * (1 / rw - 1 / ri)) / 10^6", units: "MPa/K",
        inputDomain: { L: [300000, 350000], T: [260, 280], rw: [990, 1010], ri: [900, 930] }, toleranceRel: 1e-6 },
      { id: "shift", varName: "ΔT", canonicalExpr: "ri * g * h * T * (1 / rw - 1 / ri) / L", units: "K",
        inputDomain: { ri: [900, 930], g: [9.7, 9.9], h: [2000, 5000], T: [260, 280], rw: [990, 1010], L: [300000, 350000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "shift",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: ["phase-changes-and-latent-heat"],
    difficulty: "exam",
    equationSlugs: ["vapour-pressure-slope", "boiling-point-at-pressure"],
    inputs: {
      P0: { value: 101.325, units: "kPa" },
      P: { value: 202.65, units: "kPa" },
      T0: { value: 373.15, units: "K" },
      L: { value: 40650, units: "J/mol" },
      R: { value: 8.314, units: "J/(mol·K)" },
    },
    steps: [
      CHOICE("b"),
      { id: "slope", varName: "s", canonicalExpr: "L * P0 / (R * T0^2)", units: "kPa/K",
        inputDomain: { L: [35000, 45000], P0: [90, 110], R: [8, 8.6], T0: [360, 380] }, toleranceRel: 1e-6 },
      { id: "line", varName: "ΔT_1", canonicalExpr: "(P - P0) * R * T0^2 / (L * P0)", units: "K",
        inputDomain: { L: [35000, 45000], P0: [90, 110], P: [180, 220], R: [8, 8.6], T0: [360, 380] }, toleranceRel: 1e-6 },
      { id: "curve", varName: "ΔT_2", canonicalExpr: "1 / (1 / T0 - R / L * log(P / P0)) - T0", units: "K",
        inputDomain: { L: [35000, 45000], P0: [90, 110], P: [180, 220], R: [8, 8.6], T0: [360, 380] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "curve",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];

export const guides: Readonly<Record<string, FigureGuide>> = {
  ClausiusClapeyronScene: {
    namespace: "clausiusClapeyron",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "temperature", color: "var(--color-magenta)" },
      { key: "latent" },
      { key: "volume" },
      { key: "predicted" },
      { key: "measured", color: "var(--color-amber)" },
      { key: "triple" },
      { key: "critical" },
    ],
    controls: [{ key: "substance" }, { key: "line" }],
    formulas: [
      { key: "relation", tex: "\\dfrac{dP}{dT} = \\dfrac{L}{T\\,\\Delta V}" },
      { key: "triangle", tex: "\\Delta P \\approx \\dfrac{L}{T\\,\\Delta V}\\,\\Delta T" },
    ],
    trySteps: 4,
    terms: ["clausius-clapeyron-relation", "coexistence-curve", "phase-diagram", "latent-heat", "triple-point", "critical-point"],
    physicists: ["benoit-clapeyron", "rudolf-clausius"],
    equations: ["clausius-clapeyron-relation", "latent-heat-from-entropy-change", "melting-point-shift-with-pressure"],
    problems: [P_CHALLENGE],
  },
  BoilingAltitudeScene: {
    namespace: "boilingAltitude",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "elevation", color: "var(--color-magenta)" },
      { key: "pressure" },
      { key: "boils", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "place" }],
    formulas: [
      { key: "boil", tex: "T_b = \\left(\\dfrac{1}{T_0} - \\dfrac{R}{L}\\ln\\dfrac{P}{P_0}\\right)^{-1}" },
      { key: "air", tex: "P = P_0\\,(1 - 2.25577\\times10^{-5}\\,h)^{5.25588}" },
    ],
    trySteps: 3,
    terms: ["vapour-pressure", "latent-heat-of-vaporisation", "atmospheric-pressure"],
    physicists: ["rudolf-clausius"],
    equations: ["boiling-point-at-pressure", "vapour-pressure-curve"],
    problems: [P_MEDIUM, P_EXAM],
  },
  SkateBladeScene: {
    namespace: "skateBlade",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "pressure", color: "var(--color-magenta)" },
      { key: "hardness", color: "var(--color-amber)" },
      { key: "meltsAt", color: "var(--color-cyan)" },
      { key: "needed" },
      { key: "result" },
    ],
    controls: [{ key: "mass" }, { key: "area" }, { key: "ice" }],
    formulas: [
      { key: "pressure", tex: "p = \\dfrac{mg}{A}" },
      { key: "shift", tex: "\\Delta T_{\\text{melt}} = \\dfrac{T\\,\\Delta V}{L}\\,\\Delta P" },
      { key: "hardness", tex: "H = (14.7 - 0.6\\,T)\\ \\text{MPa}" },
    ],
    trySteps: 4,
    terms: ["premelting", "clausius-clapeyron-relation", "latent-heat-of-fusion"],
    physicists: ["michael-faraday"],
    equations: ["melting-point-shift-with-pressure", "clausius-clapeyron-relation"],
    problems: [P_EASY, P_CHALLENGE],
  },
};
