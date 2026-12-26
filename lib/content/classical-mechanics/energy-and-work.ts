// Classical mechanics · energy-and-work — equations added to the index after the first pass.
// The topic's older entries (work-constant-force, kinetic-energy, …) are inline in ../equations.ts.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const TOPIC = "energy-and-work";
const GRAVITY = { key: "g", tex: "g", unit: "m/s²", value: "9.80665" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "work-variable-force",
    latex: "W = \\int F(x)\\,dx",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "W", tex: "W", unit: "J" },
      { key: "F", tex: "F(x)", unit: "N" },
      { key: "x", tex: "x", unit: "m" },
    ],
    forms: [],
    relatedEquations: ["work-constant-force", "spring-potential-energy", "work-energy-theorem"],
    terms: ["work"],
  },
  {
    slug: "mechanical-energy-conservation",
    latex: "\\tfrac{1}{2} m v^2 + m g y = m g h",
    relatedTopicSlugs: [TOPIC],
    kind: "law",
    symbols: [
      { key: "m", tex: "m", unit: "kg" },
      { key: "v", tex: "v", unit: "m/s" },
      GRAVITY,
      { key: "y", tex: "y", unit: "m" },
      { key: "h", tex: "h", unit: "m" },
    ],
    forms: [
      { solvesFor: "v", tex: "v = \\sqrt{2g\\,(h - y)}" },
      { solvesFor: "y", tex: "y = h - \\frac{v^2}{2g}" },
      { solvesFor: "h", tex: "h = y + \\frac{v^2}{2g}" },
    ],
    relatedEquations: ["kinetic-energy", "gravitational-potential-energy", "speed-from-fall-height", "pendulum-energy-conservation", "force-from-potential-energy"],
    terms: ["conservation-of-energy", "kinetic-energy", "potential-energy"],
  },
  {
    slug: "speed-from-fall-height",
    latex: "v = \\sqrt{2 g h}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "v", tex: "v", unit: "m/s" },
      GRAVITY,
      { key: "h", tex: "h", unit: "m" },
    ],
    forms: [
      { solvesFor: "h", tex: "h = \\frac{v^2}{2g}" },
      { solvesFor: "g", tex: "g = \\frac{v^2}{2h}" },
    ],
    relatedEquations: ["mechanical-energy-conservation", "work-energy-theorem", "free-fall-time", "kinematic-v-squared"],
    terms: ["conservation-of-energy", "free-fall"],
  },
  {
    slug: "force-from-potential-energy",
    latex: "F = -\\frac{dU}{dx}",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "F", tex: "F", unit: "N" },
      { key: "U", tex: "U", unit: "J" },
      { key: "x", tex: "x", unit: "m" },
    ],
    forms: [],
    relatedEquations: ["gravitational-potential-energy", "spring-potential-energy", "mechanical-energy-conservation", "work-variable-force"],
    terms: ["potential-energy", "conservation-of-energy"],
  },
];
