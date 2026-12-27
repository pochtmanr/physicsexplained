// Guides of the figures that only dictionary articles of wave 1, term set 3, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

const EINSTEIN_TEX =
  "C = 3R\\left(\\dfrac{\\theta}{T}\\right)^{2}\\dfrac{e^{\\theta/T}}{\\left(e^{\\theta/T}-1\\right)^{2}}";

export const guides: Readonly<Record<string, FigureGuide>> = {
  EinsteinSolidScene: {
    namespace: "einsteinSolid",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "model", color: "var(--color-cyan)" },
      { key: "share", color: "var(--color-amber)" },
      { key: "reduced" },
      { key: "measured", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "temperature" }, { key: "solid" }, { key: "axis" }],
    formulas: [
      { key: "einstein", tex: EINSTEIN_TEX },
      { key: "theta", tex: "\\theta = \\dfrac{h f}{k_B}" },
      { key: "limit", tex: "T \\gg \\theta:\\quad C \\to 3R \\approx 24.9\\ \\text{J/(mol·K)}" },
    ],
    trySteps: 4,
    terms: ["dulong-petit-law", "molar-heat-capacity", "gas-constant", "equipartition-theorem", "absolute-zero"],
    physicists: ["albert-einstein", "pierre-louis-dulong", "alexis-petit", "peter-debye"],
    equations: ["dulong-petit-law", "equipartition-molar-heat-capacity", "molar-heat-capacity-from-specific-heat"],
    problems: [],
  },
  CoolingCorrectionScene: {
    namespace: "coolingCorrection",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "peak", color: "var(--color-amber)" },
      { key: "corrected", color: "var(--color-magenta)" },
      { key: "ideal", color: "var(--color-mint)" },
      { key: "cPeak" },
      { key: "cCorrected" },
    ],
    controls: [{ key: "leak" }, { key: "mixing" }],
    formulas: [
      { key: "balance", tex: "m_s\\,c_s\\,(T_s - T_{\\text{eq}}) = m_w\\,c_w\\,(T_{\\text{eq}} - T_w)" },
      { key: "solved", tex: "c_s = \\dfrac{m_w\\,c_w\\,(T_{\\text{eq}} - T_w)}{m_s\\,(T_s - T_{\\text{eq}})}" },
      { key: "cooling", tex: "\\dfrac{dT}{dt} = -\\dfrac{T - T_{\\text{room}}}{\\tau}" },
    ],
    trySteps: 4,
    terms: ["calorimetry", "specific-heat-capacity", "thermal-equilibrium", "heat"],
    physicists: ["joseph-black", "isaac-newton"],
    equations: ["calorimetry-heat-balance", "specific-heat-equation", "newtons-law-of-cooling"],
    problems: [],
  },
  WaterDensityScene: {
    namespace: "waterDensity",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "density", color: "var(--color-cyan)" },
      { key: "volume" },
      { key: "beta" },
      { key: "maximum", color: "var(--color-amber)" },
    ],
    controls: [{ key: "temperature" }, { key: "range" }],
    formulas: [
      { key: "coefficient", tex: "\\beta = \\dfrac{1}{V}\\,\\dfrac{dV}{dT} = -\\dfrac{1}{\\rho}\\,\\dfrac{d\\rho}{dT}" },
      { key: "volume", tex: "\\Delta V = \\beta\\,V\\,\\Delta T" },
    ],
    trySteps: 4,
    terms: ["thermal-expansion", "temperature", "thermometer", "convection"],
    physicists: [],
    equations: ["volume-thermal-expansion", "linear-thermal-expansion"],
    problems: [],
  },
};
