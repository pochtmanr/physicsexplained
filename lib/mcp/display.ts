// How the site's texts read away from their page: in an assistant's answer,
// on a card, in an embedded figure. Figure titles and captions come from the
// articles; what only means something on the page (figure numbers, editor's
// notes, words for a readout on the canvas) is taken out here. Numbered
// references are handled by ./references.ts. Pure.

import { splitCaption } from "@/lib/content/figure-caption";
import { FIGURE_CAPTIONS_EN } from "./figure-captions-en.generated";

/**
 * Titles for figures whose caption opens with something that is no title: an
 * instruction, half of a comparison, an editor's note, a sentence too long to
 * sit in a heading.
 */
const TITLES: Readonly<Record<string, string>> = {
  AlgebraBecomesGeometryScene: "Six relativity formulas, one rotation of the four-velocity",
  Anderson1932Scene: "Anderson's positron track of 1932",
  AcceleratingRocketScene: "An accelerating rocket feels like gravity",
  AmpereSurfaceMorphScene: "One Ampère loop, two surfaces",
  AntennaRadiationPatternScene: "Radiation pattern of a Hertzian dipole",
  BindingEnergyCurveScene: "Binding energy per nucleon",
  BoostMixingEBScene: "How a boost mixes electric and magnetic fields",
  BoostedChargeCountingScene: "A capacitor counted from a moving frame",
  BoostedFrameScene: "A moving frame on the spacetime diagram",
  BornRigidComparisonScene: "Bell's rockets against a Born-rigid pair",
  BellTwoRocketsScene: "Bell's two rockets",
  BoundaryEFieldScene: "The electric field across an interface",
  BoundaryDFieldScene: "The displacement field across an interface",
  BrewsterAngleScene: "Reflection at Brewster's angle",
  CausalityTiltScene: "Which events can change their order",
  ChiVsTemperatureScene: "Magnetic susceptibility against temperature",
  ConservationScene: "Energy and momentum flowing through a volume",
  CosmologicalPreviewScene: "Cosmological redshift is stretching space",
  CovariantDerivativeScene: "The covariant derivative",
  CapacitorVsInductorScene: "Capacitor and inductor, side by side",
  DampedPendulumScene: "Damped pendulum",
  CriticalTemperatureScene: "Superconductors at their critical temperatures",
  CurvedTrajectoryScene: "The falling apple, by force and by curvature",
  CycleWorkScene: "Work done in a four-corner cycle",
  DipoleAlignmentScene: "Atoms leaning into an electric field",
  DipoleFieldLinesScene: "Radiation leaving an oscillating dipole",
  DiffractionGratingScene: "From two slits to a grating",
  DielectricCapacitorScene: "Sliding a dielectric into a capacitor",
  DisplacementFieldBuildupScene: "The field building up between capacitor plates",
  DoubleSlitBuildupScene: "Double-slit fringes, one particle at a time",
  DVsEDifferenceScene: "E and D inside a dielectric",
  DiracQuantizationConditionScene: "Dirac's quantisation of magnetic charge",
  DualMaxwellSymmetryScene: "The electric–magnetic symmetry of Maxwell's equations",
  DualTensorAndMonopoleSourceScene: "The dual field tensor and its magnetic source",
  DualTensorSwapScene: "The electromagnetic tensor and its dual",
  EinsteinHilbertActionScene: "The Einstein–Hilbert action, term by term",
  EllipseConstruction: "Drawing an ellipse from its two foci",
  EmGrAnalogyScene: "Electromagnetism and linearized gravity, side by side",
  ElasticCollisionScene: "An elastic collision at relativistic speed",
  EnergyDiagramScene: "The pendulum's potential well",
  FallingAppleAsGeodesicScene: "A tossed apple follows a geodesic",
  FieldMomentumScene: "The momentum of a light pulse",
  FieldPressureScene: "Light pressure on a mirror",
  FieldTensorGridScene: "The electromagnetic field tensor",
  FizeauWaterTubeScene: "Light in moving water",
  FluxChangeAreaScene: "Changing flux by changing the area",
  FMaScene: "The same force on two masses",
  ForceEquivalenceReadoutScene: "One force, computed in two frames",
  FourCurrentFluxScene: "Charge counted across three slices of spacetime",
  FourVelocityScene: "Velocity and four-velocity",
  FreeFallingElevatorScene: "Weightless in a falling elevator",
  GalileanVsLorentzScene: "Galilean and Lorentz boosts compared",
  GaugeTransformScene: "One dipole in two gauges",
  GaugeFreedomScene: "One magnetic field, many vector potentials",
  GeodesicEquationSolverScene: "Geodesics on a plane and on a curved surface",
  GarageParadoxPreviewScene: "A 5 m pole in a 4 m garage",
  GpsOrbitScene: "The daily clock corrections of a GPS satellite",
  GreatCircleGeodesicScene: "The shortest path on a sphere",
  GroupVsPhaseScene: "Group velocity and phase velocity",
  HalfWaveDipolePatternScene: "Radiation pattern of a half-wave dipole",
  HarmonyTable: "Kepler's third law, planet by planet",
  HonestMomentScene: "Gravity as curvature",
  HulseTaylorParabolaScene: "The shrinking orbit of the Hulse–Taylor pulsar",
  HysteresisDomainScene: "Magnetic domains around a hysteresis loop",
  IndexTransformationScene: "One vector in two coordinate frames",
  InductorEnergyRampScene: "Energy stored in an inductor",
  InelasticMergerScene: "Two particles merge into a heavier one",
  IntervalScene: "The invariant interval between two events",
  InvariantIntervalScene: "Timelike, null and spacelike intervals",
  JonesVectorsScene: "States of polarisation",
  KinkedWorldlineScene: "The twins' worldlines",
  KolmogorovSpectrumScene: "Kolmogorov's −5/3 law",
  LagrangianScene: "The action of a path",
  LagrangianActionScene: "The electromagnetic action at its minimum",
  LarmorPowerVsAccelerationScene: "Radiated power against acceleration",
  LarmorRadiationLobeScene: "Where an accelerated charge radiates",
  LarmorRelativisticComparisonScene: "Radiated power near the speed of light",
  LightConeScene: "The light cone of an event",
  LightFromMovingSourceScene: "Light from a moving spaceship",
  LineElementScene: "One distance, two coordinate systems",
  LorentzInvariantsScene: "The two invariants of the electromagnetic field",
  LorentzMatrixScene: "The Lorentz transformation as a matrix",
  LorenzVsCoulombGaugeScene: "Lorenz gauge and Coulomb gauge",
  MagnetThroughCoilScene: "A magnet moving through a coil",
  MagnetThroughTubeScene: "A magnet falling through a copper tube",
  MediumDelayScene: "Light slowed by a medium",
  MetricComponentsScene: "The Schwarzschild metric against radius",
  MetricEllipsesScene: "The metric of a sphere, drawn as ellipses",
  MinkowskiAxesScene: "Three worldlines on a spacetime diagram",
  MuonShowerScene: "Cosmic-ray muons reaching the ground",
  MultiplicityToEntropyScene: "The entropy of mixing, by counting microstates",
  NicholsRadiometerScene: "Nichols's and Crookes's radiometers",
  NoSuperluminalSignalScene: "A signal faster than light would arrive before it left",
  November1915TimelineScene: "November 1915, day by day",
  OrbitalResponseScene: "Diamagnetism as a Lenz-law response",
  PartitionToThermoScene: "From the partition function to thermodynamics",
  PendulumScene: "The pendulum and its small-angle approximation",
  PerpetualMotionScene: "An engine that cools the ocean",
  PhasorDiagramScene: "Rotating phasors and the waveforms they trace",
  PhotonIsNullScene: "The four-momentum of a photon",
  PhotonNumberToClassicalFieldScene: "A classical wave emerging from photon states",
  PoleFrameScene: "The barn and pole in the pole's rest frame",
  PotentialFreedomScene: "Potentials that change while the field does not",
  PoundRebkaTowerScene: "The Pound–Rebka experiment",
  PoyntingFlowScene: "Energy flow in a plane wave",
  PowerFactorScene: "Power factor of three loads",
  PowerTransmissionScene: "Losses in a power line against its voltage",
  PrecessionVsOrbitScene: "Relativistic precession of the planets",
  PrecisionProgressionScene: "Four centuries of equivalence-principle tests",
  ProperTimeBarScene: "Coordinate time and proper time",
  ProperTimeIntegralScene: "Proper time along two worldlines",
  PureEBecomesEBScene: "The field of a charge, seen from a moving frame",
  RadioPathLossScene: "Path loss of FM radio and Wi-Fi",
  RaisingLoweringScene: "Raising and lowering an index",
  RedshiftBlueshiftScene: "Redshift and blueshift of a moving source",
  RelativisticBeamingScene: "Relativistic beaming",
  ReversibleMoviesScene: "Which film is running backwards?",
  RicciScalarHeatmapScene: "Scalar curvature of a sphere",
  RiemannVsFlatScene: "Flat and curved space compared",
  RingOfTestMassesScene: "Test masses in a passing gravitational wave",
  RlFlybackScene: "The voltage spike of an interrupted coil",
  RocheLimitScene: "The Roche limit",
  RodContractionScene: "Length contraction of a moving rod",
  RunawayVsReducedOrderScene: "The runaway solution and its cure",
  RunningCouplingAndCorrectionsScene: "The electron's magnetic moment and the running coupling",
  SolarSailScene: "A solar sail against the Sun's gravity",
  SphericalTriangleHolonomyScene: "Parallel transport around a spherical triangle",
  SphereManifoldScene: "The sphere as a manifold",
  SpeedMeasurementScene: "Fizeau's measurement of the speed of light",
  StretchingPhotonScene: "A light wave stretched by the expanding universe",
  StringStretchesScene: "The string between Bell's rockets, frame by frame",
  SynchrotronTangentConeScene: "The searchlight beam of synchrotron light",
  TangentSpaceScene: "The tangent space at a point of a sphere",
  TensorRecoversMaxwellScene: "Maxwell's equations from one tensor",
  TheBendIsTheAccelerationScene: "The twin's turnaround",
  TheoryLayersScene: "The layers of general relativity",
  ThreeCasesScene: "Timelike, null and spacelike separation",
  TidalForceScene: "Tidal forces",
  TidalLimitScene: "Where free fall stops being uniform",
  TimelineScene: "Precision tests of Lorentz invariance",
  TransverseDopplerScene: "The transverse Doppler effect",
  TwoDScatteringScene: "A relativistic collision in two dimensions",
  TwoRocketsScene: "Adding two velocities near the speed of light",
  TwoWireElectronFrameScene: "Two wires in the electrons' rest frame",
  TwoWireLabFrameScene: "Two wires in the laboratory frame",
  U1PhaseRotationScene: "Local U(1) phase rotation",
  UncorrectedDriftScene: "GPS error without the relativistic correction",
  VisibleBandZoomScene: "The visible band, 380 to 780 nm",
  VisVivaScene: "Energy along an orbit",
  VoltageDividerScene: "A voltage divider",
  WavelengthShiftScene: "Compton scattering, angle by angle",
  WhoAgedLessScene: "Which twin aged less",
  WhyNotBrokenScene: "How far Lorentz violation has been ruled out",
  WhySinglePhotonIsForbiddenScene: "Why one photon cannot make a pair in vacuum",
  WithNucleusScene: "Pair production beside a nucleus",
  WorldlineConstructionScene: "Building a worldline",
};

