// Guides of the figures that only dictionary articles of wave 4, term set 3, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // boltzmann-entropy-formula
  ArrangementScaleScene: {
    namespace: "arrangementScale",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "count", color: "var(--color-mint)" },
      { key: "entropy", color: "var(--color-amber)" },
      { key: "written" },
    ],
    controls: [{ key: "example" }],
    formulas: [
      { key: "entropy", tex: "S = k_B \\ln \\Omega" },
      { key: "digits", tex: "S = 2.303\\,k_B\\,\\log_{10}\\Omega" },
    ],
    trySteps: 4,
    terms: ["boltzmann-entropy-formula", "multiplicity", "entropy", "boltzmann-constant"],
    physicists: ["ludwig-boltzmann", "max-planck"],
    equations: ["boltzmann-entropy"],
    problems: [],
  },
  // boltzmann-constant
  ThermalEnergyLineScene: {
    namespace: "thermalEnergyLine",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "thermal", color: "var(--color-amber)" },
      { key: "flight" },
      { key: "ratio", color: "var(--color-cyan)" },
      { key: "equal" },
    ],
    controls: [{ key: "temperature" }, { key: "mark" }],
    formulas: [
      { key: "thermal", tex: "E = k_B T" },
      { key: "equal", tex: "T = \\dfrac{E}{k_B}" },
    ],
    trySteps: 4,
    terms: ["boltzmann-constant", "temperature", "boltzmann-factor", "kelvin-scale"],
    physicists: ["ludwig-boltzmann"],
    equations: ["boltzmann-constant-from-gas-constant", "equipartition-energy"],
    problems: [],
  },
  BoltzmannMeasuredScene: {
    namespace: "boltzmannMeasured",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "value" },
      { key: "distance", color: "var(--color-amber)" },
      { key: "stated", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "source" }],
    formulas: [
      { key: "avogadro", tex: "k_B = \\dfrac{R}{N_A}" },
      { key: "sound", tex: "k_B = \\dfrac{3\\,m\\,v^2}{5\\,T}" },
    ],
    trySteps: 4,
    terms: ["boltzmann-constant", "avogadro-number", "gas-constant", "kelvin-scale"],
    physicists: ["max-planck", "jean-baptiste-perrin", "robert-millikan"],
    equations: ["boltzmann-constant-from-gas-constant"],
    problems: [],
  },
  // residual-entropy
  IceRuleScene: {
    namespace: "iceRule",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "kept", color: "var(--color-cyan)" },
      { key: "free" },
      { key: "pauling", color: "var(--color-mint)" },
      { key: "exact" },
      { key: "entropy", color: "var(--color-mint)" },
    ],
    controls: [{ key: "placing" }, { key: "arrangement" }],
    formulas: [
      { key: "count", tex: "\\Omega \\approx \\left(4 \\cdot \\tfrac{6}{16}\\right)^{N} = \\left(\\tfrac32\\right)^{N}" },
      { key: "entropy", tex: "S_0 = R\\ln\\tfrac32 = 3.37\\ \\text{J/(mol·K)}" },
    ],
    trySteps: 4,
    terms: ["residual-entropy", "multiplicity", "microstate", "boltzmann-entropy-formula"],
    physicists: ["linus-pauling", "william-giauque"],
    equations: ["residual-entropy-of-ice", "boltzmann-entropy"],
    problems: [],
  },
  LeftoverEntropyScene: {
    namespace: "leftoverEntropy",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "heated", color: "var(--color-cyan)" },
      { key: "leftover", color: "var(--color-mint)" },
      { key: "whole", color: "var(--color-amber)" },
      { key: "ways" },
    ],
    controls: [{ key: "temperature" }, { key: "range" }],
    formulas: [
      { key: "heated", tex: "\\Delta S = \\int_0^T \\dfrac{C}{T'}\\,dT'" },
      { key: "whole", tex: "S = S_0 + \\Delta S" },
    ],
    trySteps: 4,
    terms: ["residual-entropy", "entropy", "absolute-zero", "molar-heat-capacity"],
    physicists: ["william-giauque"],
    equations: ["residual-entropy-of-ice", "clausius-entropy-definition"],
    problems: [],
  },
  // gibbs-paradox
  MixingJumpScene: {
    namespace: "mixingJump",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "gain", color: "var(--color-mint)" },
      { key: "difference" },
      { key: "lead" },
      { key: "overlap" },
    ],
    controls: [{ key: "kind" }, { key: "pair" }, { key: "angle" }],
    formulas: [
      { key: "gases", tex: "\\Delta S = 2R\\ln 2" },
      { key: "spins", tex: "\\Delta S = -2R\\,[\\,p\\ln p + (1-p)\\ln(1-p)\\,],\\quad p = \\tfrac12\\left(1 + \\cos\\tfrac{\\theta}{2}\\right)" },
    ],
    trySteps: 4,
    terms: ["gibbs-paradox", "entropy-of-mixing", "entropy", "spin"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["entropy-of-mixing", "identical-molecules-multiplicity"],
    problems: [],
  },
};
