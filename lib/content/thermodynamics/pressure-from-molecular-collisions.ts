// Thermodynamics · pressure-from-molecular-collisions — structure only: equations.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";
import { K_B } from "./constants";

const TOPIC = "pressure-from-molecular-collisions";

export const equations: readonly Equation[] = [
  {
    slug: "wall-collision-momentum-transfer",
    latex: "\\Delta p = 2 m v_x",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "Dp", tex: "\\Delta p", unit: "kg·m/s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v_x", tex: "v_x", unit: "m/s" },
    ],
    forms: [
      { solvesFor: "v_x", tex: "v_x = \\frac{\\Delta p}{2m}" },
      { solvesFor: "m", tex: "m = \\frac{\\Delta p}{2 v_x}" },
    ],
    relatedEquations: ["kinetic-theory-pressure", "linear-momentum"],
    terms: ["kinetic-theory", "momentum", "elastic-collision", "pressure"],
  },
  {
    slug: "kinetic-theory-pressure",
    latex: "P V = \\tfrac{1}{3} N m \\langle v^2 \\rangle",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "P", tex: "P", unit: "Pa" },
      { key: "V", tex: "V", unit: "m³" },
      { key: "N", tex: "N", unit: "1" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v2", tex: "\\langle v^2 \\rangle", unit: "m²/s²" },
    ],
    forms: [
      { solvesFor: "P", tex: "P = \\frac{N m \\langle v^2 \\rangle}{3V}" },
      { solvesFor: "v2", tex: "\\langle v^2 \\rangle = \\frac{3PV}{Nm}" },
    ],
    relatedEquations: ["ideal-gas-law-molecular", "mean-kinetic-energy-temperature", "rms-speed", "wall-collision-momentum-transfer"],
    terms: ["kinetic-theory", "pressure", "ideal-gas-law"],
  },
  {
    slug: "mean-kinetic-energy-temperature",
    latex: "\\tfrac{1}{2} m \\langle v^2 \\rangle = \\tfrac{3}{2} k_B T",
    relatedTopicSlugs: [TOPIC, "equipartition-and-degrees-of-freedom"],
    kind: "law",
    symbols: [
      { key: "m", tex: "m", unit: "kg" },
      { key: "v2", tex: "\\langle v^2 \\rangle", unit: "m²/s²" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m \\langle v^2 \\rangle}{3 k_B}" },
      { solvesFor: "v2", tex: "\\langle v^2 \\rangle = \\frac{3 k_B T}{m}" },
    ],
    relatedEquations: ["rms-speed", "kinetic-theory-pressure", "equipartition-energy", "kinetic-energy"],
    terms: ["temperature", "kinetic-theory", "kinetic-energy", "boltzmann-constant"],
  },
  {
    slug: "rms-speed",
    latex: "v_{\\text{rms}} = \\sqrt{\\langle v^2 \\rangle} = \\sqrt{\\frac{3 k_B T}{m}}",
    relatedTopicSlugs: [TOPIC, "the-maxwell-boltzmann-distribution"],
    kind: "derived",
    symbols: [
      { key: "v_rms", tex: "v_{\\text{rms}}", unit: "m/s" },
      K_B,
      { key: "T", tex: "T", unit: "K" },
      { key: "m", tex: "m", unit: "kg" },
    ],
    forms: [
      { solvesFor: "T", tex: "T = \\frac{m\\,v_{\\text{rms}}^2}{3 k_B}" },
      { solvesFor: "m", tex: "m = \\frac{3 k_B T}{v_{\\text{rms}}^2}" },
    ],
    relatedEquations: ["mean-kinetic-energy-temperature", "most-probable-speed", "mean-molecular-speed", "maxwell-boltzmann-speed-distribution"],
    terms: ["rms-speed", "kinetic-theory", "temperature"],
  },
];

export const problems: readonly Problem[] = [];

export const guides: Readonly<Record<string, FigureGuide>> = {};
