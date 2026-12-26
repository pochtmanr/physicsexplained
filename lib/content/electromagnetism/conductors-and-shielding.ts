// Electromagnetism § 02 · conductors-and-shielding — structure only: figure guides, equations, problems.
// Wording lives in messages/<locale>/scenes.json, messages/<locale>/equations/<slug>.json
// and messages/<locale>/problems/electromagnetism/<topic>/<id>.json. Standards: docs/electromagnetism/charter.md.
import type { Equation, Problem } from "../types";
import type { FigureGuide } from "../figure-guides";

const TOPIC = "conductors-and-shielding";
const P_EASY = `${TOPIC}-easy-field-at-a-charged-surface`;
const P_MEDIUM = `${TOPIC}-medium-charged-metal-sphere`;
const P_HARD = `${TOPIC}-hard-car-roof-in-a-thunderstorm`;
const P_CHALLENGE = `${TOPIC}-challenge-how-much-charge-a-dome-can-hold`;
const P_EXAM = `${TOPIC}-exam-charge-inside-a-metal-shell`;

export const guides: Readonly<Record<string, FigureGuide>> = {
  ConductorChargeDistributionScene: {
    namespace: "conductorChargeDistribution",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "negative", color: "var(--color-blue)" },
      { key: "positive", color: "var(--color-red)" },
      { key: "inside" },
    ],
    controls: [{ key: "distance" }],
    formulas: [{ key: "neutral", tex: "Q_{\\text{near}} + Q_{\\text{far}} = 0" }],
    trySteps: 3,
    terms: ["induced-charge", "electrical-conductor", "charge-density", "equipotential"],
    physicists: ["michael-faraday"],
    equations: ["conductor-surface-field"],
    problems: [P_EASY, P_HARD],
  },
  FaradayCageScene: {
    namespace: "faradayCage",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "inside", color: "var(--color-cyan)" }, { key: "outside" }, { key: "charge" }],
    controls: [{ key: "scrub" }, { key: "slowed" }],
    formulas: [
      { key: "cancel", tex: "E_{\\text{inside}} = E_{\\text{far away}} - E_{\\text{charges}} = 0" },
      { key: "surface", tex: "\\sigma = \\varepsilon_0 E_{\\text{wall}}" },
    ],
    trySteps: 3,
    terms: ["faraday-cage", "induced-charge", "equipotential", "laplace-equation"],
    physicists: ["michael-faraday", "benjamin-franklin"],
    equations: ["conductor-surface-field"],
    problems: [P_EXAM, P_HARD],
  },
  SharpPointScene: {
    namespace: "sharpPoint",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "tip", color: "var(--color-cyan)" },
      { key: "middle", color: "var(--color-cyan)" },
      { key: "radius", color: "var(--color-magenta)" },
      { key: "limit", color: "var(--color-amber)" },
      { key: "breakdown", color: "var(--color-amber)" },
    ],
    controls: [{ key: "ratio" }, { key: "voltage" }],
    formulas: [
      { key: "ratio", tex: "\\dfrac{E_{\\text{tip}}}{E_{\\text{waist}}} = \\dfrac{a}{b}" },
      { key: "sphere", tex: "E = \\dfrac{V}{R}" },
      { key: "radius", tex: "r_{\\text{tip}} = \\dfrac{b^2}{a}" },
    ],
    trySteps: 3,
    terms: ["dielectric-breakdown", "lightning-rod", "equipotential", "electric-potential-term"],
    physicists: ["benjamin-franklin"],
    equations: ["spheroid-tip-field", "joined-spheres-field", "sphere-breakdown-potential", "charged-sphere-potential"],
    problems: [P_MEDIUM, P_CHALLENGE],
  },
  LightningShelterScene: {
    namespace: "lightningShelter",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "current", color: "var(--color-amber)" },
      { key: "path" },
      { key: "field", color: "var(--color-cyan)" },
      { key: "bolt", color: "var(--color-amber)" },
      { key: "shell" },
      { key: "cabin", color: "var(--color-cyan)" },
      { key: "ground" },
    ],
    controls: [{ key: "body" }],
    formulas: [
      { key: "inside", tex: "\\mathbf{E}_{\\text{inside}} = 0" },
      { key: "surface", tex: "E_{\\text{surface}} = \\dfrac{\\sigma}{\\varepsilon_0}" },
    ],
    trySteps: 3,
    terms: ["faraday-cage", "lightning-rod", "skin-depth"],
    physicists: ["michael-faraday", "benjamin-franklin"],
    equations: ["conductor-surface-field"],
    problems: [P_HARD],
  },
};

const EPS = { key: "epsilon0", tex: "\\varepsilon_0", unit: "F/m", value: "8.8541878188 \\times 10^{-12}" } as const;

