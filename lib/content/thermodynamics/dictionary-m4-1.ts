// Guides of the figures that only dictionary articles of wave 4, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // microstate
  GasListScene: {
    namespace: "gasList",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "numbers" },
      { key: "time" },
      { key: "energy", color: "var(--color-mint)" },
      { key: "place", color: "var(--color-cyan)" },
      { key: "motion", color: "var(--color-amber)" },
    ],
    controls: [{ key: "molecules" }, { key: "run" }],
    formulas: [{ key: "numbers", tex: "4N \\;\\text{(flat)}, \\qquad 6N \\;\\text{(space)}" }],
    trySteps: 4,
    terms: ["microstate", "internal-energy", "kinetic-energy", "velocity"],
    physicists: ["james-clerk-maxwell", "ludwig-boltzmann"],
    equations: ["boltzmann-entropy"],
    problems: [],
  },
  DiceGridScene: {
    namespace: "diceGrid",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "ways", color: "var(--color-cyan)" },
      { key: "chance", color: "var(--color-cyan)" },
      { key: "thrown", color: "var(--color-amber)" },
    ],
    controls: [{ key: "sum" }, { key: "count" }],
    formulas: [{ key: "chance", tex: "P(s) = \\dfrac{6 - |7 - s|}{36}" }],
    trySteps: 4,
    terms: ["microstate", "macrostate", "multiplicity", "fundamental-postulate-of-statistical-mechanics"],
    physicists: ["galileo-galilei"],
    equations: ["two-state-macrostate-probability", "binomial-multiplicity"],
    problems: [],
  },
  // macrostate
  GaugeReadingScene: {
    namespace: "gaugeReading",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "reading", color: "var(--color-amber)" },
      { key: "swing", color: "var(--color-mint)" },
      { key: "blows" },
      { key: "numbers", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "molecules" }, { key: "window" }, { key: "run" }],
    formulas: [{ key: "mean", tex: "\\langle P\\rangle = \\dfrac{N k_B T}{V}" }],
    trySteps: 4,
    terms: ["macrostate", "microstate", "fluctuation", "thermal-equilibrium"],
    physicists: ["james-clerk-maxwell"],
    equations: ["relative-fluctuation-of-a-count"],
    problems: [],
  },
  // multiplicity
  MultiplicityPeakScene: {
    namespace: "multiplicityPeak",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "up" },
      { key: "here", color: "var(--color-cyan)" },
      { key: "most", color: "var(--color-amber)" },
      { key: "ratio" },
      { key: "width", color: "var(--color-mint)" },
    ],
    controls: [{ key: "magnets" }, { key: "share" }],
    formulas: [
      { key: "ways", tex: "\\Omega(N,k) = \\dfrac{N!}{k!\\,(N-k)!}" },
      { key: "width", tex: "\\dfrac{\\Delta k}{N} \\approx \\dfrac{1.18}{\\sqrt N}" },
    ],
    trySteps: 4,
    terms: ["multiplicity", "macrostate", "microstate", "boltzmann-entropy-formula"],
    physicists: ["ludwig-boltzmann"],
    equations: ["binomial-multiplicity", "binomial-standard-deviation", "boltzmann-entropy"],
    problems: ["microstates-and-macrostates-easy-eight-molecules"],
  },
  // fundamental-postulate-of-statistical-mechanics
  EqualVisitsScene: {
    namespace: "equalVisits",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "now", color: "var(--color-amber)" },
      { key: "steps" },
      { key: "visited", color: "var(--color-cyan)" },
      { key: "expected", color: "var(--color-mint)" },
    ],
    controls: [{ key: "rule" }, { key: "quanta" }, { key: "run" }],
    formulas: [
      { key: "equal", tex: "p_i = \\dfrac{1}{\\Omega}" },
      { key: "count", tex: "\\Omega = \\dfrac{(q+1)(q+2)}{2}" },
    ],
    trySteps: 4,
    terms: ["fundamental-postulate-of-statistical-mechanics", "microstate", "microcanonical-ensemble", "multiplicity"],
    physicists: ["ludwig-boltzmann", "josiah-willard-gibbs"],
    equations: ["energy-quanta-multiplicity", "two-state-macrostate-probability"],
    problems: [],
  },
};
