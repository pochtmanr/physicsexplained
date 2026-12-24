// Classical mechanics § 01 · dictionary-motion-1 — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/classical-mechanics/<topic>/<id>.json. Standards: docs/classical-mechanics/charter.md.
// Terms: velocity, derivative, free-fall, gravitational-acceleration, kinematic-equations.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  LapVelocityScene: {
    namespace: "lapVelocity",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "distance", color: "var(--color-cyan)" },
      { key: "displacement", color: "var(--color-amber)" },
      { key: "speed", color: "var(--color-mint)" },
      { key: "averageVelocity", color: "var(--color-amber)" },
      { key: "fast" },
    ],
    controls: [{ key: "pace" }, { key: "scrub" }],
    formulas: [
      { key: "speed", tex: "\\text{average speed} = \\dfrac{s}{\\Delta t}" },
      { key: "velocity", tex: "\\bar{\\mathbf v} = \\dfrac{\\Delta \\mathbf r}{\\Delta t}" },
    ],
    trySteps: 3,
    terms: ["velocity", "vector", "angular-velocity"],
    physicists: ["galileo-galilei"],
    equations: ["velocity-definition", "tangential-speed"],
    problems: ["motion-in-a-straight-line-easy-distance-from-velocity-time"],
  },
  RelativeVelocityScene: {
    namespace: "relativeVelocity",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "seenA", color: "var(--color-cyan)" },
      { key: "seenB", color: "var(--color-amber)" },
      { key: "road" },
      { key: "relative" },
      { key: "meeting" },
    ],
    controls: [{ key: "frame" }, { key: "speedA" }, { key: "speedB" }, { key: "scrub" }],
    formulas: [
      { key: "seen", tex: "v' = v - u" },
      { key: "relative", tex: "v_{AB} = v_A - v_B" },
    ],
    trySteps: 4,
    terms: ["velocity", "inertial-frame", "vector"],
    physicists: ["galileo-galilei"],
    equations: ["relative-velocity-1d", "velocity-definition"],
    problems: ["motion-in-a-straight-line-challenge-two-trains-meeting"],
  },
  DerivativeCurveScene: {
    namespace: "derivativeCurve",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "height", color: "var(--color-cyan)" },
      { key: "slope", color: "var(--color-amber)" },
      { key: "derivative", color: "var(--color-amber)" },
    ],
    controls: [{ key: "curve" }, { key: "point" }],
    formulas: [
      { key: "definition", tex: "f'(x) = \\lim_{h \\to 0} \\dfrac{f(x + h) - f(x)}{h}" },
      { key: "square", tex: "\\dfrac{(x + h)^2 - x^2}{h} = 2x + h \\;\\to\\; 2x" },
    ],
    trySteps: 4,
    terms: ["derivative", "velocity", "acceleration"],
    physicists: ["isaac-newton", "gottfried-wilhelm-leibniz"],
    equations: ["velocity-definition", "acceleration-definition"],
    problems: [],
  },
  FallWorldsScene: {
    namespace: "fallWorlds",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "gravity", color: "var(--color-cyan)" },
      { key: "speed", color: "var(--color-cyan)" },
      { key: "fallTime" },
      { key: "impact" },
      { key: "marks", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "world" }, { key: "height" }, { key: "scrub" }],
    formulas: [
      { key: "distance", tex: "h = \\tfrac{1}{2}\\,g\\,t^2" },
      { key: "time", tex: "t = \\sqrt{\\dfrac{2h}{g}}" },
      { key: "impact", tex: "v = \\sqrt{2gh}" },
    ],
    trySteps: 4,
    terms: ["free-fall", "gravitational-acceleration", "kinematic-equations"],
    physicists: ["galileo-galilei"],
    equations: ["free-fall-time", "free-fall-acceleration", "kinematic-v-squared"],
    problems: [],
  },
  GravityLatitudeScene: {
    namespace: "gravityLatitude",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "gravity", color: "var(--color-cyan)" },
      { key: "standard" },
      { key: "clock" },
      { key: "seaLevel" },
    ],
    controls: [{ key: "latitude" }, { key: "height", color: "var(--color-amber)" }],
    formulas: [
      {
        key: "normal",
        tex: "g(\\varphi) = g_e\\,\\dfrac{1 + k\\sin^2\\varphi}{\\sqrt{1 - e^2\\sin^2\\varphi}}",
      },
      { key: "clock", tex: "T = 2\\pi\\sqrt{\\dfrac{L}{g}}" },
    ],
    trySteps: 4,
    terms: ["gravitational-acceleration", "centrifugal-force", "pendulum-clock"],
    physicists: ["christiaan-huygens", "isaac-newton"],
    equations: ["free-fall-acceleration", "small-angle-pendulum-period", "centrifugal-force"],
    problems: ["the-simple-pendulum-hard-clock-loses-time-in-cayenne"],
  },
  GravityDepthScene: {
    namespace: "gravityDepth",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "gravity", color: "var(--color-cyan)" },
      { key: "mass" },
      { key: "place" },
      { key: "outside", color: "var(--color-cyan)" },
      { key: "uniform" },
    ],
    controls: [{ key: "distance" }],
    formulas: [
      { key: "inside", tex: "g(r) = \\dfrac{G\\,M(r)}{r^2}" },
      { key: "outside", tex: "g(r) = \\dfrac{GM}{r^2}" },
    ],
    trySteps: 4,
    terms: ["gravitational-acceleration", "gravitational-field"],
    physicists: ["isaac-newton"],
    equations: ["free-fall-acceleration", "gravitational-potential-energy"],
    problems: [],
  },
  BrakingGraphsScene: {
    namespace: "brakingGraphs",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "speed", color: "var(--color-cyan)" },
      { key: "covered", color: "var(--color-amber)" },
      { key: "time" },
      { key: "distance" },
      { key: "line", color: "var(--color-cyan)" },
      { key: "curve", color: "var(--color-cyan)" },
      { key: "half" },
    ],
    controls: [{ key: "start" }, { key: "braking" }, { key: "scrub" }],
    formulas: [
      { key: "time", tex: "v = v_0 + at" },
      { key: "distance", tex: "v^2 = v_0^2 + 2a\\,(x - x_0)" },
    ],
    trySteps: 3,
    terms: ["kinematic-equations", "acceleration", "kinetic-energy"],
    physicists: ["galileo-galilei"],
    equations: ["velocity-time-relation", "kinematic-v-squared", "position-time-relation"],
    problems: ["motion-in-a-straight-line-hard-stopping-distance-with-reaction-time"],
  },
};

export const equations: readonly Equation[] = [
];

export const problems: readonly Problem[] = [
];
