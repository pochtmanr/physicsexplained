// Guides of the figures that only dictionary articles of wave 2, term set 2, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  LoadedPistonScene: {
    namespace: "loadedPiston",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "pressure" },
      { key: "load", color: "var(--color-cyan)" },
      { key: "air", color: "var(--color-amber)" },
      { key: "work" },
    ],
    controls: [{ key: "mass" }, { key: "rise" }],
    formulas: [
      { key: "pressure", tex: "P = P_{\\text{air}} + \\dfrac{mg}{A}" },
      { key: "work", tex: "W = mg\\,h + P_{\\text{air}}\\,A\\,h = P\\,\\Delta V" },
    ],
    trySteps: 3,
    terms: ["work-thermodynamic", "work", "pressure", "atmospheric-pressure", "isobaric-process"],
    physicists: ["sadi-carnot", "james-watt"],
    equations: ["isobaric-work", "pv-work-integral", "work-constant-force"],
    problems: [],
  },
  PistonWavesScene: {
    namespace: "pistonWaves",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "piston", color: "var(--color-cyan)" },
      { key: "wall", color: "var(--color-amber)" },
      { key: "slow" },
      { key: "crossings" },
      { key: "extra" },
    ],
    controls: [{ key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "step", tex: "\\dfrac{\\Delta P}{P} \\approx \\gamma\\,\\dfrac{u}{a}" },
      { key: "slow", tex: "P = P_0\\left(\\dfrac{L_0}{L}\\right)^{\\gamma}" },
      { key: "crossings", tex: "\\dfrac{t_{\\text{stroke}}}{t_{\\text{sound}}} \\approx \\dfrac{a}{2u}" },
    ],
    trySteps: 4,
    terms: ["quasi-static-process", "adiabatic-process", "irreversible-process", "thermal-equilibrium", "pv-diagram"],
    physicists: [],
    equations: ["adiabatic-pressure-volume", "speed-of-sound-in-a-gas", "adiabatic-work"],
    problems: [],
  },
  RoundTripCostScene: {
    namespace: "roundTripCost",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "got", color: "var(--color-cyan)" },
      { key: "paid", color: "var(--color-amber)" },
      { key: "lost", color: "var(--color-magenta)" },
      { key: "entropy" },
    ],
    controls: [{ key: "steps" }, { key: "friction" }],
    formulas: [
      { key: "lost", tex: "W_{\\text{lost}} = N\\,nRT\\left(r - 2 + \\dfrac1r\\right) + 2f\\,\\Delta V" },
      { key: "entropy", tex: "\\Delta S = \\dfrac{W_{\\text{lost}}}{T}" },
    ],
    trySteps: 3,
    terms: ["reversible-process", "quasi-static-process", "irreversible-process", "entropy", "friction"],
    physicists: ["sadi-carnot", "rudolf-clausius"],
    equations: ["isothermal-work-in-steps", "isothermal-work-ideal-gas"],
    problems: [],
  },
};
