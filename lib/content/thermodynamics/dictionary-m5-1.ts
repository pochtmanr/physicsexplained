// Guides of the figures that only dictionary articles of wave 5, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // boyles-law
  BagAtDepthScene: {
    namespace: "bagAtDepth",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "pressure" },
      { key: "volume", color: "var(--color-cyan)" },
      { key: "product", color: "var(--color-mint)" },
    ],
    controls: [{ key: "depth" }, { key: "filled" }],
    formulas: [
      { key: "boyle", tex: "P_1 V_1 = P_2 V_2" },
      { key: "pressure", tex: "P = P_0 + \\rho g d" },
    ],
    trySteps: 4,
    terms: ["boyles-law", "pressure", "isothermal-process", "buoyancy"],
    physicists: ["robert-boyle"],
    equations: ["boyles-law", "ideal-gas-law"],
    problems: ["the-ideal-gas-law-easy-boyles-last-reading"],
  },
  // charles-law
  HotAirLiftScene: {
    namespace: "hotAirLift",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "cubic" }, { key: "spilled" }, { key: "lift", color: "var(--color-amber)" }],
    controls: [{ key: "inside" }, { key: "outside" }],
    formulas: [
      { key: "charles", tex: "\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}" },
      { key: "lift", tex: "m = \\rho_0 V\\left(1 - \\dfrac{T_0}{T}\\right)" },
    ],
    trySteps: 4,
    terms: ["charles-law", "isobaric-process", "buoyancy", "kelvin-scale"],
    physicists: ["jacques-charles", "joseph-louis-gay-lussac"],
    equations: ["charles-law", "ideal-gas-density"],
    problems: ["the-ideal-gas-law-challenge-what-a-hot-air-balloon-lifts"],
  },
  // gas-constant
  GasConstantLimitScene: {
    namespace: "gasConstantLimit",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "full" }, { key: "half" }, { key: "zero", color: "var(--color-cyan)" }, { key: "exact" }],
    controls: [{ key: "pressure" }, { key: "gas" }],
    formulas: [
      { key: "limit", tex: "R = \\displaystyle\\lim_{P\\to 0}\\dfrac{PV}{nT}" },
      { key: "line", tex: "R \\approx 2\\,r(P/2) - r(P)" },
    ],
    trySteps: 4,
    terms: ["gas-constant", "ideal-gas-law", "compressibility-factor", "boltzmann-constant"],
    physicists: ["benoit-clapeyron"],
    equations: ["ideal-gas-law", "compressibility-factor", "boltzmann-constant-from-gas-constant"],
    problems: [],
  },
  // ideal-gas-law
  GasLawRectangleScene: {
    namespace: "gasLawRectangle",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "P" }, { key: "V" }, { key: "T" }, { key: "product", color: "var(--color-mint)" }],
    controls: [{ key: "answer" }, { key: "n" }],
    formulas: [
      { key: "law", tex: "PV = nRT" },
      { key: "pressure", tex: "P = \\dfrac{nRT}{V}" },
    ],
    trySteps: 4,
    terms: ["ideal-gas-law", "equation-of-state", "gas-constant", "mole", "pv-diagram"],
    physicists: ["benoit-clapeyron"],
    equations: ["ideal-gas-law", "combined-gas-law"],
    problems: ["the-ideal-gas-law-medium-the-tyre-after-the-motorway"],
  },
  // mole
  MoleCubesScene: {
    namespace: "moleCubes",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "mass" },
      { key: "particles" },
      { key: "volume", color: "var(--color-cyan)" },
      { key: "gas", color: "var(--color-amber)" },
    ],
    controls: [{ key: "sample" }, { key: "amount" }],
    formulas: [
      { key: "mass", tex: "m = nM" },
      { key: "count", tex: "N = nN_{\\text{A}}" },
    ],
    trySteps: 4,
    terms: ["mole", "avogadro-number", "ideal-gas-law"],
    physicists: ["amedeo-avogadro"],
    equations: ["avogadros-law", "ideal-gas-law"],
    problems: [],
  },
  HydrogenRecipeScene: {
    namespace: "hydrogenRecipe",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "water", color: "var(--color-cyan)" },
      { key: "hydrogenLeft", color: "var(--color-amber)" },
      { key: "oxygenLeft", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "hydrogen" }, { key: "oxygen" }],
    formulas: [
      { key: "reaction", tex: "2\\,\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\,\\text{H}_2\\text{O}" },
      { key: "moles", tex: "n = \\dfrac{m}{M}" },
    ],
    trySteps: 4,
    terms: ["mole", "avogadro-number"],
    physicists: ["amedeo-avogadro"],
    equations: ["avogadros-law"],
    problems: [],
  },
};
