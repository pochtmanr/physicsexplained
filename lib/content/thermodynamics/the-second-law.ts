// Thermodynamics · the-second-law — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// W = Q_h − Q_c is `heat-engine-work`; dS = dQ_rev/T is `clausius-entropy-definition`.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "the-second-law";

export const equations: readonly Equation[] = [
  {
    slug: "clausius-inequality",
    latex: "\\oint \\frac{dQ}{T} \\le 0",
    relatedTopicSlugs: [TOPIC, "entropy-and-the-clausius-inequality"],
    kind: "law",
    symbols: [
      { key: "dQ", tex: "dQ", unit: "J" },
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [],
    relatedEquations: ["clausius-entropy-definition", "entropy-never-decreases", "carnot-efficiency", "heat-engine-work"],
    terms: ["clausius-inequality", "second-law-of-thermodynamics", "reversible-process", "clausius-statement", "kelvin-planck-statement"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {
  ClausiusVsKelvinScene: {
    namespace: "clausiusVsKelvin",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "hot", color: "var(--color-red)" },
      { key: "cold", color: "var(--color-blue)" },
      { key: "work", color: "var(--color-mint)" },
      { key: "entropy", color: "var(--color-red)" },
      { key: "broken", color: "var(--color-red)" },
    ],
    controls: [{ key: "wiring" }, { key: "hotSide" }, { key: "coldSide" }],
    formulas: [
      { key: "fridge", tex: "Q_c = W\\,\\dfrac{T_c}{T_h - T_c}" },
      { key: "engine", tex: "Q_c = Q_h\\,\\dfrac{T_c}{T_h}" },
    ],
    trySteps: 4,
    terms: [
      "clausius-statement",
      "kelvin-planck-statement",
      "second-law-of-thermodynamics",
      "perpetual-motion",
    ],
    physicists: ["rudolf-clausius", "lord-kelvin", "max-planck"],
    equations: [],
    problems: [],
  },
};
