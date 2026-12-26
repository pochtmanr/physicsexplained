// Classical mechanics · gyroscopes-and-precession and the-wobbling-earth — equations for the index.
// Wording lives in messages/<locale>/equations/<slug>.json.
import type { Equation } from "../types";

const GYROSCOPES = "gyroscopes-and-precession";
const WOBBLING_EARTH = "the-wobbling-earth";

export const equations: readonly Equation[] = [
  {
    slug: "gyroscope-precession-rate",
    latex: "\\Omega_p = \\frac{m\\,g\\,r}{I\\,\\omega_{\\text{spin}}}",
    relatedTopicSlugs: [GYROSCOPES],
    kind: "derived",
    symbols: [
      { key: "Omega_p", tex: "\\Omega_p", unit: "rad/s" },
      { key: "m", tex: "m", unit: "kg" },
      { key: "g", tex: "g", unit: "m/s²", value: "9.80665" },
      { key: "r", tex: "r", unit: "m" },
      { key: "I", tex: "I", unit: "kg·m²" },
      { key: "omega_spin", tex: "\\omega_{\\text{spin}}", unit: "rad/s" },
    ],
    forms: [
      { solvesFor: "omega_spin", tex: "\\omega_{\\text{spin}} = \\frac{m\\,g\\,r}{I\\,\\Omega_p}" },
      { solvesFor: "r", tex: "r = \\frac{I\\,\\omega_{\\text{spin}}\\,\\Omega_p}{m\\,g}" },
      { solvesFor: "I", tex: "I = \\frac{m\\,g\\,r}{\\omega_{\\text{spin}}\\,\\Omega_p}" },
    ],
    relatedEquations: ["torque-angular-momentum", "angular-momentum-rigid", "torque-magnitude", "nutation-frequency"],
    terms: ["precession", "gyroscope", "torque", "angular-momentum"],
  },
  {
    slug: "nutation-frequency",
    latex: "\\omega_{\\text{nut}} \\approx \\omega_{\\text{spin}}\\,\\frac{I_{\\text{axial}}}{I_{\\text{transverse}}}",
    relatedTopicSlugs: [GYROSCOPES],
    kind: "approximation",
    symbols: [
      { key: "omega_nut", tex: "\\omega_{\\text{nut}}", unit: "rad/s" },
      { key: "omega_spin", tex: "\\omega_{\\text{spin}}", unit: "rad/s" },
      { key: "I_axial", tex: "I_{\\text{axial}}", unit: "kg·m²" },
      { key: "I_transverse", tex: "I_{\\text{transverse}}", unit: "kg·m²" },
    ],
    forms: [{ solvesFor: "omega_spin", tex: "\\omega_{\\text{spin}} \\approx \\omega_{\\text{nut}}\\,\\frac{I_{\\text{transverse}}}{I_{\\text{axial}}}" }],
    relatedEquations: ["gyroscope-precession-rate", "euler-free-wobble-period"],
    terms: ["nutation", "gyroscope", "moment-of-inertia"],
  },
  {
    slug: "euler-free-wobble-period",
    latex: "T_{\\text{Euler}} = \\frac{2\\pi}{\\omega\\,(C - A)/A}",
    relatedTopicSlugs: [WOBBLING_EARTH],
    kind: "derived",
    symbols: [
      { key: "T_Euler", tex: "T_{\\text{Euler}}", unit: "s" },
      { key: "omega", tex: "\\omega", unit: "rad/s" },
      { key: "C", tex: "C", unit: "kg·m²" },
      { key: "A", tex: "A", unit: "kg·m²" },
    ],
    forms: [
      { solvesFor: "omega", tex: "\\omega = \\frac{2\\pi A}{T_{\\text{Euler}}\\,(C - A)}" },
      { solvesFor: "C", tex: "C = A\\left(1 + \\frac{2\\pi}{\\omega\\,T_{\\text{Euler}}}\\right)" },
    ],
    relatedEquations: ["inertia-tensor", "nutation-frequency", "angular-speed-from-period"],
    terms: ["chandler-wobble", "principal-axes", "equatorial-bulge", "moment-of-inertia"],
  },
];
