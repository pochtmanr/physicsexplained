// Thermodynamics · the-maxwell-boltzmann-distribution — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// The rms speed is `rms-speed` (pressure-from-molecular-collisions.ts); the
// Boltzmann factor is covered by `boltzmann-distribution` (the-partition-function.ts).
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "the-maxwell-boltzmann-distribution";

export const equations: readonly Equation[] = [
  {
    slug: "maxwell-boltzmann-speed-distribution",
    latex: "f(v) = 4\\pi \\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "f", tex: "f(v)", unit: "s/m" },
      { key: "m", tex: "m", unit: "kg" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "v", tex: "v", unit: "m/s" },
    ],
    forms: [],
    relatedEquations: ["most-probable-speed", "mean-molecular-speed", "rms-speed", "boltzmann-distribution"],
    terms: ["maxwell-boltzmann-distribution", "boltzmann-factor", "kinetic-theory", "most-probable-speed"],
  },
  {
    slug: "most-probable-speed",
    latex: "v_{\\text{mp}} = \\sqrt{\\frac{2 k_B T}{m}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v_mp", tex: "v_{\\text{mp}}", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m\\,v_{\\text{mp}}^2}{2 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{2 k_B T}{v_{\\text{mp}}^2}" },
    ],
    relatedEquations: ["mean-molecular-speed", "rms-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["most-probable-speed", "maxwell-boltzmann-distribution"],
  },
  {
    slug: "mean-molecular-speed",
    latex: "\\langle v\\rangle = \\sqrt{\\frac{8 k_B T}{\\pi m}}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v_mean", tex: "\\langle v\\rangle", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{\\pi m \\langle v\\rangle^2}{8 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{8 k_B T}{\\pi \\langle v\\rangle^2}" },
    ],
    relatedEquations: ["most-probable-speed", "rms-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["maxwell-boltzmann-distribution", "kinetic-theory"],
  },
  {
    slug: "arrhenius-equation",
    latex: "k_{\\text{rate}} = A \\, e^{-E_a / k_B T}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "k_rate", tex: "k_{\\text{rate}}", unit: "1/s" },
      { key: "A", tex: "A", unit: "1/s" },
      { key: "E_a", tex: "E_a", unit: "J" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "E_a", tex: "E_a = k_B T \\ln\\frac{A}{k_{\\text{rate}}}" },
      { solvesFor: "T", tex: "T = \\frac{E_a}{k_B \\ln(A / k_{\\text{rate}})}" },
      { solvesFor: "A", tex: "A = k_{\\text{rate}}\\, e^{E_a / k_B T}" },
    ],
    relatedEquations: ["boltzmann-distribution", "maxwell-boltzmann-speed-distribution", "vapour-pressure-curve"],
    terms: ["arrhenius-equation", "boltzmann-factor", "maxwell-boltzmann-distribution"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {
  MaxwellBoltzmannScene: {
    namespace: "maxwellBoltzmann",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "mostProbable", color: "var(--color-mint)" },
      { key: "mean", color: "var(--color-amber)" },
      { key: "rms", color: "var(--color-orange)" },
      { key: "fast", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "temperature" }, { key: "threshold" }],
    formulas: [
      {
        key: "density",
        tex: "f(v) = 4\\pi \\left(\\dfrac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
      },
      { key: "speeds", tex: "v_{\\text{mp}} < \\langle v\\rangle < v_{\\text{rms}}" },
    ],
    trySteps: 3,
    terms: ["maxwell-boltzmann-distribution", "most-probable-speed", "rms-speed", "temperature"],
    physicists: ["james-clerk-maxwell"],
    equations: [],
    problems: [],
  },
  BoltzmannFactorScene: {
    namespace: "boltzmannFactor",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "t300", color: "var(--color-blue)" },
      { key: "t600", color: "var(--color-mint)" },
      { key: "t1200", color: "var(--color-amber)" },
      { key: "t2400", color: "var(--color-red)" },
    ],
    controls: [{ key: "barrier" }],
    formulas: [
      { key: "factor", tex: "P(E) \\propto e^{-E / k_B T}" },
      { key: "log", tex: "\\log_{10} e^{-E / k_B T} = -\\dfrac{E}{k_B T \\ln 10}" },
    ],
    trySteps: 3,
    terms: ["boltzmann-factor", "arrhenius-equation", "boltzmann-constant"],
    physicists: ["ludwig-boltzmann"],
    equations: [],
    problems: [],
  },
  SternExperimentScene: {
    namespace: "sternExperiment",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "caught", color: "var(--color-cyan)" },
      { key: "peak", color: "var(--color-amber)" },
    ],
    controls: [{ key: "temperature" }, { key: "disc" }],
    formulas: [
      { key: "flight", tex: "v = \\dfrac{L}{t}" },
      {
        key: "density",
        tex: "f(v) = 4\\pi \\left(\\dfrac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
      },
    ],
    trySteps: 3,
    terms: ["maxwell-boltzmann-distribution", "most-probable-speed"],
    physicists: ["otto-stern", "james-clerk-maxwell"],
    equations: [],
    problems: [],
  },
};
