// Guides of the figures that only dictionary articles of wave 5, term set 2, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // compressibility-factor
  VolumeRatioCylindersScene: {
    namespace: "volumeRatioCylinders",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "ideal", color: "var(--color-amber)" },
      { key: "real", color: "var(--color-cyan)" },
      { key: "z" },
      { key: "bottle" },
    ],
    controls: [{ key: "pressure" }, { key: "gas" }],
    formulas: [
      { key: "z", tex: "Z = \\dfrac{V_{\\text{real}}}{V_{\\text{ideal}}}" },
      { key: "mass", tex: "m = \\dfrac{P V M}{Z R T}" },
    ],
    trySteps: 4,
    terms: ["compressibility-factor", "ideal-gas-law", "van-der-waals-equation"],
    physicists: ["johannes-van-der-waals"],
    equations: ["compressibility-factor", "ideal-gas-law"],
    problems: ["the-ideal-gas-law-exam-the-hydrogen-tank-that-holds-less"],
  },
  // van-der-waals-equation
  ExcludedVolumeScene: {
    namespace: "excludedVolume",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "diameter", color: "var(--color-cyan)" },
      { key: "own", color: "var(--color-cyan)" },
      { key: "lost", color: "var(--color-magenta)" },
      { key: "free", color: "var(--color-mint)" },
    ],
    controls: [{ key: "distance" }, { key: "volume" }, { key: "gas" }],
    formulas: [
      { key: "pair", tex: "\\tfrac12 \\cdot \\tfrac43\\pi d^3 = 4 \\cdot \\tfrac{\\pi}{6} d^3" },
      { key: "b", tex: "b = \\tfrac23\\pi N_A d^3" },
    ],
    trySteps: 4,
    terms: ["van-der-waals-equation", "mole", "mean-free-path"],
    physicists: ["johannes-van-der-waals"],
    equations: ["van-der-waals-equation"],
    problems: [],
  },
  VdwCorrectionsScene: {
    namespace: "vdwCorrections",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "ideal" },
      { key: "size", color: "var(--color-magenta)" },
      { key: "attraction", color: "var(--color-cyan)" },
      { key: "result", color: "var(--color-amber)" },
      { key: "boyle" },
    ],
    controls: [{ key: "density" }, { key: "temperature" }, { key: "gas" }],
    formulas: [
      { key: "parts", tex: "P = \\dfrac{RT}{v} + \\dfrac{RT\\,b}{v(v-b)} - \\dfrac{a}{v^2}" },
      { key: "boyle", tex: "T_B = \\dfrac{a}{R b}" },
    ],
    trySteps: 4,
    terms: ["van-der-waals-equation", "compressibility-factor", "critical-point"],
    physicists: ["johannes-van-der-waals"],
    equations: ["van-der-waals-equation", "boyle-temperature"],
    problems: [],
  },
  // kinetic-theory
  GasDragPressureScene: {
    namespace: "gasDragPressure",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "drag", color: "var(--color-cyan)" },
      { key: "viscosity" },
      { key: "crowd" },
      { key: "path", color: "var(--color-mint)" },
      { key: "maxwell", color: "var(--color-amber)" },
    ],
    controls: [{ key: "pressure" }, { key: "gap" }],
    formulas: [
      { key: "viscosity", tex: "\\eta \\approx \\tfrac12\\,\\rho\\,\\bar v\\,\\lambda" },
      { key: "plates", tex: "\\dfrac{\\eta}{1 + 2\\lambda/h}" },
    ],
    trySteps: 4,
    terms: ["kinetic-theory", "viscosity", "mean-free-path"],
    physicists: ["james-clerk-maxwell"],
    equations: ["kinetic-theory-viscosity", "mean-free-path"],
    problems: [],
  },
  // mean-free-path
  FreePathScaleScene: {
    namespace: "freePathScale",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "path", color: "var(--color-mint)" },
      { key: "spacing", color: "var(--color-cyan)" },
      { key: "hits" },
      { key: "ratio", color: "var(--color-amber)" },
    ],
    controls: [{ key: "pressure" }, { key: "vessel" }, { key: "gas" }],
    formulas: [
      { key: "path", tex: "\\lambda = \\dfrac{k_B T}{\\sqrt2\\,\\pi d^2 P}" },
      { key: "ratio", tex: "\\mathrm{Kn} = \\dfrac{\\lambda}{L}" },
    ],
    trySteps: 4,
    terms: ["mean-free-path", "kinetic-theory", "viscosity"],
    physicists: ["rudolf-clausius", "james-clerk-maxwell"],
    equations: ["mean-free-path", "ideal-gas-number-density"],
    problems: ["pressure-from-molecular-collisions-hard-a-vacuum-chamber"],
  },
};
