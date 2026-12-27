// Thermodynamics · entropy-and-the-clausius-inequality — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { R } from "./constants";

const TOPIC = "entropy-and-the-clausius-inequality";

export const equations: readonly Equation[] = [
  {
    slug: "clausius-entropy-definition",
    latex: "dS = \\frac{dQ_{\\text{rev}}}{T}",
    relatedTopicSlugs: [TOPIC, "the-second-law", "the-third-law"],
    kind: "definition",
    symbols: [
      { key: "dS", tex: "dS", unit: "J/K" },
      { key: "dQ_rev", tex: "dQ_{\\text{rev}}", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [{ solvesFor: "dQ_rev", tex: "dQ_{\\text{rev}} = T\\,dS" }],
    relatedEquations: ["clausius-inequality", "entropy-never-decreases", "boltzmann-entropy", "third-law-absolute-entropy"],
    terms: ["entropy", "reversible-process", "state-function", "isentropic-process"],
  },
  {
    slug: "entropy-change-isothermal-ideal-gas",
    latex: "\\Delta S = nR\\ln\\frac{V_2}{V_1}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "DS", tex: "\\Delta S", unit: "J/K" },
      { key: "n", tex: "n", unit: "mol" },
      R,
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "V2", tex: "V_2", unit: "m³" },
    ],
    forms: [
      { solvesFor: "V2", tex: "V_2 = V_1\\, e^{\\Delta S/(nR)}" },
      { solvesFor: "V1", tex: "V_1 = V_2\\, e^{-\\Delta S/(nR)}" },
      { solvesFor: "n", tex: "n = \\frac{\\Delta S}{R\\ln(V_2/V_1)}" },
    ],
    relatedEquations: ["clausius-entropy-definition", "isothermal-work-ideal-gas", "entropy-of-mixing"],
    terms: ["entropy", "isothermal-process", "free-expansion"],
  },
  {
    slug: "entropy-change-constant-volume-heating",
    latex: "\\Delta S = n C_v \\ln\\frac{T_2}{T_1}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "DS", tex: "\\Delta S", unit: "J/K" },
      { key: "n", tex: "n", unit: "mol" },
      { key: "C_v", tex: "C_v", unit: "J/(mol·K)" },
      { key: "T1", tex: "T_1", unit: "K" },
      { key: "T2", tex: "T_2", unit: "K" },
    ],
    forms: [
      { solvesFor: "T2", tex: "T_2 = T_1\\, e^{\\Delta S/(n C_v)}" },
      { solvesFor: "T1", tex: "T_1 = T_2\\, e^{-\\Delta S/(n C_v)}" },
      { solvesFor: "C_v", tex: "C_v = \\frac{\\Delta S}{n\\ln(T_2/T_1)}" },
      { solvesFor: "n", tex: "n = \\frac{\\Delta S}{C_v\\ln(T_2/T_1)}" },
    ],
    relatedEquations: ["clausius-entropy-definition", "entropy-change-isothermal-ideal-gas", "mayers-relation"],
    terms: ["entropy", "isochoric-process", "molar-heat-capacity", "cv-cp"],
  },
  {
    slug: "entropy-of-mixing",
    latex: "\\Delta S_{\\text{mix}} = -R\\,(n_A \\ln x_A + n_B \\ln x_B)",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [
      { key: "DS_mix", tex: "\\Delta S_{\\text{mix}}", unit: "J/K" },
      R,
      { key: "n_A", tex: "n_A", unit: "mol" },
      { key: "x_A", tex: "x_A", unit: "1" },
      { key: "n_B", tex: "n_B", unit: "mol" },
      { key: "x_B", tex: "x_B", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["entropy-change-isothermal-ideal-gas", "boltzmann-entropy"],
    terms: ["entropy-of-mixing", "entropy"],
  },
  {
    slug: "entropy-never-decreases",
    latex: "\\Delta S_{\\text{system}} + \\Delta S_{\\text{surroundings}} \\ge 0",
    relatedTopicSlugs: [TOPIC, "the-second-law", "the-arrow-of-time"],
    kind: "law",
    symbols: [
      { key: "DS_sys", tex: "\\Delta S_{\\text{system}}", unit: "J/K" },
      { key: "DS_surr", tex: "\\Delta S_{\\text{surroundings}}", unit: "J/K" },
    ],
    forms: [],
    relatedEquations: ["clausius-inequality", "clausius-entropy-definition", "entropy-of-heat-flow"],
    terms: ["second-law-of-thermodynamics", "entropy", "reversible-process", "heat-death"],
  },
  {
    slug: "entropy-of-heat-flow",
    latex: "\\Delta S_{\\text{universe}} = Q\\left(\\frac{1}{T_c} - \\frac{1}{T_h}\\right) > 0",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "DS", tex: "\\Delta S_{\\text{universe}}", unit: "J/K" },
      { key: "Q", tex: "Q", unit: "J" },
      { key: "T_c", tex: "T_c", unit: "K" },
      { key: "T_h", tex: "T_h", unit: "K" },
    ],
    forms: [
      { solvesFor: "Q", tex: "Q = \\frac{\\Delta S_{\\text{universe}}\\, T_c T_h}{T_h - T_c}" },
      { solvesFor: "T_c", tex: "T_c = \\left(\\frac{\\Delta S_{\\text{universe}}}{Q} + \\frac{1}{T_h}\\right)^{-1}" },
      { solvesFor: "T_h", tex: "T_h = \\left(\\frac{1}{T_c} - \\frac{\\Delta S_{\\text{universe}}}{Q}\\right)^{-1}" },
    ],
    relatedEquations: ["entropy-never-decreases", "clausius-entropy-definition"],
    terms: ["entropy", "heat-reservoir", "clausius-statement", "arrow-of-time"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
