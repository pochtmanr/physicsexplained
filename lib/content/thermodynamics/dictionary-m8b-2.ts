// Guides of the figures that only dictionary articles of wave 8b, term set 2, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // laser-cooling
  MolassesCloudScene: {
    namespace: "molassesCloud",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "temperature", color: "var(--color-cyan)" },
      { key: "floor", color: "var(--color-magenta)" },
      { key: "speed" },
      { key: "photons" },
    ],
    controls: [{ key: "tuning" }, { key: "beams" }, { key: "pace" }],
    formulas: [
      { key: "floor", tex: "k_B T = \\dfrac{\\hbar\\Gamma}{4}\\left(2|\\delta| + \\dfrac{1}{2|\\delta|}\\right)" },
      { key: "limit", tex: "k_B T_D = \\dfrac{\\hbar\\Gamma}{2}" },
    ],
    trySteps: 4,
    terms: ["laser-cooling", "doppler-effect", "photon", "temperature"],
    physicists: ["steven-chu", "william-phillips"],
    equations: ["doppler-cooling-limit"],
    problems: [],
  },
  BeamStopScene: {
    namespace: "beamStop",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "distance", color: "var(--color-cyan)" },
      { key: "time" },
      { key: "photons" },
      { key: "deceleration" },
      { key: "fixed", color: "var(--color-amber)" },
    ],
    controls: [{ key: "atom" }, { key: "speed" }, { key: "intensity" }, { key: "run" }],
    formulas: [
      { key: "braking", tex: "a = \\dfrac{h}{m\\lambda}\\,\\dfrac{\\Gamma}{2}\\,\\dfrac{s}{1+s}" },
      { key: "distance", tex: "d = \\dfrac{v_0^2}{2a}" },
    ],
    trySteps: 4,
    terms: ["laser-cooling", "doppler-effect", "photon", "momentum"],
    physicists: ["william-phillips"],
    equations: [],
    problems: [],
  },
  // heat-death
  LastDifferencesScene: {
    namespace: "lastDifferences",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "range" },
      { key: "energy" },
      { key: "work", color: "var(--color-cyan)" },
      { key: "entropy", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "pattern" }, { key: "hot" }, { key: "run" }],
    formulas: [
      { key: "work", tex: "W_{\\max} = C\\left(\\sum T_i - N\\,(T_1 T_2 \\cdots T_N)^{1/N}\\right)" },
      { key: "entropy", tex: "\\Delta S = C \\sum \\ln\\dfrac{\\bar T}{T_i}" },
    ],
    trySteps: 4,
    terms: ["heat-death", "entropy", "heat-engine", "thermal-equilibrium"],
    physicists: ["rudolf-clausius", "lord-kelvin"],
    equations: ["entropy-never-decreases", "lost-work"],
    problems: [],
  },
  CoolingSkyScene: {
    namespace: "coolingSky",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "background", color: "var(--color-cyan)" },
      { key: "horizon", color: "var(--color-magenta)" },
      { key: "sky" },
      { key: "growth" },
    ],
    controls: [{ key: "time" }, { key: "dark" }],
    formulas: [
      { key: "cooling", tex: "T \\propto \\dfrac{1}{a}" },
      { key: "horizon", tex: "T_{\\text{horizon}} = \\dfrac{\\hbar H}{2\\pi k_B}" },
    ],
    trySteps: 3,
    terms: ["heat-death", "cosmic-microwave-background", "dark-energy", "hubble-constant"],
    physicists: ["stephen-hawking"],
    equations: [],
    problems: [],
  },
  // dissipative-structure
  DishPatternScene: {
    namespace: "dishPattern",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "state" },
      { key: "contrast", color: "var(--color-cyan)" },
      { key: "threshold" },
      { key: "spacing" },
    ],
    controls: [{ key: "supply" }, { key: "feed" }, { key: "pace" }],
    formulas: [
      { key: "x", tex: "\\dfrac{\\partial X}{\\partial t} = A - (B+1)X + X^2Y + D_X\\nabla^2X" },
      { key: "y", tex: "\\dfrac{\\partial Y}{\\partial t} = BX - X^2Y + D_Y\\nabla^2Y" },
      { key: "threshold", tex: "B_c = \\left(1 + A\\sqrt{D_X/D_Y}\\right)^2" },
    ],
    trySteps: 4,
    terms: ["dissipative-structure", "diffusion", "entropy"],
    physicists: ["ilya-prigogine"],
    equations: [],
    problems: [],
  },
  FlaskClockScene: {
    namespace: "flaskClock",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "state", color: "var(--color-mint)" },
      { key: "threshold" },
      { key: "peak", color: "var(--color-amber)" },
      { key: "period" },
    ],
    controls: [{ key: "supply" }, { key: "kick" }, { key: "pace" }],
    formulas: [
      { key: "x", tex: "\\dfrac{dX}{dt} = A - (B+1)X + X^2Y" },
      { key: "y", tex: "\\dfrac{dY}{dt} = BX - X^2Y" },
      { key: "threshold", tex: "B_c = 1 + A^2" },
    ],
    trySteps: 4,
    terms: ["dissipative-structure", "chaos"],
    physicists: ["ilya-prigogine"],
    equations: [],
    problems: [],
  },
};
