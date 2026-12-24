// Electromagnetism § 02 · guides for the dictionary-only figures of Module 1, part 1.
// Terms: electric-charge, elementary-charge, coulomb-unit, torsion-balance, superposition-principle.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  ChargeTransferScene: {
    namespace: "chargeTransfer",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "first", color: "var(--color-red)" },
      { key: "second", color: "var(--color-blue)" },
      { key: "total", color: "var(--color-mint)" },
      { key: "moved" },
    ],
    controls: [{ key: "way" }, { key: "amount" }, { key: "scrub" }],
    formulas: [
      { key: "sum", tex: "q_1 + q_2 = \\text{constant}" },
      { key: "count", tex: "N = \\dfrac{|\\Delta q|}{e}" },
    ],
    trySteps: 4,
    terms: ["electric-charge", "elementary-charge", "coulomb-unit"],
    physicists: ["benjamin-franklin", "charles-augustin-de-coulomb"],
    equations: ["charge-conservation", "charge-quantization"],
    problems: [],
  },
  ChargeUnitScene: {
    namespace: "chargeUnit",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "charges", color: "var(--color-cyan)" },
      { key: "misfit", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "unit", color: "var(--color-amber)" }],
    formulas: [
      { key: "multiple", tex: "q = n\\,e, \\qquad n = 0, \\pm 1, \\pm 2, \\dots" },
    ],
    trySteps: 4,
    terms: ["elementary-charge", "electric-charge", "stokes-law"],
    physicists: ["robert-millikan"],
    equations: ["charge-quantization"],
    problems: [],
  },
  ChargeScaleScene: {
    namespace: "chargeScale",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "electrons" },
      { key: "force", color: "var(--color-cyan)" },
      { key: "marks", color: "var(--color-cyan)" },
      { key: "person", color: "var(--color-mint)" },
    ],
    controls: [{ key: "charge", color: "var(--color-amber)" }],
    formulas: [
      { key: "force", tex: "F = k\\,\\dfrac{q^2}{(1\\ \\text{m})^2}" },
      { key: "count", tex: "N = \\dfrac{q}{e}" },
    ],
    trySteps: 4,
    terms: ["coulomb-unit", "elementary-charge", "electric-charge"],
    physicists: ["charles-augustin-de-coulomb"],
    equations: ["coulombs-law"],
    problems: ["coulombs-law-easy-force-between-two-charges"],
  },
  BatteryChargeScene: {
    namespace: "batteryCharge",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "current", color: "var(--color-cyan)" },
      { key: "charge", color: "var(--color-amber)" },
      { key: "electrons" },
      { key: "fast" },
    ],
    controls: [{ key: "capacity", color: "var(--color-mint)" }, { key: "start" }, { key: "scrub" }],
    formulas: [
      { key: "steady", tex: "Q = I\\,t" },
      { key: "area", tex: "Q = \\int I\\,dt" },
    ],
    trySteps: 3,
    terms: ["coulomb-unit", "ampere-unit"],
    physicists: ["charles-augustin-de-coulomb"],
    equations: ["charge-quantization"],
    problems: [],
  },
  CavendishBalanceScene: {
    namespace: "cavendishBalance",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "pull", color: "var(--color-amber)" },
      { key: "place", color: "var(--color-cyan)" },
      { key: "rest", color: "var(--color-mint)" },
      { key: "fast" },
    ],
    controls: [{ key: "mass", color: "var(--color-magenta)" }, { key: "swing", color: "var(--color-mint)" }, { key: "scrub" }],
    formulas: [
      { key: "pull", tex: "F = \\dfrac{G M m}{d^2}" },
      { key: "balance", tex: "\\kappa\\,\\theta = 2\\,F L" },
      { key: "swing", tex: "\\kappa = I\\left(\\dfrac{\\pi}{t}\\right)^2" },
    ],
    trySteps: 4,
    terms: ["torsion-balance", "inverse-square-law"],
    physicists: ["henry-cavendish"],
    equations: ["torsion-balance-force"],
    problems: [],
  },
  CrossingPulsesScene: {
    namespace: "crossingPulses",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "first", color: "var(--color-cyan)" },
      { key: "second", color: "var(--color-amber)" },
      { key: "sum", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "heights" }, { key: "place" }, { key: "scrub" }],
    formulas: [
      { key: "sum", tex: "y(x, t) = y_1(x, t) + y_2(x, t)" },
    ],
    trySteps: 3,
    terms: ["superposition-principle", "standing-wave"],
    physicists: ["jean-d-alembert", "daniel-bernoulli"],
    equations: ["coulomb-superposition"],
    problems: [],
  },
};
