// Relativity · Special Relativity: Applications and Paradoxes — equation index entries (structure only).
// Wording lives in messages/<locale>/equations/<slug>.json. Every formula is stated in the
// topic's own article; standards: docs/relativity/charter.md.
import type { Equation } from "../types";

export const equations: readonly Equation[] = [
  {
    slug: "bell-string-proper-separation",
    latex: "D_{\\text{proper}} = \\gamma\\,D_0",
    relatedTopicSlugs: ["bells-spaceship-paradox"],
    kind: "derived",
    symbols: [
      { key: "D_proper", tex: "D_{\\text{proper}}", unit: "m" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "D_0", tex: "D_0", unit: "m" },
    ],
    forms: [
      { solvesFor: "D_0", tex: "D_0 = \\frac{D_{\\text{proper}}}{\\gamma}" },
      { solvesFor: "gamma", tex: "\\gamma = \\frac{D_{\\text{proper}}}{D_0}" },
    ],
    relatedEquations: ["length-contraction", "lorentz-factor", "rindler-acceleration-ratio"],
    terms: ["bell-spaceship-paradox", "length-contraction", "born-rigidity"],
  },
  {
    slug: "rindler-acceleration-ratio",
    latex: "\\frac{a_{\\text{rear}}}{a_{\\text{front}}} = \\frac{x_{\\text{front},0}}{x_{\\text{rear},0}} = \\frac{x_{\\text{rear},0} + D_0}{x_{\\text{rear},0}}",
    relatedTopicSlugs: ["bells-spaceship-paradox"],
    kind: "derived",
    symbols: [
      { key: "a_rear", tex: "a_{\\text{rear}}", unit: "m/s²" },
      { key: "a_front", tex: "a_{\\text{front}}", unit: "m/s²" },
      { key: "x_rear", tex: "x_{\\text{rear},0}", unit: "m" },
      { key: "D_0", tex: "D_0", unit: "m" },
    ],
    forms: [
      { solvesFor: "a_front", tex: "a_{\\text{front}} = a_{\\text{rear}}\\,\\frac{x_{\\text{rear},0}}{x_{\\text{rear},0} + D_0}" },
      { solvesFor: "D_0", tex: "D_0 = x_{\\text{rear},0}\\left(\\frac{a_{\\text{rear}}}{a_{\\text{front}}} - 1\\right)" },
      { solvesFor: "x_rear", tex: "x_{\\text{rear},0} = \\frac{D_0}{a_{\\text{rear}}/a_{\\text{front}} - 1}" },
    ],
    relatedEquations: ["bell-string-proper-separation", "length-contraction"],
    terms: ["born-rigidity", "bell-spaceship-paradox", "four-acceleration", "world-line"],
  },
  {
    slug: "orbiting-clock-velocity-shift",
    latex: "\\frac{\\Delta\\tau_{\\text{SR}}}{\\Delta t} = \\sqrt{1 - \\beta^2} - 1 \\approx -\\frac{\\beta^2}{2}",
    relatedTopicSlugs: ["gps-as-relativity"],
    kind: "derived",
    symbols: [
      { key: "rate", tex: "\\Delta\\tau_{\\text{SR}}/\\Delta t", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
    ],
    forms: [
      { solvesFor: "beta", tex: "\\beta = \\sqrt{1 - \\left(1 + \\frac{\\Delta\\tau_{\\text{SR}}}{\\Delta t}\\right)^2}" },
    ],
    relatedEquations: ["time-dilation", "lorentz-factor-low-speed", "orbiting-clock-gravitational-shift", "circular-orbit-speed"],
    terms: ["gps-correction", "time-dilation", "proper-time"],
  },
  {
    slug: "orbiting-clock-gravitational-shift",
    latex: "\\frac{\\Delta\\tau_{\\text{GR}}}{\\Delta t} \\approx \\frac{\\Phi_{\\text{orbit}} - \\Phi_{\\text{surface}}}{c^2} = \\frac{GM_\\oplus}{c^2}\\left(\\frac{1}{R_\\oplus} - \\frac{1}{r}\\right)",
    relatedTopicSlugs: ["gps-as-relativity", "gravitational-redshift"],
    kind: "approximation",
    symbols: [
      { key: "rate", tex: "\\Delta\\tau_{\\text{GR}}/\\Delta t", unit: "1" },
      { key: "G", tex: "G", unit: "m³/(kg·s²)", value: "6.67430 \\times 10^{-11}" },
      { key: "M", tex: "M_\\oplus", unit: "kg" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
      { key: "R", tex: "R_\\oplus", unit: "m" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "r", tex: "r = \\left(\\frac{1}{R_\\oplus} - \\frac{c^2}{GM_\\oplus}\\,\\frac{\\Delta\\tau_{\\text{GR}}}{\\Delta t}\\right)^{-1}" },
      { solvesFor: "M", tex: "M_\\oplus = \\frac{c^2\\,\\Delta\\tau_{\\text{GR}}/\\Delta t}{G\\,(1/R_\\oplus - 1/r)}" },
    ],
    relatedEquations: ["orbiting-clock-velocity-shift", "gravitational-redshift-uniform-field", "schwarzschild-time-dilation"],
    terms: ["gps-correction", "gravitational-redshift", "equivalence-principle"],
  },
];
