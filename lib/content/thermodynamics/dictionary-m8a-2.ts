// Guides of the figures that only dictionary articles of wave 8a, term set 2, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // vapour-compression-cycle
  PressureEnthalpyScene: {
    namespace: "pressureEnthalpy",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "heatIn", color: "var(--color-blue)" },
      { key: "work", color: "var(--color-amber)" },
      { key: "heatOut", color: "var(--color-red)" },
      { key: "cop" },
      { key: "flash" },
      { key: "ratio" },
    ],
    controls: [{ key: "cold" }, { key: "hot" }, { key: "quality" }],
    formulas: [
      { key: "cop", tex: "\\mathrm{COP} = \\dfrac{h_1 - h_3}{h_2 - h_1}" },
      { key: "balance", tex: "h_2 - h_3 = (h_1 - h_3) + (h_2 - h_1)" },
    ],
    trySteps: 4,
    terms: ["vapour-compression-cycle", "enthalpy", "latent-heat", "coefficient-of-performance"],
    physicists: ["jacob-perkins"],
    equations: ["vapour-compression-cop", "carnot-cop-refrigerator"],
    problems: [],
  },
  // refrigerant
  BoilingPressuresScene: {
    namespace: "boilingPressures",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "low", color: "var(--color-blue)" },
      { key: "high", color: "var(--color-red)" },
      { key: "ratio" },
      { key: "boils" },
      { key: "vapour" },
    ],
    controls: [{ key: "fluid" }, { key: "cold" }, { key: "hot" }],
    formulas: [{ key: "volume", tex: "\\dfrac{V}{Q} = \\dfrac{1}{\\rho_{\\text{vap}}\\,L_v}" }],
    trySteps: 4,
    terms: ["refrigerant", "vapour-pressure", "critical-point", "latent-heat"],
    physicists: ["thomas-midgley"],
    equations: ["vapour-compression-cop"],
    problems: [],
  },
  LeakedKilogramScene: {
    namespace: "leakedRefrigerant",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "left", color: "var(--color-magenta)" },
      { key: "lifetime" },
      { key: "warming" },
      { key: "counts", color: "var(--color-amber)" },
    ],
    controls: [{ key: "fluid" }, { key: "setYears" }, { key: "charge" }],
    formulas: [
      { key: "decay", tex: "\\dfrac{m(t)}{m_0} = e^{-t/\\tau}" },
      { key: "equivalent", tex: "m_{\\mathrm{CO_2}} = m_0 \\cdot \\mathrm{GWP}" },
    ],
    trySteps: 4,
    terms: ["refrigerant"],
    physicists: ["mario-molina", "sherwood-rowland", "thomas-midgley"],
    equations: [],
    problems: [],
  },
  // joule-thomson-effect
  PorousPlugScene: {
    namespace: "porousPlug",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "out" },
      { key: "change" },
      { key: "pushedIn", color: "var(--color-amber)" },
      { key: "pushedOut" },
      { key: "energy", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "gas" }, { key: "pressure" }],
    formulas: [
      { key: "balance", tex: "U_2 - U_1 = P_1V_1 - P_2V_2" },
      { key: "enthalpy", tex: "U_1 + P_1V_1 = U_2 + P_2V_2" },
    ],
    trySteps: 4,
    terms: ["joule-thomson-effect", "enthalpy", "internal-energy"],
    physicists: ["james-prescott-joule", "lord-kelvin"],
    equations: ["joule-thomson-coefficient"],
    problems: [],
  },
  // dewar-flask
  FlaskLeakScene: {
    namespace: "flaskLeak",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "gas", color: "var(--color-magenta)" },
      { key: "radiation", color: "var(--color-amber)" },
      { key: "neck", color: "var(--color-green)" },
      { key: "total", color: "var(--color-cyan)" },
      { key: "gone" },
    ],
    controls: [{ key: "wall" }, { key: "contents" }, { key: "bath" }],
    formulas: [
      { key: "radiation", tex: "q = \\dfrac{\\sigma\\left(T_h^4 - T_c^4\\right)}{2/\\varepsilon - 1}" },
      { key: "time", tex: "t = \\dfrac{\\rho\\,V L_v}{\\dot Q}" },
    ],
    trySteps: 4,
    terms: ["dewar-flask", "latent-heat", "cryogenics"],
    physicists: ["james-dewar"],
    equations: [],
    problems: [],
  },
  EmptyingGapScene: {
    namespace: "emptyingGap",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "gas", color: "var(--color-magenta)" },
      { key: "radiation", color: "var(--color-amber)" },
      { key: "total", color: "var(--color-cyan)" },
      { key: "path" },
    ],
    controls: [{ key: "pressure" }, { key: "gap" }, { key: "finish" }],
    formulas: [
      { key: "dense", tex: "q = \\dfrac{k\\,(T_h - T_c)}{d}" },
      { key: "thin", tex: "q \\propto P\\,(T_h - T_c)" },
    ],
    trySteps: 4,
    terms: ["dewar-flask", "mean-free-path"],
    physicists: ["james-dewar"],
    equations: [],
    problems: [],
  },
};
