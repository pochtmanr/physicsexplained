// Electromagnetism § 02 · capacitance-and-field-energy — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/electromagnetism/<topic>/<id>.json. Standards: docs/electromagnetism/charter.md.
import type { Equation, EquationSymbol, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "capacitance-and-field-energy";
const SOLVERS = `lib/problems/electromagnetism/${TOPIC}`;

const P_EASY = "capacitance-and-field-energy-easy-energy-in-a-camera-flash";
const P_MEDIUM = "capacitance-and-field-energy-medium-paper-filled-plates";
const P_HARD = "capacitance-and-field-energy-hard-before-the-air-breaks-down";
const P_CHALLENGE = "capacitance-and-field-energy-challenge-energy-in-the-gap";
const P_EXAM = "capacitance-and-field-energy-exam-pulling-the-plates-apart";

export const guides: Readonly<Record<string, FigureGuide>> = {
  ParallelPlateCapacitorScene: {
    namespace: "parallelPlateCapacitor",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "voltageOut" },
      { key: "capacitance", color: "var(--color-amber)" },
      { key: "charge", color: "var(--color-red)" },
      { key: "energy" },
      { key: "efield", color: "var(--color-cyan)" },
      { key: "plates" },
      { key: "gap" },
      { key: "field", color: "var(--color-cyan)" },
      { key: "dielectric", color: "var(--color-amber)" },
      { key: "bound" },
    ],
    controls: [{ key: "mode" }, { key: "area" }, { key: "gapSlider" }, { key: "kappa" }, { key: "voltage" }],
    formulas: [
      { key: "capacitance", tex: "C = \\frac{\\kappa\\,\\varepsilon_0 A}{d}" },
      { key: "charge", tex: "Q = C\\,V" },
      { key: "energy", tex: "U = \\tfrac12 C V^2" },
    ],
    trySteps: 4,
    terms: ["capacitor", "capacitance-term", "farad", "dielectric-constant", "bound-charge", "dielectric-breakdown"],
    physicists: ["benjamin-franklin", "henry-cavendish", "michael-faraday"],
    equations: ["capacitance-definition", "capacitance-parallel-plate", "capacitor-energy"],
    problems: [P_MEDIUM, P_HARD],
  },
  CapacitorChargingScene: {
    namespace: "capacitorCharging",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "charge", color: "var(--color-amber)" },
      { key: "current", color: "var(--color-cyan)" },
      { key: "work" },
      { key: "stored", color: "var(--color-amber)" },
      { key: "heat", color: "var(--color-red)" },
      { key: "qcurve", color: "var(--color-amber)" },
      { key: "icurve", color: "var(--color-cyan)" },
      { key: "tau" },
    ],
    controls: [{ key: "steps" }, { key: "resistance" }],
    formulas: [
      { key: "charge", tex: "q(t) = C V_0 \\left(1 - e^{-t/RC}\\right)" },
      { key: "current", tex: "i(t) = \\frac{V_0}{R}\\, e^{-t/RC}" },
      { key: "split", tex: "Q V_0 = \\tfrac12 C V_0^2 + \\tfrac12 C V_0^2" },
      { key: "loss", tex: "W_{\\text{heat}} = \\frac{C V_0^2}{2N}" },
    ],
    trySteps: 4,
    terms: ["capacitor-charging", "capacitance-term", "work", "conservation-of-energy"],
    physicists: [],
    equations: ["capacitor-energy", "capacitor-charging-loss"],
    problems: [P_EASY],
  },
  EnergyDensityScene: {
    namespace: "energyDensity",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "voltageOut" },
      { key: "field", color: "var(--color-cyan)" },
      { key: "density", color: "var(--color-amber)" },
      { key: "energy", color: "var(--color-amber)" },
      { key: "check" },
      { key: "shading", color: "var(--color-amber)" },
      { key: "plates" },
    ],
    controls: [{ key: "mode" }, { key: "voltage" }, { key: "gap" }],
    formulas: [
      { key: "density", tex: "u = \\tfrac12 \\varepsilon_0 E^2" },
      { key: "total", tex: "U = u\\,A\\,d = \\tfrac12 C V^2" },
    ],
    trySteps: 3,
    terms: ["field-energy-density", "electric-field", "capacitance-term"],
    physicists: [],
    equations: ["field-energy-density", "capacitor-energy", "maximum-field-energy-density"],
    problems: [P_CHALLENGE, P_HARD],
  },
  PlateSeparationScene: {
    namespace: "plateSeparation",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "capacitance", color: "var(--color-purple)" },
      { key: "charge", color: "var(--color-red)" },
      { key: "voltageOut", color: "var(--color-mint)" },
      { key: "field", color: "var(--color-cyan)" },
      { key: "force", color: "var(--color-magenta)" },
      { key: "start" },
      { key: "hand", color: "var(--color-orange)" },
      { key: "battery", color: "var(--color-blue)" },
      { key: "energy", color: "var(--color-amber)" },
      { key: "plates" },
    ],
    controls: [{ key: "mode" }, { key: "gap" }],
    formulas: [
      { key: "force", tex: "F = \\tfrac12 \\varepsilon_0 E^2 A = \\frac{Q^2}{2\\varepsilon_0 A}" },
      { key: "isolated", tex: "W_{\\text{hand}} = F\\,\\Delta d = \\Delta U" },
      { key: "battery", tex: "W_{\\text{battery}} = V\\,\\Delta Q = -2\\,W_{\\text{hand}}" },
      { key: "account", tex: "U_{\\text{start}} + W_{\\text{hand}} + W_{\\text{battery}} = \\tfrac12 C V^2" },
    ],
    trySteps: 3,
    terms: ["capacitor", "work", "field-energy-density", "conservation-of-energy"],
    physicists: [],
    equations: ["capacitor-plate-force", "capacitor-energy", "field-energy-density"],
    problems: [P_EXAM],
  },
};

