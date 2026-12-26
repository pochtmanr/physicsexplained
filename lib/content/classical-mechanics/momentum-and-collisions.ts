// Classical mechanics · momentum-and-collisions — equations added to the index after the first pass.
// The topic's older entries (linear-momentum, impulse-momentum, …) are inline in ../equations.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const TOPIC = "momentum-and-collisions";

export const equations: readonly Equation[] = [
  {
    slug: "total-momentum-center-of-mass",
    latex: "M\\,V_{\\text{CM}} = p_1 + p_2 + \\dots + p_n",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "M", tex: "M", unit: "kg" },
      { key: "V_cm", tex: "V_{\\text{CM}}", unit: "m/s" },
      { key: "p_i", tex: "p_1,\\dots,p_n", unit: "kg·m/s" },
    ],
    forms: [],
    relatedEquations: ["center-of-mass", "linear-momentum", "momentum-conservation"],
    terms: ["center-of-mass", "momentum"],
  },
  {
    slug: "inelastic-collision-energy-loss",
    latex: "\\frac{KE_{\\text{lost}}}{KE_{\\text{initial}}} = \\frac{m_B}{m_A + m_B}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "f", tex: "KE_{\\text{lost}}/KE_{\\text{initial}}", unit: "1" },
      { key: "m_A", tex: "m_A", unit: "kg" },
      { key: "m_B", tex: "m_B", unit: "kg" },
    ],
    forms: [
      { solvesFor: "m_A", tex: "m_A = m_B\\,\\frac{1 - f}{f},\\quad f = \\frac{KE_{\\text{lost}}}{KE_{\\text{initial}}}" },
      { solvesFor: "m_B", tex: "m_B = m_A\\,\\frac{f}{1 - f},\\quad f = \\frac{KE_{\\text{lost}}}{KE_{\\text{initial}}}" },
    ],
    relatedEquations: ["perfectly-inelastic-collision", "kinetic-energy", "momentum-conservation"],
    terms: ["inelastic-collision", "kinetic-energy"],
  },
  {
    slug: "tsiolkovsky-rocket-equation",
    latex: "\\Delta v = u\\,\\ln\\frac{M_0}{M}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "dv", tex: "\\Delta v", unit: "m/s" },
      { key: "u", tex: "u", unit: "m/s" },
      { key: "M0", tex: "M_0", unit: "kg" },
      { key: "M", tex: "M", unit: "kg" },
    ],
    forms: [
      { solvesFor: "u", tex: "u = \\frac{\\Delta v}{\\ln(M_0/M)}" },
      { solvesFor: "M0", tex: "M_0 = M\\,e^{\\Delta v/u}" },
      { solvesFor: "M", tex: "M = M_0\\,e^{-\\Delta v/u}" },
    ],
    relatedEquations: ["variable-mass-motion", "momentum-conservation", "linear-momentum"],
    terms: ["rocket-equation", "momentum"],
  },
];
