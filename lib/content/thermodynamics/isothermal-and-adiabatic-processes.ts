// Thermodynamics · isothermal-and-adiabatic-processes — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "isothermal-and-adiabatic-processes";

export const equations: readonly Equation[] = [
  {
    slug: "isothermal-work-ideal-gas",
    latex: "W_{\\text{iso}} = Q = nRT\\ln\\!\\left(\\frac{V_2}{V_1}\\right)",
    relatedTopicSlugs: [TOPIC, "heat-engines-and-carnot", "work-and-pv-diagrams"],
    kind: "derived",
    symbols: [
      { key: "W", tex: "W_{\\text{iso}}", unit: "J" },
      { key: "n", tex: "n", unit: "mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "V2", tex: "V_2", unit: "m³" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{W_{\\text{iso}}}{nR\\ln(V_2/V_1)}" },
      { solvesFor: "n", tex: "n = \\frac{W_{\\text{iso}}}{RT\\ln(V_2/V_1)}" },
      { solvesFor: "V2", tex: "V_2 = V_1\\, e^{W_{\\text{iso}}/(nRT)}" },
      { solvesFor: "V1", tex: "V_1 = V_2\\, e^{-W_{\\text{iso}}/(nRT)}" },
    ],
    relatedEquations: ["pv-work-integral", "boyles-law", "entropy-change-isothermal-ideal-gas", "carnot-heat-ratio", "first-law-of-thermodynamics"],
    terms: ["isothermal-process", "heat-reservoir", "work-thermodynamic", "ideal-gas-law"],
  },
  {
    slug: "heat-capacity-ratio",
    latex: "\\gamma = \\frac{C_p}{C_v}",
    relatedTopicSlugs: [TOPIC, "equipartition-and-degrees-of-freedom"],
    kind: "definition",
    symbols: [
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "C_p", tex: "C_p", unit: "J/(mol·K)" },
      { key: "C_v", tex: "C_v", unit: "J/(mol·K)" },
    ],
    forms: [
      { solvesFor: "C_p", tex: "C_p = \\gamma\\,C_v" },
      { solvesFor: "C_v", tex: "C_v = \\frac{C_p}{\\gamma}" },
    ],
    relatedEquations: ["adiabatic-index-from-degrees-of-freedom", "mayers-relation", "adiabatic-pressure-volume"],
    terms: ["adiabatic-exponent", "cv-cp", "molar-heat-capacity"],
  },
  {
    slug: "adiabatic-pressure-volume",
    latex: "P V^{\\gamma} = \\text{const} \\quad\\Longrightarrow\\quad P_1 V_1^{\\gamma} = P_2 V_2^{\\gamma}",
    relatedTopicSlugs: [TOPIC, "work-and-pv-diagrams"],
    kind: "derived",
    symbols: [
      { key: "P1", tex: "P_1", unit: "Pa" },
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "P2", tex: "P_2", unit: "Pa" },
      { key: "V2", tex: "V_2", unit: "m³" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [
      { solvesFor: "P2", tex: "P_2 = P_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma}" },
      { solvesFor: "V2", tex: "V_2 = V_1\\left(\\frac{P_1}{P_2}\\right)^{1/\\gamma}" },
      { solvesFor: "gamma", tex: "\\gamma = \\frac{\\ln(P_2/P_1)}{\\ln(V_1/V_2)}" },
    ],
    relatedEquations: ["adiabatic-temperature-volume", "heat-capacity-ratio", "boyles-law", "adiabatic-index-from-degrees-of-freedom"],
    terms: ["adiabatic-process", "adiabatic-exponent", "isentropic-process", "pv-diagram"],
  },
  {
    slug: "adiabatic-temperature-volume",
    latex: "T V^{\\gamma - 1} = \\text{const} \\quad\\Longrightarrow\\quad T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "T1", tex: "T_1", unit: "K" },
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "T2", tex: "T_2", unit: "K" },
      { key: "V2", tex: "V_2", unit: "m³" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [
      { solvesFor: "T2", tex: "T_2 = T_1\\left(\\frac{V_1}{V_2}\\right)^{\\gamma - 1}" },
      { solvesFor: "V2", tex: "V_2 = V_1\\left(\\frac{T_1}{T_2}\\right)^{1/(\\gamma - 1)}" },
      { solvesFor: "gamma", tex: "\\gamma = 1 + \\frac{\\ln(T_2/T_1)}{\\ln(V_1/V_2)}" },
    ],
    relatedEquations: ["adiabatic-pressure-volume", "heat-capacity-ratio", "ideal-gas-law"],
    terms: ["adiabatic-process", "adiabatic-exponent", "isentropic-process"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {
  BicyclePumpScene: {
    namespace: "bicyclePump",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "temperature", color: "var(--color-red)" },
      { key: "pressure" },
      { key: "ratio" },
      { key: "escaped", color: "var(--color-mint)" },
      { key: "sealed", color: "var(--color-amber)" },
      { key: "room", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "stroke" }, { key: "presets" }],
    formulas: [
      { key: "limit", tex: "T = T_0\\left(\\dfrac{V_1}{V}\\right)^{\\gamma-1}" },
      {
        key: "leak",
        tex: "\\dfrac{dT}{dt} = -(\\gamma-1)\\,\\dfrac{T}{V}\\,\\dfrac{dV}{dt} - \\dfrac{T-T_0}{\\tau}",
      },
    ],
    trySteps: 4,
    terms: ["adiabatic-process", "isothermal-process", "first-law-of-thermodynamics"],
    physicists: ["simeon-denis-poisson"],
    equations: [],
    problems: [],
  },
  IsothermalVsAdiabaticScene: {
    namespace: "isothermalVsAdiabatic",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "adPressure", color: "var(--color-cyan)" },
      { key: "adTemperature", color: "var(--color-cyan)" },
      { key: "adWork", color: "var(--color-cyan)" },
      { key: "isoPressure", color: "var(--color-red)" },
      { key: "isoWork", color: "var(--color-red)" },
    ],
    controls: [{ key: "volume" }, { key: "gas" }],
    formulas: [
      { key: "adiabat", tex: "p = p_1\\left(\\dfrac{V_1}{V}\\right)^{\\gamma}" },
      { key: "isotherm", tex: "p = \\dfrac{p_1V_1}{V}" },
    ],
    trySteps: 4,
    terms: ["adiabatic-process", "isothermal-process", "pv-diagram"],
    physicists: ["simeon-denis-poisson"],
    equations: [],
    problems: [],
  },
};
