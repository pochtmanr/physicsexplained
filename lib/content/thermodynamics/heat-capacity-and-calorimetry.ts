// Thermodynamics § 03 · heat-capacity-and-calorimetry — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, EquationSymbol, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "heat-capacity-and-calorimetry";
const R: EquationSymbol = { key: "R", tex: "R", unit: "J/(mol·K)", value: "8.314462618" };

export const equations: readonly Equation[] = [
  {
    slug: "specific-heat-equation",
    latex: "Q = m\\,c\\,\\Delta T",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "Q", tex: "Q", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "c", tex: "c", unit: "J/(kg·K)" },
      { key: "DT", tex: "\\Delta T", unit: "K" },
    ],
    forms: [
      { solvesFor: "DT", tex: "\\Delta T = \\frac{Q}{m\\,c}" },
      { solvesFor: "c", tex: "c = \\frac{Q}{m\\,\\Delta T}" },
      { solvesFor: "m", tex: "m = \\frac{Q}{c\\,\\Delta T}" },
    ],
    relatedEquations: ["calorimetry-heat-balance", "temperature-rise-from-work", "latent-heat-fusion"],
    terms: ["specific-heat-capacity", "heat", "calorimetry"],
  },
  {
    slug: "dulong-petit-law",
    latex: "C_{\\text{molar}} \\approx 3R \\approx 24.9\\ \\mathrm{J\\,mol^{-1}\\,K^{-1}}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [{ key: "C_molar", tex: "C_{\\text{molar}}", unit: "J/(mol·K)" }, R],
    forms: [],
    relatedEquations: ["mayers-relation"],
    terms: ["dulong-petit-law", "molar-heat-capacity", "gas-constant"],
  },
  {
    slug: "mayers-relation",
    latex: "C_p - C_v = R",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "C_p", tex: "C_p", unit: "J/(mol·K)" },
      { key: "C_v", tex: "C_v", unit: "J/(mol·K)" },
      R,
    ],
    forms: [
      { solvesFor: "C_p", tex: "C_p = C_v + R" },
      { solvesFor: "C_v", tex: "C_v = C_p - R" },
    ],
    relatedEquations: ["dulong-petit-law"],
    terms: ["cv-cp", "molar-heat-capacity", "gas-constant"],
  },
  {
    slug: "calorimetry-heat-balance",
    latex: "m_s\\, c_s\\, (T_s - T_{\\text{eq}}) = m_w\\, c_w\\, (T_{\\text{eq}} - T_w)",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "m_s", tex: "m_s", unit: "kg" },
      { key: "c_s", tex: "c_s", unit: "J/(kg·K)" },
      { key: "T_s", tex: "T_s", unit: "K" },
      { key: "T_eq", tex: "T_{\\text{eq}}", unit: "K" },
      { key: "m_w", tex: "m_w", unit: "kg" },
      { key: "c_w", tex: "c_w", unit: "J/(kg·K)" },
      { key: "T_w", tex: "T_w", unit: "K" },
    ],
    forms: [
      { solvesFor: "c_s", tex: "c_s = \\frac{m_w\\, c_w\\, (T_{\\text{eq}} - T_w)}{m_s\\, (T_s - T_{\\text{eq}})}" },
      { solvesFor: "T_eq", tex: "T_{\\text{eq}} = \\frac{m_s c_s T_s + m_w c_w T_w}{m_s c_s + m_w c_w}" },
    ],
    relatedEquations: ["specific-heat-equation"],
    terms: ["calorimetry", "specific-heat-capacity", "thermal-equilibrium"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