/** Captions the article keeps to a few words, said in full. */
const CAPTIONS: Readonly<Record<string, string>> = {
  DampedPendulumScene:
    "A pendulum with friction. Set the length, the release angle and the damping, and watch the swing die away.",
  EllipseConstruction: "An ellipse is the set of points whose distances to two foci add up to the same length.",
  HarmonyTable: "The square of each planet's year is proportional to the cube of its mean distance from the Sun.",
  HonestMomentScene:
    "In general relativity free fall is motion along curved spacetime, with no force acting. Einstein's field equations say how matter and energy set that curvature.",
  KolmogorovSpectrumScene:
    "In turbulent flow, energy passes from large eddies to small ones, and between the two the energy spectrum falls as wavenumber to the power −5/3.",
  LagrangePointsScene: "The five points where a small body can keep pace with two large ones, seen in the frame that turns with them.",
  PendulumScene:
    "A pendulum released at 10°. For swings this small, the simple formula for the period is accurate to about 0.2%.",
  RocheLimitScene:
    "Closer to a planet than the Roche limit, tides pull harder on a moon than its own gravity holds it together, and it breaks up.",
  TidalForceScene:
    "Gravity pulls harder on the near side of a body than on the far side. The arrows show what is left once the average pull is taken away.",
};

/** Editor's notes and wording that belong to the page, not to the physics. */
const PHRASES: readonly (readonly [RegExp, string])[] = [
  [/^(?:the money shot|the classic figure|the canonical diffraction experiment|the §\d+ closer)[.:]\s*/i, ""],
  [/\s*[—–-]\s*the money shot(?=$|[.:])/gi, ""],
  [/^the money shot\s*[—–-]\s*/i, ""],
  [/\bthe money shot\b/gi, "the key result"],
  [/\bas an? HUD overlay\b/g, "as an overlay"],
  [/^HUD shows/g, "The readout shows"],
  [/(?<=[.!?;]\s)HUD shows/g, "The readout shows"],
  [/\bHUD\b/g, "readout"],
  [/, the convex curve from EQ\.03's neighborhood/g, ", the convex curve"],
  [/^Forward-link to §12\.3 hubble-and-cosmological-redshift\.\s*/, ""],
  [/ of FIG\.54(?=\.)/g, ""],
  [/ when the photograph of FIG\.57 was taken/g, " the oldest light we can see"],
  [/ FIG\.26a's milky CO₂/g, " the milky CO₂ of critical opalescence"],
  [/ the FIG\.12 entropy of mixing/g, " the classical entropy of mixing"],
  [/ by EQ\.04(?=\.)/g, ", from the relativistic Doppler formula"],
  [/ → EQ\.04(?=\.)/g, " → the Clausius–Clapeyron equation"],
  [/ the Doppler factor of EQ\.04/g, " the relativistic Doppler factor"],
  [/\bthe six §02 formulas\b/g, "the six formulas of special relativity"],
  [/\beach §02 formula\b/g, "each formula"],
];

/** Text without editor's notes. Scientific notation is not touched. */
export function plainWords(text: string): string {
  let out = text.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)));
  let opened = false;
  for (const [pattern, words] of PHRASES) {
    const next = out.replace(pattern, words);
    if (next !== out && pattern.source.startsWith("^")) opened = true;
    out = next;
  }
  // Only where the opening words were taken away: any other text may start mid-sentence.
  return opened ? out.replace(/^\p{Ll}(?=\p{Ll}|\s)/u, (letter) => letter.toUpperCase()) : out;
}

