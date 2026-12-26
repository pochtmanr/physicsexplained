// Electromagnetism · Fields in matter: equations of the index. Structure only;
// wording lives in messages/en/equations/<slug>.json. Every formula is stated in the
// topic article named in relatedTopicSlugs. Standards: docs/electromagnetism/charter.md.
import type { Equation } from "../types";

export const equations: readonly Equation[] = [
  {
    slug: "bound-surface-charge",
    latex: "\\sigma_b = \\mathbf P \\cdot \\hat{\\mathbf n} = P\\cos\\theta",
    relatedTopicSlugs: ["polarization-and-bound-charges","dielectrics-and-the-d-field"],
    kind: "derived",
    symbols: [
      { key: "sigma_b", tex: "\\sigma_b", unit: "C/m²" },
      { key: "P", tex: "P", unit: "C/m²" },
      { key: "theta", tex: "\\theta", unit: "rad" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{\\sigma_b}{\\cos\\theta}" },
      { solvesFor: "theta", tex: "\\theta = \\arccos\\frac{\\sigma_b}{P}" },
    ],
    relatedEquations: ["bound-volume-charge","linear-dielectric-polarization","displacement-field-definition"],
    terms: ["bound-charge","polarization-density","polarization"],
  },
  {
    slug: "bound-volume-charge",
    latex: "\\rho_b = -\\nabla \\cdot \\mathbf P",
    relatedTopicSlugs: ["polarization-and-bound-charges"],
    kind: "derived",
    symbols: [
      { key: "rho_b", tex: "\\rho_b", unit: "C/m³" },
      { key: "P", tex: "\\mathbf P", unit: "C/m²" },
    ],
    forms: [],
    relatedEquations: ["bound-surface-charge","gauss-law-for-d"],
    terms: ["bound-charge","polarization-density","divergence"],
  },
  {
    slug: "linear-dielectric-polarization",
    latex: "\\mathbf P = \\varepsilon_0\\,\\chi_e\\,\\mathbf E",
    relatedTopicSlugs: ["polarization-and-bound-charges","dielectrics-and-the-d-field"],
    kind: "approximation",
    symbols: [
      { key: "P", tex: "P", unit: "C/m²" },
      { key: "epsilon_0", tex: "\\varepsilon_0", unit: "F/m", value: "8.8541878188 \\times 10^{-12}" },
      { key: "chi_e", tex: "\\chi_e", unit: "1" },
      { key: "E", tex: "E", unit: "V/m" },
    ],
    forms: [
      { solvesFor: "chi_e", tex: "\\chi_e = \\frac{P}{\\varepsilon_0 E}" },
      { solvesFor: "E", tex: "E = \\frac{P}{\\varepsilon_0 \\chi_e}" },
    ],
    relatedEquations: ["bound-surface-charge","displacement-field-definition","dielectric-capacitance-gain"],
    terms: ["electric-susceptibility","polarization-density","dielectric-term","permittivity"],
  },
  {
    slug: "displacement-field-definition",
    latex: "\\mathbf D = \\varepsilon_0\\,\\mathbf E + \\mathbf P",
    relatedTopicSlugs: ["dielectrics-and-the-d-field","boundary-conditions-at-interfaces"],
    kind: "definition",
    symbols: [
      { key: "D", tex: "D", unit: "C/m²" },
      { key: "epsilon_0", tex: "\\varepsilon_0", unit: "F/m", value: "8.8541878188 \\times 10^{-12}" },
      { key: "E", tex: "E", unit: "V/m" },
      { key: "P", tex: "P", unit: "C/m²" },
    ],
    forms: [
      { solvesFor: "E", tex: "E = \\frac{D - P}{\\varepsilon_0}" },
      { solvesFor: "P", tex: "P = D - \\varepsilon_0 E" },
    ],
    relatedEquations: ["gauss-law-for-d","linear-dielectric-polarization","normal-d-boundary-condition"],
    terms: ["displacement-field","polarization-density","permittivity","electric-field"],
  },
  {
    slug: "gauss-law-for-d",
    latex: "\\nabla \\cdot \\mathbf D = \\rho_{\\text{free}}",
    relatedTopicSlugs: ["dielectrics-and-the-d-field","boundary-conditions-at-interfaces"],
    kind: "law",
    symbols: [
      { key: "D", tex: "\\mathbf D", unit: "C/m²" },
      { key: "rho_free", tex: "\\rho_{\\text{free}}", unit: "C/m³" },
    ],
    forms: [],
    relatedEquations: ["displacement-field-definition","gauss-law","bound-volume-charge","normal-d-boundary-condition"],
    terms: ["displacement-field","divergence","bound-charge","flux"],
  },
  {
    slug: "dielectric-capacitance-gain",
    latex: "C = \\kappa\\,C_0",
    relatedTopicSlugs: ["dielectrics-and-the-d-field"],
    kind: "derived",
    symbols: [
      { key: "C", tex: "C", unit: "F" },
      { key: "kappa", tex: "\\kappa", unit: "1" },
      { key: "C_0", tex: "C_0", unit: "F" },
    ],
    forms: [
      { solvesFor: "kappa", tex: "\\kappa = \\frac{C}{C_0}" },
      { solvesFor: "C_0", tex: "C_0 = \\frac{C}{\\kappa}" },
    ],
    relatedEquations: ["capacitance-parallel-plate","capacitance-definition","linear-dielectric-polarization"],
    terms: ["dielectric-constant","capacitance-term","dielectric-term","capacitor"],
  },
  {
    slug: "normal-d-boundary-condition",
    latex: "D_{1,n} - D_{2,n} = \\sigma_{\\text{free}}",
    relatedTopicSlugs: ["boundary-conditions-at-interfaces"],
    kind: "derived",
    symbols: [
      { key: "D_1n", tex: "D_{1,n}", unit: "C/m²" },
      { key: "D_2n", tex: "D_{2,n}", unit: "C/m²" },
      { key: "sigma_free", tex: "\\sigma_{\\text{free}}", unit: "C/m²" },
    ],
    forms: [
      { solvesFor: "D_1n", tex: "D_{1,n} = D_{2,n} + \\sigma_{\\text{free}}" },
      { solvesFor: "D_2n", tex: "D_{2,n} = D_{1,n} - \\sigma_{\\text{free}}" },
    ],
    relatedEquations: ["gauss-law-for-d","tangential-e-boundary-condition","field-line-refraction","field-jump-at-charged-surface"],
    terms: ["boundary-conditions-em","displacement-field","gaussian-surface"],
  },
  {
    slug: "tangential-e-boundary-condition",
    latex: "E_{1,t} = E_{2,t}",
    relatedTopicSlugs: ["boundary-conditions-at-interfaces"],
    kind: "derived",
    symbols: [
      { key: "E_1t", tex: "E_{1,t}", unit: "V/m" },
      { key: "E_2t", tex: "E_{2,t}", unit: "V/m" },
    ],
    forms: [
      { solvesFor: "E_2t", tex: "E_{2,t} = E_{1,t}" },
    ],
    relatedEquations: ["normal-d-boundary-condition","field-line-refraction","electric-potential-difference"],
    terms: ["boundary-conditions-em","electric-field","line-integral"],
  },
  {
    slug: "field-line-refraction",
    latex: "\\frac{\\tan\\theta_2}{\\tan\\theta_1} = \\frac{\\kappa_2}{\\kappa_1}",
    relatedTopicSlugs: ["boundary-conditions-at-interfaces"],
    kind: "derived",
    symbols: [
      { key: "theta_2", tex: "\\theta_2", unit: "rad" },
      { key: "theta_1", tex: "\\theta_1", unit: "rad" },
      { key: "kappa_2", tex: "\\kappa_2", unit: "1" },
      { key: "kappa_1", tex: "\\kappa_1", unit: "1" },
    ],
    forms: [
      { solvesFor: "theta_1", tex: "\\theta_1 = \\arctan\\!\\left(\\frac{\\kappa_1}{\\kappa_2}\\tan\\theta_2\\right)" },
      { solvesFor: "kappa_2", tex: "\\kappa_2 = \\kappa_1\\,\\frac{\\tan\\theta_2}{\\tan\\theta_1}" },
      { solvesFor: "kappa_1", tex: "\\kappa_1 = \\kappa_2\\,\\frac{\\tan\\theta_1}{\\tan\\theta_2}" },
    ],
    relatedEquations: ["normal-d-boundary-condition","tangential-e-boundary-condition"],
    terms: ["boundary-conditions-em","dielectric-constant","field-line"],
  },
  {
    slug: "piezoelectric-direct-effect",
    latex: "D = d_{33}\\,\\sigma + \\varepsilon\\,E",
    relatedTopicSlugs: ["piezo-and-ferroelectricity"],
    kind: "law",
    symbols: [
      { key: "D", tex: "D", unit: "C/m²" },
      { key: "d_33", tex: "d_{33}", unit: "C/N" },
      { key: "sigma", tex: "\\sigma", unit: "Pa" },
      { key: "epsilon", tex: "\\varepsilon", unit: "F/m" },
      { key: "E", tex: "E", unit: "V/m" },
    ],
    forms: [
      { solvesFor: "d_33", tex: "d_{33} = \\frac{D - \\varepsilon E}{\\sigma}" },
      { solvesFor: "sigma", tex: "\\sigma = \\frac{D - \\varepsilon E}{d_{33}}" },
      { solvesFor: "epsilon", tex: "\\varepsilon = \\frac{D - d_{33}\\,\\sigma}{E}" },
      { solvesFor: "E", tex: "E = \\frac{D - d_{33}\\,\\sigma}{\\varepsilon}" },
    ],
    relatedEquations: ["piezoelectric-inverse-effect","displacement-field-definition"],
    terms: ["piezoelectricity","displacement-field","permittivity"],
  },
  {
    slug: "piezoelectric-inverse-effect",
    latex: "\\frac{\\delta L}{L} = d_{33}\\,E",
    relatedTopicSlugs: ["piezo-and-ferroelectricity"],
    kind: "law",
    symbols: [
      { key: "strain", tex: "\\delta L / L", unit: "1" },
      { key: "d_33", tex: "d_{33}", unit: "m/V" },
      { key: "E", tex: "E", unit: "V/m" },
    ],
    forms: [
      { solvesFor: "d_33", tex: "d_{33} = \\frac{\\delta L / L}{E}" },
      { solvesFor: "E", tex: "E = \\frac{\\delta L / L}{d_{33}}" },
    ],
    relatedEquations: ["piezoelectric-direct-effect"],
    terms: ["piezoelectricity","electric-field"],
  },
];
