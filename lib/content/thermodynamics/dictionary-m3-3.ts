// Guides of the figures that only dictionary articles of wave 3, term set 3, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // clausius-statement
  UphillHeatScene: {
    namespace: "uphillHeat",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "least", color: "var(--color-amber)" },
      { key: "delivered", color: "var(--color-red)" },
      { key: "total", color: "var(--color-mint)" },
    ],
    controls: [{ key: "work" }, { key: "cold" }, { key: "hot" }],
    formulas: [
      { key: "total", tex: "\\Delta S = -\\dfrac{Q}{T_c} + \\dfrac{Q + W}{T_h}" },
      { key: "least", tex: "W_{\\min} = Q\\,\\dfrac{T_h - T_c}{T_c}" },
    ],
    trySteps: 4,
    terms: ["clausius-statement", "refrigerator", "coefficient-of-performance", "entropy", "heat-reservoir"],
    physicists: ["rudolf-clausius"],
    equations: ["entropy-never-decreases", "entropy-of-heat-flow", "carnot-heat-ratio"],
    problems: ["the-second-law-hard-the-free-refrigerator"],
  },
  // kelvin-planck-statement
  ReturnStrokeScene: {
    namespace: "returnStroke",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "heatIn", color: "var(--color-red)" },
      { key: "net", color: "var(--color-mint)" },
      { key: "rejected", color: "var(--color-blue)" },
    ],
    controls: [{ key: "stage" }, { key: "hot" }, { key: "back" }],
    formulas: [
      { key: "out", tex: "Q_h = W_{\\text{out}} = nRT_h\\,\\ln\\dfrac{V_2}{V_1}" },
      { key: "share", tex: "\\dfrac{W}{Q_h} = 1 - \\dfrac{T_c}{T_h}" },
    ],
    trySteps: 4,
    terms: ["kelvin-planck-statement", "isothermal-process", "heat-engine", "pv-diagram", "carnot-efficiency"],
    physicists: ["lord-kelvin", "max-planck"],
    equations: ["kelvin-planck-limit", "isothermal-work-ideal-gas", "carnot-efficiency"],
    problems: [],
  },
  // perpetual-motion
  OverbalancedWheelScene: {
    namespace: "overbalancedWheel",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "forward", color: "var(--color-mint)" },
      { key: "against", color: "var(--color-red)" },
      { key: "net", color: "var(--color-cyan)" },
      { key: "mean", color: "var(--color-amber)" },
      { key: "loss" },
    ],
    controls: [{ key: "count" }, { key: "fold" }, { key: "turn" }],
    formulas: [
      { key: "torque", tex: "\\tau = \\sum_i m g\\,x_i" },
      { key: "loss", tex: "E = n\\,m g \\ell\\,(1 - \\cos\\beta)" },
    ],
    trySteps: 4,
    terms: ["perpetual-motion", "torque", "conservation-of-energy", "potential-energy"],
    physicists: ["simon-stevin", "lord-kelvin"],
    equations: ["first-law-of-thermodynamics"],
    problems: [],
  },
  // clausius-inequality
  ClausiusSumScene: {
    namespace: "clausiusSum",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "sumReservoirs", color: "var(--color-amber)" },
      { key: "sumGas", color: "var(--color-cyan)" },
      { key: "made", color: "var(--color-red)" },
      { key: "work", color: "var(--color-mint)" },
      { key: "lost" },
    ],
    controls: [{ key: "gap" }, { key: "hot" }, { key: "cold" }],
    formulas: [
      { key: "sum", tex: "\\oint \\dfrac{\\delta Q}{T} = \\dfrac{Q_h}{T_h} - \\dfrac{Q_c}{T_c} \\le 0" },
      { key: "lost", tex: "W_{\\text{lost}} = T_c\\,S_{\\text{made}}" },
    ],
    trySteps: 4,
    terms: ["clausius-inequality", "entropy", "heat-reservoir", "carnot-cycle", "irreversible-process"],
    physicists: ["rudolf-clausius"],
    equations: ["clausius-inequality", "clausius-integral-reversible-cycle", "lost-work"],
    problems: [],
  },
  // entropy-of-mixing
  UnmixingCostScene: {
    namespace: "unmixingCost",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "entropy", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-mint)" },
    ],
    controls: [{ key: "share" }, { key: "temperature" }],
    formulas: [
      { key: "entropy", tex: "\\Delta S = -R\\,[\\,x\\ln x + (1-x)\\ln(1-x)\\,]" },
      { key: "work", tex: "W_A = \\dfrac{T\\,\\Delta S}{x}" },
    ],
    trySteps: 4,
    terms: ["entropy-of-mixing", "entropy", "reversible-process", "gibbs-free-energy"],
    physicists: ["josiah-willard-gibbs", "john-william-strutt-rayleigh"],
    equations: ["entropy-of-mixing"],
    problems: [],
  },
};
