// Thermodynamics § 01 · what-is-temperature — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "what-is-temperature";

export const equations: readonly Equation[] = [
  {
    slug: "celsius-to-fahrenheit",
    latex: "T_{\\mathrm{F}} = \\tfrac{9}{5}\\, T_{\\mathrm{C}} + 32",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "T_F", tex: "T_{\\mathrm{F}}", unit: "°F" },
      { key: "T_C", tex: "T_{\\mathrm{C}}", unit: "°C" },
    ],
    forms: [{ solvesFor: "T_C", tex: "T_{\\mathrm{C}} = \\tfrac{5}{9}\\left(T_{\\mathrm{F}} - 32\\right)" }],
    relatedEquations: ["celsius-to-kelvin"],
    terms: ["temperature", "thermometer"],
  },
  {
    slug: "celsius-to-kelvin",
    latex: "T_{\\mathrm{K}} = T_{\\mathrm{C}} + 273.15",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "T_K", tex: "T_{\\mathrm{K}}", unit: "K" },
      { key: "T_C", tex: "T_{\\mathrm{C}}", unit: "°C" },
    ],
    forms: [{ solvesFor: "T_C", tex: "T_{\\mathrm{C}} = T_{\\mathrm{K}} - 273.15" }],
    relatedEquations: ["celsius-to-fahrenheit"],
    terms: ["kelvin-scale", "absolute-zero", "temperature"],
  },
  {
    slug: "newtons-law-of-cooling",
    latex: "T(t) = T_{\\mathrm{eq}} + \\left(T_0 - T_{\\mathrm{eq}}\\right) e^{-k t}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "T", tex: "T", unit: "K" },
      { key: "T_eq", tex: "T_{\\mathrm{eq}}", unit: "K" },
      { key: "T0", tex: "T_0", unit: "K" },
      { key: "k", tex: "k", unit: "1/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [
      { solvesFor: "t", tex: "t = \\frac{1}{k}\\ln\\frac{T_0 - T_{\\mathrm{eq}}}{T - T_{\\mathrm{eq}}}" },
      { solvesFor: "k", tex: "k = \\frac{1}{t}\\ln\\frac{T_0 - T_{\\mathrm{eq}}}{T - T_{\\mathrm{eq}}}" },
      { solvesFor: "T0", tex: "T_0 = T_{\\mathrm{eq}} + \\left(T - T_{\\mathrm{eq}}\\right) e^{k t}" },
    ],
    terms: ["thermal-equilibrium", "temperature"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
