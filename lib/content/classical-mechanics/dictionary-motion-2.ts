// Classical mechanics § 01 · dictionary-motion-2 — structure only: figure guides, equations, problems.
// Figures of the dictionary articles vector, parabola, range, monkey-and-hunter and weight.
// Wording lives in messages/<locale>/scenes.json. Standards: docs/classical-mechanics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  VectorAngleScene: {
    namespace: "vectorAngle",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "sum", color: "var(--color-cyan)" }, { key: "limits" }, { key: "direction" }],
    controls: [
      { key: "angle", color: "var(--color-amber)" },
      { key: "a", color: "var(--color-mint)" },
      { key: "b", color: "var(--color-purple)" },
    ],
    formulas: [
      {
        key: "length",
        tex: "|\\mathbf a + \\mathbf b| = \\sqrt{a^2 + b^2 + 2ab\\cos\\varphi}",
      },
      { key: "limits", tex: "|a - b| \\le |\\mathbf a + \\mathbf b| \\le a + b" },
    ],
    trySteps: 4,
    terms: ["vector", "force", "velocity"],
    physicists: [],
    equations: ["vector-addition", "vector-magnitude"],
    problems: [],
  },
  ParabolaFocusScene: {
    namespace: "parabolaFocus",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "toFocus", color: "var(--color-cyan)" },
      { key: "toLine", color: "var(--color-magenta)" },
      { key: "path", color: "var(--color-amber)" },
    ],
    controls: [{ key: "point" }, { key: "focal" }, { key: "scrub" }],
    formulas: [
      { key: "definition", tex: "|PF| = |Pd|" },
      { key: "curve", tex: "y = \\dfrac{x^2}{4f}" },
      { key: "path", tex: "(H - y) + (y + f) = H + f" },
    ],
    trySteps: 4,
    terms: ["parabola", "focus", "telescope"],
    physicists: [],
    equations: [],
    problems: [],
  },
  ThrowEllipseScene: {
    namespace: "throwEllipse",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "flat", color: "var(--color-magenta)" },
      { key: "round", color: "var(--color-cyan)" },
      { key: "extra" },
      { key: "eccentricity", color: "var(--color-amber)" },
    ],
    controls: [{ key: "speed" }, { key: "view" }],
    formulas: [
      { key: "flat", tex: "R_{45} = \\dfrac{v^2}{g}" },
      {
        key: "eccentricity",
        tex: "e = \\sqrt{1 - \\tfrac12\\,\\lambda\\,(2 - \\lambda)}, \\qquad \\lambda = \\dfrac{v^2 R}{GM}",
      },
    ],
    trySteps: 4,
    terms: ["parabola", "ellipse", "eccentricity", "focus"],
    physicists: ["isaac-newton"],
    equations: ["projectile-trajectory", "projectile-range"],
    problems: [],
  },
  RangeSpeedScene: {
    namespace: "rangeSpeed",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "range", color: "var(--color-cyan)" },
      { key: "doubled", color: "var(--color-amber)" },
      { key: "free" },
    ],
    controls: [{ key: "ball" }, { key: "speed" }, { key: "angle" }],
    formulas: [
      { key: "range", tex: "R = \\dfrac{v_0^2 \\sin 2\\theta}{g}" },
      { key: "drag", tex: "F_d = m g\\left(\\dfrac{v}{v_t}\\right)^2" },
    ],
    trySteps: 4,
    terms: ["range", "drag", "terminal-velocity"],
    physicists: [],
    equations: ["projectile-range", "drag-force-quadratic", "terminal-velocity"],
    problems: ["vectors-and-projectile-motion-easy-range-given-angle-and-speed"],
  },
  MonkeyHeightsScene: {
    namespace: "monkeyHeights",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "meet" },
      { key: "dart", color: "var(--color-cyan)" },
      { key: "monkey", color: "var(--color-amber)" },
      { key: "miss", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "speed" }, { key: "delay" }, { key: "gravity" }, { key: "scrub" }],
    formulas: [
      { key: "gap", tex: "y_{\\text{monkey}} - y_{\\text{dart}} = H\\left(1 - \\dfrac{t}{T}\\right)" },
      { key: "late", tex: "\\Delta y = g\\left(T\\tau - \\tfrac12\\tau^2\\right)" },
    ],
    trySteps: 4,
    terms: ["monkey-and-hunter", "free-fall", "projectile-motion"],
    physicists: [],
    equations: ["projectile-position", "velocity-decomposition"],
    problems: ["vectors-and-projectile-motion-exam-position-and-speed-mid-flight"],
  },
  LiftScaleScene: {
    namespace: "liftScale",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "weight", color: "var(--color-magenta)" },
      { key: "reading", color: "var(--color-cyan)" },
      { key: "kilograms" },
      { key: "acceleration" },
      { key: "velocity" },
    ],
    controls: [{ key: "ride" }, { key: "push" }, { key: "scrub" }],
    formulas: [
      { key: "weight", tex: "W = m g" },
      { key: "scale", tex: "N = m\\,(g + a)" },
    ],
    trySteps: 4,
    terms: ["weight", "normal-force", "free-fall"],
    physicists: ["isaac-newton"],
    equations: ["weight-equation", "apparent-weight", "newtons-second-law"],
    problems: ["newtons-three-laws-hard-elevator-apparent-weight"],
  },
  WeightHeightScene: {
    namespace: "weightHeight",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "weight", color: "var(--color-magenta)" },
      { key: "reading", color: "var(--color-cyan)" },
      { key: "speed", color: "var(--color-amber)" },
    ],
    controls: [{ key: "support" }, { key: "height" }, { key: "places" }],
    formulas: [
      { key: "height", tex: "W = W_0\\left(\\dfrac{R}{R + h}\\right)^2" },
      { key: "orbit", tex: "W = \\dfrac{m v^2}{R + h} \\quad\\Rightarrow\\quad N = 0" },
    ],
    trySteps: 4,
    terms: ["weight", "inverse-square-law", "centripetal-force"],
    physicists: ["isaac-newton"],
    equations: ["weight-equation", "circular-orbit-speed"],
    problems: [],
  },
};

export const equations: readonly Equation[] = [
];

export const problems: readonly Problem[] = [
];
