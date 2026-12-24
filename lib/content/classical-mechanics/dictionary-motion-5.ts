// Classical mechanics § 01 · dictionary-motion-5 — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/classical-mechanics/<topic>/<id>.json. Standards: docs/classical-mechanics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const LIFT = "non-inertial-frames-easy-apparent-weight-in-a-rising-lift";
const CAR = "non-inertial-frames-medium-pendulum-in-an-accelerating-car";
const TURNTABLE = "non-inertial-frames-exam-coriolis-and-centrifugal-on-a-turntable";
const PARIS = "non-inertial-frames-challenge-foucault-pendulum-in-paris";

export const guides: Readonly<Record<string, FigureGuide>> = {
  FreeBallFramesScene: {
    namespace: "freeBallFrames",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "track", color: "var(--color-cyan)" },
      { key: "carriage", color: "var(--color-magenta)" },
      { key: "kind" },
    ],
    controls: [{ key: "train" }, { key: "acceleration" }, { key: "scrub" }],
    formulas: [
      { key: "velocity", tex: "v_{\\text{car}} = v - v_{\\text{train}}" },
      { key: "acceleration", tex: "a_{\\text{car}} = a - a_{\\text{train}}" },
    ],
    trySteps: 3,
    terms: ["inertial-frame", "fictitious-force", "velocity", "inertia"],
    physicists: ["galileo-galilei", "isaac-newton"],
    equations: ["newtons-first-law", "fictitious-force-linear"],
    problems: [CAR],
  },
  HangingLampScene: {
    namespace: "hangingLamp",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "tilt", color: "var(--color-cyan)" },
      { key: "weight", color: "var(--color-cyan)" },
      { key: "tension", color: "var(--color-mint)" },
      { key: "fictitious", color: "var(--color-amber)" },
      { key: "net", color: "var(--color-magenta)" },
      { key: "balloon", color: "var(--color-purple)" },
    ],
    controls: [{ key: "frame" }, { key: "acceleration" }],
    formulas: [
      { key: "fictitious", tex: "\\mathbf F_{\\text{fict}} = -m\\,\\mathbf a_{\\text{frame}}" },
      { key: "tilt", tex: "\\tan\\theta = \\dfrac{a}{g}" },
    ],
    trySteps: 3,
    terms: ["fictitious-force", "inertial-frame", "weight"],
    physicists: ["jean-d-alembert"],
    equations: ["fictitious-force-linear", "accelerating-frame-tilt"],
    problems: [CAR, LIFT],
  },
  SpinningWaterScene: {
    namespace: "spinningWater",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "outward", color: "var(--color-amber)" },
      { key: "slope" },
      { key: "rise", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "spin" }, { key: "distance" }],
    formulas: [
      { key: "slope", tex: "\\tan\\theta = \\dfrac{\\Omega^2 r}{g}" },
      { key: "surface", tex: "h = \\dfrac{\\Omega^2 r^2}{2g}" },
    ],
    trySteps: 3,
    terms: ["centrifugal-force", "fictitious-force", "angular-velocity"],
    physicists: ["isaac-newton"],
    equations: ["centrifugal-force", "accelerating-frame-tilt"],
    problems: [TURNTABLE],
  },
  LatitudeConeScene: {
    namespace: "latitudeCone",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "turned", color: "var(--color-magenta)" },
      { key: "sector", color: "var(--color-amber)" },
    ],
    controls: [{ key: "latitude" }, { key: "scrub" }],
    formulas: [
      { key: "sector", tex: "\\dfrac{2\\pi R\\cos\\varphi}{R\\cot\\varphi} = 2\\pi\\sin\\varphi" },
      { key: "period", tex: "T_F = \\dfrac{T_{\\text{sid}}}{\\sin\\varphi}" },
    ],
    trySteps: 3,
    terms: ["foucault-pendulum", "inertial-frame", "angular-velocity"],
    physicists: ["leon-foucault"],
    equations: ["foucault-period"],
    problems: [PARIS],
  },
};

export const equations: readonly Equation[] = [
];

export const problems: readonly Problem[] = [
];
