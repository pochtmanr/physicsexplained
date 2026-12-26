// Electromagnetism · EM waves in vacuum: equations of the index. Structure only;
// wording lives in messages/en/equations/<slug>.json. Every formula is stated in the
// topic article named in relatedTopicSlugs. Standards: docs/electromagnetism/charter.md.
import type { Equation } from "../types";

export const equations: readonly Equation[] = [
  {
    slug: "double-curl-identity",
    latex: "\\nabla \\times (\\nabla \\times \\mathbf F) = \\nabla(\\nabla \\cdot \\mathbf F) - \\nabla^2 \\mathbf F",
    relatedTopicSlugs: ["deriving-the-em-wave-equation"],
    kind: "law",
    symbols: [
      { key: "F", tex: "\\mathbf F", unit: "any" },
    ],
    forms: [],
    relatedEquations: ["em-wave-equation-vacuum","faradays-law-differential"],
    terms: ["curl","divergence","gradient"],
  },
  {
    slug: "em-wave-equation-vacuum",
    latex: "\\nabla^2 \\mathbf E = \\mu_0\\,\\varepsilon_0\\,\\frac{\\partial^2 \\mathbf E}{\\partial t^2}",
    relatedTopicSlugs: ["deriving-the-em-wave-equation","the-electromagnetic-spectrum"],
    kind: "derived",
    symbols: [
      { key: "E", tex: "\\mathbf E", unit: "V/m" },
      { key: "mu_0", tex: "\\mu_0", unit: "N/A²", value: "1.25663706127 \\times 10^{-6}" },
      { key: "epsilon_0", tex: "\\varepsilon_0", unit: "F/m", value: "8.8541878188 \\times 10^{-12}" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [],
    relatedEquations: ["em-wave-equation-1d","speed-of-light-from-constants","double-curl-identity","faradays-law-differential","ampere-maxwell-law-differential","plane-wave-solution"],
    terms: ["em-wave-equation-term","wave-equation","speed-of-light","maxwell-equations-term"],
  },
  {
    slug: "plane-wave-solution",
    latex: "\\mathbf E(\\mathbf r, t) = \\mathbf E_0\\cos(\\mathbf k \\cdot \\mathbf r - \\omega t)",
    relatedTopicSlugs: ["plane-waves-and-polarization","deriving-the-em-wave-equation"],
    kind: "derived",
    symbols: [
      { key: "E", tex: "\\mathbf E", unit: "V/m" },
      { key: "E_0", tex: "\\mathbf E_0", unit: "V/m" },
      { key: "k", tex: "\\mathbf k", unit: "rad/m" },
      { key: "r", tex: "\\mathbf r", unit: "m" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "t", tex: "t", unit: "s" },
    ],
    forms: [],
    relatedEquations: ["em-wave-equation-vacuum","plane-wave-field-ratio","polarized-plane-wave","wave-speed-frequency-wavelength"],
    terms: ["plane-wave-term","transverse-wave-em","wavenumber","wavelength-em"],
  },
  {
    slug: "polarized-plane-wave",
    latex: "\\mathbf E(x, t) = E_y\\,\\hat{\\mathbf y}\\cos(kx - \\omega t) + E_z\\,\\hat{\\mathbf z}\\cos(kx - \\omega t + \\delta)",
    relatedTopicSlugs: ["plane-waves-and-polarization"],
    kind: "derived",
    symbols: [
      { key: "E", tex: "\\mathbf E", unit: "V/m" },
      { key: "E_y", tex: "E_y", unit: "V/m" },
      { key: "E_z", tex: "E_z", unit: "V/m" },
      { key: "k", tex: "k", unit: "rad/m" },
      { key: "x", tex: "x", unit: "m" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "t", tex: "t", unit: "s" },
      { key: "delta", tex: "\\delta", unit: "rad" },
    ],
    forms: [],
    relatedEquations: ["plane-wave-solution","malus-law","wave-plate-retardation"],
    terms: ["linear-polarization","circular-polarization","elliptical-polarization","light-polarization"],
  },
  {
    slug: "malus-law",
    latex: "I(\\theta) = I_0\\cos^2\\theta",
    relatedTopicSlugs: ["polarization-phenomena","plane-waves-and-polarization"],
    kind: "law",
    symbols: [
      { key: "I", tex: "I", unit: "W/m²" },
      { key: "I_0", tex: "I_0", unit: "W/m²" },
      { key: "theta", tex: "\\theta", unit: "rad" },
    ],
    forms: [
      { solvesFor: "I_0", tex: "I_0 = \\frac{I}{\\cos^2\\theta}" },
      { solvesFor: "theta", tex: "\\theta = \\arccos\\sqrt{\\frac{I}{I_0}}" },
    ],
    relatedEquations: ["polarized-plane-wave","brewster-angle"],
    terms: ["malus-law","polarization-axis","linear-polarization","light-polarization"],
  },
];
