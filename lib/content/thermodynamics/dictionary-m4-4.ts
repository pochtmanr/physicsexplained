// Guides of the figures that only dictionary articles of wave 4, term set 4, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // h-theorem
  SettlingGasScene: {
    namespace: "settlingGas",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "h", color: "var(--color-cyan)" },
      { key: "swing", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "start" }, { key: "size" }, { key: "scrub" }],
    formulas: [
      { key: "h", tex: "H = \\int f \\ln f\\, d^3v" },
      { key: "entropy", tex: "S = -k_B H + \\text{const}" },
    ],
    trySteps: 4,
    terms: ["h-theorem", "maxwell-boltzmann-distribution", "entropy", "mean-free-path", "fluctuation"],
    physicists: ["ludwig-boltzmann", "james-clerk-maxwell"],
    equations: ["maxwell-boltzmann-speed-distribution", "entropy-never-decreases"],
    problems: [],
  },
  // poincare-recurrence
  ReturningHandsScene: {
    namespace: "returningHands",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "closest", color: "var(--color-cyan)" },
      { key: "first", color: "var(--color-mint)" },
      { key: "mean" },
    ],
    controls: [{ key: "wait", color: "var(--color-amber)" }, { key: "near" }, { key: "hands" }],
    formulas: [
      { key: "mean", tex: "\\bar t = \\dfrac{1}{\\sum_i r_i}\\left(\\dfrac{180^\\circ}{\\varepsilon}\\right)^{n-1}" },
      { key: "rate", tex: "r_i = 1,\\ \\sqrt2,\\ \\sqrt3,\\ \\sqrt5" },
    ],
    trySteps: 4,
    terms: ["poincare-recurrence", "phase-space", "liouvilles-theorem", "frequency"],
    physicists: ["henri-poincare"],
    equations: ["poincare-recurrence-time"],
    problems: [],
  },
  EhrenfestUrnScene: {
    namespace: "ehrenfestUrn",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "returns", color: "var(--color-mint)" },
      { key: "counted" },
      { key: "expected", color: "var(--color-amber)" },
    ],
    controls: [{ key: "balls" }, { key: "scrub" }],
    formulas: [{ key: "wait", tex: "\\bar n = 2^{N}" }],
    trySteps: 4,
    terms: ["poincare-recurrence", "fluctuation", "h-theorem", "macrostate"],
    physicists: ["ernst-zermelo", "ludwig-boltzmann"],
    equations: ["poincare-recurrence-time", "two-state-macrostate-probability"],
    problems: ["the-arrow-of-time-hard-waiting-for-forty-molecules"],
  },
  // past-hypothesis
  TwoPastsScene: {
    namespace: "twoPasts",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "before", color: "var(--color-magenta)" },
      { key: "now", color: "var(--color-amber)" },
      { key: "after", color: "var(--color-cyan)" },
      { key: "luckNow" },
      { key: "luckStart" },
    ],
    controls: [{ key: "known" }, { key: "age" }, { key: "look" }],
    formulas: [
      { key: "share", tex: "x(t) = \\tfrac12 + \\left(x_0 - \\tfrac12\\right)e^{-2|t|}" },
      { key: "entropy", tex: "\\dfrac{S}{N} = -k_B\\,[\\,x\\ln x + (1-x)\\ln(1-x)\\,]" },
    ],
    trySteps: 4,
    terms: ["past-hypothesis", "arrow-of-time", "entropy", "fluctuation", "macrostate"],
    physicists: ["ludwig-boltzmann", "arthur-eddington"],
    equations: ["entropy-dip-probability", "reverse-process-odds", "boltzmann-entropy"],
    problems: [],
  },
  // maxwells-demon
  SortingDoorScene: {
    namespace: "sortingDoor",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "cold", color: "var(--color-blue)" },
      { key: "hot", color: "var(--color-red)" },
      { key: "entropy", color: "var(--color-magenta)" },
      { key: "judged" },
    ],
    controls: [{ key: "keeper" }, { key: "limit" }, { key: "scrub" }],
    formulas: [
      { key: "entropy", tex: "\\dfrac{\\Delta S}{k_B} = \\sum_{i=A,B} N_i\\left[\\ln\\dfrac{N}{2N_i} + \\ln\\dfrac{T_i}{T}\\right]" },
    ],
    trySteps: 4,
    terms: ["maxwells-demon", "second-law-of-thermodynamics", "landauer-principle", "entropy", "szilard-engine"],
    physicists: ["james-clerk-maxwell", "rolf-landauer", "charles-bennett"],
    equations: ["landauer-limit", "entropy-never-decreases"],
    problems: [],
  },
};
