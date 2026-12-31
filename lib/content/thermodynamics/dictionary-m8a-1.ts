// Guides of the figures that only dictionary articles of wave 8a, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // refrigerator
  FreezerThermostatScene: {
    namespace: "freezerThermostat",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "heatIn", color: "var(--color-amber)" },
      { key: "rating" },
      { key: "running", color: "var(--color-cyan)" },
      { key: "daily" },
      { key: "temperature" },
    ],
    controls: [{ key: "box" }, { key: "kitchen" }, { key: "leak" }],
    formulas: [
      { key: "leak", tex: "\\dot Q = U\\,(T_h - T_c)" },
      { key: "share", tex: "\\text{share of time on} = \\dfrac{U\\,(T_h - T_c)}{P\\cdot\\mathrm{COP}_{\\text{fridge}}}" },
    ],
    trySteps: 4,
    terms: ["refrigerator", "coefficient-of-performance", "vapour-compression-cycle"],
    physicists: [],
    equations: ["cop-refrigerator", "carnot-cop-refrigerator"],
    problems: [],
  },
  // heat-pump
  HeatingEmissionsScene: {
    namespace: "heatingEmissions",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "pump", color: "var(--color-cyan)" },
      { key: "boiler", color: "var(--color-magenta)" },
      { key: "heater" },
      { key: "breakEven" },
    ],
    controls: [{ key: "region" }, { key: "grid", color: "var(--color-amber)" }, { key: "rating" }, { key: "efficiency" }],
    formulas: [
      { key: "pump", tex: "\\text{heat pump} = \\dfrac{I}{\\mathrm{COP}_{\\text{pump}}}" },
      { key: "boiler", tex: "\\text{boiler} = \\dfrac{g}{\\eta}" },
      { key: "equal", tex: "I = \\mathrm{COP}_{\\text{pump}}\\cdot\\dfrac{g}{\\eta}" },
    ],
    trySteps: 4,
    terms: ["heat-pump", "coefficient-of-performance", "efficiency"],
    physicists: [],
    equations: ["cop-heat-pump"],
    problems: [],
  },
  // coefficient-of-performance
  RatingAgainstLiftScene: {
    namespace: "ratingAgainstLift",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "rating", color: "var(--color-cyan)" },
      { key: "limit" },
      { key: "fromCold" },
      { key: "toWarm" },
      { key: "btu" },
    ],
    controls: [{ key: "machine" }, { key: "purpose" }, { key: "lift", color: "var(--color-amber)" }, { key: "warmSide" }, { key: "share" }],
    formulas: [
      { key: "cold", tex: "\\mathrm{COP}_{\\text{fridge}} \\le \\dfrac{T_c}{T_h - T_c}" },
      { key: "warm", tex: "\\mathrm{COP}_{\\text{pump}} \\le \\dfrac{T_h}{T_h - T_c}" },
    ],
    trySteps: 4,
    terms: ["coefficient-of-performance", "refrigerator", "heat-pump"],
    physicists: ["sadi-carnot"],
    equations: ["cop-refrigerator", "cop-heat-pump", "carnot-cop-refrigerator", "carnot-cop-heat-pump", "cop-pump-fridge-relation"],
    problems: [],
  },
  // reverse-carnot-cycle
  CarnotBothWaysScene: {
    namespace: "carnotBothWays",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "step" },
      { key: "gas" },
      { key: "coldHeat", color: "var(--color-blue)" },
      { key: "warmHeat", color: "var(--color-red)" },
      { key: "work", color: "var(--color-amber)" },
      { key: "rating" },
      { key: "touch" },
    ],
    controls: [{ key: "direction" }, { key: "cold" }, { key: "hot" }, { key: "scrub" }],
    formulas: [
      { key: "ratio", tex: "\\dfrac{Q_h}{Q_c} = \\dfrac{T_h}{T_c}" },
      { key: "rating", tex: "\\mathrm{COP}_{\\text{fridge}} = \\dfrac{T_c}{T_h - T_c}, \\qquad \\eta = 1 - \\dfrac{T_c}{T_h}" },
      { key: "adiabat", tex: "T\\,V^{\\gamma - 1} = \\text{const}" },
    ],
    trySteps: 4,
    terms: ["reverse-carnot-cycle", "carnot-cycle", "isothermal-process", "adiabatic-process"],
    physicists: ["sadi-carnot"],
    equations: ["carnot-heat-ratio", "carnot-cop-refrigerator", "carnot-efficiency"],
    problems: [],
  },
};
