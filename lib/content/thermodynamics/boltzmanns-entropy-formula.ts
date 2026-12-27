// Thermodynamics · boltzmanns-entropy-formula — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { H, K_B } from "./constants";

const TOPIC = "boltzmanns-entropy-formula";

export const equations: readonly Equation[] = [
  {
    slug: "boltzmann-entropy",
    latex: "S = k_B \\ln \\Omega",
    relatedTopicSlugs: [TOPIC, "microstates-and-macrostates", "the-arrow-of-time", "the-third-law"],
    kind: "law",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
      { key: "Omega", tex: "\\Omega", unit: "1" },
    ],
    forms: [{ solvesFor: "Omega", tex: "\\Omega = e^{S/k_B}" }],
    relatedEquations: ["binomial-multiplicity", "sackur-tetrode-equation", "clausius-entropy-definition"],
    terms: ["boltzmann-entropy-formula", "entropy", "multiplicity", "boltzmann-constant"],
  },
  {
    slug: "sackur-tetrode-equation",
    latex:
      "S = N k_B\\left[\\ln\\!\\left(\\frac{V}{N}\\left(\\frac{4\\pi m U}{3 N h^2}\\right)^{3/2}\\right) + \\frac{5}{2}\\right]",
    relatedTopicSlugs: [TOPIC, "the-partition-function"],
    kind: "derived",
    symbols: [
      { key: "S", tex: "S", unit: "J/K" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "V", tex: "V", unit: "m³" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "U", tex: "U", unit: "J" },
      H,
    ],
    forms: [
      {
        solvesFor: "V",
        tex: "V = N\\left(\\frac{3 N h^2}{4\\pi m U}\\right)^{3/2} e^{S/(N k_B) - 5/2}",
      },
      {
        solvesFor: "U",
        tex: "U = \\frac{3 N h^2}{4\\pi m}\\left(\\frac{N}{V}\\right)^{2/3} e^{\\frac{2S}{3 N k_B} - \\frac{5}{3}}",
      },
    ],
    relatedEquations: ["boltzmann-entropy", "sackur-tetrode-thermal-wavelength", "ideal-gas-law-molecular"],
    terms: ["entropy", "boltzmann-entropy-formula", "phase-space"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
