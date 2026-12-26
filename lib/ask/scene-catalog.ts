// Curated OVERRIDES for the generated full-arsenal scene catalog.
// The complete catalog (~500 scenes) is generated from MDX figures by
// scripts/ask/generate-scene-catalog.ts (`pnpm ask:sync-scenes`), which merges
// these entries on top — an entry here wins label/description/tags/topicSlugs
// and, crucially, is the ONLY way a scene accepts model-supplied params
// (validated by paramsSchema). Scenes not listed here render with the default
// props from their essay usage.
// The scene id MUST exist in components/physics/simulation-registry.ts —
// validated by tests/ask/scene-catalog-contract.test.ts (not here, to keep
// this file safe to import from CLI scripts without pulling React/Next).
import { z } from "zod";
import { orbitalSchema } from "@/components/playgrounds/orbital-mechanics/schema";

export interface SceneCatalogEntry {
  id: string;
  label: string;
  description: string;
  tags: string[];
  topicSlugs: string[];
  paramsSchema: z.ZodObject<z.ZodRawShape>;
}

// Start small — about a dozen scenes covering the most common ground.
// A field is the component's own prop, by name and type, and its range is one
// the figure draws correctly across. A number has both bounds: without them
// the connector offers none of the scene's settings (lib/embed/figure-params.ts).
export const SCENE_CATALOG: SceneCatalogEntry[] = [
  {
    id: "DampedPendulumScene",
    label: "Damped pendulum",
    description: "A pendulum losing energy to friction. Shows amplitude decay and phase.",
    tags: ["oscillation", "damping", "mechanics"],
    topicSlugs: ["classical-mechanics/oscillators-everywhere", "classical-mechanics/damped-and-driven-oscillations"],
    paramsSchema: z.object({
      theta0: z.number().min(-1.5).max(1.5).describe("Initial angle (rad)"),
      length: z.number().min(0.1).max(5).describe("Pendulum length (m)"),
    }).partial(),
  },
  {
    id: "CoupledPendulumScene",
    label: "Coupled pendulums",
    description: "Two pendulums coupled by a spring; normal modes and beats.",
    tags: ["oscillation", "coupling", "normal-modes"],
    topicSlugs: ["classical-mechanics/oscillators-everywhere"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "PhasePortrait",
    label: "Phase-space portrait",
    description: "Trajectories in (theta, theta-dot) phase space for a pendulum.",
    tags: ["oscillation", "phase-space", "mechanics"],
    topicSlugs: ["classical-mechanics/phase-space", "classical-mechanics/beyond-small-angles"],
    // The component has no defaults of its own, so the schema carries the
    // article's values: the tutor passes only what the schema returns.
    paramsSchema: z.object({
      theta0: z.number().min(0.1).max(1.5).default(0.4).describe("Initial angle (rad)"),
      length: z.number().min(0.1).max(5).default(1.2).describe("Pendulum length (m)"),
    }).partial(),
  },
  {
    id: "EnergyBowlScene",
    label: "Energy bowl",
    description: "A particle rolling in a potential well; kinetic/potential exchange.",
    tags: ["energy", "mechanics"],
    topicSlugs: ["classical-mechanics/energy-and-work"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "EccentricitySlider",
    label: "Orbit eccentricity",
    description: "Drag a slider to change an orbit from a circle to a very long ellipse.",
    tags: ["orbit", "kepler", "ellipse"],
    topicSlugs: ["classical-mechanics/kepler"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "EllipseConstruction",
    label: "Ellipse construction",
    description: "Draw an ellipse with two foci and a taut string.",
    tags: ["geometry", "ellipse", "kepler"],
    topicSlugs: ["classical-mechanics/kepler"],
    paramsSchema: z.object({
      a: z.number().min(0.5).max(3).describe("Half the long axis (units of 10 cm)"),
      e: z.number().min(0).max(0.95).describe("Distance between the pins at the start (share of the string length)"),
      T: z.number().min(4).max(30).describe("Time for one trip of the pencil round the curve (s)"),
    }).partial(),
  },
  {
    id: "BeatsScene",
    label: "Beats",
    description: "Two sine waves at close frequencies produce a slow beat envelope.",
    tags: ["waves", "interference", "beats"],
    topicSlugs: ["classical-mechanics/oscillators-everywhere"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "CollisionScene",
    label: "1D collision",
    description: "Elastic vs inelastic 1D collision between two masses.",
    tags: ["momentum", "collision", "mechanics"],
    topicSlugs: ["classical-mechanics/momentum-and-collisions"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "FieldLinesPointScene",
    label: "Field lines — point charge",
    description: "Radial electric field lines around a single point charge.",
    tags: ["electric-field", "field-lines", "electrostatics"],
    topicSlugs: ["electromagnetism/the-electric-field"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "FieldLinesDipoleScene",
    label: "Field lines — dipole",
    description: "Electric field lines of a + and − charge pair.",
    tags: ["dipole", "field-lines", "electrostatics"],
    topicSlugs: ["electromagnetism/the-electric-field"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "GaussianSurfacesScene",
    label: "Gaussian surfaces",
    description: "Pick a symmetry and see the Gaussian surface that exploits it.",
    tags: ["gauss", "flux", "electrostatics"],
    topicSlugs: ["electromagnetism/gauss-law"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "EquipotentialLinesScene",
    label: "Equipotential lines",
    description: "Perpendicular equipotential contours over a field.",
    tags: ["potential", "equipotential", "electrostatics"],
    topicSlugs: ["electromagnetism/electric-potential"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "ParallelPlateCapacitorScene",
    label: "Parallel-plate capacitor",
    description: "Uniform field between two plates; voltage and charge linkage.",
    tags: ["capacitor", "field", "electrostatics"],
    topicSlugs: ["electromagnetism/capacitance-and-field-energy"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "ActionReactionScene",
    label: "Action-reaction pair",
    description: "Newton's third law visualized with two bodies.",
    tags: ["newton", "forces", "mechanics"],
    topicSlugs: ["classical-mechanics/newtons-three-laws"],
    paramsSchema: z.object({}).partial(),
  },
  {
    id: "SweepAreas",
    label: "Equal areas in equal times",
    description: "A planet on an ellipse sweeps out wedges of equal area in equal times, fast near the Sun and slow far from it.",
    tags: ["orbit", "kepler", "second-law", "areas"],
    topicSlugs: ["classical-mechanics/kepler"],
    paramsSchema: z.object({
      a: z.number().min(0.4).max(5).describe("Semi-major axis (AU)"),
      e: z.number().min(0).max(0.8).describe("Eccentricity (no unit)"),
      T: z.number().min(6).max(40).describe("Time the animation takes for one orbit (s)"),
      wedges: z.number().int().min(2).max(12).describe("Number of equal-time wedges (whole number)"),
    }).partial(),
  },
  {
    id: "InverseSquareScene",
    label: "Inverse-square force on an orbit",
    description: "The Sun's pull on a planet drawn as an arrow that grows as 1/r² when the planet comes close.",
    tags: ["orbit", "gravity", "inverse-square", "kepler"],
    topicSlugs: ["classical-mechanics/kepler"],
    paramsSchema: z.object({
      a: z.number().min(0.4).max(5).describe("Semi-major axis (AU)"),
      e: z.number().min(0).max(0.6).describe("Eccentricity (no unit)"),
      T: z.number().min(6).max(40).describe("Time the animation takes for one orbit (s)"),
    }).partial(),
  },
  {
    id: "VisVivaScene",
    label: "Energy along an orbit",
    description: "Kinetic and potential energy trade places along an elliptical orbit while their sum stays fixed.",
    tags: ["orbit", "energy", "vis-viva", "gravity"],
    topicSlugs: ["classical-mechanics/energy-in-orbit"],
    paramsSchema: z.object({
      a: z.number().min(1).max(2).describe("Semi-major axis (units with GM = 1)"),
      e: z.number().min(0).max(0.5).describe("Eccentricity (no unit)"),
      T: z.number().min(6).max(40).describe("Time the animation takes for one orbit (s)"),
    }).partial(),
  },
  {
    id: "TravellingWaveScene",
    label: "Travelling sine wave",
    description: "A sine wave moving along a string, with its wavelength, frequency and amplitude set by sliders and its speed v = fλ shown.",
    tags: ["waves", "wavelength", "frequency", "phase-velocity"],
    topicSlugs: ["classical-mechanics/the-wave-equation"],
    paramsSchema: z.object({
      amplitude: z.number().min(0.1).max(1).describe("Amplitude (m)"),
      wavelength: z.number().min(0.5).max(4).describe("Wavelength (m)"),
      frequency: z.number().min(0.1).max(2).describe("Frequency (Hz)"),
    }).partial(),
  },
  {
    id: "StringModesScene",
    label: "Modes of a string",
    description: "A string fixed at both ends, shown as one standing-wave mode or as a plucked string built from its first modes.",
    tags: ["waves", "standing-waves", "harmonics", "fourier"],
    topicSlugs: ["classical-mechanics/standing-waves-and-modes"],
    paramsSchema: z.object({
      startInFourier: z.boolean().describe("Start with the plucked string built from modes, not a single mode"),
    }).partial(),
  },
  {
    id: "SymmetryTriptychScene",
    label: "Symmetries and conserved quantities",
    description: "The three continuous symmetries of mechanics, in time, space and rotation, each with the quantity it conserves.",
    tags: ["noether", "symmetry", "conservation", "mechanics"],
    topicSlugs: ["classical-mechanics/noethers-theorem"],
    paramsSchema: z.object({
      mode: z.enum(["time", "space", "rotation", "auto"]).describe("Symmetry shown; auto cycles through the three"),
    }).partial(),
  },
  {
    id: "PoiseuilleProfileScene",
    label: "Flow profile in a pipe",
    description: "The parabolic velocity profile of slow flow in a pipe: zero at the wall, fastest on the axis, slower for a thicker fluid.",
    tags: ["fluids", "viscosity", "poiseuille", "laminar-flow"],
    topicSlugs: ["classical-mechanics/viscosity-and-reynolds-number"],
    paramsSchema: z.object({
      initialViscosity: z.number().min(0.001).max(10).describe("Viscosity at the start (Pa·s)"),
    }).partial(),
  },
  {
    id: "PrismSpectrumScene",
    label: "Prism spectrum",
    description: "A white ray enters a glass prism and leaves as a fan of colours, each bent by its own refractive index n = A + B/λ².",
    tags: ["optics", "dispersion", "prism", "refraction"],
    topicSlugs: ["electromagnetism/optical-dispersion"],
    paramsSchema: z.object({
      initialA: z.number().min(1.4).max(1.75).describe("Cauchy coefficient A at the start (no unit)"),
      initialB: z.number().min(0.001).max(0.025).describe("Cauchy coefficient B at the start (µm²)"),
    }).partial(),
  },
  {
    id: "OrbitalMechanicsPlayground",
    label: "Orbital mechanics playground",
    description: "Interactive N-body gravitational system. Drop bodies, drag to set velocity, watch chaos.",
    tags: ["orbit", "n-body", "chaos", "gravity", "playground"],
    topicSlugs: ["classical-mechanics/kepler", "classical-mechanics/universal-gravitation"],
    paramsSchema: orbitalSchema,
  },
];

export function getSceneEntry(id: string): SceneCatalogEntry | undefined {
  return SCENE_CATALOG.find((e) => e.id === id);
}
