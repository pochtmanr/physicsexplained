// Thermodynamics · the-ideal-gas-law — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B, N_A, R } from "./constants";

const TOPIC = "the-ideal-gas-law";

export const equations: readonly Equation[] = [
  {
    slug: "boyles-law",
    latex: "P V = \\text{constant} \\quad (T \\text{ fixed}) \\quad\\Longrightarrow\\quad P_1 V_1 = P_2 V_2",
    relatedTopicSlugs: [TOPIC, "work-and-pv-diagrams", "isothermal-and-adiabatic-processes"],
    kind: "law",
    symbols: [
      { key: "P1", tex: "P_1", unit: "Pa" },
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "P2", tex: "P_2", unit: "Pa" },
      { key: "V2", tex: "V_2", unit: "m³" },
    ],
    forms: [
      { solvesFor: "P2", tex: "P_2 = \\frac{P_1 V_1}{V_2}" },
      { solvesFor: "V2", tex: "V_2 = \\frac{P_1 V_1}{P_2}" },
    ],
    relatedEquations: ["charles-law", "ideal-gas-law", "adiabatic-pressure-volume", "isothermal-work-ideal-gas"],
    terms: ["boyles-law", "isothermal-process", "pressure", "ideal-gas-law"],
  },
  {
    slug: "charles-law",
    latex: "\\frac{V}{T} = \\text{constant} \\quad (P \\text{ fixed}) \\quad\\Longrightarrow\\quad \\frac{V_1}{T_1} = \\frac{V_2}{T_2}",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "V1", tex: "V_1", unit: "m³" },
      { key: "T1", tex: "T_1", unit: "K" },
      { key: "V2", tex: "V_2", unit: "m³" },
      { key: "T2", tex: "T_2", unit: "K" },
    ],
    forms: [
      { solvesFor: "V2", tex: "V_2 = V_1\\,\\frac{T_2}{T_1}" },
      { solvesFor: "T2", tex: "T_2 = T_1\\,\\frac{V_2}{V_1}" },
    ],
    relatedEquations: ["boyles-law", "ideal-gas-law", "celsius-to-kelvin"],
    terms: ["charles-law", "isobaric-process", "absolute-zero", "kelvin-scale"],
  },
  {
    slug: "ideal-gas-law",
    latex: "PV = nRT",
    relatedTopicSlugs: [TOPIC, "pressure-from-molecular-collisions", "work-and-pv-diagrams"],
    kind: "law",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "n", tex: "n", unit: "mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{nRT}{V}" },
      { solvesFor: "V", tex: "V = \\frac{nRT}{P}" },
      { solvesFor: "n", tex: "n = \\frac{PV}{RT}" },
      { solvesFor: "T", tex: "T = \\frac{PV}{nR}" },
    ],
    relatedEquations: ["ideal-gas-law-molecular", "boyles-law", "charles-law", "compressibility-factor", "van-der-waals-equation"],
    terms: ["ideal-gas-law", "gas-constant", "boyles-law", "charles-law", "pressure"],
  },
  {
    slug: "ideal-gas-law-molecular",
    latex: "PV = N k_B T",
    relatedTopicSlugs: [TOPIC, "pressure-from-molecular-collisions", "boltzmanns-entropy-formula"],
    kind: "law",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "N", tex: "N", unit: "1" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{N k_B T}{V}" },
      { solvesFor: "V", tex: "V = \\frac{N k_B T}{P}" },
      { solvesFor: "N", tex: "N = \\frac{PV}{k_B T}" },
      { solvesFor: "T", tex: "T = \\frac{PV}{N k_B}" },
    ],
    relatedEquations: ["ideal-gas-law", "boltzmann-constant-from-gas-constant", "kinetic-theory-pressure", "mean-kinetic-energy-temperature"],
    terms: ["ideal-gas-law", "boltzmann-constant", "kinetic-theory"],
  },
  {
    slug: "boltzmann-constant-from-gas-constant",
    latex: "k_B = \\frac{R}{N_A}",
    relatedTopicSlugs: [TOPIC, "brownian-motion"],
    kind: "definition",
    symbols: [K_B, R, N_A],
    forms: [
      { solvesFor: "R", tex: "R = N_A\\,k_B" },
      { solvesFor: "N_A", tex: "N_A = \\frac{R}{k_B}" },
    ],
    relatedEquations: ["ideal-gas-law", "ideal-gas-law-molecular", "stokes-einstein-relation"],
    terms: ["boltzmann-constant", "gas-constant", "avogadro-number"],
  },
  {
    slug: "compressibility-factor",
    latex: "Z = \\frac{PV}{nRT}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "Z", tex: "Z", unit: "1" },
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "n", tex: "n", unit: "mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{Z\\,nRT}{V}" },
      { solvesFor: "V", tex: "V = \\frac{Z\\,nRT}{P}" },
    ],
    relatedEquations: ["ideal-gas-law", "van-der-waals-equation"],
    terms: ["compressibility-factor", "ideal-gas-law"],
  },
  {
    slug: "van-der-waals-equation",
    latex: "\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb) = nRT",
    relatedTopicSlugs: [TOPIC, "critical-phenomena-and-universality", "the-approach-to-absolute-zero"],
    kind: "approximation",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "a", tex: "a", unit: "Pa·m⁶/mol²" },
      { key: "n", tex: "n", unit: "mol" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "b", tex: "b", unit: "m³/mol" },
      R,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{nRT}{V - nb} - \\frac{a n^2}{V^2}" },
      { solvesFor: "T", tex: "T = \\frac{1}{nR}\\left(P + \\frac{a n^2}{V^2}\\right)(V - nb)" },
    ],
    relatedEquations: ["ideal-gas-law", "compressibility-factor", "joule-thomson-coefficient", "joule-thomson-inversion-temperature"],
    terms: ["compressibility-factor", "ideal-gas-law", "critical-point", "mean-field-theory"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
