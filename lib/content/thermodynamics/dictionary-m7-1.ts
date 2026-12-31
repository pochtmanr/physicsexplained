// Guides of the figures that only dictionary articles of wave 7, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // vapour-pressure
  VapourBalanceScene: {
    namespace: "vapourBalance",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "pressure", color: "var(--color-magenta)" },
      { key: "limit", color: "var(--color-mint)" },
      { key: "evaporation", color: "var(--color-cyan)" },
      { key: "condensation", color: "var(--color-amber)" },
    ],
    controls: [{ key: "temperature" }, { key: "height" }, { key: "run" }],
    formulas: [
      { key: "rate", tex: "j = P\\,\\sqrt{\\dfrac{M}{2\\pi RT}}" },
      { key: "fill", tex: "P(t) = P_{\\text{vap}}\\left(1 - e^{-t/\\tau}\\right)" },
    ],
    trySteps: 3,
    terms: ["vapour-pressure", "pressure", "kinetic-theory"],
    physicists: [],
    equations: ["vapour-pressure-curve"],
    problems: [],
  },
  VapourCurvesScene: {
    namespace: "vapourCurves",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "outside" },
      { key: "ether", color: "var(--color-amber)" },
      { key: "ethanol", color: "var(--color-magenta)" },
      { key: "water", color: "var(--color-blue)" },
    ],
    controls: [{ key: "setOutside" }],
    formulas: [
      { key: "boil", tex: "P_{\\text{vap}}(T_b) = P_{\\text{outside}}" },
      { key: "fit", tex: "\\log_{10} P = A - \\dfrac{B}{T + C}" },
    ],
    trySteps: 3,
    terms: ["vapour-pressure", "atmospheric-pressure", "latent-heat-of-vaporisation"],
    physicists: [],
    equations: ["boiling-point-at-pressure", "vapour-pressure-curve"],
    problems: [],
  },
  // clausius-clapeyron-relation
  LatentHeatLineScene: {
    namespace: "latentHeatLine",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "low", color: "var(--color-blue)" },
      { key: "high", color: "var(--color-magenta)" },
      { key: "latent", color: "var(--color-amber)" },
      { key: "measured" },
    ],
    controls: [{ key: "liquid" }, { key: "setLow" }, { key: "setHigh" }],
    formulas: [
      { key: "line", tex: "\\ln P = \\text{const} - \\dfrac{L}{R}\\,\\dfrac{1}{T}" },
      { key: "slope", tex: "L = \\dfrac{R\\,\\ln(P_2/P_1)}{1/T_1 - 1/T_2}" },
    ],
    trySteps: 3,
    terms: ["clausius-clapeyron-relation", "latent-heat-of-vaporisation", "vapour-pressure"],
    physicists: ["rudolf-clausius", "benoit-clapeyron"],
    equations: ["vapour-pressure-curve", "clausius-clapeyron-relation"],
    problems: [],
  },
  // coexistence-curve
  SealedVesselScene: {
    namespace: "sealedVessel",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "phases" },
      { key: "pressure", color: "var(--color-magenta)" },
      { key: "level" },
      { key: "mass" },
      { key: "leaves", color: "var(--color-amber)" },
      { key: "curve", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "filling" }, { key: "temperature" }],
    formulas: [
      { key: "level", tex: "x = \\dfrac{\\bar\\rho - \\rho_{\\text{vapour}}}{\\rho_{\\text{liquid}} - \\rho_{\\text{vapour}}}" },
      { key: "balance", tex: "\\mu_{\\text{liquid}}(T, P) = \\mu_{\\text{vapour}}(T, P)" },
    ],
    trySteps: 4,
    terms: ["coexistence-curve", "critical-point", "vapour-pressure", "phase"],
    physicists: ["benoit-clapeyron", "thomas-andrews"],
    equations: ["clausius-clapeyron-relation"],
    problems: [],
  },
  // premelting
  MoltenLayersScene: {
    namespace: "moltenLayers",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "layers", color: "var(--color-cyan)" },
      { key: "thickness" },
      { key: "neighbours" },
      { key: "second" },
      { key: "crystal", color: "var(--color-blue)" },
    ],
    controls: [{ key: "temperature" }],
    formulas: [{ key: "surface", tex: "\\gamma_{sv} > \\gamma_{sl} + \\gamma_{lv}" }],
    trySteps: 2,
    terms: ["premelting", "phase", "phase-transition"],
    physicists: ["michael-faraday"],
    equations: [],
    problems: [],
  },
  FilmThicknessScene: {
    namespace: "filmThickness",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "estimate", color: "var(--color-cyan)" },
      { key: "source" },
      { key: "law", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "method" }, { key: "one" }],
    formulas: [{ key: "law", tex: "d = d_1\\left(\\dfrac{1\\ \\text{K}}{T_m - T}\\right)^{1/3}" }],
    trySteps: 3,
    terms: ["premelting"],
    physicists: ["michael-faraday"],
    equations: [],
    problems: [],
  },
};
