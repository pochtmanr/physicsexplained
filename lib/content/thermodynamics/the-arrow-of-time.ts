// Thermodynamics · the-arrow-of-time — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// Landauer's bound is `landauer-limit` (free-energies-and-maxwells-demon.ts).
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "the-arrow-of-time";

export const equations: readonly Equation[] = [
  {
    slug: "poincare-recurrence-time",
    latex: "t_{\\text{rec}} \\sim \\tau_0\\,e^{S/k_B} = \\tau_0\\,\\Omega",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "t_rec", tex: "t_{\\text{rec}}", unit: "s" },
      { key: "tau0", tex: "\\tau_0", unit: "s" },
      { key: "S", tex: "S", unit: "J/K" },
      K_B,
      { key: "Omega", tex: "\\Omega", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["boltzmann-entropy", "entropy-never-decreases"],
    terms: ["poincare-recurrence", "arrow-of-time", "multiplicity", "loschmidt-paradox"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {
  LoschmidtReversalScene: {
    namespace: "loschmidtReversal",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "entropy", color: "var(--color-cyan)" },
      { key: "home", color: "var(--color-mint)" },
    ],
    controls: [{ key: "scrub" }, { key: "turn", color: "var(--color-amber)" }, { key: "error" }],
    formulas: [{ key: "entropy", tex: "S = -k\\sum_i p_i \\ln p_i" }],
    trySteps: 4,
    terms: ["entropy", "loschmidt-paradox", "second-law-of-thermodynamics"],
    physicists: ["josef-loschmidt", "ludwig-boltzmann"],
    equations: [],
    problems: [],
  },
};
