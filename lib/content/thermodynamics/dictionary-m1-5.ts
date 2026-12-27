// Guides of the figures that only dictionary articles of wave 1, term set 5, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // latent-heat-of-fusion
  MeltingIceDrinkScene: {
    namespace: "meltingIceDrink",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "final", color: "var(--color-magenta)" },
      { key: "melted" },
      { key: "byMelting", color: "var(--color-cyan)" },
      { key: "byMeltwater", color: "var(--color-cyan)" },
      { key: "heat", color: "var(--color-amber)" },
      { key: "coldWater" },
    ],
    controls: [{ key: "ice" }, { key: "start" }],
    formulas: [
      { key: "balance", tex: "m_d\\,c\\,(T_0 - T) = m_i\\,L_f + m_i\\,c\\,T" },
      { key: "melting", tex: "\\Delta T = \\dfrac{m_i\\,L_f}{m_d\\,c}" },
    ],
    trySteps: 3,
    terms: ["latent-heat-of-fusion", "latent-heat", "specific-heat-capacity", "calorimetry"],
    physicists: ["joseph-black"],
    equations: ["latent-heat-fusion", "specific-heat-equation"],
    problems: ["phase-changes-and-latent-heat-easy-ice-in-a-glass"],
  },
  // latent-heat-of-vaporisation
  VaporisationHeatScene: {
    namespace: "vaporisationHeat",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "latent", color: "var(--color-amber)" },
      { key: "work", color: "var(--color-amber)" },
      { key: "internal", color: "var(--color-cyan)" },
      { key: "volume" },
      { key: "pressure" },
      { key: "critical" },
    ],
    controls: [{ key: "temperature" }],
    formulas: [
      { key: "clapeyron", tex: "L_v = T\\,\\Delta v\\,\\dfrac{dP}{dT}" },
      { key: "split", tex: "L_v = \\Delta u + P\\,\\Delta v" },
    ],
    trySteps: 3,
    terms: ["latent-heat-of-vaporisation", "latent-heat", "critical-point", "vapour-pressure", "internal-energy"],
    physicists: ["joseph-black", "benoit-clapeyron"],
    equations: ["latent-heat-vaporisation", "clausius-clapeyron-relation"],
    problems: [],
  },
  // phase-transition
  CoexistenceDomeScene: {
    namespace: "coexistenceDome",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "state" },
      { key: "liquid", color: "var(--color-blue)" },
      { key: "vapour", color: "var(--color-amber)" },
      { key: "gap", color: "var(--color-magenta)" },
      { key: "latent" },
      { key: "critical" },
    ],
    controls: [{ key: "temperature" }],
    formulas: [
      { key: "jump", tex: "\\Delta\\rho = \\rho_{\\text{liquid}} - \\rho_{\\text{vapour}}" },
      { key: "latent", tex: "L_v = T\\left(\\dfrac{1}{\\rho_{\\text{vapour}}} - \\dfrac{1}{\\rho_{\\text{liquid}}}\\right)\\dfrac{dP}{dT}" },
    ],
    trySteps: 3,
    terms: ["phase-transition", "critical-point", "latent-heat-of-vaporisation", "order-parameter", "phase"],
    physicists: ["thomas-andrews"],
    equations: ["clausius-clapeyron-relation", "latent-heat-vaporisation"],
    problems: [],
  },
  // triple-point
  TriplePointCellScene: {
    namespace: "triplePointCell",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "temperature", color: "var(--color-magenta)" },
      { key: "pressure", color: "var(--color-amber)" },
      { key: "ice", color: "var(--color-cyan)" },
      { key: "phases" },
      { key: "triple" },
    ],
    controls: [{ key: "heat" }],
    formulas: [
      { key: "rule", tex: "F = 3 - P" },
      { key: "melt", tex: "Q = \\Delta m\\,L_f" },
    ],
    trySteps: 3,
    terms: ["triple-point", "phase-diagram", "kelvin-scale", "latent-heat-of-fusion", "vapour-pressure"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["latent-heat-fusion"],
    problems: [],
  },
};
