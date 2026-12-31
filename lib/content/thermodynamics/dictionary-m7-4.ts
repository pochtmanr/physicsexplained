// Guides of the figures that only dictionary articles of wave 7, term set 4, use.
// Equations belong in the topic files; link existing ones.
// Sources of the figures' data (opened 2026-12-31): curves of the four metals, arXiv:2604.03704; Curie temperatures,
// Wikipedia "Ferromagnetism"; Stern and Gerlach's apparatus, B. Friedrich and D. Herschbach, Physics Today, December 2003, p. 56.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // ising-model
  TinyLatticeScene: {
    namespace: "tinyLattice",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "energy", color: "var(--color-amber)" },
      { key: "m" },
      { key: "states" },
      { key: "chance", color: "var(--color-amber)" },
      { key: "order", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "temperature" }, { key: "patterns" }],
    formulas: [
      { key: "energy", tex: "H = -J\\sum_{\\langle ij\\rangle}\\sigma_i\\sigma_j" },
      { key: "chance", tex: "P(E) = \\dfrac{\\Omega(E)\\,e^{-E/k_BT}}{Z}" },
    ],
    trySteps: 4,
    terms: ["ising-model", "boltzmann-factor", "partition-function"],
    physicists: ["ernst-ising", "wilhelm-lenz"],
    equations: ["ising-hamiltonian", "partition-function-sum"],
    problems: [],
  },
  // ferromagnet
  MagnetCurvesScene: {
    namespace: "magnetCurves",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "iron", color: "var(--color-cyan)" },
      { key: "cobalt", color: "var(--color-magenta)" },
      { key: "nickel", color: "var(--color-amber)" },
      { key: "gadolinium", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "axis" }],
    formulas: [{ key: "curve", tex: "m^{a} + \\left(\\dfrac{T}{T_c}\\right)^{a} = 1" }],
    trySteps: 4,
    terms: ["ferromagnet", "curie-temperature", "order-parameter"],
    physicists: ["pierre-weiss", "pierre-curie"],
    equations: ["spontaneous-magnetization-mean-field"],
    problems: [],
  },
  FieldSwingScene: {
    namespace: "fieldSwing",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "field" },
      { key: "now", color: "var(--color-cyan)" },
      { key: "left", color: "var(--color-amber)" },
      { key: "undo", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "temperature" }],
    formulas: [{ key: "energy", tex: "H = -J\\sum_{\\langle ij\\rangle}\\sigma_i\\sigma_j - h\\sum_i\\sigma_i" }],
    trySteps: 4,
    terms: ["ferromagnet", "hysteresis-loop", "paramagnetism"],
    physicists: ["pierre-weiss"],
    equations: ["ising-hamiltonian", "glauber-flip-probability"],
    problems: [],
  },
  // spin
  SilverBeamScene: {
    namespace: "silverBeam",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "landed", color: "var(--color-cyan)" },
      { key: "apart", color: "var(--color-amber)" },
      { key: "middle" },
    ],
    controls: [{ key: "gradient" }, { key: "rule" }, { key: "run" }],
    formulas: [
      { key: "force", tex: "F = \\mu_z\\,\\dfrac{dB}{dz}" },
      { key: "values", tex: "\\mu_z = \\pm\\mu_B" },
    ],
    trySteps: 4,
    terms: ["spin", "magnetic-moment"],
    physicists: ["otto-stern"],
    equations: [],
    problems: [],
  },
  TurnedMagnetScene: {
    namespace: "turnedMagnet",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "chance", color: "var(--color-cyan)" },
      { key: "counted", color: "var(--color-amber)" },
      { key: "mean" },
    ],
    controls: [{ key: "angle" }, { key: "fresh" }],
    formulas: [{ key: "chance", tex: "P(\\uparrow) = \\cos^2\\dfrac{\\theta}{2}" }],
    trySteps: 4,
    terms: ["spin", "quantum-number"],
    physicists: ["otto-stern"],
    equations: [],
    problems: [],
  },
  // monte-carlo-method
  PiPointsScene: {
    namespace: "piPoints",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "points" },
      { key: "inside", color: "var(--color-cyan)" },
      { key: "estimate", color: "var(--color-cyan)" },
      { key: "error", color: "var(--color-amber)" },
    ],
    controls: [{ key: "fresh" }, { key: "run" }],
    formulas: [
      { key: "estimate", tex: "\\pi \\approx 4\\,\\dfrac{N_{\\text{in}}}{N}" },
      { key: "error", tex: "\\sqrt{\\dfrac{\\pi(4-\\pi)}{N}} \\approx \\dfrac{1.64}{\\sqrt{N}}" },
    ],
    trySteps: 4,
    terms: ["monte-carlo-method", "random-walk"],
    physicists: [],
    equations: ["metropolis-acceptance-probability"],
    problems: [],
  },
};
