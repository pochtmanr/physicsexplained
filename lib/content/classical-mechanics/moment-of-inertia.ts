// Classical mechanics · moment-of-inertia — equations for the index.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation, EquationForm } from "../types";

const TOPIC = "moment-of-inertia";
const INERTIA = { key: "I", tex: "I", unit: "kg·m²" } as const;
const MASS = { key: "m", tex: "m", unit: "kg" } as const;
const RADIUS = { key: "R", tex: "R", unit: "m" } as const;

/** I = c·m·R² for a body of one radius: the two rearrangements. */
function radiusForms(inverse: string): EquationForm[] {
  return [
    { solvesFor: "m", tex: `m = \\frac{${inverse}\\,I}{R^2}` },
    { solvesFor: "R", tex: `R = \\sqrt{\\frac{${inverse}\\,I}{m}}` },
  ];
}

const SHAPES = ["moment-of-inertia-thin-rod-centre", "moment-of-inertia-thin-rod-end", "moment-of-inertia-ring", "moment-of-inertia-solid-disk", "moment-of-inertia-solid-sphere", "moment-of-inertia-spherical-shell", "moment-of-inertia-rectangular-plate"];
const otherShapes = (slug: string) => SHAPES.filter((s) => s !== slug).slice(0, 3);

export const equations: readonly Equation[] = [
  {
    slug: "moment-of-inertia-integral",
    latex: "I = \\int r^2\\,dm",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [INERTIA, { key: "r", tex: "r", unit: "m" }, { key: "dm", tex: "dm", unit: "kg" }],
    forms: [],
    relatedEquations: ["parallel-axis-theorem", "radius-of-gyration", "inertia-tensor", "rotational-second-law", "angular-momentum-rigid"],
    terms: ["moment-of-inertia"],
  },
  {
    slug: "moment-of-inertia-thin-rod-centre",
    latex: "I = \\tfrac{1}{12}\\,m L^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [INERTIA, MASS, { key: "L", tex: "L", unit: "m" }],
    forms: [
      { solvesFor: "m", tex: "m = \\frac{12\\,I}{L^2}" },
      { solvesFor: "L", tex: "L = \\sqrt{\\frac{12\\,I}{m}}" },
    ],
    relatedEquations: ["moment-of-inertia-integral", "moment-of-inertia-thin-rod-end", "parallel-axis-theorem"],
    terms: ["moment-of-inertia"],
  },
  {
    slug: "moment-of-inertia-thin-rod-end",
    latex: "I = \\tfrac{1}{3}\\,m L^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [INERTIA, MASS, { key: "L", tex: "L", unit: "m" }],
    forms: [
      { solvesFor: "m", tex: "m = \\frac{3\\,I}{L^2}" },
      { solvesFor: "L", tex: "L = \\sqrt{\\frac{3\\,I}{m}}" },
    ],
    relatedEquations: ["moment-of-inertia-thin-rod-centre", "parallel-axis-theorem", "moment-of-inertia-integral"],
    terms: ["moment-of-inertia", "parallel-axis-theorem"],
  },
  {
    slug: "moment-of-inertia-ring",
    latex: "I = m R^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [INERTIA, MASS, RADIUS],
    forms: radiusForms(""),
    relatedEquations: ["moment-of-inertia-integral", ...otherShapes("moment-of-inertia-ring")],
    terms: ["moment-of-inertia"],
  },
  {
    slug: "moment-of-inertia-solid-disk",
    latex: "I = \\tfrac{1}{2}\\,m R^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [INERTIA, MASS, RADIUS],
    forms: radiusForms("2"),
    relatedEquations: ["moment-of-inertia-integral", "moment-of-inertia-ring", "perpendicular-axis-theorem", "rolling-kinetic-energy"],
    terms: ["moment-of-inertia"],
  },
  {
    slug: "moment-of-inertia-solid-sphere",
    latex: "I = \\tfrac{2}{5}\\,m R^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [INERTIA, MASS, RADIUS],
    forms: [
      { solvesFor: "m", tex: "m = \\frac{5\\,I}{2R^2}" },
      { solvesFor: "R", tex: "R = \\sqrt{\\frac{5\\,I}{2m}}" },
    ],
    relatedEquations: ["moment-of-inertia-integral", "moment-of-inertia-spherical-shell", "rolling-kinetic-energy", "incline-acceleration"],
    terms: ["moment-of-inertia"],
  },
  {
    slug: "moment-of-inertia-spherical-shell",
    latex: "I = \\tfrac{2}{3}\\,m R^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [INERTIA, MASS, RADIUS],
    forms: [
      { solvesFor: "m", tex: "m = \\frac{3\\,I}{2R^2}" },
      { solvesFor: "R", tex: "R = \\sqrt{\\frac{3\\,I}{2m}}" },
    ],
    relatedEquations: ["moment-of-inertia-integral", "moment-of-inertia-solid-sphere", "moment-of-inertia-ring", "rolling-kinetic-energy"],
    terms: ["moment-of-inertia"],
  },
  {
    slug: "moment-of-inertia-rectangular-plate",
    latex: "I = \\tfrac{1}{12}\\,m\\,(a^2 + b^2)",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [INERTIA, MASS, { key: "a", tex: "a", unit: "m" }, { key: "b", tex: "b", unit: "m" }],
    forms: [{ solvesFor: "m", tex: "m = \\frac{12\\,I}{a^2 + b^2}" }],
    relatedEquations: ["moment-of-inertia-integral", "perpendicular-axis-theorem", "moment-of-inertia-thin-rod-centre"],
    terms: ["moment-of-inertia", "perpendicular-axis-theorem"],
  },
  {
    slug: "parallel-axis-theorem",
    latex: "I = I_{\\text{CM}} + M d^2",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      INERTIA,
      { key: "I_cm", tex: "I_{\\text{CM}}", unit: "kg·m²" },
      { key: "M", tex: "M", unit: "kg" },
      { key: "d", tex: "d", unit: "m" },
    ],
    forms: [
      { solvesFor: "I_cm", tex: "I_{\\text{CM}} = I - M d^2" },
      { solvesFor: "d", tex: "d = \\sqrt{\\frac{I - I_{\\text{CM}}}{M}}" },
      { solvesFor: "M", tex: "M = \\frac{I - I_{\\text{CM}}}{d^2}" },
    ],
    relatedEquations: ["moment-of-inertia-integral", "moment-of-inertia-thin-rod-end", "perpendicular-axis-theorem", "center-of-mass"],
    terms: ["parallel-axis-theorem", "moment-of-inertia", "center-of-mass"],
  },
  {
    slug: "perpendicular-axis-theorem",
    latex: "I_z = I_x + I_y",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "I_z", tex: "I_z", unit: "kg·m²" },
      { key: "I_x", tex: "I_x", unit: "kg·m²" },
      { key: "I_y", tex: "I_y", unit: "kg·m²" },
    ],
    forms: [
      { solvesFor: "I_x", tex: "I_x = I_z - I_y" },
      { solvesFor: "I_y", tex: "I_y = I_z - I_x" },
    ],
    relatedEquations: ["parallel-axis-theorem", "moment-of-inertia-solid-disk", "moment-of-inertia-rectangular-plate"],
    terms: ["perpendicular-axis-theorem", "moment-of-inertia"],
  },
  {
    slug: "radius-of-gyration",
    latex: "I = m k^2",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [INERTIA, MASS, { key: "k", tex: "k", unit: "m" }],
    forms: [
      { solvesFor: "k", tex: "k = \\sqrt{\\frac{I}{m}}" },
      { solvesFor: "m", tex: "m = \\frac{I}{k^2}" },
    ],
    relatedEquations: ["moment-of-inertia-integral", "moment-of-inertia-solid-sphere", "moment-of-inertia-ring"],
    terms: ["radius-of-gyration", "moment-of-inertia"],
  },
  {
    slug: "inertia-tensor",
    latex: "I_{ij} = \\int \\left(r^2\\,\\delta_{ij} - x_i x_j\\right) dm",
    relatedTopicSlugs: [TOPIC],
    kind: "definition",
    symbols: [
      { key: "I_ij", tex: "I_{ij}", unit: "kg·m²" },
      { key: "r", tex: "r", unit: "m" },
      { key: "delta_ij", tex: "\\delta_{ij}", unit: "1" },
      { key: "x_i", tex: "x_i,\\ x_j", unit: "m" },
      { key: "dm", tex: "dm", unit: "kg" },
    ],
    forms: [],
    relatedEquations: ["moment-of-inertia-integral", "angular-momentum-rigid", "euler-free-wobble-period"],
    terms: ["moment-of-inertia", "principal-axes", "angular-momentum"],
  },
  {
    slug: "rolling-kinetic-energy",
    latex: "KE = \\tfrac{1}{2} m v^2\\left(1 + \\frac{I}{m R^2}\\right)",
    relatedTopicSlugs: [TOPIC, "rolling-motion"],
    kind: "derived",
    symbols: [{ key: "KE", tex: "KE", unit: "J" }, MASS, { key: "v", tex: "v", unit: "m/s" }, INERTIA, RADIUS],
    forms: [
      { solvesFor: "v", tex: "v = \\sqrt{\\frac{2\\,KE}{m + I/R^2}}" },
      { solvesFor: "I", tex: "I = R^2\\left(\\frac{2\\,KE}{v^2} - m\\right)" },
      { solvesFor: "m", tex: "m = \\frac{2\\,KE}{v^2} - \\frac{I}{R^2}" },
    ],
    relatedEquations: ["rolling-kinetic-energy-sum", "rolling-without-slipping", "kinetic-energy", "rotational-kinetic-energy", "incline-acceleration"],
    terms: ["moment-of-inertia", "rolling-without-slipping", "kinetic-energy"],
  },
];
