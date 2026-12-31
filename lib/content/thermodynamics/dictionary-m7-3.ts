// Guides of the figures that only dictionary articles of wave 7, term set 3, use.
// Equations belong in the topic files; link existing ones.
// Data in the figures (opened 2026-12-30): cubic lattice, Talapov and Blöte, arXiv:cond-mat/9603013; correlation length of
// xenon, Garrabos et al., arXiv:0707.3889; carbon dioxide and its densities as in FIG.26. The rest is computed or simulated.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // renormalisation-group
  BlockSpinScene: {
    namespace: "blockSpin",
    prose: { before: 1, after: 2 },
    readouts: [{ key: "grid" }, { key: "agreement" }, { key: "mean" }, { key: "xi" }],
    controls: [{ key: "step" }, { key: "temperature" }, { key: "fresh" }],
    formulas: [
      { key: "rule", tex: "\\sigma' = \\mathrm{sign}\\,(\\sigma_1 + \\dots + \\sigma_9)" },
      { key: "length", tex: "\\xi' = \\dfrac{\\xi}{b}, \\quad b = 3" },
    ],
    trySteps: 4,
    terms: ["renormalisation-group", "ising-model", "correlation-length"],
    physicists: ["kenneth-wilson"],
    equations: ["onsager-critical-temperature"],
    problems: [],
  },
  CouplingStaircaseScene: {
    namespace: "couplingStaircase",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "after", color: "var(--color-magenta)" },
      { key: "fixed", color: "var(--color-amber)" },
      { key: "spacing" },
    ],
    controls: [{ key: "temperature" }, { key: "steps" }, { key: "model" }],
    formulas: [
      { key: "chain", tex: "v' = v^2" },
      { key: "square", tex: "v' = \\left(\\dfrac{2v}{1 + v^2}\\right)^{2}" },
      { key: "exponent", tex: "\\nu = \\dfrac{\\ln 2}{\\ln\\lambda}" },
    ],
    trySteps: 4,
    terms: ["renormalisation-group", "critical-exponent", "ising-model"],
    physicists: ["kenneth-wilson"],
    equations: ["onsager-critical-temperature"],
    problems: [],
  },
  // order-parameter
  AlloyOrderScene: {
    namespace: "alloyOrder",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "copper", color: "var(--color-amber)" },
      { key: "right" },
      { key: "order", color: "var(--color-cyan)" },
      { key: "exact", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "view" }, { key: "again" }],
    formulas: [
      { key: "order", tex: "m = \\dfrac{N_{\\text{right}} - N_{\\text{wrong}}}{N}" },
      { key: "exact", tex: "m = \\left[1 - \\sinh^{-4}\\!\\left(\\dfrac{2J}{k_BT}\\right)\\right]^{1/8}" },
    ],
    trySteps: 4,
    terms: ["order-parameter", "ising-model", "phase-transition"],
    physicists: ["lars-onsager"],
    equations: ["onsager-spontaneous-magnetisation"],
    problems: [],
  },
  SmoothOrJumpScene: {
    namespace: "smoothOrJump",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "magnet", color: "var(--color-cyan)" },
      { key: "fluid", color: "var(--color-amber)" },
      { key: "crystal", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "temperature" }],
    formulas: [
      { key: "fluid", tex: "\\dfrac{\\rho_{\\text{liq}} - \\rho_{\\text{gas}}}{\\rho_{\\text{liq}} + \\rho_{\\text{gas}}}" },
      { key: "crystal", tex: "S = \\left\\langle \\tfrac12\\,(3\\cos^2\\theta - 1)\\right\\rangle" },
    ],
    trySteps: 4,
    terms: ["order-parameter", "phase-transition", "critical-exponent"],
    physicists: ["lev-landau"],
    equations: ["landau-order-parameter", "onsager-spontaneous-magnetisation"],
    problems: [],
  },
  // mean-field-theory
  SelfConsistentFieldScene: {
    namespace: "selfConsistentField",
    prose: { before: 2, after: 2 },
    readouts: [{ key: "settled" }, { key: "solutions", color: "var(--color-amber)" }, { key: "slope", color: "var(--color-cyan)" }],
    controls: [{ key: "temperature" }, { key: "guess" }, { key: "field" }],
    formulas: [
      { key: "law", tex: "m = \\tanh\\dfrac{zJm + h}{k_BT}" },
      { key: "tc", tex: "k_BT_c = zJ" },
    ],
    trySteps: 4,
    terms: ["mean-field-theory", "ising-model", "ferromagnet"],
    physicists: ["lev-landau"],
    equations: ["landau-free-energy", "landau-order-parameter"],
    problems: [],
  },
  AverageAgainstExactScene: {
    namespace: "averageAgainstExact",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "theory" }, { key: "real" }, { key: "trueTc" }],
    controls: [{ key: "temperature" }, { key: "lattice" }],
    formulas: [
      { key: "theory", tex: "m = \\tanh\\dfrac{zJm}{k_BT}" },
      { key: "square", tex: "m = \\left[1 - \\sinh^{-4}\\!\\left(\\dfrac{2J}{k_BT}\\right)\\right]^{1/8}" },
    ],
    trySteps: 4,
    terms: ["mean-field-theory", "ising-model", "critical-exponent"],
    physicists: ["lars-onsager"],
    equations: ["onsager-spontaneous-magnetisation", "onsager-critical-temperature"],
    problems: [],
  },
  // correlation-length
  CorrelationDecayScene: {
    namespace: "correlationDecay",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "xi", color: "var(--color-amber)" },
      { key: "pair", color: "var(--color-cyan)" },
      { key: "same" },
    ],
    controls: [{ key: "temperature" }, { key: "distance" }],
    formulas: [
      { key: "decay", tex: "\\langle\\sigma_0\\sigma_r\\rangle \\approx \\dfrac{A}{\\sqrt r}\\,e^{-r/\\xi}" },
      { key: "chain", tex: "\\langle\\sigma_0\\sigma_r\\rangle = e^{-r/\\xi}" },
    ],
    trySteps: 4,
    terms: ["correlation-length", "ising-model", "spin"],
    physicists: ["lars-onsager"],
    equations: ["ising-chain-correlation-length"],
    problems: [],
  },
  CorrelationReachScene: {
    namespace: "correlationReach",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "xi", color: "var(--color-amber)" }, { key: "molecules" }, { key: "theory" }],
    controls: [{ key: "approach" }, { key: "fluid" }],
    formulas: [{ key: "law", tex: "\\xi = \\xi_0\\left(\\dfrac{T - T_c}{T_c}\\right)^{-0.63}" }],
    trySteps: 4,
    terms: ["correlation-length", "critical-point", "critical-opalescence"],
    physicists: ["kenneth-wilson"],
    equations: ["critical-correlation-length"],
    problems: [],
  },
};
