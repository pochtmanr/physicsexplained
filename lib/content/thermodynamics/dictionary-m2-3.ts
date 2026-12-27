// Guides of the figures that only dictionary articles of wave 2, term set 3, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  ReservoirSizeScene: {
    namespace: "reservoirSize",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "temperature" },
      { key: "block" },
      { key: "heat", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-mint)" },
    ],
    controls: [{ key: "mass" }, { key: "scrub" }],
    formulas: [
      { key: "path", tex: "T = T_0\\left(\\dfrac{V_0}{V}\\right)^{R/(C + C_V)}" },
      { key: "limits", tex: "C = 0:\\ TV^{\\gamma - 1} = \\text{const} \\qquad C \\to \\infty:\\ T = T_0" },
      { key: "drop", tex: "|\\Delta T| = \\dfrac{Q}{C}" },
    ],
    trySteps: 4,
    terms: ["heat-reservoir", "isothermal-process", "adiabatic-process", "specific-heat-capacity", "heat"],
    physicists: ["sadi-carnot"],
    equations: ["isothermal-work-ideal-gas", "adiabatic-temperature-volume", "specific-heat-equation"],
    problems: ["isothermal-and-adiabatic-processes-easy-work-at-constant-temperature"],
  },
  HeatingInStepsScene: {
    namespace: "heatingInSteps",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "water", color: "var(--color-cyan)" },
      { key: "gained" },
      { key: "given" },
      { key: "made", color: "var(--color-mint)" },
    ],
    controls: [{ key: "baths" }, { key: "scrub" }],
    formulas: [
      { key: "water", tex: "\\Delta S_{\\text{water}} = mc\\,\\ln\\dfrac{T_2}{T_1}" },
      { key: "made", tex: "\\Delta S_{\\text{total}} = \\Delta S_{\\text{water}} - \\sum_i \\dfrac{Q_i}{T_i} \\ge 0" },
    ],
    trySteps: 4,
    terms: ["irreversible-process", "reversible-process", "entropy", "heat-reservoir", "quasi-static-process"],
    physicists: ["rudolf-clausius", "sadi-carnot"],
    equations: ["clausius-entropy-definition", "entropy-never-decreases"],
    problems: [],
  },
  ThreeExpansionsScene: {
    namespace: "threeExpansions",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "work" },
      { key: "heat" },
      { key: "temperature" },
      { key: "gas" },
      { key: "around" },
      { key: "total", color: "var(--color-mint)" },
    ],
    controls: [{ key: "kind" }, { key: "volume" }],
    formulas: [
      { key: "gas", tex: "\\Delta S = nR\\ln\\dfrac{V_2}{V_1}" },
      { key: "free", tex: "Q = 0,\\quad W = 0 \\;\\Longrightarrow\\; \\Delta U = 0,\\quad T_2 = T_1" },
      { key: "adiabatic", tex: "T_2 = T_1\\left(\\dfrac{V_1}{V_2}\\right)^{\\gamma - 1}" },
    ],
    trySteps: 4,
    terms: ["free-expansion", "isothermal-process", "adiabatic-process", "irreversible-process", "entropy"],
    physicists: ["james-prescott-joule", "rudolf-clausius"],
    equations: ["free-expansion-ideal-gas", "entropy-change-isothermal-ideal-gas", "isothermal-work-ideal-gas", "adiabatic-work"],
    problems: ["isothermal-and-adiabatic-processes-challenge-why-joule-saw-nothing"],
  },
  StateEquationScene: {
    namespace: "stateEquation",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "ideal", color: "var(--color-amber)" },
      { key: "vdw", color: "var(--color-magenta)" },
      { key: "reference", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "volume" }, { key: "temperature" }],
    formulas: [
      { key: "general", tex: "f(P, V, T) = 0" },
      { key: "ideal", tex: "PV = nRT" },
      { key: "vdw", tex: "P = \\dfrac{RT}{V_m - b} - \\dfrac{a}{V_m^2}" },
    ],
    trySteps: 4,
    terms: ["equation-of-state", "ideal-gas-law", "van-der-waals-equation", "compressibility-factor", "critical-point"],
    physicists: ["johannes-van-der-waals", "benoit-clapeyron"],
    equations: ["ideal-gas-law", "van-der-waals-equation"],
    problems: [],
  },
};
