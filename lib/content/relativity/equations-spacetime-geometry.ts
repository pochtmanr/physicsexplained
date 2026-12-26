// Relativity · Spacetime Geometry — equation index entries (structure only).
// Wording lives in messages/<locale>/equations/<slug>.json. Every formula is stated in the
// topic's own article; standards: docs/relativity/charter.md.
import type { Equation } from "../types";

export const equations: readonly Equation[] = [
  {
    slug: "world-line-slope",
    latex: "\\text{slope} = \\frac{dx}{c\\,dt} = \\beta",
    relatedTopicSlugs: ["spacetime-diagrams"],
    kind: "definition",
    symbols: [
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "v", tex: "v", unit: "m/s" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [
      { solvesFor: "v", tex: "v = \\beta\\,c" },
    ],
    relatedEquations: ["light-cone-lines", "lorentz-factor"],
    terms: ["world-line", "spacetime", "light-cone"],
  },
  {
    slug: "light-cone-lines",
    latex: "ct = \\pm x",
    relatedTopicSlugs: ["spacetime-diagrams", "light-cones-and-causality"],
    kind: "law",
    symbols: [
      { key: "t", tex: "t", unit: "s" },
      { key: "x", tex: "x", unit: "m" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [],
    relatedEquations: ["world-line-slope", "interval-classification", "invariant-interval"],
    terms: ["light-cone", "world-line", "null-interval"],
  },
  {
    slug: "invariant-interval",
    latex: "s^2 = c^2\\Delta t^2 - \\Delta x^2 - \\Delta y^2 - \\Delta z^2",
    relatedTopicSlugs: ["the-invariant-interval", "the-lorentz-transformation", "light-cones-and-causality"],
    kind: "definition",
    symbols: [
      { key: "s2", tex: "s^2", unit: "m²" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
      { key: "dt", tex: "\\Delta t", unit: "s" },
      { key: "dx", tex: "\\Delta x", unit: "m" },
      { key: "dy", tex: "\\Delta y", unit: "m" },
      { key: "dz", tex: "\\Delta z", unit: "m" },
    ],
    forms: [
      { solvesFor: "dt", tex: "\\Delta t = \\frac{\\sqrt{s^2 + \\Delta x^2 + \\Delta y^2 + \\Delta z^2}}{c}" },
    ],
    relatedEquations: ["interval-between-events", "interval-classification", "proper-time-from-interval", "lorentz-transformation", "minkowski-metric"],
    terms: ["invariant-interval", "spacetime", "timelike", "spacelike"],
  },
  {
    slug: "interval-classification",
    latex: "s^2 > 0 \\;\\Rightarrow\\; \\text{timelike}\\qquad s^2 = 0 \\;\\Rightarrow\\; \\text{null}\\qquad s^2 < 0 \\;\\Rightarrow\\; \\text{spacelike}",
    relatedTopicSlugs: ["the-invariant-interval", "light-cones-and-causality"],
    kind: "definition",
    symbols: [
      { key: "s2", tex: "s^2", unit: "m²" },
    ],
    forms: [],
    relatedEquations: ["invariant-interval", "light-cone-lines", "frame-of-simultaneity", "proper-time-from-interval"],
    terms: ["timelike", "spacelike", "null-interval", "light-cone"],
  },
  {
    slug: "proper-time-from-interval",
    latex: "\\Delta\\tau = \\frac{\\sqrt{s^2}}{c}",
    relatedTopicSlugs: ["the-invariant-interval", "four-vectors-and-proper-time"],
    kind: "derived",
    symbols: [
      { key: "dtau", tex: "\\Delta\\tau", unit: "s" },
      { key: "s2", tex: "s^2", unit: "m²" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [
      { solvesFor: "s2", tex: "s^2 = (c\\,\\Delta\\tau)^2" },
    ],
    relatedEquations: ["invariant-interval", "time-dilation", "proper-time-along-world-line"],
    terms: ["proper-time", "invariant-interval", "timelike", "world-line"],
  },
  {
    slug: "lorentz-boost-rapidity",
    latex: "ct' = ct\\cosh\\phi - x\\sinh\\phi, \\qquad x' = -ct\\sinh\\phi + x\\cosh\\phi, \\qquad \\tanh\\phi = \\beta",
    relatedTopicSlugs: ["the-invariant-interval"],
    kind: "derived",
    symbols: [
      { key: "ct_prime", tex: "ct'", unit: "m" },
      { key: "x_prime", tex: "x'", unit: "m" },
      { key: "ct", tex: "ct", unit: "m" },
      { key: "x", tex: "x", unit: "m" },
      { key: "phi", tex: "\\phi", unit: "1" },
      { key: "beta", tex: "\\beta", unit: "1" },
    ],
    forms: [
      { solvesFor: "phi", tex: "\\phi = \\operatorname{artanh}\\beta" },
    ],
    relatedEquations: ["lorentz-transformation", "lorentz-boost-matrix", "invariant-interval"],
    terms: ["lorentz-transformation", "invariant-interval", "spacetime"],
  },
  {
    slug: "four-velocity",
    latex: "u^\\mu = \\frac{dx^\\mu}{d\\tau} = \\gamma\\,(c,\\, v_x,\\, v_y,\\, v_z)",
    relatedTopicSlugs: ["four-vectors-and-proper-time", "four-momentum"],
    kind: "definition",
    symbols: [
      { key: "u", tex: "u^\\mu", unit: "m/s" },
      { key: "x", tex: "x^\\mu", unit: "m" },
      { key: "tau", tex: "\\tau", unit: "s" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
      { key: "v", tex: "v_x,\\, v_y,\\, v_z", unit: "m/s" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [],
    relatedEquations: ["four-velocity-norm", "four-momentum", "time-dilation", "lorentz-boost-matrix"],
    terms: ["four-velocity", "four-vector", "proper-time", "world-line"],
  },
  {
    slug: "four-velocity-norm",
    latex: "u^\\mu u_\\mu = c^2",
    relatedTopicSlugs: ["four-vectors-and-proper-time"],
    kind: "derived",
    symbols: [
      { key: "u", tex: "u^\\mu", unit: "m/s" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [],
    relatedEquations: ["four-velocity", "energy-momentum-relation", "invariant-interval"],
    terms: ["four-velocity", "four-vector", "invariant-interval"],
  },
  {
    slug: "proper-time-along-world-line",
    latex: "\\tau = \\int \\sqrt{1 - \\beta^2}\\, dt = \\frac{T_{\\text{home}}}{\\gamma}",
    relatedTopicSlugs: ["the-twin-paradox", "four-vectors-and-proper-time"],
    kind: "derived",
    symbols: [
      { key: "tau", tex: "\\tau", unit: "s" },
      { key: "beta", tex: "\\beta", unit: "1" },
      { key: "t", tex: "t", unit: "s" },
      { key: "T_home", tex: "T_{\\text{home}}", unit: "s" },
      { key: "gamma", tex: "\\gamma", unit: "1" },
    ],
    forms: [],
    relatedEquations: ["time-dilation", "proper-time-from-interval", "lorentz-factor"],
    terms: ["proper-time", "world-line", "time-dilation"],
  },
];
