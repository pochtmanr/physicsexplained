// Guides of the figures that only dictionary articles of wave 8b, term set 1, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // bose-einstein-condensate
  TrapLevelsScene: {
    namespace: "trapLevels",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "lowest", color: "var(--color-cyan)" },
      { key: "fullest" },
      { key: "thermal", color: "var(--color-magenta)" },
      { key: "critical" },
    ],
    controls: [{ key: "temperature" }, { key: "rule" }],
    formulas: [
      { key: "bosons", tex: "N_k = \\dfrac{g_k}{e^{(E_k-\\mu)/k_BT} - 1}" },
      { key: "critical", tex: "k_BT_c = hf\\left(\\dfrac{N}{1.202}\\right)^{1/3}" },
    ],
    trySteps: 4,
    terms: ["bose-einstein-condensate", "bose-einstein-distribution", "ground-state"],
    physicists: ["satyendra-nath-bose", "albert-einstein"],
    equations: ["bose-einstein-distribution"],
    problems: [],
  },
  CondensateFringesScene: {
    namespace: "condensateFringes",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "spacing", color: "var(--color-magenta)" },
      { key: "contrast", color: "var(--color-cyan)" },
      { key: "speed" },
    ],
    controls: [{ key: "apart" }, { key: "time" }, { key: "source" }, { key: "run" }],
    formulas: [
      { key: "spacing", tex: "\\Lambda = \\dfrac{h\\,t}{m\\,d}" },
      { key: "density", tex: "n = n_1 + n_2 + 2\\sqrt{n_1 n_2}\\,\\cos\\left(\\dfrac{2\\pi x}{\\Lambda} + \\varphi\\right)" },
    ],
    trySteps: 4,
    terms: ["bose-einstein-condensate", "matter-wave", "de-broglie-wavelength"],
    physicists: ["wolfgang-ketterle", "louis-de-broglie"],
    equations: ["de-broglie-relation"],
    problems: [],
  },
  // superfluidity
  FilmFlowScene: {
    namespace: "filmFlow",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "level", color: "var(--color-cyan)" },
      { key: "film" },
      { key: "empty" },
      { key: "share" },
    ],
    controls: [{ key: "temperature" }, { key: "radius" }, { key: "pace" }],
    formulas: [
      { key: "rate", tex: "v_{\\text{level}} = \\dfrac{2\\pi r\\,\\sigma}{\\pi r^2} = \\dfrac{2\\sigma}{r}" },
      { key: "speed", tex: "v_{\\text{film}} = \\dfrac{\\sigma}{d}" },
    ],
    trySteps: 4,
    terms: ["superfluidity", "viscosity", "cryogenics"],
    physicists: [],
    equations: [],
    problems: [],
  },
  CriticalSpeedScene: {
    namespace: "criticalSpeed",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "range", color: "var(--color-red)" },
      { key: "limit", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "speed" }, { key: "fluid" }],
    formulas: [
      { key: "landau", tex: "v_c = \\min_p \\dfrac{E(p)}{p}" },
      { key: "line", tex: "E = p\\,v" },
    ],
    trySteps: 4,
    terms: ["superfluidity", "phonon", "bose-einstein-condensate"],
    physicists: ["lev-landau"],
    equations: [],
    problems: [],
  },
  // evaporative-cooling
  EvaporationCutsScene: {
    namespace: "evaporationCuts",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "atoms", color: "var(--color-cyan)" },
      { key: "temperature" },
      { key: "crowding" },
      { key: "lost", color: "var(--color-red)" },
    ],
    controls: [{ key: "cuts" }, { key: "edge" }],
    formulas: [
      { key: "share", tex: "f(x) = \\tfrac{1}{2}\\,x^2 e^{-x}" },
      { key: "crowding", tex: "D \\propto \\dfrac{N}{T^3}" },
    ],
    trySteps: 4,
    terms: ["evaporative-cooling", "temperature", "bose-einstein-condensate"],
    physicists: ["eric-cornell", "carl-wieman"],
    equations: [],
    problems: [],
  },
  EvaporationRaceScene: {
    namespace: "evaporationRace",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "outcome", color: "var(--color-mint)" },
      { key: "atoms", color: "var(--color-magenta)" },
      { key: "temperature" },
      { key: "time" },
    ],
    controls: [{ key: "edge" }, { key: "collisions" }],
    formulas: [
      { key: "slope", tex: "\\dfrac{d\\ln T}{d\\ln N} = \\dfrac{\\eta + \\kappa}{3} - 1" },
      { key: "share", tex: "p = (\\eta - 4)\\,e^{-\\eta}" },
    ],
    trySteps: 4,
    terms: ["evaporative-cooling", "bose-einstein-condensate", "laser-cooling"],
    physicists: ["wolfgang-ketterle"],
    equations: [],
    problems: [],
  },
};
