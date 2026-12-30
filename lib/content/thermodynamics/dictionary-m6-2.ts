// Guides of the figures that only dictionary articles of wave 6, term set 2, use.
// Equations belong in the topic files; link existing ones.
import type { FigureGuide } from "../figure-guides";

const TOPIC = "free-energies-and-maxwells-demon";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // helmholtz-free-energy
  WorkFromBathScene: {
    namespace: "workFromBath",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "limit", color: "var(--color-mint)" },
      { key: "work", color: "var(--color-amber)" },
      { key: "heat", color: "var(--color-orange)" },
      { key: "wasted" },
    ],
    controls: [{ key: "volume" }, { key: "resistance" }],
    formulas: [
      { key: "limit", tex: "W \\le -\\Delta F" },
      { key: "gas", tex: "-\\Delta F = nRT\\,\\ln\\dfrac{V_2}{V_1}" },
    ],
    trySteps: 4,
    terms: ["helmholtz-free-energy", "isothermal-process", "reversible-process"],
    physicists: ["hermann-von-helmholtz"],
    equations: ["maximum-work-from-free-energy", "helmholtz-free-energy"],
    problems: [],
  },
  SlidingWallScene: {
    namespace: "slidingWall",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "energy", color: "var(--color-amber)" },
      { key: "pressureA", color: "var(--color-cyan)" },
      { key: "pressureB", color: "var(--color-magenta)" },
      { key: "rest", color: "var(--color-mint)" },
    ],
    controls: [{ key: "wall" }, { key: "moles" }],
    formulas: [{ key: "slope", tex: "P = -\\left(\\dfrac{\\partial F}{\\partial V}\\right)_T" }],
    trySteps: 4,
    terms: ["helmholtz-free-energy", "thermal-equilibrium", "ideal-gas-law"],
    physicists: ["hermann-von-helmholtz"],
    equations: ["helmholtz-differential", "helmholtz-free-energy"],
    problems: [],
  },
  // gibbs-free-energy
  ReactionValleyScene: {
    namespace: "reactionValley",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "energy", color: "var(--color-magenta)" },
      { key: "way" },
      { key: "rest", color: "var(--color-mint)" },
      { key: "standard" },
      { key: "constant" },
    ],
    controls: [{ key: "progress" }, { key: "temperature" }],
    formulas: [
      { key: "mix", tex: "G(\\xi) = G(0) + \\xi\\,\\Delta G^\\circ + \\Delta G_{\\text{mix}}" },
      { key: "constant", tex: "K = e^{-\\Delta G^\\circ/RT}" },
    ],
    trySteps: 4,
    terms: ["gibbs-free-energy", "entropy-of-mixing", "chemical-potential"],
    physicists: ["josiah-willard-gibbs"],
    equations: ["gibbs-free-energy-change", "gibbs-free-energy"],
    problems: [],
  },
  // legendre-transform
  TangentFootScene: {
    namespace: "tangentFoot",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "entropy" },
      { key: "energy", color: "var(--color-cyan)" },
      { key: "slope", color: "var(--color-amber)" },
      { key: "foot", color: "var(--color-mint)" },
      { key: "transform", color: "var(--color-mint)" },
    ],
    controls: [{ key: "temperature" }, { key: "show" }],
    formulas: [
      { key: "foot", tex: "F = U - TS" },
      { key: "back", tex: "S = -\\dfrac{dF}{dT}, \\qquad U = F + TS" },
    ],
    trySteps: 4,
    terms: ["legendre-transform", "helmholtz-free-energy", "entropy"],
    physicists: ["adrien-marie-legendre", "josiah-willard-gibbs"],
    equations: ["helmholtz-free-energy", "helmholtz-differential"],
    problems: [],
  },
  RectangleSplitScene: {
    namespace: "rectangleSplit",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "momentum", color: "var(--color-amber)" },
      { key: "rectangle" },
      { key: "under", color: "var(--color-cyan)" },
      { key: "beside", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "velocity" }, { key: "law" }],
    formulas: [
      { key: "split", tex: "H(p) = pv - L(v)" },
      { key: "slopes", tex: "p = \\dfrac{dL}{dv}, \\qquad v = \\dfrac{dH}{dp}" },
    ],
    trySteps: 4,
    terms: ["legendre-transform", "lagrangian", "hamiltonian"],
    physicists: ["adrien-marie-legendre"],
    equations: [],
    problems: [],
  },
  // landauer-principle
  ResetOrFlipScene: {
    namespace: "resetOrFlip",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "before", color: "var(--color-cyan)" },
      { key: "after", color: "var(--color-cyan)" },
      { key: "heat", color: "var(--color-orange)" },
      { key: "back" },
    ],
    controls: [{ key: "action" }, { key: "start" }, { key: "scrub" }],
    formulas: [
      { key: "heat", tex: "Q \\ge N k_B T \\ln 2" },
      { key: "states", tex: "\\Delta S = k_B \\ln\\tfrac12 = -k_B\\ln 2" },
    ],
    trySteps: 4,
    terms: ["landauer-principle", "szilard-engine", "irreversible-process"],
    physicists: ["rolf-landauer", "charles-bennett"],
    equations: ["landauer-limit"],
    problems: [`${TOPIC}-easy-wiping-a-gigabyte`],
  },
  ErasureHasteScene: {
    namespace: "erasureHaste",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "heat", color: "var(--color-orange)" },
      { key: "floor", color: "var(--color-mint)" },
      { key: "extra", color: "var(--color-amber)" },
    ],
    controls: [{ key: "time" }, { key: "drag" }],
    formulas: [{ key: "heat", tex: "\\langle Q\\rangle = k_BT\\left(\\ln 2 + \\dfrac{B}{\\tau}\\right)" }],
    trySteps: 4,
    terms: ["landauer-principle", "irreversible-process", "brownian-motion"],
    physicists: ["rolf-landauer"],
    equations: ["landauer-limit"],
    problems: [`${TOPIC}-easy-wiping-a-gigabyte`],
  },
  // szilard-engine
  WrongNoteScene: {
    namespace: "wrongNote",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "mean", color: "var(--color-amber)" },
      { key: "best", color: "var(--color-mint)" },
      { key: "bits" },
      { key: "right", color: "var(--color-cyan)" },
      { key: "wrong", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "error" }, { key: "room" }],
    formulas: [
      { key: "mean", tex: "\\langle W\\rangle = k_BT\\left[(1-e)\\ln 2v + e\\ln 2(1-v)\\right]" },
      { key: "best", tex: "W_{\\max} = k_BT\\ln 2\\,\\left[1 + e\\log_2 e + (1-e)\\log_2(1-e)\\right]" },
    ],
    trySteps: 4,
    terms: ["szilard-engine", "landauer-principle", "maxwells-demon"],
    physicists: ["leo-szilard"],
    equations: ["szilard-engine-work"],
    problems: [`${TOPIC}-challenge-a-demon-with-poor-eyes`],
  },
};
