// Guides of the figures that only dictionary articles of wave 7, term set 2, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // critical-point
  SealedTubeScene: {
    namespace: "sealedTube",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "contents" },
      { key: "liquid", color: "var(--color-blue)" },
      { key: "vapour", color: "var(--color-amber)" },
      { key: "share" },
    ],
    controls: [{ key: "temperature" }, { key: "filling" }],
    formulas: [{ key: "balance", tex: "\\bar\\rho = x\\,\\rho_{\\text{liq}} + (1 - x)\\,\\rho_{\\text{gas}}" }],
    trySteps: 4,
    terms: ["critical-point", "coexistence-curve", "phase-transition"],
    physicists: ["thomas-andrews"],
    equations: ["critical-power-laws", "reduced-temperature"],
    problems: [],
  },
  DensityIsobarsScene: {
    namespace: "densityIsobars",
    prose: { before: 2, after: 2 },
    readouts: [{ key: "density", color: "var(--color-cyan)" }, { key: "boils" }, { key: "jump", color: "var(--color-magenta)" }],
    controls: [{ key: "temperature" }, { key: "pressure" }],
    formulas: [{ key: "steep", tex: "\\left(\\dfrac{\\partial\\rho}{\\partial T}\\right)_{P_c} \\to -\\infty" }],
    trySteps: 4,
    terms: ["critical-point", "phase-transition", "latent-heat"],
    physicists: ["thomas-andrews"],
    equations: ["van-der-waals-critical-point", "critical-power-laws"],
    problems: [],
  },
  // critical-exponent
  ExponentDialScene: {
    namespace: "exponentDial",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "points", color: "var(--color-cyan)" },
      { key: "curve", color: "var(--color-magenta)" },
      { key: "miss" },
      { key: "tenfold" },
    ],
    controls: [{ key: "beta" }, { key: "axes" }],
    formulas: [
      { key: "law", tex: "\\dfrac{\\rho_{\\text{liq}} - \\rho_{\\text{gas}}}{\\rho_c} = B\\,x^{\\beta}" },
      { key: "log", tex: "\\ln y = \\ln B + \\beta\\,\\ln x" },
    ],
    trySteps: 4,
    terms: ["critical-exponent", "order-parameter", "critical-point"],
    physicists: ["johannes-van-der-waals"],
    equations: ["critical-power-laws", "reduced-temperature"],
    problems: [],
  },
  // critical-opalescence
  LightThroughFluidScene: {
    namespace: "lightThroughFluid",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "red", color: "var(--color-red)" },
      { key: "green", color: "var(--color-green)" },
      { key: "blue", color: "var(--color-blue)" },
      { key: "strip" },
    ],
    controls: [{ key: "distance" }, { key: "length" }],
    formulas: [
      { key: "loss", tex: "\\dfrac{I}{I_0} = e^{-\\tau L}" },
      { key: "blue", tex: "\\tau \\sim \\dfrac{1}{\\lambda^{4}}" },
    ],
    trySteps: 4,
    terms: ["critical-opalescence", "correlation-length", "fluctuation"],
    physicists: ["albert-einstein", "marian-smoluchowski"],
    equations: ["critical-power-laws", "critical-correlation-length"],
    problems: [],
  },
  // universality
  ThreeLatticesScene: {
    namespace: "threeLattices",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "honeycomb", color: "var(--color-amber)" },
      { key: "square", color: "var(--color-cyan)" },
      { key: "triangular", color: "var(--color-magenta)" },
      { key: "critical" },
      { key: "slope" },
    ],
    controls: [{ key: "distance" }, { key: "lattice" }, { key: "axes" }],
    formulas: [
      { key: "law", tex: "m \\approx A\\left(\\dfrac{T_c - T}{T_c}\\right)^{1/8}" },
      {
        key: "critical",
        tex: "\\dfrac{k_BT_c}{J} = \\dfrac{2}{\\ln(2+\\sqrt3)},\\; \\dfrac{2}{\\ln(1+\\sqrt2)},\\; \\dfrac{4}{\\ln 3}",
      },
    ],
    trySteps: 4,
    terms: ["universality", "ising-model", "critical-exponent"],
    physicists: ["lars-onsager"],
    equations: ["onsager-spontaneous-magnetisation", "onsager-critical-temperature"],
    problems: [],
  },
};
