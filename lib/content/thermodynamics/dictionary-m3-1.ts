// Guides of the figures that only dictionary articles of wave 3, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  LoadLiftingEngineScene: {
    namespace: "loadLiftingEngine",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "step" },
      { key: "gas" },
      { key: "heatIn", color: "var(--color-red)" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "heatOut", color: "var(--color-blue)" },
      { key: "efficiency" },
      { key: "limit" },
    ],
    controls: [{ key: "mass" }, { key: "lift" }, { key: "scrub" }],
    formulas: [
      { key: "work", tex: "W = \\dfrac{mg}{A}\\,(V_2 - V_1) = mgh" },
      { key: "balance", tex: "Q_h = W + Q_c" },
    ],
    trySteps: 4,
    terms: ["heat-engine", "working-substance", "efficiency", "pv-diagram", "heat-reservoir"],
    physicists: ["sadi-carnot"],
    equations: ["heat-engine-work", "thermal-efficiency", "net-work-of-a-cycle"],
    problems: [],
  },
  ThreeFillingsScene: {
    namespace: "threeFillings",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "heatIn", color: "var(--color-red)" },
      { key: "work", color: "var(--color-mint)" },
      { key: "heatOut", color: "var(--color-blue)" },
      { key: "top" },
      { key: "efficiency" },
    ],
    controls: [{ key: "filling" }, { key: "hot" }],
    formulas: [
      { key: "same", tex: "\\dfrac{W}{Q_h} = 1 - \\dfrac{T_c}{T_h}" },
      { key: "steam", tex: "Q_h = m\\,L_v(T_h)" },
    ],
    trySteps: 4,
    terms: ["working-substance", "carnots-theorem", "carnot-cycle", "latent-heat-of-vaporisation"],
    physicists: ["sadi-carnot"],
    equations: ["carnot-efficiency", "carnots-theorem", "carnot-cycle-work"],
    problems: [],
  },
  EfficiencyChainScene: {
    namespace: "efficiencyChain",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "station", color: "var(--color-cyan)" },
      { key: "grid", color: "var(--color-cyan)" },
      { key: "device", color: "var(--color-cyan)" },
      { key: "overall", color: "var(--color-mint)" },
      { key: "lost", color: "var(--color-amber)" },
    ],
    controls: [{ key: "pickStation" }, { key: "pickDevice" }],
    formulas: [
      { key: "single", tex: "\\eta = \\dfrac{E_{\\text{useful}}}{E_{\\text{in}}}" },
      { key: "chain", tex: "\\eta = \\eta_1\\,\\eta_2\\,\\eta_3" },
    ],
    trySteps: 4,
    terms: ["efficiency", "conservation-of-energy", "heat-engine", "heat-pump"],
    physicists: [],
    equations: ["thermal-efficiency"],
    problems: [],
  },
  CarnotLimitCurveScene: {
    namespace: "carnotLimitCurve",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "limit", color: "var(--color-amber)" },
      { key: "hotter" },
      { key: "colder" },
      { key: "power", color: "var(--color-magenta)" },
      { key: "plants", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "hot" }, { key: "cold" }],
    formulas: [
      { key: "limit", tex: "\\eta_{\\text{Carnot}} = 1 - \\dfrac{T_c}{T_h}" },
      { key: "power", tex: "\\eta \\approx 1 - \\sqrt{\\dfrac{T_c}{T_h}}" },
    ],
    trySteps: 4,
    terms: ["carnot-efficiency", "carnots-theorem", "efficiency", "heat-reservoir", "kelvin-scale"],
    physicists: ["sadi-carnot"],
    equations: ["carnot-efficiency", "thermal-efficiency", "carnot-heat-ratio"],
    problems: [],
  },
};
