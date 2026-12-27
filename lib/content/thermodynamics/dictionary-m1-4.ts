// Guides of the figures that only dictionary articles of wave 1, term set 4, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  RadiantExchangeScene: {
    namespace: "radiantExchange",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "emitted", color: "var(--color-amber)" },
      { key: "absorbed", color: "var(--color-cyan)" },
      { key: "net", color: "var(--color-magenta)" },
      { key: "peak" },
    ],
    controls: [{ key: "surface" }, { key: "body" }, { key: "surroundings" }],
    formulas: [
      { key: "emitted", tex: "j = \\varepsilon\\,\\sigma\\,T^{4}" },
      { key: "net", tex: "j_{\\text{net}} = \\varepsilon\\,\\sigma\\left(T^{4} - T_0^{4}\\right)" },
      { key: "peak", tex: "\\lambda_{\\max} = \\dfrac{b}{T}" },
    ],
    trySteps: 4,
    terms: ["thermal-radiation", "black-body", "wien-displacement-law", "thermal-equilibrium", "kelvin-scale"],
    physicists: ["ludwig-boltzmann", "gustav-kirchhoff", "wilhelm-wien"],
    equations: ["net-radiative-power", "stefan-boltzmann-law", "wien-displacement"],
    problems: [],
  },
  SupercoolingCurveScene: {
    namespace: "supercoolingCurve",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "lowest", color: "var(--color-amber)" },
      { key: "jump", color: "var(--color-cyan)" },
      { key: "allIce", color: "var(--color-amber)" },
      { key: "onTime", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "nucleation" }, { key: "freezer" }],
    formulas: [
      { key: "cooling", tex: "T(t) = T_f + (T_i - T_f)\\,e^{-t/\\tau}" },
      { key: "fraction", tex: "f = \\dfrac{c\\,\\Delta T}{L_f}" },
      { key: "plateau", tex: "t_{\\text{freeze}} = \\tau\\,\\dfrac{(1 - f)\\,L_f}{c\\,(0\\,^\\circ\\text{C} - T_f)}" },
    ],
    trySteps: 5,
    terms: ["supercooling", "latent-heat-of-fusion", "phase-transition", "specific-heat-capacity"],
    physicists: ["daniel-fahrenheit", "joseph-black", "isaac-newton"],
    equations: ["frozen-fraction-of-supercooled-water", "newtons-law-of-cooling"],
    problems: [],
  },
  PhaseDensityScene: {
    namespace: "phaseDensity",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "phase" }, { key: "density" }, { key: "spacing" }, { key: "volume" }],
    controls: [{ key: "temperature" }],
    formulas: [
      { key: "spacing", tex: "d = \\left(\\dfrac{m}{\\rho}\\right)^{1/3}" },
      { key: "volume", tex: "V = \\dfrac{m}{\\rho}" },
    ],
    trySteps: 4,
    terms: ["phase", "phase-transition", "phase-diagram", "latent-heat", "thermal-expansion"],
    physicists: ["josiah-willard-gibbs", "joseph-black"],
    equations: [],
    problems: [],
  },
};
