// Guides of the figures that only dictionary articles of wave 8a, term set 3, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // cryogenics
  CryogenBoilOffScene: {
    namespace: "cryogenBoilOff",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "boils" },
      { key: "rate", color: "var(--color-magenta)" },
      { key: "lasts" },
      { key: "gas" },
      { key: "power" },
    ],
    controls: [{ key: "liquid" }, { key: "leak" }],
    formulas: [
      { key: "rate", tex: "\\dot V = \\dfrac{\\dot Q}{\\rho\\,L}" },
      { key: "power", tex: "P_{\\min} = \\dot Q\\,\\dfrac{300\\ \\text{K} - T}{T}" },
    ],
    trySteps: 3,
    terms: ["cryogenics", "dewar-flask", "latent-heat-of-vaporisation", "coefficient-of-performance"],
    physicists: ["james-dewar", "heike-kamerlingh-onnes"],
    equations: ["carnot-cop-refrigerator"],
    problems: [],
  },
  // dilution-refrigerator
  DilutionLoopScene: {
    namespace: "dilutionLoop",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "power", color: "var(--color-magenta)" },
      { key: "perMole" },
      { key: "pumped" },
      { key: "still" },
      { key: "exchanger" },
    ],
    controls: [{ key: "temperature" }, { key: "flow" }],
    formulas: [
      { key: "power", tex: "\\dot Q = 84\\,\\dot n\\,T^2" },
      { key: "without", tex: "\\dot Q = \\dot n\\left(95\\,T^2 - 11\\,T_i^2\\right)" },
    ],
    trySteps: 3,
    terms: ["dilution-refrigerator", "cryogenics", "refrigerator"],
    physicists: [],
    equations: [],
    problems: [],
  },
  HeliumMixtureScene: {
    namespace: "heliumMixture",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "state" },
      { key: "upper", color: "var(--color-amber)" },
      { key: "lower", color: "var(--color-blue)" },
      { key: "part" },
    ],
    controls: [{ key: "temperature" }, { key: "share" }],
    formulas: [
      { key: "lever", tex: "f = \\dfrac{x - x_{\\text{lower}}}{x_{\\text{upper}} - x_{\\text{lower}}}" },
      { key: "floor", tex: "x_{\\text{lower}}(0\\ \\text{K}) \\approx 6.6\\,\\%" },
    ],
    trySteps: 4,
    terms: ["dilution-refrigerator", "superfluidity", "phase-diagram"],
    physicists: [],
    equations: [],
    problems: [],
  },
  // third-law-of-thermodynamics
  EntropyAreaScene: {
    namespace: "entropyArea",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "entropy", color: "var(--color-cyan)" },
      { key: "ratio" },
      { key: "heat" },
      { key: "classical", color: "var(--color-amber)" },
    ],
    controls: [{ key: "solid" }, { key: "temperature" }],
    formulas: [
      { key: "area", tex: "S(T) = \\int_0^T \\dfrac{C_p}{T'}\\,dT'" },
      { key: "need", tex: "\\lim_{T \\to 0} C_p = 0" },
    ],
    trySteps: 4,
    terms: ["third-law-of-thermodynamics", "entropy", "specific-heat-capacity"],
    physicists: ["max-planck", "walther-nernst"],
    equations: ["third-law-absolute-entropy", "classical-solid-entropy"],
    problems: [],
  },
  // nernst-theorem
  NernstTangentScene: {
    namespace: "nernstTangent",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "point", color: "var(--color-magenta)" },
      { key: "measured", color: "var(--color-mint)" },
      { key: "heat", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "slope" },
    ],
    controls: [{ key: "left" }],
    formulas: [
      { key: "helmholtz", tex: "U = A - T\\,\\dfrac{dA}{dT}" },
      { key: "tangent", tex: "\\lim_{T \\to 0} \\dfrac{dA}{dT} = \\lim_{T \\to 0} \\dfrac{dU}{dT} = 0" },
      { key: "sulphur", tex: "U = 1.57 + 1.15 \\times 10^{-5}\\,T^2" },
    ],
    trySteps: 3,
    terms: ["nernst-theorem", "entropy", "third-law-of-thermodynamics"],
    physicists: ["walther-nernst", "max-planck"],
    equations: ["nernst-heat-theorem"],
    problems: [],
  },
};
