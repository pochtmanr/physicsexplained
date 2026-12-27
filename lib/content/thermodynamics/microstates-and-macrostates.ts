// Thermodynamics · microstates-and-macrostates — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "microstates-and-macrostates";

export const equations: readonly Equation[] = [
  {
    slug: "binomial-multiplicity",
    latex: "\\Omega(N,k) = \\binom{N}{k} = \\frac{N!}{k!\\,(N-k)!}",
    relatedTopicSlugs: [TOPIC, "boltzmanns-entropy-formula"],
    kind: "derived",
    symbols: [
      { key: "Omega", tex: "\\Omega", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      { key: "k", tex: "k", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["two-state-macrostate-probability", "boltzmann-entropy", "binomial-standard-deviation"],
    terms: ["multiplicity", "microstate", "macrostate"],
  },
  {
    slug: "two-state-macrostate-probability",
    latex: "P(N,k) = \\frac{1}{2^N}\\binom{N}{k}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "P", tex: "P", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
      { key: "k", tex: "k", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["binomial-multiplicity", "binomial-standard-deviation", "relative-fluctuation-of-a-count"],
    terms: ["fundamental-postulate-of-statistical-mechanics", "macrostate", "multiplicity"],
  },
  {
    slug: "binomial-standard-deviation",
    latex: "\\sigma = \\sqrt{N/4} = \\frac{\\sqrt{N}}{2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "sigma", tex: "\\sigma", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [{ solvesFor: "N", tex: "N = 4\\sigma^2" }],
    relatedEquations: ["relative-fluctuation-of-a-count", "two-state-macrostate-probability"],
    terms: ["fluctuation", "macrostate", "multiplicity"],
  },
  {
    slug: "relative-fluctuation-of-a-count",
    latex: "\\frac{\\sigma}{\\langle k\\rangle} = \\frac{1}{\\sqrt{N}}",
    relatedTopicSlugs: [TOPIC, "fluctuations-and-dissipation"],
    kind: "derived",
    symbols: [
      { key: "ratio", tex: "\\frac{\\sigma}{\\langle k\\rangle}", unit: "1" },
      { key: "N", tex: "N", unit: "1" },
    ],
    forms: [{ solvesFor: "N", tex: "N = \\left(\\frac{\\langle k\\rangle}{\\sigma}\\right)^{2}" }],
    relatedEquations: ["binomial-standard-deviation", "relative-energy-fluctuation"],
    terms: ["fluctuation", "macrostate", "second-law-of-thermodynamics"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
