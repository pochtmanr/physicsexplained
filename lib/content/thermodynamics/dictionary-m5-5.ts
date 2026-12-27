// Guides of the figures that only dictionary articles of wave 5, term set 5, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

const CYAN = "var(--color-cyan)";
const AMBER = "var(--color-amber)";
const MAGENTA = "var(--color-magenta)";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // brownian-motion
  WanderOrSinkScene: {
    namespace: "wanderOrSink",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "wander", color: CYAN }, { key: "sink", color: MAGENTA }, { key: "even" }],
    controls: [{ key: "size" }, { key: "time" }, { key: "stuff" }],
    formulas: [
      { key: "wander", tex: "\\sqrt{\\langle x^2 \\rangle} = \\sqrt{\\dfrac{2 k_B T\\,t}{3\\pi\\eta d}}" },
      { key: "sink", tex: "h = \\dfrac{\\Delta\\rho\\, g\\, d^2}{18\\,\\eta}\\,t" },
    ],
    trySteps: 4,
    terms: ["brownian-motion", "stokes-law", "terminal-velocity", "viscosity", "einstein-relation"],
    physicists: ["robert-brown", "george-gabriel-stokes", "jean-baptiste-perrin"],
    equations: ["brownian-mean-square-displacement", "stokes-einstein-relation"],
    problems: [],
  },
  // random-walk
  CoinWalkScene: {
    namespace: "coinWalk",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "steps" },
      { key: "law", color: AMBER },
      { key: "spread", color: CYAN },
      { key: "mean" },
      { key: "place", color: MAGENTA },
    ],
    controls: [{ key: "walkers" }, { key: "followed" }, { key: "fresh" }],
    formulas: [
      { key: "rms", tex: "\\sqrt{\\langle x^2 \\rangle} = \\ell\\sqrt N" },
      { key: "bell", tex: "p(x) = \\dfrac{1}{\\ell\\sqrt{2\\pi N}}\\,e^{-x^2/2N\\ell^2}" },
    ],
    trySteps: 4,
    terms: ["random-walk", "diffusion", "brownian-motion", "fluctuation"],
    physicists: ["albert-einstein", "marian-smoluchowski", "john-william-strutt-rayleigh"],
    equations: ["random-walk-distance"],
    problems: [],
  },
  WayHomeScene: {
    namespace: "wayHome",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "line", color: CYAN }, { key: "plane", color: AMBER }, { key: "space", color: MAGENTA }, { key: "limit" }],
    controls: [{ key: "steps" }],
    formulas: [{ key: "line", tex: "P_N \\approx \\sqrt{\\dfrac{2}{\\pi N}}" }],
    trySteps: 4,
    terms: ["random-walk", "poincare-recurrence", "diffusion"],
    physicists: [],
    equations: ["random-walk-distance"],
    problems: [],
  },
  // diffusion
  SpreadingDyeScene: {
    namespace: "spreadingDye",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "time" },
      { key: "over" },
      { key: "back" },
      { key: "clear", color: CYAN },
      { key: "fick", color: AMBER },
    ],
    controls: [{ key: "grains" }, { key: "substance" }],
    formulas: [
      { key: "flux", tex: "J = -D\\,\\dfrac{\\partial c}{\\partial x}" },
      { key: "change", tex: "\\dfrac{\\partial c}{\\partial t} = D\\,\\dfrac{\\partial^2 c}{\\partial x^2}" },
    ],
    trySteps: 4,
    terms: ["diffusion", "random-walk", "irreversible-process", "entropy-of-mixing"],
    physicists: ["albert-einstein", "joseph-fourier"],
    equations: ["brownian-mean-square-displacement"],
    problems: [],
  },
  DiffusionClockScene: {
    namespace: "diffusionClock",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "diffusion", color: CYAN }, { key: "carried", color: AMBER }, { key: "even" }],
    controls: [{ key: "distance" }, { key: "current" }, { key: "substance" }],
    formulas: [
      { key: "time", tex: "t = \\dfrac{L^2}{2D}" },
      { key: "even", tex: "L = \\dfrac{2D}{v}" },
    ],
    trySteps: 4,
    terms: ["diffusion", "convection", "random-walk", "einstein-relation"],
    physicists: ["albert-einstein"],
    equations: ["brownian-mean-square-displacement"],
    problems: [],
  },
  // einstein-relation
  PushedCloudScene: {
    namespace: "pushedCloud",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "mobility", color: MAGENTA },
      { key: "spread", color: CYAN },
      { key: "ratio" },
      { key: "thermal", color: AMBER },
    ],
    controls: [{ key: "force" }, { key: "viscosity" }, { key: "temperature" }, { key: "run" }],
    formulas: [
      { key: "relation", tex: "D = \\mu\\,k_BT" },
      { key: "sphere", tex: "\\mu = \\dfrac{1}{6\\pi\\eta r}" },
    ],
    trySteps: 4,
    terms: ["einstein-relation", "diffusion", "boltzmann-constant", "stokes-law", "viscosity"],
    physicists: ["albert-einstein"],
    equations: ["einstein-mobility-relation", "stokes-einstein-relation", "brownian-mean-square-displacement"],
    problems: [],
  },
};
