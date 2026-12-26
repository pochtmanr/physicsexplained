// Classical mechanics · rolling-motion — equations for the index.
// The rolling constraint and the shape-factor form of the energy are in
// torque-and-rotational-dynamics.ts and moment-of-inertia.ts; the acceleration
// down a slope is `incline-acceleration` in motion-in-a-straight-line.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const TOPIC = "rolling-motion";

export const equations: readonly Equation[] = [
  {
    slug: "rolling-kinetic-energy-sum",
    latex: "KE = \\tfrac{1}{2} m v^2 + \\tfrac{1}{2} I \\omega^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "KE", tex: "KE", unit: "J" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "v", unit: "m/s" },
      { key: "I", tex: "I", unit: "kg·m²" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
    ],
    forms: [
      { solvesFor: "v", tex: "v = \\sqrt{\\frac{2\\,KE - I\\omega^2}{m}}" },
      { solvesFor: "omega", tex: "\\omega = \\sqrt{\\frac{2\\,KE - m v^2}{I}}" },
    ],
    relatedEquations: ["rolling-kinetic-energy", "kinetic-energy", "rotational-kinetic-energy", "rolling-without-slipping"],
    terms: ["kinetic-energy", "moment-of-inertia", "rolling-without-slipping"],
  },
  {
    slug: "rolling-required-friction",
    latex: "\\mu_{\\text{req}} = \\frac{k\\tan\\theta}{1 + k},\\qquad k = \\frac{I}{m R^2}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "mu_req", tex: "\\mu_{\\text{req}}", unit: "1" },
      { key: "k", tex: "k", unit: "1" },
      { key: "theta", tex: "\\theta", unit: "rad" },
      { key: "I", tex: "I", unit: "kg·m²" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "R", tex: "R", unit: "m" },
    ],
    forms: [
      { solvesFor: "theta", tex: "\\theta = \\arctan\\frac{\\mu_{\\text{req}}\\,(1 + k)}{k}" },
      { solvesFor: "k", tex: "k = \\frac{\\mu_{\\text{req}}}{\\tan\\theta - \\mu_{\\text{req}}}" },
    ],
    relatedEquations: ["incline-acceleration", "static-friction", "angle-of-repose", "rolling-without-slipping"],
    terms: ["static-friction", "rolling-without-slipping", "moment-of-inertia"],
  },
];
