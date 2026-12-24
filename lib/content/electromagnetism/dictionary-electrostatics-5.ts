// Electromagnetism § 02 · guides for the dictionary-only figures of Module 1, part 5: capacitance,
// capacitor, Leyden jar, farad, field energy density and capacitor charging. Structure only.
// Wording lives in messages/<locale>/scenes.json. Standards: docs/electromagnetism/charter.md.
import type { FigureGuide } from "../figure-guides";

const P_FLASH = "capacitance-and-field-energy-easy-energy-in-a-camera-flash";
const P_PAPER = "capacitance-and-field-energy-medium-paper-filled-plates";
const P_GAP = "capacitance-and-field-energy-challenge-energy-in-the-gap";

const AMBER = "var(--color-amber)";
const CYAN = "var(--color-cyan)";
const RED = "var(--color-red)";
const MAGENTA = "var(--color-magenta)";

export const guides: Readonly<Record<string, FigureGuide>> = {
  CapacitorShapesScene: {
    namespace: "capacitorShapes",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "capacitance", color: AMBER }, { key: "charge", color: RED }, { key: "curve", color: AMBER }],
    controls: [{ key: "shape" }, { key: "size" }, { key: "kappa" }],
    formulas: [
      { key: "plates", tex: "C = \\dfrac{\\kappa\\,\\varepsilon_0 A}{d}" },
      { key: "ball", tex: "C = 4\\pi\\kappa\\,\\varepsilon_0 R" },
      { key: "cable", tex: "C = \\dfrac{2\\pi\\kappa\\,\\varepsilon_0 L}{\\ln(b/a)}" },
    ],
    trySteps: 3,
    terms: ["capacitance-term", "capacitor", "dielectric-constant", "permittivity"],
    physicists: ["alessandro-volta", "henry-cavendish"],
    equations: ["capacitance-definition", "capacitance-parallel-plate", "sphere-capacitance"],
    problems: [P_PAPER],
  },
  CapacitorNetworkScene: {
    namespace: "capacitorNetwork",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "total", color: AMBER }, { key: "drawn" }],
    controls: [{ key: "join" }, { key: "first", color: CYAN }, { key: "second", color: MAGENTA }],
    formulas: [
      { key: "parallel", tex: "C = C_1 + C_2" },
      { key: "series", tex: "\\dfrac{1}{C} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}" },
    ],
    trySteps: 3,
    terms: ["capacitance-term", "capacitor", "farad"],
    physicists: [],
    equations: ["capacitance-definition"],
    problems: [P_PAPER],
  },
  CapacitorSmoothingScene: {
    namespace: "capacitorSmoothing",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "output", color: CYAN },
      { key: "source" },
      { key: "supplied", color: AMBER },
      { key: "lowest", color: CYAN },
      { key: "ripple", color: MAGENTA },
      { key: "tau" },
    ],
    controls: [{ key: "capacitance" }, { key: "load" }],
    formulas: [
      { key: "decay", tex: "V(t) = V_1\\,e^{-t/RC}" },
      { key: "ripple", tex: "\\Delta V \\approx \\dfrac{V_{\\text{peak}}}{2 f R C}" },
    ],
    trySteps: 3,
    terms: ["capacitor", "capacitor-charging", "rc-time-constant"],
    physicists: [],
    equations: ["capacitance-definition"],
    problems: [P_FLASH],
  },
  LeydenJarChargingScene: {
    namespace: "leydenJarCharging",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "voltage", color: AMBER }, { key: "charge", color: RED }, { key: "across" }, { key: "energy" }],
    controls: [{ key: "outer" }, { key: "glass" }, { key: "scrub" }],
    formulas: [
      { key: "jar", tex: "C = \\dfrac{\\kappa\\,\\varepsilon_0 A}{d}" },
      { key: "charging", tex: "V = \\dfrac{I\\,t}{C}" },
    ],
    trySteps: 3,
    terms: ["leyden-jar", "capacitor", "induced-charge", "dielectric-breakdown"],
    physicists: ["pieter-van-musschenbroek", "benjamin-franklin"],
    equations: ["capacitance-parallel-plate", "capacitor-energy"],
    problems: [P_PAPER],
  },
  LeydenBatteryScene: {
    namespace: "leydenBattery",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "capacitance" }, { key: "charge" }, { key: "energy", color: AMBER }, { key: "lift" }],
    controls: [{ key: "jars" }, { key: "voltage" }],
    formulas: [
      { key: "energy", tex: "U = \\tfrac12 N C_1 V^2" },
      { key: "charge", tex: "Q = N C_1 V" },
    ],
    trySteps: 3,
    terms: ["leyden-jar", "capacitance-term", "capacitor"],
    physicists: ["benjamin-franklin"],
    equations: ["capacitor-energy", "capacitance-definition"],
    problems: [P_FLASH],
  },
  FaradPlatesScene: {
    namespace: "faradPlates",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "side", color: AMBER }, { key: "charge" }, { key: "compare", color: CYAN }, { key: "curve", color: AMBER }],
    controls: [{ key: "filling" }, { key: "capacitance" }],
    formulas: [{ key: "side", tex: "a = \\sqrt{\\dfrac{C\\,d}{\\kappa\\,\\varepsilon_0}}" }],
    trySteps: 3,
    terms: ["farad", "capacitance-term", "permittivity", "dielectric-constant"],
    physicists: ["michael-faraday"],
    equations: ["capacitance-parallel-plate"],
    problems: [P_PAPER],
  },
  FaradTankScene: {
    namespace: "faradTank",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "charge", color: AMBER }, { key: "voltage", color: CYAN }],
    controls: [{ key: "capacitance" }, { key: "current", color: MAGENTA }, { key: "scrub" }],
    formulas: [
      { key: "level", tex: "V = \\dfrac{Q}{C} = \\dfrac{I\\,t}{C}" },
      { key: "farad", tex: "1\\ \\text{F} = 1\\ \\text{C/V}" },
    ],
    trySteps: 3,
    terms: ["farad", "coulomb-unit", "volt", "capacitance-term"],
    physicists: ["michael-faraday"],
    equations: ["capacitance-definition"],
    problems: [P_PAPER],
  },
  BallFieldEnergyScene: {
    namespace: "ballFieldEnergy",
    prose: { before: 1, after: 1 },
    readouts: [{ key: "density", color: AMBER }, { key: "total" }, { key: "share", color: CYAN }],
    controls: [{ key: "radius", color: CYAN }, { key: "charge" }, { key: "ball", color: RED }],
    formulas: [
      { key: "density", tex: "u = \\tfrac12\\varepsilon_0 E^2 = \\dfrac{Q^2}{32\\pi^2\\varepsilon_0\\,r^4}" },
      { key: "share", tex: "\\dfrac{U(r)}{U} = 1 - \\dfrac{R}{r}" },
    ],
    trySteps: 3,
    terms: ["field-energy-density", "electric-field", "capacitance-term"],
    physicists: ["james-clerk-maxwell"],
    equations: ["field-energy-density", "gauss-spherical-field"],
    problems: [P_GAP],
  },
  CapacitorTimerScene: {
    namespace: "capacitorTimer",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "charging", color: AMBER },
      { key: "discharging", color: CYAN },
      { key: "tau" },
      { key: "reached", color: MAGENTA },
    ],
    controls: [{ key: "resistance" }, { key: "capacitance" }, { key: "mark", color: MAGENTA }],
    formulas: [
      { key: "charging", tex: "V(t) = V_0\\left(1 - e^{-t/RC}\\right)" },
      { key: "time", tex: "t = -RC\\,\\ln(1 - p)" },
    ],
    trySteps: 3,
    terms: ["capacitor-charging", "rc-time-constant", "capacitor", "resistance"],
    physicists: [],
    equations: ["capacitance-definition"],
    problems: [P_FLASH],
  },
};
