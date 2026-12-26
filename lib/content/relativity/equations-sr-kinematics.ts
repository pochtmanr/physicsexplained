// Relativity · Special Relativity: Time and Length — equation index entries (structure only).
// Wording lives in messages/<locale>/equations/<slug>.json. Every formula is stated in the
// topic's own article; standards: docs/relativity/charter.md.
import type { Equation } from "../types";

export const equations: readonly Equation[] = [
  {
    slug: "light-clock-period",
    latex: "T_0 = \\frac{2h}{c}",
    relatedTopicSlugs: ["time-dilation"],
    kind: "derived",
    symbols: [
      { key: "T_0", tex: "T_0", unit: "s" },
      { key: "h", tex: "h", unit: "m" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [
      { solvesFor: "h", tex: "h = \\frac{c\\,T_0}{2}" },
    ],
    relatedEquations: ["light-clock-triangle", "time-dilation", "lorentz-factor"],
    terms: ["light-clock", "proper-time", "time-dilation"],
  },
  {
    slug: "length-contraction",
    latex: "L = \\frac{L_0}{\\gamma}",
    relatedTopicSlugs: ["length-contraction", "the-barn-pole-paradox", "bells-spaceship-paradox"],
    kind: "derived",
    symbols: [
      { key: "L", tex: "L", unit: "m" },
      { key: "L_0", tex: "L_0", unit: "m" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [
      { solvesFor: "L_0", tex: "L_0 = \\gamma\\,L" },
      { solvesFor: "gamma", tex: "\\gamma = \\frac{L_0}{L}" },
    ],
    relatedEquations: ["lorentz-factor", "time-dilation", "fitzgerald-lorentz-contraction", "lorentz-transformation"],
    terms: ["length-contraction", "lorentz-transformation", "simultaneity-relative"],
  },
  {
    slug: "lorentz-transformation",
    latex: "t' = \\gamma\\left(t - \\frac{v\\,x}{c^2}\\right), \\quad x' = \\gamma\\,(x - v\\,t), \\quad y' = y, \\quad z' = z",
    relatedTopicSlugs: ["the-lorentz-transformation", "relative-simultaneity", "the-invariant-interval"],
    kind: "law",
    symbols: [
      { key: "t_prime", tex: "t'", unit: "s" },
      { key: "x_prime", tex: "x'", unit: "m" },
      { key: "t", tex: "t", unit: "s" },
      { key: "x", tex: "x", unit: "m" },
      { key: "y", tex: "y", unit: "m" },
      { key: "v", tex: "v", unit: "m/s" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [
      { solvesFor: "t", tex: "t = \\gamma\\left(t' + \\frac{v\\,x'}{c^2}\\right)" },
      { solvesFor: "x", tex: "x = \\gamma\\,(x' + v\\,t')" },
    ],
    relatedEquations: ["inverse-lorentz-transformation", "lorentz-factor", "lorentz-boost-matrix", "galilean-transformation", "time-interval-between-frames", "invariant-interval"],
    terms: ["lorentz-transformation", "inertial-frame", "two-postulates", "simultaneity-relative"],
  },
  {
    slug: "inverse-lorentz-transformation",
    latex: "t = \\gamma\\left(t' + \\frac{v\\,x'}{c^2}\\right), \\qquad x = \\gamma\\,(x' + v\\,t')",
    relatedTopicSlugs: ["the-lorentz-transformation"],
    kind: "derived",
    symbols: [
      { key: "t", tex: "t", unit: "s" },
      { key: "x", tex: "x", unit: "m" },
      { key: "t_prime", tex: "t'", unit: "s" },
      { key: "x_prime", tex: "x'", unit: "m" },
      { key: "v", tex: "v", unit: "m/s" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [],
    relatedEquations: ["lorentz-transformation", "lorentz-factor"],
    terms: ["lorentz-transformation", "inertial-frame"],
  },
  {
    slug: "lorentz-boost-matrix",
    latex: "\\Lambda^{\\mu}{}_{\\nu} = \\begin{pmatrix} \\gamma & -\\gamma\\beta & 0 & 0 \\\\ -\\gamma\\beta & \\gamma & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}",
    relatedTopicSlugs: ["the-lorentz-transformation", "four-momentum"],
    kind: "definition",
    symbols: [
      { key: "Lambda", tex: "\\Lambda^{\\mu}{}_{\\nu}", unit: "1" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["lorentz-transformation", "four-momentum-boost", "lorentz-factor"],
    terms: ["lorentz-transformation", "four-vector", "spacetime"],
  },
  {
    slug: "relativistic-velocity-addition",
    latex: "u = \\frac{u' + v}{1 + u'v/c^2}",
    relatedTopicSlugs: ["velocity-addition"],
    kind: "derived",
    symbols: [
      { key: "u", tex: "u", unit: "m/s" },
      { key: "u_prime", tex: "u'", unit: "m/s" },
      { key: "v", tex: "v", unit: "m/s" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [
      { solvesFor: "u_prime", tex: "u' = \\frac{u - v}{1 - u\\,v/c^2}" },
      { solvesFor: "v", tex: "v = \\frac{u - u'}{1 - u\\,u'/c^2}" },
    ],
    relatedEquations: ["galilean-velocity-addition", "lorentz-transformation", "fresnel-drag", "lorentz-factor"],
    terms: ["velocity-addition-relativistic", "lorentz-transformation", "speed-of-light"],
  },
  {
    slug: "longitudinal-doppler-shift",
    latex: "f_{\\text{obs}} = f_{\\text{emit}}\\,\\sqrt{\\frac{1-\\beta}{1+\\beta}}",
    relatedTopicSlugs: ["relativistic-doppler"],
    kind: "derived",
    symbols: [
      { key: "f_obs", tex: "f_{\\text{obs}}", unit: "Hz" },
      { key: "f_emit", tex: "f_{\\text{emit}}", unit: "Hz" },
      { key: "beta", tex: "\\beta", unit: "1" },
    ],
    forms: [
      { solvesFor: "f_emit", tex: "f_{\\text{emit}} = f_{\\text{obs}}\\,\\sqrt{\\frac{1+\\beta}{1-\\beta}}" },
      { solvesFor: "beta", tex: "\\beta = \\frac{f_{\\text{emit}}^2 - f_{\\text{obs}}^2}{f_{\\text{emit}}^2 + f_{\\text{obs}}^2}" },
    ],
    relatedEquations: ["transverse-doppler-shift", "time-dilation", "lorentz-factor", "cosmological-redshift"],
    terms: ["relativistic-doppler", "redshift", "blueshift", "doppler-effect"],
  },
  {
    slug: "transverse-doppler-shift",
    latex: "f_{\\text{obs}}^{\\perp} = \\frac{f_{\\text{emit}}}{\\gamma}",
    relatedTopicSlugs: ["relativistic-doppler", "precision-tests-of-sr"],
    kind: "derived",
    symbols: [
      { key: "f_obs", tex: "f_{\\text{obs}}^{\\perp}", unit: "Hz" },
      { key: "f_emit", tex: "f_{\\text{emit}}", unit: "Hz" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [
      { solvesFor: "f_emit", tex: "f_{\\text{emit}} = \\gamma\\,f_{\\text{obs}}^{\\perp}" },
      { solvesFor: "gamma", tex: "\\gamma = \\frac{f_{\\text{emit}}}{f_{\\text{obs}}^{\\perp}}" },
    ],
    relatedEquations: ["longitudinal-doppler-shift", "time-dilation", "lorentz-factor"],
    terms: ["transverse-doppler", "time-dilation", "relativistic-doppler"],
  },
];
