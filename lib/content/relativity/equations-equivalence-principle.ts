// Relativity · The Equivalence Principle — equation index entries (structure only).
// Wording lives in messages/<locale>/equations/<slug>.json. Every formula is stated in the
// topic's own article; standards: docs/relativity/charter.md.
import type { Equation } from "../types";

export const equations: readonly Equation[] = [
  {
    slug: "eotvos-parameter",
    latex: "\\eta = \\frac{m_g - m_i}{m_i}",
    relatedTopicSlugs: ["inertial-vs-gravitational-mass"],
    kind: "definition",
    symbols: [
      { key: "eta", tex: "\\eta", unit: "1" },
      { key: "m_g", tex: "m_g", unit: "kg" },
      { key: "m_i", tex: "m_i", unit: "kg" },
    ],
    forms: [
      { solvesFor: "m_g", tex: "m_g = m_i\\,(1 + \\eta)" },
      { solvesFor: "m_i", tex: "m_i = \\frac{m_g}{1 + \\eta}" },
    ],
    relatedEquations: ["newtons-second-law", "weight-equation", "apparent-gravity-in-accelerating-lab"],
    terms: ["eotvos-parameter", "weak-equivalence-principle", "equivalence-principle", "mass"],
  },
  {
    slug: "apparent-gravity-in-accelerating-lab",
    latex: "g_{\\text{apparent}} = g_{\\text{field}} - a_{\\text{lab}}",
    relatedTopicSlugs: ["einsteins-elevator"],
    kind: "derived",
    symbols: [
      { key: "g_apparent", tex: "g_{\\text{apparent}}", unit: "m/s²" },
      { key: "g_field", tex: "g_{\\text{field}}", unit: "m/s²" },
      { key: "a_lab", tex: "a_{\\text{lab}}", unit: "m/s²" },
    ],
    forms: [
      { solvesFor: "g_field", tex: "g_{\\text{field}} = g_{\\text{apparent}} + a_{\\text{lab}}" },
      { solvesFor: "a_lab", tex: "a_{\\text{lab}} = g_{\\text{field}} - g_{\\text{apparent}}" },
    ],
    relatedEquations: ["apparent-weight", "fictitious-force-linear", "tidal-acceleration-gradient", "eotvos-parameter"],
    terms: ["equivalence-principle", "einstein-equivalence-principle", "free-fall", "fictitious-force"],
  },
  {
    slug: "tidal-acceleration-gradient",
    latex: "\\frac{\\Delta a}{\\Delta r} = -\\frac{2GM}{r^3}",
    relatedTopicSlugs: ["einsteins-elevator", "gravity-as-geometry"],
    kind: "approximation",
    symbols: [
      { key: "da", tex: "\\Delta a", unit: "m/s²" },
      { key: "dr", tex: "\\Delta r", unit: "m" },
      { key: "G", tex: "G", unit: "m³/(kg·s²)", value: "6.67430 \\times 10^{-11}" },
      { key: "M", tex: "M", unit: "kg" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "M", tex: "M = -\\frac{r^3\\,\\Delta a}{2G\\,\\Delta r}" },
      { solvesFor: "dr", tex: "\\Delta r = -\\frac{r^3\\,\\Delta a}{2GM}" },
      { solvesFor: "r", tex: "r = \\left(-\\frac{2GM\\,\\Delta r}{\\Delta a}\\right)^{1/3}" },
    ],
    relatedEquations: ["apparent-gravity-in-accelerating-lab", "geodesic-equation"],
    terms: ["tidal-force", "equivalence-principle", "free-fall", "gravitational-field"],
  },
  {
    slug: "gravitational-redshift-uniform-field",
    latex: "\\frac{\\Delta\\nu}{\\nu} = \\frac{g\\,h}{c^2}",
    relatedTopicSlugs: ["gravitational-redshift", "gps-as-relativity"],
    kind: "approximation",
    symbols: [
      { key: "dnu", tex: "\\Delta\\nu", unit: "Hz" },
      { key: "nu", tex: "\\nu", unit: "Hz" },
      { key: "g", tex: "g", unit: "m/s²" },
      { key: "h", tex: "h", unit: "m" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
    ],
    forms: [
      { solvesFor: "h", tex: "h = \\frac{c^2\\,\\Delta\\nu}{g\\,\\nu}" },
      { solvesFor: "g", tex: "g = \\frac{c^2\\,\\Delta\\nu}{h\\,\\nu}" },
      { solvesFor: "nu", tex: "\\nu = \\frac{c^2\\,\\Delta\\nu}{g\\,h}" },
    ],
    relatedEquations: ["orbiting-clock-gravitational-shift", "schwarzschild-time-dilation", "longitudinal-doppler-shift", "weak-field-time-metric"],
    terms: ["gravitational-redshift", "einstein-equivalence-principle", "mossbauer-effect", "redshift"],
  },
  {
    slug: "weak-field-time-metric",
    latex: "g_{tt}(r) \\approx -\\left(1 + \\frac{2\\Phi(r)}{c^2}\\right), \\qquad \\Phi(r) = -\\frac{GM}{r}",
    relatedTopicSlugs: ["gravity-as-geometry", "the-newtonian-limit"],
    kind: "approximation",
    symbols: [
      { key: "g_tt", tex: "g_{tt}", unit: "1" },
      { key: "Phi", tex: "\\Phi", unit: "J/kg" },
      { key: "c", tex: "c", unit: "m/s", value: "299\\,792\\,458" },
      { key: "G", tex: "G", unit: "m³/(kg·s²)", value: "6.67430 \\times 10^{-11}" },
      { key: "M", tex: "M", unit: "kg" },
      { key: "r", tex: "r", unit: "m" },
    ],
    forms: [
      { solvesFor: "Phi", tex: "\\Phi \\approx -\\frac{c^2}{2}\\,\\bigl(1 + g_{tt}\\bigr)" },
    ],
    relatedEquations: ["newtonian-limit-metric-perturbation", "gravitational-redshift-uniform-field", "schwarzschild-metric", "orbiting-clock-gravitational-shift"],
    terms: ["newtonian-limit", "metric-tensor", "gravitational-redshift", "equivalence-principle"],
  },
];