const C: EquationSymbol = { key: "C", tex: "C", unit: "F" };
const Q: EquationSymbol = { key: "Q", tex: "Q", unit: "C" };
const V: EquationSymbol = { key: "V", tex: "V", unit: "V" };
const E: EquationSymbol = { key: "E", tex: "E", unit: "V/m" };
const A: EquationSymbol = { key: "A", tex: "A", unit: "m²" };
const U: EquationSymbol = { key: "U", tex: "U", unit: "J" };
const KAPPA: EquationSymbol = { key: "kappa", tex: "\\kappa", unit: "1" };
const EPS_0: EquationSymbol = {
  key: "eps_0",
  tex: "\\varepsilon_0",
  unit: "F/m",
  value: "8.8541878188 \\times 10^{-12}",
};

export const equations: readonly Equation[] = [
  {
    slug: "capacitance-definition",
    latex: "C = \\frac{Q}{V}",
    relatedTopicSlugs: [TOPIC, "rc-circuits"],
    kind: "definition",
    symbols: [C, Q, V],
    forms: [
      { solvesFor: "Q", tex: "Q = C V" },
      { solvesFor: "V", tex: "V = \\frac{Q}{C}" },
    ],
    relatedEquations: ["capacitance-parallel-plate", "sphere-capacitance", "capacitor-energy"],
    terms: ["capacitance-term", "capacitor", "farad", "volt"],
  },
  {
    slug: "sphere-capacitance",
    latex: "C = 4\\pi\\varepsilon_0 R",
    relatedTopicSlugs: [TOPIC, "conductors-and-shielding"],
    kind: "derived",
    symbols: [C, EPS_0, { key: "R", tex: "R", unit: "m" }],
    forms: [{ solvesFor: "R", tex: "R = \\frac{C}{4\\pi\\varepsilon_0}" }],
    relatedEquations: ["capacitance-definition", "electric-potential-point-charge", "capacitance-parallel-plate"],
    terms: ["capacitance-term", "farad", "permittivity"],
  },
  {
    slug: "capacitance-parallel-plate",
    latex: "C = \\frac{\\kappa\\,\\varepsilon_0 A}{d}",
    relatedTopicSlugs: [TOPIC, "dielectrics-and-the-d-field"],
    kind: "approximation",
    symbols: [C, KAPPA, EPS_0, A, { key: "d", tex: "d", unit: "m" }],
    forms: [
      { solvesFor: "A", tex: "A = \\frac{C d}{\\kappa\\,\\varepsilon_0}" },
      { solvesFor: "d", tex: "d = \\frac{\\kappa\\,\\varepsilon_0 A}{C}" },
      { solvesFor: "kappa", tex: "\\kappa = \\frac{C d}{\\varepsilon_0 A}" },
    ],
    relatedEquations: ["capacitance-definition", "gauss-plane-field", "potential-difference-uniform-field"],
    terms: ["capacitance-term", "capacitor", "dielectric-constant", "permittivity"],
  },
  {
    slug: "capacitor-energy",
    latex: "U = \\tfrac{1}{2} C V^2",
    relatedTopicSlugs: [TOPIC, "rc-circuits"],
    kind: "derived",
    symbols: [U, C, V],
    forms: [
      { solvesFor: "V", tex: "V = \\sqrt{\\frac{2U}{C}}" },
      { solvesFor: "C", tex: "C = \\frac{2U}{V^2}" },
    ],
    relatedEquations: ["capacitance-definition", "field-energy-density", "capacitor-charging-loss"],
    terms: ["capacitor", "capacitance-term", "potential-energy", "work"],
  },
  {
    slug: "capacitor-charging-loss",
    latex: "W_{\\text{heat}} = \\frac{C V^2}{2N}",
    relatedTopicSlugs: [TOPIC, "rc-circuits"],
    kind: "derived",
    symbols: [{ key: "W_heat", tex: "W_{\\text{heat}}", unit: "J" }, C, V, { key: "N", tex: "N", unit: "1" }],
    forms: [{ solvesFor: "N", tex: "N = \\frac{C V^2}{2\\,W_{\\text{heat}}}" }],
    relatedEquations: ["capacitor-energy", "capacitance-definition"],
    terms: ["capacitor-charging", "conservation-of-energy", "capacitor"],
  },
  {
    slug: "field-energy-density",
    latex: "u = \\tfrac{1}{2}\\varepsilon_0 E^2",
    relatedTopicSlugs: [TOPIC, "energy-in-magnetic-fields", "the-poynting-vector"],
    kind: "derived",
    symbols: [{ key: "u", tex: "u", unit: "J/m³" }, EPS_0, E],
    forms: [{ solvesFor: "E", tex: "E = \\sqrt{\\frac{2u}{\\varepsilon_0}}" }],
    relatedEquations: ["capacitor-energy", "maximum-field-energy-density", "capacitor-plate-force"],
    terms: ["field-energy-density", "electric-field", "permittivity"],
  },
  {
    slug: "maximum-field-energy-density",
    latex: "u_{\\max} = \\tfrac{1}{2}\\kappa\\,\\varepsilon_0 E_{\\max}^2",
    relatedTopicSlugs: [TOPIC, "dielectrics-and-the-d-field"],
    kind: "approximation",
    symbols: [
      { key: "u_max", tex: "u_{\\max}", unit: "J/m³" },
      KAPPA,
      EPS_0,
      { key: "E_max", tex: "E_{\\max}", unit: "V/m" },
    ],
    forms: [{ solvesFor: "E_max", tex: "E_{\\max} = \\sqrt{\\frac{2u_{\\max}}{\\kappa\\,\\varepsilon_0}}" }],
    relatedEquations: ["field-energy-density", "capacitance-parallel-plate"],
    terms: ["dielectric-breakdown", "dielectric-constant", "field-energy-density"],
  },
  {
    slug: "capacitor-plate-force",
    latex: "F = \\tfrac{1}{2} Q E = \\tfrac{1}{2}\\varepsilon_0 E^2 A",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [{ key: "F", tex: "F", unit: "N" }, Q, E, EPS_0, A],
    forms: [
      { solvesFor: "E", tex: "E = \\sqrt{\\frac{2F}{\\varepsilon_0 A}}" },
      { solvesFor: "Q", tex: "Q = \\sqrt{2\\varepsilon_0 A F}" },
    ],
    relatedEquations: ["field-energy-density", "gauss-plane-field", "electric-force-from-field"],
    terms: ["capacitor", "electric-field", "field-energy-density"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: P_EASY,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["capacitor-energy"],
    inputs: { C: { value: 150, units: "µF" }, V: { value: 300, units: "V" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "U", varName: "U", canonicalExpr: "0.5 * C * 1e-6 * V^2", units: "J",
        inputDomain: { C: [10, 1000], V: [10, 500] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "U",
    solverPath: `${SOLVERS}/${P_EASY}.ts`,
  },
  {
    id: P_MEDIUM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["capacitance-parallel-plate", "capacitance-definition"],
    inputs: { A: { value: 0.02, units: "m²" }, d: { value: 0.1, units: "mm" }, kappa: { value: 3, units: "" }, V: { value: 9, units: "V" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "C", varName: "C", canonicalExpr: "kappa * eps_0 * A / (d * 1e-3) * 1e9", units: "nF",
        inputDomain: { kappa: [1, 10], eps_0: [8.8e-12, 8.9e-12], A: [0.005, 0.1], d: [0.05, 1] }, toleranceRel: 1e-6 },
      { id: "Q", varName: "Q", canonicalExpr: "kappa * eps_0 * A / (d * 1e-3) * V * 1e9", units: "nC",
        inputDomain: { kappa: [1, 10], eps_0: [8.8e-12, 8.9e-12], A: [0.005, 0.1], d: [0.05, 1], V: [1, 50] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Q",
    solverPath: `${SOLVERS}/${P_MEDIUM}.ts`,
  },
  {
    id: P_HARD,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["potential-difference-uniform-field", "capacitance-parallel-plate", "capacitor-energy", "maximum-field-energy-density"],
    inputs: { A: { value: 0.1, units: "m²" }, d: { value: 0.5, units: "mm" }, E_max: { value: 3.0e6, units: "V/m" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "V_max", varName: "V_max", canonicalExpr: "E_max * d * 1e-3", units: "V",
        inputDomain: { E_max: [1e6, 5e6], d: [0.1, 2] }, toleranceRel: 1e-6 },
      { id: "C", varName: "C", canonicalExpr: "eps_0 * A / (d * 1e-3) * 1e9", units: "nF",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], A: [0.01, 0.5], d: [0.1, 2] }, toleranceRel: 1e-6 },
      { id: "U", varName: "U_max", canonicalExpr: "0.5 * eps_0 * A / (d * 1e-3) * (E_max * d * 1e-3)^2 * 1e3", units: "mJ",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], A: [0.01, 0.5], d: [0.1, 2], E_max: [1e6, 5e6] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "U",
    solverPath: `${SOLVERS}/${P_HARD}.ts`,
  },
  {
    id: P_CHALLENGE,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["field-energy-density", "capacitor-energy", "capacitance-parallel-plate"],
    inputs: { A: { value: 0.1, units: "m²" }, d: { value: 0.001, units: "m" }, V: { value: 200, units: "V" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "E", varName: "E", canonicalExpr: "V / d", units: "V/m",
        inputDomain: { V: [10, 1000], d: [1e-4, 1e-2] }, toleranceRel: 1e-6 },
      { id: "u", varName: "u", canonicalExpr: "0.5 * eps_0 * (V / d)^2", units: "J/m³",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], V: [10, 1000], d: [1e-4, 1e-2] }, toleranceRel: 1e-6 },
      { id: "U", varName: "U", canonicalExpr: "0.5 * eps_0 * (V / d)^2 * A * d", units: "J",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], V: [10, 1000], A: [0.01, 1], d: [1e-4, 1e-2] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
    ],
    finalAnswerStepId: "U",
    solverPath: `${SOLVERS}/${P_CHALLENGE}.ts`,
  },
  {
    id: P_EXAM,
    primaryTopicSlug: TOPIC,
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["capacitance-parallel-plate", "capacitance-definition", "capacitor-energy", "capacitor-plate-force"],
    inputs: { A: { value: 0.05, units: "m²" }, d_1: { value: 2.0, units: "mm" }, d_2: { value: 4.0, units: "mm" }, V_0: { value: 500, units: "V" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "C_1", varName: "C_1", canonicalExpr: "eps_0 * A / (d_1 * 1e-3) * 1e12", units: "pF",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], A: [0.01, 0.5], d_1: [0.5, 5] }, toleranceRel: 1e-6 },
      { id: "Q", varName: "Q", canonicalExpr: "eps_0 * A / (d_1 * 1e-3) * V_0 * 1e9", units: "nC",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], A: [0.01, 0.5], d_1: [0.5, 5], V_0: [50, 2000] }, toleranceRel: 1e-6 },
      { id: "V_2", varName: "V_2", canonicalExpr: "V_0 * d_2 / d_1", units: "V",
        inputDomain: { V_0: [50, 2000], d_1: [0.5, 5], d_2: [5, 10] }, toleranceRel: 1e-6 },
      { id: "W", varName: "W", canonicalExpr: "0.5 * eps_0 * A / (d_1 * 1e-3) * V_0^2 * (d_2 / d_1 - 1) * 1e6", units: "µJ",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], A: [0.01, 0.5], d_1: [0.5, 5], d_2: [5, 10], V_0: [50, 2000] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "W",
    solverPath: `${SOLVERS}/${P_EXAM}.ts`,
  },
];
