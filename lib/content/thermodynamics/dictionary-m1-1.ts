// Guides of the figures that only dictionary articles of wave 1, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

const TOPIC = "what-is-temperature";

export const guides: Readonly<Record<string, FigureGuide>> = {
  GasThermometerLimitScene: {
    namespace: "gasThermometerLimit",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "steamPressure" },
      { key: "ratio" },
      { key: "reading" },
      { key: "error" },
      { key: "limit", color: "var(--color-mint)" },
    ],
    controls: [{ key: "gas" }, { key: "fill" }],
    formulas: [
      { key: "rule", tex: "T = 273.16\\ \\text{K} \\times \\lim_{P_{\\text{fill}} \\to 0} \\dfrac{P}{P_{\\text{fill}}}" },
      { key: "virial", tex: "P = \\rho R T\\,(1 + B\\rho)" },
      { key: "reading", tex: "T_{\\text{read}} = T\\,\\dfrac{1 + B(T)\\,\\rho}{1 + B(273.16\\ \\text{K})\\,\\rho}" },
    ],
    trySteps: 3,
    terms: ["kelvin-scale", "triple-point", "absolute-zero", "ideal-gas-law", "thermometer", "temperature"],
    physicists: ["lord-kelvin", "guillaume-amontons"],
    equations: ["ideal-gas-law", "celsius-to-kelvin"],
    problems: [`${TOPIC}-challenge-the-zero-of-a-gas-thermometer`],
  },
  SensorScalesScene: {
    namespace: "sensorScales",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "platinum", color: "var(--color-amber)" },
      { key: "thermocouple", color: "var(--color-blue)" },
      { key: "thermistor", color: "var(--color-red)" },
    ],
    controls: [{ key: "temperature" }],
    formulas: [
      { key: "twoPoint", tex: "t_X = 100\\,\\dfrac{X - X_0}{X_{100} - X_0}" },
      { key: "platinum", tex: "R = R_0\\,(1 + A\\,t + B\\,t^2)" },
      { key: "thermistor", tex: "R = R_{25}\\, e^{\\beta\\left(\\frac{1}{T} - \\frac{1}{298.15\\ \\text{K}}\\right)}" },
    ],
    trySteps: 3,
    terms: ["thermometer", "temperature", "kelvin-scale", "resistance", "zeroth-law-of-thermodynamics"],
    physicists: ["daniel-fahrenheit", "anders-celsius", "lord-kelvin"],
    equations: ["celsius-to-kelvin"],
    problems: [`${TOPIC}-easy-a-fever-on-three-scales`],
  },
  ZerothLawScene: {
    namespace: "zerothLaw",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "tempA", color: "var(--color-red)" },
      { key: "tempB", color: "var(--color-blue)" },
      { key: "tempC", color: "var(--color-amber)" },
      { key: "readingA" },
      { key: "readingB" },
      { key: "flow" },
      { key: "speed" },
    ],
    controls: [{ key: "startA" }, { key: "startB" }, { key: "capacityC" }, { key: "scrub" }],
    formulas: [
      { key: "law", tex: "T_A = T_C \\ \\text{and}\\ \\ T_B = T_C \\;\\Rightarrow\\; T_A = T_B" },
      { key: "flow", tex: "\\dot Q = G\\,(T_A - T_B)" },
      { key: "load", tex: "T_{\\text{read}} = \\dfrac{C_A T_A + C_C T_C}{C_A + C_C}" },
    ],
    trySteps: 4,
    terms: ["zeroth-law-of-thermodynamics", "thermal-equilibrium", "thermometer", "temperature", "heat"],
    physicists: [],
    equations: ["thermal-equilibrium-temperature"],
    problems: [`${TOPIC}-exam-two-blocks-and-a-clock`],
  },
};