const TAG = /^\s*(?:FIG\.|איור)\s?\d+(?:\.\d+)?[a-z]?\s*[—–-]\s*/iu;

export interface CaptionParts {
  title: string;
  /** What the title leaves out; empty when it says it all. */
  text: string;
}

/** A caption as a title and the rest, for the scene `id` when it has one. */
export function captionParts(raw: string, id: string | null = null): CaptionParts {
  const hebrew = /[\u0590-\u05ff]/.test(raw);
  const own = id && !hebrew ? { title: TITLES[id], caption: CAPTIONS[id] } : null;
  // Links written inside a caption keep their words only.
  const body = plainWords((own?.caption ?? raw).replace(TAG, "").replace(/<(Term|PhysicistLink)\b[^>]*>([^<]*)<\/\1>/g, "$2"));
  const split = splitCaption(body);
  if (own?.title) {
    // The first sentence stays in the text unless the title already says it.
    const same = split.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "") === own.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    const text = same ? split.text : body;
    return { title: own.title, text: text.length > own.title.length / 2 ? sentence(text) : "" };
  }
  if (own?.caption) return { title: split.title, text: split.text };
  return { title: split.title.replace(/[.:]$/, ""), text: sentence(split.text) };
}

/** Opens with a capital, unless it opens with a symbol ("v(t)", "f(v)"), and closes with a stop. */
function sentence(text: string): string {
  const value = text.trim();
  if (!value) return "";
  const opened = /^\p{Ll}{2}|^a\s/u.test(value) ? value[0].toUpperCase() + value.slice(1) : value;
  return /[.!?:)\]…"”'’⁩]$/u.test(opened) ? opened : `${opened}.`;
}

/** The English title and caption of a figure, in full, from its article. Null when no article shows it. */
export function figureText(id: string): CaptionParts | null {
  return Object.hasOwn(FIGURE_CAPTIONS_EN, id) ? captionParts(FIGURE_CAPTIONS_EN[id], id) : null;
}

/** Ids with a title or caption of their own here, for the test that each names a figure. */
export const EDITED_FIGURES: readonly string[] = [...new Set([...Object.keys(TITLES), ...Object.keys(CAPTIONS)])];
