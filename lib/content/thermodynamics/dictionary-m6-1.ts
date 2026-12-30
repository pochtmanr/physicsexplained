// Guides of the figures that only dictionary articles of wave 6, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // partition-function
  StateProductScene: {
    namespace: "stateProduct",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "zA", color: "var(--color-amber)" },
      { key: "zB", color: "var(--color-cyan)" },
      { key: "product" },
      { key: "pairs", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "gapA" }, { key: "gapB" }],
    formulas: [
      { key: "pair", tex: "e^{-(E_a + E_b)/k_BT} = e^{-E_a/k_BT}\\,e^{-E_b/k_BT}" },
      { key: "product", tex: "Z = Z_A\\,Z_B" },
      { key: "many", tex: "Z = z^N" },
    ],
    trySteps: 4,
    terms: ["partition-function", "boltzmann-factor", "canonical-ensemble"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["partition-function-sum", "two-level-partition-function", "ideal-gas-partition-function"],
    problems: [],
  },
  // canonical-ensemble
  BathContactScene: {
    namespace: "bathContact",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "now", color: "var(--color-cyan)" },
      { key: "mean" },
      { key: "spread", color: "var(--color-cyan)" },
      { key: "expected" },
      { key: "law", color: "var(--color-amber)" },
    ],
    controls: [{ key: "run" }, { key: "bath" }],
    formulas: [
      { key: "law", tex: "P(E) = \\dfrac{\\Omega(E)\\,e^{-E/k_BT}}{Z}" },
      { key: "temperature", tex: "k_BT = \\dfrac{\\varepsilon}{\\ln 2} = 1.44\\,\\varepsilon" },
    ],
    trySteps: 4,
    terms: ["canonical-ensemble", "heat-reservoir", "boltzmann-factor", "microstate"],
    physicists: ["josiah-willard-gibbs", "ludwig-boltzmann"],
    equations: ["boltzmann-distribution", "partition-function-sum"],
    problems: [],
  },
  EnergyPeakScene: {
    namespace: "energyPeak",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "mean", color: "var(--color-amber)" },
      { key: "likeliest", color: "var(--color-mint)" },
      { key: "spread", color: "var(--color-amber)" },
      { key: "states", color: "var(--color-cyan)" },
      { key: "factor", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "atoms" }, { key: "temperature" }],
    formulas: [
      { key: "product", tex: "P(E) \\propto E^{\\frac32 N - 1}\\,e^{-E/k_BT}" },
      { key: "spread", tex: "\\dfrac{\\sigma_E}{\\langle E\\rangle} = \\sqrt{\\dfrac{2}{3N}}" },
    ],
    trySteps: 4,
    terms: ["canonical-ensemble", "fluctuation", "multiplicity", "boltzmann-factor"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["boltzmann-distribution", "energy-fluctuation-heat-capacity"],
    problems: [],
  },
  // grand-canonical-ensemble
  OpenWindowScene: {
    namespace: "openWindow",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "now", color: "var(--color-cyan)" },
      { key: "mean" },
      { key: "spread", color: "var(--color-cyan)" },
      { key: "root", color: "var(--color-amber)" },
    ],
    controls: [{ key: "run" }, { key: "window" }, { key: "molecules" }],
    formulas: [
      { key: "poisson", tex: "P(n) = \\dfrac{\\langle N\\rangle^n}{n!}\\,e^{-\\langle N\\rangle}" },
      { key: "spread", tex: "\\sigma_N = \\sqrt{\\langle N\\rangle}" },
    ],
    trySteps: 3,
    terms: ["grand-canonical-ensemble", "fluctuation", "ensemble", "chemical-potential"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["chemical-potential-ideal-gas"],
    problems: [],
  },
  OxygenSiteScene: {
    namespace: "oxygenSite",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "sum" },
      { key: "empty" },
      { key: "bound", color: "var(--color-cyan)" },
      { key: "spread" },
    ],
    controls: [{ key: "pressure" }, { key: "half", color: "var(--color-amber)" }],
    formulas: [
      { key: "sum", tex: "\\Xi = 1 + e^{(\\mu - E)/k_BT} = 1 + \\dfrac{P}{P_{1/2}}" },
      { key: "bound", tex: "\\langle N\\rangle = \\dfrac{P}{P + P_{1/2}}" },
    ],
    trySteps: 4,
    terms: ["grand-canonical-ensemble", "chemical-potential", "partition-function"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["chemical-potential-ideal-gas"],
    problems: [],
  },
  // thermal-de-broglie-wavelength
  WaveOverlapScene: {
    namespace: "waveOverlap",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "wavelength", color: "var(--color-cyan)" },
      { key: "spacing", color: "var(--color-amber)" },
      { key: "crowding" },
    ],
    controls: [{ key: "gas" }, { key: "temperature" }],
    formulas: [
      { key: "wavelength", tex: "\\lambda = \\dfrac{h}{\\sqrt{2\\pi mk_BT}}" },
      { key: "spacing", tex: "d = n^{-1/3}" },
      { key: "crowding", tex: "n\\lambda^3 = \\left(\\dfrac{\\lambda}{d}\\right)^{3}" },
    ],
    trySteps: 4,
    terms: ["thermal-de-broglie-wavelength", "matter-wave", "de-broglie-wavelength"],
    physicists: ["louis-de-broglie"],
    equations: ["thermal-de-broglie-wavelength", "sackur-tetrode-thermal-wavelength"],
    problems: [],
  },
  WavelengthRangeScene: {
    namespace: "wavelengthRange",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "wavelength", color: "var(--color-cyan)" }, { key: "atRms" }, { key: "atom", color: "var(--color-amber)" }],
    controls: [{ key: "particle" }, { key: "temperature" }],
    formulas: [
      { key: "wavelength", tex: "\\lambda = \\dfrac{h}{\\sqrt{2\\pi mk_BT}}" },
      { key: "rms", tex: "\\dfrac{h}{m\\,v_{\\text{rms}}} = \\sqrt{\\dfrac{2\\pi}{3}}\\;\\lambda = 1.45\\,\\lambda" },
    ],
    trySteps: 4,
    terms: ["thermal-de-broglie-wavelength", "de-broglie-wavelength", "rms-speed"],
    physicists: ["louis-de-broglie"],
    equations: ["thermal-de-broglie-wavelength", "rms-speed"],
    problems: [],
  },
  // chemical-potential
  MatterFlowScene: {
    namespace: "matterFlow",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "inA", color: "var(--color-cyan)" },
      { key: "inB", color: "var(--color-magenta)" },
      { key: "muA", color: "var(--color-cyan)" },
      { key: "muB", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "run" }, { key: "step", color: "var(--color-amber)" }, { key: "volume" }],
    formulas: [
      { key: "mu", tex: "\\mu = k_BT\\ln(n\\lambda^3) + u" },
      { key: "end", tex: "\\dfrac{N_B}{N_A} = \\dfrac{V_B}{V_A}\\,e^{-u/k_BT}" },
    ],
    trySteps: 4,
    terms: ["chemical-potential", "diffusion", "boltzmann-factor", "thermal-equilibrium"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["chemical-potential-definition", "chemical-potential-ideal-gas"],
    problems: [],
  },
  GasPotentialScene: {
    namespace: "gasPotential",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "mu", color: "var(--color-cyan)" }, { key: "crowding" }],
    controls: [{ key: "gas" }, { key: "temperature" }, { key: "pressure" }],
    formulas: [
      { key: "mu", tex: "\\mu = k_BT\\ln(n\\lambda^3)" },
      { key: "pressure", tex: "\\mu_2 - \\mu_1 = k_BT\\ln\\dfrac{P_2}{P_1}" },
    ],
    trySteps: 4,
    terms: ["chemical-potential", "thermal-de-broglie-wavelength", "gibbs-free-energy"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["chemical-potential-ideal-gas", "thermal-de-broglie-wavelength"],
    problems: [],
  },
};
