// Guides of the figures that only dictionary articles of wave 4, term set 2, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // ensemble
  EnsembleCopiesScene: {
    namespace: "ensembleCopies",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "now" },
      { key: "timeMean", color: "var(--color-cyan)" },
      { key: "copyMean", color: "var(--color-amber)" },
      { key: "expected", color: "var(--color-mint)" },
    ],
    controls: [{ key: "wall" }, { key: "copies" }, { key: "copy" }, { key: "run" }],
    formulas: [
      { key: "copies", tex: "\\langle k\\rangle = \\dfrac{1}{M}\\displaystyle\\sum_{j=1}^{M} k_j" },
      { key: "time", tex: "\\bar k = \\dfrac{1}{\\tau}\\displaystyle\\int_0^{\\tau} k(t)\\,dt" },
    ],
    trySteps: 4,
    terms: ["ensemble", "microstate", "macrostate", "fluctuation", "thermal-equilibrium"],
    physicists: ["josiah-willard-gibbs", "james-clerk-maxwell", "ludwig-boltzmann"],
    equations: ["two-state-macrostate-probability", "relative-fluctuation-of-a-count"],
    problems: [],
  },
  // microcanonical-ensemble
  FixedEnergyStatesScene: {
    namespace: "fixedEnergyStates",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "states" },
      { key: "holding", color: "var(--color-cyan)" },
      { key: "share", color: "var(--color-cyan)" },
      { key: "huge", color: "var(--color-amber)" },
    ],
    controls: [{ key: "chosen" }, { key: "oscillators" }, { key: "quanta" }],
    formulas: [
      { key: "all", tex: "\\Omega(N,q) = \\dfrac{(q+N-1)!}{q!\\,(N-1)!}" },
      { key: "share", tex: "P(n) = \\dfrac{\\Omega(N-1,\\,q-n)}{\\Omega(N,q)}" },
    ],
    trySteps: 4,
    terms: ["microcanonical-ensemble", "microstate", "multiplicity", "fundamental-postulate-of-statistical-mechanics", "boltzmann-distribution"],
    physicists: ["ludwig-boltzmann", "josiah-willard-gibbs"],
    equations: ["energy-quanta-multiplicity", "boltzmann-entropy", "boltzmann-distribution"],
    problems: ["microstates-and-macrostates-challenge-two-small-solids"],
  },
  // extensive-quantity, intensive-quantity
  AddingUpScene: {
    namespace: "addingUp",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "mass" },
      { key: "volume" },
      { key: "energy" },
      { key: "heatCapacity" },
      { key: "entropy" },
      { key: "temperature", color: "var(--color-mint)" },
      { key: "pressure", color: "var(--color-mint)" },
      { key: "density", color: "var(--color-mint)" },
    ],
    controls: [{ key: "partA" }, { key: "partB" }],
    formulas: [
      { key: "adds", tex: "X_{A+B} = X_A + X_B" },
      { key: "ratio", tex: "\\dfrac{X_{A+B}}{Y_{A+B}} = \\dfrac{X_A}{Y_A} = \\dfrac{X_B}{Y_B}" },
    ],
    trySteps: 4,
    terms: ["extensive-quantity", "intensive-quantity", "entropy", "internal-energy", "temperature", "pressure"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["ideal-gas-law", "entropy-additivity"],
    problems: [],
  },
  // extensive-quantity
  ExtensiveRangeScene: {
    namespace: "extensiveRange",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "molecules" },
      { key: "surface", color: "var(--color-cyan)" },
      { key: "gravity", color: "var(--color-amber)" },
      { key: "doubling", color: "var(--color-mint)" },
    ],
    controls: [{ key: "radius" }],
    formulas: [
      { key: "surface", tex: "\\dfrac{4\\pi r^2\\gamma}{ML} = \\dfrac{3\\gamma}{\\rho L\\,r}" },
      { key: "gravity", tex: "\\dfrac{3GM^2/5r}{ML} = \\dfrac{4\\pi G\\rho}{5L}\\,r^2" },
    ],
    trySteps: 4,
    terms: ["extensive-quantity", "latent-heat-of-vaporisation", "bekenstein-hawking-entropy"],
    physicists: [],
    equations: ["latent-heat-vaporisation"],
    problems: [],
  },
  // intensive-quantity
  WeightedMeanScene: {
    namespace: "weightedMean",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "a", color: "var(--color-cyan)" },
      { key: "b", color: "var(--color-red)" },
      { key: "weight" },
      { key: "joined", color: "var(--color-mint)" },
      { key: "plain" },
      { key: "line", color: "var(--color-amber)" },
    ],
    controls: [{ key: "quantity" }, { key: "sizes" }, { key: "valueB" }],
    formulas: [
      { key: "temperature", tex: "T = \\dfrac{C_A T_A + C_B T_B}{C_A + C_B}" },
      { key: "ratio", tex: "\\rho = \\dfrac{m_A + m_B}{V_A + V_B}" },
    ],
    trySteps: 4,
    terms: ["intensive-quantity", "temperature", "thermal-equilibrium", "specific-heat-capacity", "pressure"],
    physicists: [],
    equations: ["calorimetry-heat-balance", "ideal-gas-law"],
    problems: [],
  },
};
