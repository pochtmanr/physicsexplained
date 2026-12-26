// Thermodynamics · the-second-law — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
// W = Q_h − Q_c is `heat-engine-work`; dS = dQ_rev/T is `clausius-entropy-definition`.
import type { Equation } from "../types";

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