export const equations: readonly Equation[] = [
  {
    slug: "conductor-surface-field",
    latex: "E = \\frac{\\sigma}{\\varepsilon_0}",
    relatedTopicSlugs: [TOPIC, "gauss-law", "method-of-images", "capacitance-and-field-energy"],
    kind: "derived",
    symbols: [
      { key: "E", tex: "E", unit: "V/m" },
      { key: "sigma", tex: "\\sigma", unit: "C/m²" },
      EPS,
    ],
    forms: [{ solvesFor: "sigma", tex: "\\sigma = \\varepsilon_0 E" }],
    relatedEquations: ["gauss-law", "gauss-plane-field", "charged-sphere-potential", "induced-charge-plane"],
    terms: ["electrical-conductor", "charge-density", "gaussian-surface", "induced-charge"],
  },
  {
    slug: "charged-sphere-potential",
    latex: "V = \\frac{Q}{4\\pi\\varepsilon_0 R} = E R",
    relatedTopicSlugs: [TOPIC, "electric-potential"],
    kind: "derived",
    symbols: [
      { key: "V", tex: "V", unit: "V" },
      { key: "Q", tex: "Q", unit: "C" },
      { key: "R", tex: "R", unit: "m" },
      { key: "E", tex: "E", unit: "V/m" },
      EPS,
    ],
    forms: [
      { solvesFor: "Q", tex: "Q = 4\\pi\\varepsilon_0 R V" },
      { solvesFor: "E", tex: "E = \\frac{V}{R}" },
    ],
    relatedEquations: ["electric-potential-point-charge", "gauss-spherical-field", "joined-spheres-field", "sphere-breakdown-potential"],
    terms: ["electric-potential-term", "equipotential", "electrical-conductor"],
  },
  {
    slug: "joined-spheres-field",
    latex: "\\frac{E_1}{E_2} = \\frac{R_2}{R_1}",
    relatedTopicSlugs: [TOPIC],
    kind: "approximation",
    symbols: [
      { key: "E1", tex: "E_1", unit: "V/m" },
      { key: "E2", tex: "E_2", unit: "V/m" },
      { key: "R1", tex: "R_1", unit: "m" },
      { key: "R2", tex: "R_2", unit: "m" },
    ],
    forms: [{ solvesFor: "E1", tex: "E_1 = E_2\\,\\frac{R_2}{R_1}" }],
    relatedEquations: ["charged-sphere-potential", "spheroid-tip-field"],
    terms: ["equipotential", "electrical-conductor", "lightning-rod"],
  },
  {
    slug: "sphere-breakdown-potential",
    latex: "V_{\\max} = E_{\\max} R",
    relatedTopicSlugs: [TOPIC, "electric-potential"],
    kind: "derived",
    symbols: [
      { key: "Vmax", tex: "V_{\\max}", unit: "V" },
      { key: "Emax", tex: "E_{\\max}", unit: "V/m" },
      { key: "R", tex: "R", unit: "m" },
    ],
    forms: [
      { solvesFor: "R", tex: "R = \\frac{V_{\\max}}{E_{\\max}}" },
      { solvesFor: "Emax", tex: "E_{\\max} = \\frac{V_{\\max}}{R}" },
    ],
    relatedEquations: ["charged-sphere-potential", "conductor-surface-field"],
    terms: ["dielectric-breakdown", "electric-potential-term"],
  },
  {
    slug: "spheroid-tip-field",
    latex: "\\frac{E_{\\text{tip}}}{E_{\\text{waist}}} = \\frac{a}{b}",
    relatedTopicSlugs: [TOPIC],
    kind: "derived",
    symbols: [
      { key: "Etip", tex: "E_{\\text{tip}}", unit: "V/m" },
      { key: "Ewaist", tex: "E_{\\text{waist}}", unit: "V/m" },
      { key: "a", tex: "a", unit: "m" },
      { key: "b", tex: "b", unit: "m" },
    ],
    forms: [{ solvesFor: "Etip", tex: "E_{\\text{tip}} = E_{\\text{waist}}\\,\\frac{a}{b}" }],
    relatedEquations: ["joined-spheres-field", "conductor-surface-field"],
    terms: ["equipotential", "charge-density", "dielectric-breakdown"],
  },
];

