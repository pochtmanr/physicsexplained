// Classical mechanics § 01 · dictionary-motion-3 — figure guides of the terms
// force, mass, inertia, Newton's laws of motion and normal force. Structure only.
// Wording lives in messages/<locale>/scenes.json. Standards: docs/classical-mechanics/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const P_EASY = "newtons-three-laws-easy-acceleration-from-net-force";
const P_FLAT = "newtons-three-laws-medium-friction-on-flat-surface";
const P_LIFT = "newtons-three-laws-hard-elevator-apparent-weight";
const P_INCLINE = "newtons-three-laws-exam-block-on-incline-with-friction";

export const guides: Readonly<Record<string, FigureGuide>> = {
  ForceLawsScene: {
    namespace: "forceLaws",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "force", color: "var(--color-amber)" }],
    controls: [{ key: "law" }, { key: "quantity", color: "var(--color-cyan)" }],
    formulas: [
      { key: "gravity", tex: "F = \\dfrac{G M m}{r^2}" },
      { key: "spring", tex: "F = k x" },
      { key: "drag", tex: "F_d = \\tfrac12\\,\\rho\\,C_d\\,A\\,v^2" },
      { key: "friction", tex: "f_s \\le \\mu_s N,\\qquad f_k = \\mu_k N" },
    ],
    trySteps: 3,
    terms: ["force", "weight", "drag", "static-friction", "kinetic-friction"],
    physicists: ["isaac-newton", "robert-hooke"],
    equations: ["friction-force", "drag-force-quadratic"],
    problems: [P_FLAT],
  },
  NormalForceScene: {
    namespace: "normalForce",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "normal", color: "var(--color-mint)" },
      { key: "weight", color: "var(--color-amber)" },
      { key: "ratio" },
    ],
    controls: [{ key: "kind" }, { key: "amount", color: "var(--color-cyan)" }],
    formulas: [
      { key: "slope", tex: "N = m g\\cos\\theta" },
      { key: "lift", tex: "N = m\\,(g + a)" },
      { key: "hand", tex: "N = m g + P" },
    ],
    trySteps: 3,
    terms: ["normal-force", "weight", "free-fall", "friction"],
    physicists: ["isaac-newton"],
    equations: ["apparent-weight", "net-force-summation"],
    problems: [P_LIFT, P_INCLINE],
  },
  InertialBalanceScene: {
    namespace: "inertialBalance",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "period", color: "var(--color-magenta)" },
      { key: "found", color: "var(--color-cyan)" },
      { key: "scale", color: "var(--color-amber)" },
    ],
    controls: [{ key: "place" }, { key: "mass" }],
    formulas: [
      { key: "period", tex: "T = 2\\pi\\sqrt{\\dfrac{m + m_0}{k}}" },
      { key: "mass", tex: "m = k\\left(\\dfrac{T}{2\\pi}\\right)^{2} - m_0" },
    ],
    trySteps: 3,
    terms: ["mass", "inertia", "weight", "free-fall"],
    physicists: ["isaac-newton"],
    equations: ["spring-frequency", "newtons-second-law"],
    problems: [P_EASY],
  },
  TwoSlopesScene: {
    namespace: "twoSlopes",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "speed", color: "var(--color-cyan)" },
      { key: "height", color: "var(--color-mint)" },
      { key: "distance" },
    ],
    controls: [{ key: "rise" }, { key: "scrub" }],
    formulas: [
      { key: "accel", tex: "a = \\tfrac57\\,g\\sin\\theta" },
      { key: "distance", tex: "d = \\dfrac{h}{\\sin\\beta}" },
    ],
    trySteps: 3,
    terms: ["inertia", "newtons-laws-of-motion", "acceleration", "conservation-of-energy"],
    physicists: ["galileo-galilei", "isaac-newton"],
    equations: ["newtons-first-law", "incline-acceleration"],
    problems: [],
  },
  CollisionLawsScene: {
    namespace: "collisionLaws",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "forceA", color: "var(--color-amber)" },
      { key: "forceB", color: "var(--color-cyan)" },
      { key: "momentumA", color: "var(--color-amber)" },
      { key: "momentumB", color: "var(--color-cyan)" },
      { key: "total", color: "var(--color-mint)" },
      { key: "peak" },
    ],
    controls: [{ key: "massB" }, { key: "stiffness" }, { key: "scrub" }, { key: "rate" }],
    formulas: [
      { key: "third", tex: "\\mathbf F_{AB} = -\\,\\mathbf F_{BA}" },
      { key: "second", tex: "\\Delta\\mathbf p = \\int \\sum\\mathbf F\\,dt" },
    ],
    trySteps: 3,
    terms: ["newtons-laws-of-motion", "momentum", "force", "elastic-collision"],
    physicists: ["isaac-newton", "john-wallis", "christiaan-huygens"],
    equations: ["newtons-second-law-momentum", "newtons-third-law", "momentum-conservation"],
    problems: [],
  },
};

export const equations: readonly Equation[] = [];

export const problems: readonly Problem[] = [];
