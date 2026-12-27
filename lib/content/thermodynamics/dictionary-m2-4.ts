// Guides of the figures that only dictionary articles of wave 2, term set 4, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // isobaric-process
  IsobaricHeatingScene: {
    namespace: "isobaricHeating",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "temperature", color: "var(--color-amber)" },
      { key: "volume" },
      { key: "energy", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "share" },
    ],
    controls: [{ key: "heat" }, { key: "pressure" }, { key: "gas" }],
    formulas: [
      { key: "work", tex: "W = P\\,(V_2 - V_1)" },
      { key: "heat", tex: "Q = n\\,C_P\\,\\Delta T" },
      { key: "share", tex: "\\dfrac{W}{Q} = \\dfrac{R}{C_P}" },
    ],
    trySteps: 3,
    terms: ["isobaric-process", "cv-cp", "work-thermodynamic", "internal-energy", "charles-law"],
    physicists: ["joseph-louis-gay-lussac", "julius-von-mayer"],
    equations: ["isobaric-work", "mayers-relation", "molar-heat-equation"],
    problems: ["work-and-pv-diagrams-easy-air-in-a-cylinder"],
  },
  // isochoric-process
  ClosedJarScene: {
    namespace: "closedJar",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "pressure", color: "var(--color-cyan)" },
      { key: "heat", color: "var(--color-amber)" },
      { key: "work" },
      { key: "push", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "now" }, { key: "closed" }],
    formulas: [
      { key: "pressure", tex: "P = P_0\\,\\dfrac{T}{T_0}" },
      { key: "heat", tex: "Q = \\Delta U = n\\,C_V\\,(T - T_0)" },
    ],
    trySteps: 3,
    terms: ["isochoric-process", "atmospheric-pressure", "ideal-gas-law", "absolute-zero", "cv-cp"],
    physicists: ["guillaume-amontons"],
    equations: ["ideal-gas-law", "molar-heat-equation", "first-law-of-thermodynamics"],
    problems: [],
  },
  // isothermal-process
  IsothermDoublingsScene: {
    namespace: "isothermDoublings",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "work", color: "var(--color-cyan)" },
      { key: "energy" },
      { key: "doubling" },
      { key: "pressure" },
    ],
    controls: [{ key: "temperature" }, { key: "from" }, { key: "to" }],
    formulas: [
      { key: "path", tex: "PV = nRT = \\text{const}" },
      { key: "work", tex: "W = Q = nRT\\,\\ln\\dfrac{V_2}{V_1}" },
      { key: "doubling", tex: "W_{\\times 2} = nRT\\,\\ln 2" },
    ],
    trySteps: 4,
    terms: ["isothermal-process", "boyles-law", "heat-reservoir", "pv-diagram", "work-thermodynamic"],
    physicists: ["robert-boyle"],
    equations: ["isothermal-work-ideal-gas", "boyles-law", "pv-work-integral"],
    problems: [],
  },
  // cv-cp
  HeatCapacityPairScene: {
    namespace: "heatCapacityPair",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "cv", color: "var(--color-cyan)" },
      { key: "cp", color: "var(--color-magenta)" },
      { key: "gap", color: "var(--color-amber)" },
      { key: "gamma" },
    ],
    controls: [{ key: "temperature" }, { key: "gas" }],
    formulas: [
      { key: "gap", tex: "C_P - C_V = R" },
      { key: "gamma", tex: "\\gamma = \\dfrac{C_P}{C_V} = 1 + \\dfrac{R}{C_V}" },
    ],
    trySteps: 4,
    terms: ["cv-cp", "molar-heat-capacity", "gas-constant", "equipartition-theorem", "adiabatic-exponent"],
    physicists: ["julius-von-mayer"],
    equations: ["mayers-relation", "heat-capacity-ratio", "equipartition-molar-heat-capacity"],
    problems: [],
  },
};