export const problems: readonly Problem[] = [
  {
    id: "conductors-and-shielding-easy-field-at-a-charged-surface",
    primaryTopicSlug: "conductors-and-shielding",
    relatedTopicSlugs: [],
    difficulty: "easy",
    equationSlugs: ["conductor-surface-field"],
    inputs: { sigma: { value: 2, units: "µC/m²" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "E", varName: "E", canonicalExpr: "sigma * 1e-6 / eps_0", units: "N/C",
        inputDomain: { sigma: [0.1, 20], eps_0: [8.8e-12, 8.9e-12] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "E",
    solverPath: "lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-easy-field-at-a-charged-surface.ts",
  },
  {
    id: "conductors-and-shielding-medium-charged-metal-sphere",
    primaryTopicSlug: "conductors-and-shielding",
    relatedTopicSlugs: [],
    difficulty: "medium",
    equationSlugs: ["conductor-surface-field", "gauss-spherical-field"],
    inputs: { Q: { value: 30, units: "nC" }, R: { value: 0.1, units: "m" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "b" } },
      { id: "sigma", varName: "σ", canonicalExpr: "Q * 1e-9 / (4 * PI * R^2) * 1e6", units: "µC/m²",
        inputDomain: { Q: [1, 100], R: [0.02, 0.5] }, toleranceRel: 1e-6 },
      { id: "E", varName: "E", canonicalExpr: "Q * 1e-9 / (4 * PI * R^2) / eps_0", units: "N/C",
        inputDomain: { Q: [1, 100], R: [0.02, 0.5], eps_0: [8.8e-12, 8.9e-12] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "E",
    solverPath: "lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-medium-charged-metal-sphere.ts",
  },
  {
    id: "conductors-and-shielding-hard-car-roof-in-a-thunderstorm",
    primaryTopicSlug: "conductors-and-shielding",
    relatedTopicSlugs: [],
    difficulty: "hard",
    equationSlugs: ["conductor-surface-field"],
    inputs: { E_0: { value: 2.0e4, units: "V/m" }, A: { value: 3.0, units: "m²" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "c" } },
      { id: "sigma", varName: "σ", canonicalExpr: "eps_0 * E_0 * 1e6", units: "µC/m²",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], E_0: [1e3, 1e5] }, toleranceRel: 1e-6 },
      { id: "Q", varName: "Q", canonicalExpr: "eps_0 * E_0 * A * 1e6", units: "µC",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], E_0: [1e3, 1e5], A: [0.5, 10] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "Q",
    solverPath: "lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-hard-car-roof-in-a-thunderstorm.ts",
  },
  {
    id: "conductors-and-shielding-challenge-how-much-charge-a-dome-can-hold",
    primaryTopicSlug: "conductors-and-shielding",
    relatedTopicSlugs: [],
    difficulty: "challenge",
    equationSlugs: ["conductor-surface-field", "charged-sphere-potential", "sphere-breakdown-potential"],
    inputs: { E_max: { value: 3.0e6, units: "V/m" }, R: { value: 0.15, units: "m" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "d" } },
      { id: "sigma", varName: "σ_max", canonicalExpr: "eps_0 * E_max * 1e6", units: "µC/m²",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], E_max: [1e6, 5e6] }, toleranceRel: 1e-6 },
      { id: "Q", varName: "Q_max", canonicalExpr: "eps_0 * E_max * 4 * PI * R^2 * 1e6", units: "µC",
        inputDomain: { eps_0: [8.8e-12, 8.9e-12], E_max: [1e6, 5e6], R: [0.05, 1] }, toleranceRel: 1e-6 },
      { id: "V", varName: "V_max", canonicalExpr: "E_max * R", units: "V",
        inputDomain: { E_max: [1e6, 5e6], R: [0.05, 1] }, toleranceRel: 1e-6, answer: { kind: "formula" } },
    ],
    finalAnswerStepId: "V",
    solverPath: "lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-challenge-how-much-charge-a-dome-can-hold.ts",
  },
  {
    id: "conductors-and-shielding-exam-charge-inside-a-metal-shell",
    primaryTopicSlug: "conductors-and-shielding",
    relatedTopicSlugs: [],
    difficulty: "exam",
    equationSlugs: ["gauss-law", "gauss-spherical-field", "conductor-surface-field"],
    inputs: { q: { value: 40, units: "nC" }, R_1: { value: 0.1, units: "m" }, R_2: { value: 0.12, units: "m" }, r_a: { value: 0.05, units: "m" }, r_b: { value: 0.3, units: "m" }, eps_0: { value: 8.85e-12, units: "F/m" } },
    steps: [
      { id: "approach", varName: "approach", canonicalExpr: "0", units: "", inputDomain: {}, toleranceRel: 1e-6,
        answer: { kind: "choice", correct: "a" } },
      { id: "sigma_in", varName: "σ_in", canonicalExpr: "-q * 1e-9 / (4 * PI * R_1^2) * 1e6", units: "µC/m²",
        inputDomain: { q: [1, 100], R_1: [0.05, 0.2] }, toleranceRel: 1e-6 },
      { id: "sigma_out", varName: "σ_out", canonicalExpr: "q * 1e-9 / (4 * PI * R_2^2) * 1e6", units: "µC/m²",
        inputDomain: { q: [1, 100], R_2: [0.1, 0.3] }, toleranceRel: 1e-6 },
      { id: "E_a", varName: "E_a", canonicalExpr: "q * 1e-9 / (4 * PI * eps_0 * r_a^2)", units: "N/C",
        inputDomain: { q: [1, 100], r_a: [0.01, 0.05], eps_0: [8.8e-12, 8.9e-12] }, toleranceRel: 1e-6 },
      { id: "E_b", varName: "E_b", canonicalExpr: "q * 1e-9 / (4 * PI * eps_0 * r_b^2)", units: "N/C",
        inputDomain: { q: [1, 100], r_b: [0.3, 1], eps_0: [8.8e-12, 8.9e-12] }, toleranceRel: 1e-6 },
    ],
    finalAnswerStepId: "E_b",
    solverPath: "lib/problems/electromagnetism/conductors-and-shielding/conductors-and-shielding-exam-charge-inside-a-metal-shell.ts",
  },
];
