// Guides of the figures that only dictionary articles of wave 5, term set 3, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // rms-speed
  RmsRecipeScene: {
    namespace: "rmsRecipe",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "mean", color: "var(--color-amber)" },
      { key: "meanSquare", color: "var(--color-magenta)" },
      { key: "rms", color: "var(--color-mint)" },
    ],
    controls: [{ key: "spread" }],
    formulas: [
      { key: "recipe", tex: "v_{\\text{rms}} = \\sqrt{\\langle v^2\\rangle}" },
      { key: "spread", tex: "\\langle v^2\\rangle = \\langle v\\rangle^2 + \\sigma^2" },
    ],
    trySteps: 3,
    terms: ["rms-speed", "maxwell-boltzmann-distribution", "kinetic-energy"],
    physicists: ["rudolf-clausius"],
    equations: ["rms-speed", "mean-molecular-speed"],
    problems: [],
  },
  RmsGasesScene: {
    namespace: "rmsGases",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "rms", color: "var(--color-cyan)" }, { key: "energy" }, { key: "double", color: "var(--color-amber)" }],
    controls: [{ key: "temperature" }, { key: "gas" }],
    formulas: [{ key: "rms", tex: "v_{\\text{rms}} = \\sqrt{\\dfrac{3k_BT}{m}}" }],
    trySteps: 3,
    terms: ["rms-speed", "temperature", "kinetic-theory", "escape-velocity"],
    physicists: ["rudolf-clausius", "james-clerk-maxwell"],
    equations: ["rms-speed", "mean-kinetic-energy-temperature"],
    problems: ["pressure-from-molecular-collisions-medium-as-fast-as-helium"],
  },
  // most-probable-speed
  PeakBalanceScene: {
    namespace: "peakBalance",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "ways", color: "var(--color-amber)" },
      { key: "crowd", color: "var(--color-magenta)" },
      { key: "both", color: "var(--color-cyan)" },
      { key: "peak", color: "var(--color-mint)" },
    ],
    controls: [{ key: "speed" }, { key: "temperature" }],
    formulas: [
      { key: "product", tex: "f(v) \\propto v^2 \\cdot e^{-mv^2/2k_BT}" },
      { key: "peak", tex: "v_{\\text{mp}} = \\sqrt{\\dfrac{2k_BT}{m}}" },
    ],
    trySteps: 4,
    terms: ["most-probable-speed", "maxwell-boltzmann-distribution", "boltzmann-factor"],
    physicists: ["james-clerk-maxwell"],
    equations: ["most-probable-speed", "maxwell-boltzmann-speed-distribution"],
    problems: ["the-maxwell-boltzmann-distribution-easy-argon-at-room-temperature"],
  },
  // maxwell-boltzmann-distribution
  SpeedCensusScene: {
    namespace: "speedCensus",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "range" },
      { key: "counted", color: "var(--color-amber)" },
      { key: "expected", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "molecules" }, { key: "speed" }, { key: "width" }],
    formulas: [{ key: "share", tex: "\\dfrac{\\Delta N}{N} \\approx f(v)\\,\\Delta v" }],
    trySteps: 4,
    terms: ["maxwell-boltzmann-distribution", "most-probable-speed", "kinetic-theory"],
    physicists: ["james-clerk-maxwell"],
    equations: ["maxwell-boltzmann-speed-distribution", "gaussian-velocity-component"],
    problems: [],
  },
  // boltzmann-factor
  AirLayersScene: {
    namespace: "airLayers",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "energy" }, { key: "ratio" }, { key: "factor", color: "var(--color-amber)" }],
    controls: [{ key: "height" }, { key: "temperature" }, { key: "gas" }],
    formulas: [{ key: "factor", tex: "\\dfrac{n(h)}{n(0)} = e^{-mgh/k_BT}" }],
    trySteps: 4,
    terms: ["boltzmann-factor", "atmospheric-pressure", "potential-energy", "boltzmann-constant"],
    physicists: ["ludwig-boltzmann"],
    equations: ["boltzmann-factor-ratio"],
    problems: [],
  },
  // boltzmann-distribution
  LevelSharesScene: {
    namespace: "levelShares",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "sum" },
      { key: "lowest", color: "var(--color-mint)" },
      { key: "above", color: "var(--color-amber)" },
    ],
    controls: [{ key: "temperature" }, { key: "shift" }, { key: "system" }],
    formulas: [
      { key: "share", tex: "p_i = \\dfrac{e^{-E_i/k_BT}}{Z}" },
      { key: "sum", tex: "Z = \\sum_j e^{-E_j/k_BT}" },
    ],
    trySteps: 4,
    terms: ["boltzmann-distribution", "partition-function", "boltzmann-factor", "microstate"],
    physicists: ["josiah-willard-gibbs", "ludwig-boltzmann"],
    equations: ["boltzmann-distribution", "partition-function-sum", "boltzmann-factor-ratio"],
    problems: [],
  },
  RotorLevelsScene: {
    namespace: "rotorLevels",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "share", color: "var(--color-amber)" },
      { key: "factor", color: "var(--color-magenta)" },
      { key: "states" },
      { key: "fullest", color: "var(--color-mint)" },
      { key: "sum" },
    ],
    controls: [{ key: "temperature" }, { key: "level" }],
    formulas: [
      { key: "share", tex: "p_J = \\dfrac{(2J+1)\\,e^{-E_J/k_BT}}{Z}" },
      { key: "energy", tex: "E_J = hcB\\,J(J+1)" },
    ],
    trySteps: 4,
    terms: ["boltzmann-distribution", "energy-level", "partition-function", "spectral-line"],
    physicists: ["ludwig-boltzmann"],
    equations: ["boltzmann-distribution", "partition-function-sum"],
    problems: [],
  },
};
