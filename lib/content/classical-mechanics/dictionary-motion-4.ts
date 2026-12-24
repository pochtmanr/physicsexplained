// Classical mechanics § 01 · dictionary-motion-4 — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/classical-mechanics/<topic>/<id>.json. Standards: docs/classical-mechanics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  FrictionContactScene: {
    namespace: "frictionContact",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "area", color: "var(--color-magenta)" }, { key: "fraction" }, { key: "friction" }],
    controls: [{ key: "face", color: "var(--color-cyan)" }, { key: "load", color: "var(--color-amber)" }],
    formulas: [
      { key: "area", tex: "A_{\\text{true}} = \\dfrac{N}{H}" },
      { key: "law", tex: "f_k = \\mu_k N" },
    ],
    trySteps: 3,
    terms: ["friction", "normal-force", "kinetic-friction"],
    physicists: ["guillaume-amontons"],
    equations: ["friction-force", "kinetic-friction"],
    problems: ["friction-and-drag-easy-friction-force-on-flat-surface"],
  },
  StaticRestScene: {
    namespace: "staticRest",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "coefficient", color: "var(--color-magenta)" }, { key: "state", color: "var(--color-cyan)" }],
    controls: [{ key: "pair" }, { key: "rest" }, { key: "pull", color: "var(--color-amber)" }],
    formulas: [
      { key: "limit", tex: "f_s \\le \\mu_s N" },
      { key: "start", tex: "\\mu_s = \\dfrac{F_{\\text{start}}}{N}" },
    ],
    trySteps: 3,
    terms: ["static-friction", "friction", "normal-force"],
    physicists: ["charles-augustin-de-coulomb", "guillaume-amontons"],
    equations: ["static-friction"],
    problems: [],
  },
  SlidingStopScene: {
    namespace: "slidingStop",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "friction", color: "var(--color-magenta)" }, { key: "kinetic", color: "var(--color-cyan)" }, { key: "heat", color: "var(--color-orange)" }, { key: "distance" }],
    controls: [{ key: "speed" }, { key: "mu" }, { key: "mass" }, { key: "scrub" }],
    formulas: [
      { key: "force", tex: "f_k = \\mu_k N = \\mu_k m g" },
      { key: "distance", tex: "d = \\dfrac{v_0^2}{2\\mu_k g}" },
    ],
    trySteps: 3,
    terms: ["kinetic-friction", "kinetic-energy", "acceleration"],
    physicists: ["guillaume-amontons"],
    equations: ["kinetic-friction"],
    problems: ["friction-and-drag-challenge-stopping-distance-on-rough-floor"],
  },
  BrakeFrictionScene: {
    namespace: "brakeFriction",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "measured", color: "var(--color-magenta)" }, { key: "constant", color: "var(--color-amber)" }],
    controls: [{ key: "speed" }, { key: "clamp" }, { key: "scrub" }],
    formulas: [
      { key: "fit", tex: "\\mu_k(V) = \\dfrac{0.326}{1 + 0.03532\\,V}" },
      { key: "slowing", tex: "a = \\mu_k(v)\\,c\\,g" },
    ],
    trySteps: 3,
    terms: ["kinetic-friction", "acceleration"],
    physicists: ["charles-augustin-de-coulomb"],
    equations: ["kinetic-friction"],
    problems: ["friction-and-drag-challenge-stopping-distance-on-rough-floor"],
  },
  CyclistDragScene: {
    namespace: "cyclistDrag",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "air", color: "var(--color-magenta)" }, { key: "rolling", color: "var(--color-amber)" }, { key: "power", color: "var(--color-cyan)" }],
    controls: [{ key: "rider" }, { key: "speed" }, { key: "wind" }],
    formulas: [
      { key: "drag", tex: "F_d = \\tfrac12\\,\\rho\\,C_d A\\,(v + w)^2" },
      { key: "power", tex: "P = (F_d + F_r)\\,v" },
    ],
    trySteps: 3,
    terms: ["drag", "drag-coefficient"],
    physicists: ["isaac-newton"],
    equations: ["drag-force-quadratic"],
    problems: ["friction-and-drag-exam-terminal-velocity-quadratic-drag"],
  },
  SphereDragScene: {
    namespace: "sphereDrag",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "coefficient", color: "var(--color-magenta)" }, { key: "stokes", color: "var(--color-cyan)" }, { key: "crisis", color: "var(--color-orange)" }],
    controls: [{ key: "ball" }, { key: "reynolds" }],
    formulas: [
      { key: "definition", tex: "C_d = \\dfrac{2F_d}{\\rho A v^2}" },
      { key: "stokes", tex: "C_d = \\dfrac{24}{\\mathrm{Re}}" },
      { key: "reynolds", tex: "\\mathrm{Re} = \\dfrac{\\rho v L}{\\eta}" },
    ],
    trySteps: 3,
    terms: ["drag-coefficient", "reynolds-number", "stokes-law"],
    physicists: ["george-gabriel-stokes", "osborne-reynolds"],
    equations: ["drag-force-quadratic", "reynolds-number"],
    problems: [],
  },
  DragShapesScene: {
    namespace: "dragShapes",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "force", color: "var(--color-magenta)" }, { key: "disc", color: "var(--color-amber)" }],
    controls: [{ key: "shape", color: "var(--color-cyan)" }, { key: "speed" }, { key: "width" }],
    formulas: [
      { key: "force", tex: "F_d = \\tfrac12\\,\\rho\\,C_d A\\,v^2" },
      { key: "disc", tex: "D_{\\text{disc}} = D\\sqrt{\\dfrac{C_d}{1.1}}" },
    ],
    trySteps: 3,
    terms: ["drag-coefficient", "drag"],
    physicists: ["isaac-newton"],
    equations: ["drag-force-quadratic"],
    problems: [],
  },
  FallingBallScene: {
    namespace: "fallingBall",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "time", color: "var(--color-mint)" }, { key: "speed", color: "var(--color-cyan)" }, { key: "computed", color: "var(--color-amber)" }, { key: "stokes", color: "var(--color-amber)" }],
    controls: [{ key: "liquid" }, { key: "size" }, { key: "scrub" }],
    formulas: [
      { key: "speed", tex: "v_t = \\dfrac{2 r^2 (\\rho_s - \\rho)\\,g}{9\\eta}" },
      { key: "viscosity", tex: "\\eta = \\dfrac{2 r^2 (\\rho_s - \\rho)\\,g}{9 v_t}" },
    ],
    trySteps: 3,
    terms: ["stokes-law", "viscosity", "terminal-velocity", "reynolds-number"],
    physicists: ["george-gabriel-stokes"],
    equations: ["drag-force-linear", "terminal-velocity"],
    problems: ["friction-and-drag-hard-terminal-velocity-stokes-sphere"],
  },
  OilDropScene: {
    namespace: "oilDrop",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "fall", color: "var(--color-mint)" }, { key: "rise", color: "var(--color-cyan)" }, { key: "weight", color: "var(--color-amber)" }, { key: "field", color: "var(--color-magenta)" }],
    controls: [{ key: "charges" }, { key: "scrub" }],
    formulas: [
      { key: "fall", tex: "m' g = \\dfrac{6\\pi\\eta r\\,v_{\\text{fall}}}{1 + A\\ell/r}" },
      { key: "charge", tex: "n e = \\dfrac{m' g\\,d}{V}\\,\\dfrac{v_{\\text{fall}} + v_{\\text{rise}}}{v_{\\text{fall}}}" },
    ],
    trySteps: 3,
    terms: ["stokes-law", "electric-charge", "terminal-velocity"],
    physicists: ["robert-millikan", "george-gabriel-stokes"],
    equations: ["drag-force-linear"],
    problems: [],
  },
};

export const equations: readonly Equation[] = [
];

export const problems: readonly Problem[] = [
];
