// Guides of the figures that only dictionary articles of wave 5, term set 4, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

const DEBYE_TEX = "\\dfrac{C}{3R} = 3\\left(\\dfrac{T}{\\theta_D}\\right)^{3}\\displaystyle\\int_0^{\\theta_D/T}\\dfrac{x^4 e^x}{(e^x-1)^2}\\,dx";

export const guides: Readonly<Record<string, FigureGuide>> = {
  EqualSquaresScene: {
    namespace: "equalSquares",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "energy", color: "var(--color-cyan)" },
      { key: "weight", color: "var(--color-amber)" },
      { key: "mean", color: "var(--color-mint)" },
      { key: "typical" },
      { key: "thermal" },
    ],
    controls: [{ key: "constant" }, { key: "temperature" }, { key: "shape" }],
    formulas: [
      { key: "weight", tex: "P(x) \\propto e^{-\\frac12 a x^2/k_BT}" },
      { key: "mean", tex: "\\left\\langle \\tfrac12 a x^2 \\right\\rangle = \\tfrac12 k_BT" },
      { key: "fourth", tex: "\\left\\langle \\tfrac12 a x^4 \\right\\rangle = \\tfrac14 k_BT" },
    ],
    trySteps: 4,
    terms: ["equipartition-theorem", "degrees-of-freedom", "boltzmann-factor", "boltzmann-constant"],
    physicists: ["james-clerk-maxwell", "ludwig-boltzmann"],
    equations: ["mean-energy-per-quadratic-term", "equipartition-energy"],
    problems: [],
  },
  PhononChainScene: {
    namespace: "phononChain",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "wavelength" },
      { key: "frequency", color: "var(--color-cyan)" },
      { key: "step" },
      { key: "energy", color: "var(--color-amber)" },
      { key: "mean" },
      { key: "sound" },
    ],
    controls: [{ key: "waves" }, { key: "phonons" }, { key: "scrub" }, { key: "slowed" }],
    formulas: [
      { key: "chain", tex: "\\nu = \\nu_{\\max}\\,\\sin\\dfrac{\\pi a}{\\lambda}" },
      { key: "ladder", tex: "E = \\left(n + \\tfrac12\\right) h\\nu" },
      { key: "mean", tex: "\\langle n \\rangle = \\dfrac{1}{e^{h\\nu/k_BT} - 1}" },
    ],
    trySteps: 4,
    terms: ["phonon", "dispersion-relation", "energy-level", "photon", "planck-constant"],
    physicists: ["albert-einstein", "peter-debye"],
    equations: [],
    problems: [],
  },
  DebyeFitScene: {
    namespace: "debyeFit",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "miss" },
      { key: "model", color: "var(--color-cyan)" },
      { key: "measured", color: "var(--color-mint)" },
      { key: "classical", color: "var(--color-amber)" },
      { key: "cube" },
      { key: "einstein", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "theta" }, { key: "presets" }, { key: "solid" }, { key: "view" }],
    formulas: [
      { key: "debye", tex: DEBYE_TEX },
      { key: "cube", tex: "T \\ll \\theta_D:\\quad C \\approx \\dfrac{12\\pi^4}{5}\\,R\\left(\\dfrac{T}{\\theta_D}\\right)^{3}" },
      { key: "limit", tex: "T \\gg \\theta_D:\\quad C \\to 3R \\approx 24.9\\ \\text{J/(mol·K)}" },
    ],
    trySteps: 4,
    terms: ["debye-temperature", "phonon", "molar-heat-capacity", "dulong-petit-law"],
    physicists: ["peter-debye", "albert-einstein"],
    equations: ["debye-t3-law", "dulong-petit-law", "vibrational-heat-capacity"],
    problems: [],
  },
  DebyeModesScene: {
    namespace: "debyeModes",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "all" },
      { key: "share", color: "var(--color-cyan)" },
      { key: "phonons", color: "var(--color-magenta)" },
      { key: "cutoff" },
      { key: "thermal", color: "var(--color-amber)" },
      { key: "reduced" },
    ],
    controls: [{ key: "temperature" }, { key: "solid" }, { key: "view" }],
    formulas: [
      { key: "cutoff", tex: "h\\nu_D = k_B\\theta_D" },
      { key: "modes", tex: "g(\\nu) = \\dfrac{9\\nu^2}{\\nu_D^3}\\quad(\\nu \\le \\nu_D)" },
      { key: "number", tex: "\\langle n \\rangle = \\dfrac{1}{e^{h\\nu/k_BT} - 1}" },
    ],
    trySteps: 4,
    terms: ["debye-temperature", "phonon", "equipartition-theorem", "molar-heat-capacity"],
    physicists: ["peter-debye"],
    equations: ["vibrational-heat-capacity", "debye-t3-law"],
    problems: [],
  },
};
