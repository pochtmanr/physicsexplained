/**
 * Guides for figures: what the full view shows beside a scene.
 *
 * A guide is structure only. All of its wording lives in
 * `messages/<locale>/scenes.json` under `<scene>.guide`, and the article
 * paragraphs it quotes are taken from the page itself, so nothing here needs
 * translating and nothing is written twice.
 *
 * To give another scene a guide: add an entry here keyed by the scene's
 * component name (as in the simulation registry), and the matching
 * `guide.items`, `guide.formulas` and `guide.try` strings in every locale.
 */

export interface FigureGuideItem {
  /** Key of the `label` / `text` pair under `<scene>.guide.items`. */
  key: string;
  /** CSS colour of the matching readout or curve in the scene, if it has one. */
  color?: string;
}

export interface FigureGuideFormula {
  /** Key of the caption under `<scene>.guide.formulas`. */
  key: string;
  /** LaTeX. Not translated. */
  tex: string;
}

export interface FigureGuide {
  /** Namespace of the scene's strings in scenes.json, e.g. "freeFall". */
  namespace: string;
  /**
   * The article paragraphs that talk about this figure: how many directly
   * before it and directly after it. They are shown as written, in the
   * reader's language.
   */
  prose: { before: number; after: number };
  /** Numbers the scene displays. */
  readouts: readonly FigureGuideItem[];
  /** Things the reader can change. */
  controls: readonly FigureGuideItem[];
  formulas: readonly FigureGuideFormula[];
  /** How many "try this" steps there are: keys "1" … "n" under `guide.try`. */
  trySteps: number;
  /** Slugs of dictionary entries, physicists and equations, and problem ids. */
  terms: readonly string[];
  physicists: readonly string[];
  equations: readonly string[];
  problems: readonly string[];
}

const FIGURE_GUIDES: Readonly<Record<string, FigureGuide>> = {
  InclinedPlaneScene: {
    namespace: "inclinedPlane",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "acceleration", color: "var(--color-cyan)" },
      { key: "rollTime" },
      { key: "marks", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "angle" }],
    formulas: [
      { key: "distance", tex: "d = \\tfrac{1}{2}\\,a\\,t^2" },
      { key: "slope", tex: "a = g\\sin\\theta" },
    ],
    trySteps: 3,
    terms: ["acceleration", "kinematic-equations"],
    physicists: ["galileo-galilei"],
    equations: ["position-time-relation"],
    problems: ["motion-in-a-straight-line-medium-final-velocity-from-acceleration"],
  },
  TangentZoomScene: {
    namespace: "tangentZoom",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "secant", color: "var(--color-cyan)" },
      { key: "tangent" },
      { key: "curve" },
    ],
    controls: [{ key: "time" }, { key: "interval" }],
    formulas: [
      { key: "average", tex: "\\bar{v} = \\dfrac{\\Delta x}{\\Delta t}" },
      {
        key: "instant",
        tex: "v = \\lim_{\\Delta t \\to 0} \\dfrac{\\Delta x}{\\Delta t} = \\dfrac{dx}{dt}",
      },
    ],
    trySteps: 3,
    terms: ["derivative", "velocity"],
    physicists: ["isaac-newton", "nicole-oresme"],
    equations: ["velocity-time-relation"],
    problems: ["motion-in-a-straight-line-easy-distance-from-velocity-time"],
  },
  FreeFallScene: {
    namespace: "freeFall",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "hammerLands" },
      { key: "featherLands", color: "var(--color-amber)" },
      { key: "featherSpeed", color: "var(--color-amber)" },
      { key: "slowMotion" },
    ],
    controls: [{ key: "air" }],
    formulas: [
      { key: "drag", tex: "m\\,\\dfrac{dv}{dt} = m g - b v" },
      { key: "terminal", tex: "v_t = \\dfrac{m g}{b}" },
    ],
    trySteps: 3,
    terms: ["free-fall", "acceleration"],
    physicists: ["galileo-galilei", "isaac-newton"],
    equations: ["position-time-relation", "kinematic-v-squared"],
    problems: ["motion-in-a-straight-line-hard-stopping-distance-with-reaction-time"],
  },
  KinematicsGraphScene: {
    namespace: "kinematicsGraph",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "x", color: "var(--color-cyan)" },
      { key: "v", color: "var(--color-mint)" },
      { key: "a", color: "var(--color-purple)" },
    ],
    controls: [
      { key: "position" },
      { key: "velocity" },
      { key: "acceleration" },
      { key: "scrub" },
    ],
    formulas: [
      { key: "position", tex: "x = x_0 + v_0 t + \\tfrac{1}{2}\\,a\\,t^2" },
      { key: "velocity", tex: "v = \\dfrac{dx}{dt} = v_0 + a t" },
    ],
    trySteps: 3,
    terms: ["velocity", "acceleration", "derivative", "kinematic-equations"],
    physicists: ["nicole-oresme", "galileo-galilei"],
    equations: ["velocity-time-relation", "position-time-relation"],
    problems: [
      "motion-in-a-straight-line-medium-final-velocity-from-acceleration",
      "motion-in-a-straight-line-exam-overtaking-with-acceleration",
    ],
  },
  PendulumForcesScene: {
    namespace: "pendulumForces",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "theta" },
      { key: "restoring", color: "var(--color-cyan)" },
      { key: "tension", color: "var(--color-mint)" },
      { key: "weight", color: "var(--color-amber)" },
      { key: "stringPart", color: "var(--color-purple)" },
      { key: "scale" },
      { key: "slowMotion" },
    ],
    controls: [{ key: "release" }, { key: "mass" }, { key: "scrub" }],
    formulas: [
      { key: "restoring", tex: "F = -m g \\sin\\theta" },
      { key: "tension", tex: "F_T = m g \\cos\\theta + \\dfrac{m v^2}{L}" },
    ],
    trySteps: 3,
    terms: ["restoring-force", "force", "vector", "centripetal-force"],
    physicists: ["isaac-newton", "galileo-galilei"],
    equations: ["pendulum-energy-conservation"],
    problems: ["the-simple-pendulum-hard-energy-amplitude-relation"],
  },
  SmallAngleScene: {
    namespace: "smallAngle",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "theta", color: "var(--color-amber)" },
      { key: "sine", color: "var(--color-cyan)" },
      { key: "error", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "angle" }],
    formulas: [
      { key: "approximation", tex: "\\sin\\theta \\approx \\theta" },
      { key: "series", tex: "\\sin\\theta = \\theta - \\dfrac{\\theta^3}{6} + \\cdots" },
    ],
    trySteps: 3,
    terms: ["restoring-force", "simple-harmonic-oscillator", "isochronism"],
    physicists: ["brook-taylor", "christiaan-huygens"],
    equations: ["small-angle-pendulum-period", "small-angle-period-correction"],
    problems: ["the-simple-pendulum-challenge-large-angle-period-correction"],
  },
  PendulumPeriodScene: {
    namespace: "pendulumPeriod",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "period", color: "var(--color-amber)" },
      { key: "frequency" },
      { key: "theta", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "length" }, { key: "gravity" }, { key: "scrub" }],
    formulas: [
      { key: "period", tex: "T = 2\\pi\\sqrt{\\dfrac{L}{g}}" },
      { key: "frequency", tex: "f = \\dfrac{1}{T}" },
    ],
    trySteps: 3,
    terms: ["isochronism", "frequency", "simple-harmonic-oscillator", "gravitational-field"],
    physicists: ["galileo-galilei", "christiaan-huygens"],
    equations: ["small-angle-pendulum-period", "pendulum-frequency"],
    problems: [
      "the-simple-pendulum-easy-period-from-length",
      "the-simple-pendulum-medium-length-from-period",
      "the-simple-pendulum-medium-seconds-pendulum-on-the-moon",
      "the-simple-pendulum-hard-clock-loses-time-in-cayenne",
      "the-simple-pendulum-exam-gravity-from-two-pendulums",
    ],
  },
  PendulumRaceScene: {
    namespace: "pendulumRace",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "periodGentle", color: "var(--color-cyan)" },
      { key: "periodMiddle", color: "var(--color-amber)" },
      { key: "periodWide", color: "var(--color-magenta)" },
      { key: "swings", color: "var(--color-cyan)" },
      { key: "lag", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "amplitude" }, { key: "masses" }, { key: "speed" }, { key: "scrub" }],
    formulas: [
      { key: "exact", tex: "T = 4\\sqrt{\\dfrac{L}{g}}\\;K\\!\\left(\\sin\\tfrac{\\theta_0}{2}\\right)" },
      {
        key: "series",
        tex: "T \\approx 2\\pi\\sqrt{\\dfrac{L}{g}}\\left(1 + \\dfrac{\\theta_0^2}{16}\\right)",
      },
    ],
    trySteps: 3,
    terms: ["isochronism", "elliptic-integral"],
    physicists: ["galileo-galilei", "christiaan-huygens"],
    equations: ["small-angle-period-correction", "large-angle-pendulum-period"],
    problems: [
      "the-simple-pendulum-challenge-large-angle-period-correction",
      "the-simple-pendulum-easy-period-from-length",
    ],
  },
  CycloidPendulumScene: {
    namespace: "cycloidPendulum",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "periodWide", color: "var(--color-cyan)" },
      { key: "periodSmall", color: "var(--color-amber)" },
      { key: "difference" },
      { key: "crossings" },
      { key: "paths" },
    ],
    controls: [{ key: "cheeks" }, { key: "amplitude" }, { key: "scrub" }],
    formulas: [
      { key: "pull", tex: "\\ddot{s} = -\\dfrac{g}{L}\\,s" },
      { key: "period", tex: "T = 2\\pi\\sqrt{\\dfrac{L}{g}}" },
      { key: "cheek", tex: "r = \\dfrac{L}{4}" },
    ],
    trySteps: 3,
    terms: ["tautochrone", "cycloid", "isochronism", "pendulum-clock"],
    physicists: ["christiaan-huygens"],
    equations: ["small-angle-pendulum-period"],
    problems: [
      "the-simple-pendulum-medium-length-from-period",
      "the-simple-pendulum-hard-clock-loses-time-in-cayenne",
    ],
  },
  PendulumEnergyScene: {
    namespace: "pendulumEnergy",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "theta" },
      { key: "speed" },
      { key: "kinetic", color: "var(--color-cyan)" },
      { key: "potential", color: "var(--color-amber)" },
      { key: "total" },
      { key: "orbit", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "amplitude" }, { key: "scrub" }],
    formulas: [
      { key: "energy", tex: "E = \\tfrac{1}{2}\\,m L^2 \\omega^2 + m g L\\,(1 - \\cos\\theta)" },
      {
        key: "orbit",
        tex: "\\omega = \\pm\\sqrt{\\dfrac{2g}{L}\\,(\\cos\\theta - \\cos\\theta_0)}",
      },
    ],
    trySteps: 3,
    terms: ["phase-portrait", "kinetic-energy", "potential-energy", "conservation-of-energy"],
    physicists: ["christiaan-huygens"],
    equations: ["pendulum-energy-conservation"],
    problems: ["the-simple-pendulum-hard-energy-amplitude-relation"],
  },
  CarouselScene: {
    namespace: "carousel",
    prose: { before: 3, after: 0 },
    readouts: [
      { key: "omega" },
      { key: "riderRadius", color: "var(--color-cyan)" },
      { key: "ballDistance", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "frame" }, { key: "scrub" }],
    formulas: [
      { key: "centrifugal", tex: "a_{\\text{cf}} = \\Omega^2 r" },
      { key: "angle", tex: "\\theta = \\Omega\\,t" },
    ],
    trySteps: 3,
    terms: ["centrifugal-force", "inertial-frame"],
    physicists: ["jean-d-alembert"],
    equations: ["newtons-second-law"],
    problems: [],
  },
  CoriolisTurntableScene: {
    namespace: "coriolisTurntable",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "omega" },
      { key: "v0", color: "var(--color-cyan)" },
      { key: "coriolis", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "scrub" }],
    formulas: [
      { key: "coriolis", tex: "\\vec a_C = -2\\,\\vec\\Omega \\times \\vec v_{\\text{rot}}" },
      { key: "path", tex: "\\vec r_{\\text{rot}}(t) = R(-\\Omega t)\\,\\vec v_0\\,t" },
    ],
    trySteps: 3,
    terms: ["coriolis-force", "inertial-frame"],
    physicists: ["gaspard-gustave-de-coriolis"],
    equations: ["newtons-second-law"],
    problems: [],
  },
  CoriolisGlobeScene: {
    namespace: "coriolisGlobe",
    prose: { before: 1, after: 0 },
    readouts: [{ key: "period", color: "var(--color-cyan)" }, { key: "rate" }],
    controls: [{ key: "latitude" }],
    formulas: [
      { key: "foucault", tex: "T = \\dfrac{24\\ \\text{h}}{\\sin\\varphi}" },
      { key: "vertical", tex: "\\Omega_\\perp = \\Omega\\sin\\varphi" },
    ],
    trySteps: 3,
    terms: ["coriolis-force"],
    physicists: ["leon-foucault"],
    equations: [],
    problems: [],
  },
  RotatingProjectileScene: {
    namespace: "rotatingProjectile",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "v0" },
      { key: "g", color: "var(--color-cyan)" },
      { key: "coriolis", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "omega" }, { key: "scrub" }],
    formulas: [
      {
        key: "rotating",
        tex: "m\\,\\vec a_{\\text{rot}} = m\\vec g - 2m\\,\\vec\\Omega \\times \\vec v_{\\text{rot}}",
      },
      { key: "coriolis", tex: "|\\vec a_C| = 2\\,|\\Omega|\\,|\\vec v_{\\text{rot}}|" },
    ],
    trySteps: 3,
    terms: ["coriolis-force", "centrifugal-force"],
    physicists: ["gaspard-gustave-de-coriolis"],
    equations: ["newtons-second-law", "projectile-range"],
    problems: [],
  },
  FirstLawScene: {
    namespace: "firstLaw",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "velocity", color: "var(--color-cyan)" },
      { key: "friction", color: "var(--color-red)" },
      { key: "stopDistance" },
    ],
    controls: [{ key: "mu" }],
    formulas: [
      { key: "decel", tex: "a = -\\mu g" },
      { key: "stop", tex: "d = \\dfrac{v_0^2}{2\\mu g}" },
    ],
    trySteps: 3,
    terms: ["inertia", "friction", "newtons-laws-of-motion"],
    physicists: ["galileo-galilei", "isaac-newton"],
    equations: ["friction-force"],
    problems: ["newtons-three-laws-medium-friction-on-flat-surface"],
  },
  FMaScene: {
    namespace: "fMa",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "acceleration", color: "var(--color-cyan)" },
      { key: "velocity" },
      { key: "position" },
    ],
    controls: [{ key: "force" }, { key: "mass" }],
    formulas: [
      { key: "second", tex: "F = m\\,a" },
      { key: "position", tex: "x = \\tfrac{1}{2}\\,a\\,t^2" },
    ],
    trySteps: 3,
    terms: ["force", "mass", "acceleration", "inertia"],
    physicists: ["isaac-newton"],
    equations: ["newtons-second-law"],
    problems: ["newtons-three-laws-easy-acceleration-from-net-force"],
  },
  ActionReactionScene: {
    namespace: "actionReaction",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "vA", color: "var(--color-amber)" },
      { key: "vB", color: "var(--color-cyan)" },
      { key: "momentum" },
      { key: "forces", color: "var(--color-red)" },
    ],
    controls: [{ key: "ratio" }],
    formulas: [
      { key: "third", tex: "\\vec F_{AB} = -\\vec F_{BA}" },
      { key: "momentum", tex: "m_A v_A = -\\,m_B v_B" },
    ],
    trySteps: 3,
    terms: ["force", "momentum", "newtons-laws-of-motion"],
    physicists: ["isaac-newton"],
    equations: ["newtons-third-law"],
    problems: [],
  },
  VectorAdditionScene: {
    namespace: "vectorAddition",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "a", color: "var(--color-mint)" },
      { key: "b", color: "var(--color-purple)" },
      { key: "sum", color: "var(--color-cyan)" },
      { key: "direction" },
      { key: "parallelogram" },
    ],
    controls: [{ key: "drag" }],
    formulas: [
      { key: "sum", tex: "\\vec a + \\vec b = (a_x + b_x,\\; a_y + b_y)" },
      { key: "magnitude", tex: "|\\vec v| = \\sqrt{v_x^2 + v_y^2}" },
    ],
    trySteps: 3,
    terms: ["vector"],
    physicists: ["galileo-galilei"],
    equations: ["velocity-decomposition"],
    problems: ["vectors-and-projectile-motion-hard-velocity-at-given-time"],
  },
  ProjectileScene: {
    namespace: "projectile",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "vx", color: "var(--color-mint)" },
      { key: "vy", color: "var(--color-purple)" },
      { key: "range" },
      { key: "peak" },
      { key: "flightTime" },
      { key: "g" },
    ],
    controls: [{ key: "angle" }, { key: "speed" }],
    formulas: [
      {
        key: "path",
        tex: "y = x\\tan\\theta - \\dfrac{g}{2v^2\\cos^2\\theta}\\,x^2",
      },
      { key: "range", tex: "R = \\dfrac{v^2 \\sin 2\\theta}{g}" },
    ],
    trySteps: 3,
    terms: ["projectile-motion", "parabola", "range"],
    physicists: ["galileo-galilei", "evangelista-torricelli"],
    equations: [
      "velocity-decomposition",
      "projectile-range",
      "projectile-peak-height",
      "projectile-time-of-flight",
    ],
    problems: [
      "vectors-and-projectile-motion-easy-range-given-angle-and-speed",
      "vectors-and-projectile-motion-challenge-complementary-angles-same-range",
    ],
  },
  MonkeyHunterScene: {
    namespace: "monkeyHunter",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "aim" },
      { key: "meetTime", color: "var(--color-cyan)" },
      { key: "drop", color: "var(--color-amber)" },
    ],
    controls: [{ key: "speed" }],
    formulas: [
      { key: "meet", tex: "t = \\dfrac{D}{v\\cos\\theta}" },
      { key: "drop", tex: "\\Delta y = \\tfrac{1}{2}\\,g\\,t^2" },
    ],
    trySteps: 3,
    terms: ["monkey-and-hunter", "free-fall"],
    physicists: ["galileo-galilei"],
    equations: ["velocity-decomposition", "kinematic-equations"],
    problems: ["vectors-and-projectile-motion-exam-position-and-speed-mid-flight"],
  },
  FrictionRampScene: {
    namespace: "frictionRamp",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "critical", color: "var(--color-cyan)" },
      { key: "muKinetic" },
      { key: "acceleration" },
      { key: "speed" },
    ],
    controls: [{ key: "angle" }, { key: "muStatic" }],
    formulas: [
      { key: "threshold", tex: "\\tan\\theta \\le \\mu_s" },
      { key: "slide", tex: "a = g\\,(\\sin\\theta - \\mu_k\\cos\\theta)" },
    ],
    trySteps: 3,
    terms: ["static-friction", "kinetic-friction", "friction"],
    physicists: ["guillaume-amontons"],
    equations: ["friction-force", "kinetic-friction"],
    problems: ["friction-and-drag-medium-acceleration-on-rough-ramp"],
  },
  TerminalVelocityScene: {
    namespace: "terminalVelocity",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "speed", color: "var(--color-cyan)" },
      { key: "terminal" },
      { key: "tau" },
      { key: "forces" },
    ],
    controls: [{ key: "drag" }, { key: "scrub" }],
    formulas: [
      { key: "motion", tex: "m\\,\\dfrac{dv}{dt} = m g - b v" },
      { key: "solution", tex: "v(t) = v_t\\left(1 - e^{-t/\\tau}\\right),\\quad \\tau = \\dfrac{m}{b}" },
    ],
    trySteps: 3,
    terms: ["terminal-velocity", "drag", "stokes-law"],
    physicists: ["george-gabriel-stokes"],
    equations: ["drag-force-linear", "terminal-velocity"],
    problems: ["friction-and-drag-hard-terminal-velocity-stokes-sphere"],
  },
  DragRegimesScene: {
    namespace: "dragRegimes",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "crossover", color: "var(--color-cyan)" },
      { key: "linear", color: "var(--color-amber)" },
      { key: "quadratic", color: "var(--color-magenta)" },
      { key: "total", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "b" }, { key: "k" }],
    formulas: [
      { key: "total", tex: "F = b\\,v + k\\,v^2" },
      { key: "crossover", tex: "v_\\times = \\dfrac{b}{k}" },
    ],
    trySteps: 3,
    terms: ["drag", "reynolds-number", "stokes-law", "viscosity"],
    physicists: ["george-gabriel-stokes", "isaac-newton"],
    equations: ["drag-force-linear", "drag-force-quadratic"],
    problems: ["friction-and-drag-exam-terminal-velocity-quadratic-drag"],
  },
  VelocityTriangleScene: {
    namespace: "velocityTriangle",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "speed", color: "var(--color-cyan)" },
      { key: "dv", color: "var(--color-magenta)" },
      { key: "accel" },
    ],
    controls: [],
    formulas: [
      { key: "triangle", tex: "|\\Delta \\vec v| \\approx v\\,\\Delta\\theta" },
      { key: "accel", tex: "a = \\dfrac{|\\Delta \\vec v|}{\\Delta t} = \\dfrac{v^2}{r}" },
    ],
    trySteps: 3,
    terms: ["centripetal-force", "velocity", "acceleration"],
    physicists: ["christiaan-huygens", "isaac-newton"],
    equations: [],
    problems: [],
  },
  CentripetalForceScene: {
    namespace: "centripetalForce",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "force", color: "var(--color-magenta)" },
      { key: "params" },
      { key: "string" },
      { key: "gravity" },
      { key: "friction" },
    ],
    controls: [],
    formulas: [
      { key: "force", tex: "F = \\dfrac{m v^2}{r}" },
      { key: "newton", tex: "\\vec F = m\\,\\vec a" },
    ],
    trySteps: 3,
    terms: ["centripetal-force", "static-friction", "newtons-laws-of-motion"],
    physicists: ["isaac-newton"],
    equations: ["newtons-second-law"],
    problems: [],
  },
  AngularVelocityScene: {
    namespace: "angularVelocity",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "omega" },
      { key: "speed", color: "var(--color-cyan)" },
      { key: "radius" },
    ],
    controls: [{ key: "period" }],
    formulas: [
      { key: "omega", tex: "\\omega = \\dfrac{2\\pi}{T}" },
      { key: "speed", tex: "v = \\omega\\,r" },
    ],
    trySteps: 3,
    terms: ["angular-velocity", "velocity"],
    physicists: ["christiaan-huygens"],
    equations: [],
    problems: [],
  },
  NewtonsCannonScene: {
    namespace: "newtonsCannon",
    prose: { before: 4, after: 0 },
    readouts: [
      { key: "vOrb" },
      { key: "real" },
      { key: "regime" },
    ],
    controls: [{ key: "muzzle" }],
    formulas: [
      { key: "balance", tex: "\\dfrac{m v^2}{r} = \\dfrac{G M m}{r^2}" },
      { key: "orbit", tex: "v_{\\text{orb}} = \\sqrt{\\dfrac{G M}{r}}" },
    ],
    trySteps: 3,
    terms: ["escape-velocity", "gravitational-field", "free-fall", "ellipse"],
    physicists: ["isaac-newton"],
    equations: [],
    problems: [],
  },
  SkaterSpinScene: {
    namespace: "skaterSpin",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "inertia", color: "var(--color-amber)" },
      { key: "omega" },
      { key: "angularMomentum", color: "var(--color-mint)" },
      { key: "energy" },
    ],
    controls: [{ key: "pullIn" }],
    formulas: [
      { key: "conservation", tex: "L = I\\,\\omega = \\text{const}" },
      { key: "energy", tex: "KE = \\tfrac{1}{2} I \\omega^2 = \\dfrac{L^2}{2I}" },
    ],
    trySteps: 3,
    terms: ["angular-momentum", "moment-of-inertia", "torque"],
    physicists: ["leonhard-euler"],
    equations: [],
    problems: [],
  },
  SymmetryTriptychScene: {
    namespace: "symmetryTriptych",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "shift", color: "var(--color-cyan)" },
      { key: "conserved", color: "var(--color-mint)" },
    ],
    controls: [{ key: "symmetry" }],
    formulas: [
      { key: "time", tex: "\\dfrac{\\partial \\mathcal{L}}{\\partial t} = 0 \\;\\Rightarrow\\; E = \\text{const}" },
      { key: "space", tex: "\\dfrac{\\partial \\mathcal{L}}{\\partial x} = 0 \\;\\Rightarrow\\; p = \\dfrac{\\partial \\mathcal{L}}{\\partial \\dot{x}} = \\text{const}" },
      { key: "rotation", tex: "\\dfrac{\\partial \\mathcal{L}}{\\partial \\varphi} = 0 \\;\\Rightarrow\\; L_z = \\text{const}" },
    ],
    trySteps: 3,
    terms: ["symmetry", "continuous-symmetry", "invariance", "lagrangian", "conservation-of-energy"],
    physicists: ["emmy-noether"],
    equations: [],
    problems: [],
  },
  CenterOfMassScene: {
    namespace: "centerOfMass",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "r1" },
      { key: "r2" },
      { key: "balance" },
      { key: "com", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "ratio" }, { key: "scrub" }],
    formulas: [
      { key: "balance", tex: "m_1 r_1 = m_2 r_2" },
      { key: "momentum", tex: "M\\,\\vec V_{\\text{CM}} = \\vec p_1 + \\vec p_2" },
    ],
    trySteps: 3,
    terms: ["center-of-mass", "momentum"],
    physicists: ["isaac-newton"],
    equations: ["newtons-third-law"],
    problems: [],
  },
  CollisionScene: {
    namespace: "collision",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "vA", color: "var(--color-amber)" },
      { key: "vB", color: "var(--color-cyan)" },
      { key: "momentum" },
      { key: "energy" },
    ],
    controls: [{ key: "restitution" }, { key: "ratio" }, { key: "scrub" }],
    formulas: [
      { key: "momentum", tex: "m_A v_A + m_B v_B = m_A v_A' + m_B v_B'" },
      { key: "restitution", tex: "e = \\dfrac{v_B' - v_A'}{v_A - v_B}" },
    ],
    trySteps: 3,
    terms: ["momentum", "coefficient-of-restitution", "elastic-collision", "inelastic-collision"],
    physicists: ["christiaan-huygens", "john-wallis"],
    equations: [],
    problems: [],
  },
  WorkScene: {
    namespace: "work",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "force", color: "var(--color-magenta)" },
      { key: "displacement" },
      { key: "work", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "scrub" }],
    formulas: [
      { key: "work", tex: "W = F\\,d" },
      { key: "angle", tex: "W = F\\,d\\cos\\theta" },
    ],
    trySteps: 3,
    terms: ["work", "kinetic-energy"],
    physicists: ["james-prescott-joule"],
    equations: [],
    problems: [],
  },
  EnergyBowlScene: {
    namespace: "energyBowl",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "ke", color: "var(--color-cyan)" },
      { key: "pe", color: "var(--color-amber)" },
      { key: "heat", color: "var(--color-red)" },
    ],
    controls: [{ key: "friction" }],
    formulas: [
      { key: "mechanical", tex: "E = \\tfrac{1}{2}\\,m v^2 + m g y" },
      { key: "ledger", tex: "E_0 = \\text{KE} + \\text{PE} + Q" },
    ],
    trySteps: 3,
    terms: ["conservation-of-energy", "kinetic-energy", "potential-energy", "friction", "heat"],
    physicists: ["hermann-von-helmholtz", "james-prescott-joule"],
    equations: [],
    problems: [],
  },
  PowerScene: {
    namespace: "power",
    prose: { before: 0, after: 1 },
    readouts: [
      { key: "work", color: "var(--color-magenta)" },
      { key: "fastPower" },
      { key: "slowPower" },
    ],
    controls: [{ key: "scrub" }],
    formulas: [
      { key: "average", tex: "P = \\dfrac{W}{t}" },
      { key: "instant", tex: "P = \\dfrac{dW}{dt} = F\\,v" },
    ],
    trySteps: 3,
    terms: ["power", "work"],
    physicists: ["james-watt"],
    equations: [],
    problems: [],
  },
  MaxwellBoltzmannScene: {
    namespace: "maxwellBoltzmann",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "mostProbable", color: "var(--color-mint)" },
      { key: "mean", color: "var(--color-amber)" },
      { key: "rms", color: "var(--color-orange)" },
      { key: "fast", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "temperature" }, { key: "threshold" }],
    formulas: [
      {
        key: "density",
        tex: "f(v) = 4\\pi \\left(\\dfrac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
      },
      { key: "speeds", tex: "v_{\\text{mp}} < \\langle v\\rangle < v_{\\text{rms}}" },
    ],
    trySteps: 3,
    terms: ["maxwell-boltzmann-distribution", "most-probable-speed", "rms-speed", "temperature"],
    physicists: ["james-clerk-maxwell"],
    equations: [],
    problems: [],
  },
  BoltzmannFactorScene: {
    namespace: "boltzmannFactor",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "t300", color: "var(--color-blue)" },
      { key: "t600", color: "var(--color-mint)" },
      { key: "t1200", color: "var(--color-amber)" },
      { key: "t2400", color: "var(--color-red)" },
    ],
    controls: [{ key: "barrier" }],
    formulas: [
      { key: "factor", tex: "P(E) \\propto e^{-E / k_B T}" },
      { key: "log", tex: "\\log_{10} e^{-E / k_B T} = -\\dfrac{E}{k_B T \\ln 10}" },
    ],
    trySteps: 3,
    terms: ["boltzmann-factor", "arrhenius-equation", "boltzmann-constant"],
    physicists: ["ludwig-boltzmann"],
    equations: [],
    problems: [],
  },
  SternExperimentScene: {
    namespace: "sternExperiment",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "caught", color: "var(--color-cyan)" },
      { key: "peak", color: "var(--color-amber)" },
    ],
    controls: [{ key: "temperature" }, { key: "disc" }],
    formulas: [
      { key: "flight", tex: "v = \\dfrac{L}{t}" },
      {
        key: "density",
        tex: "f(v) = 4\\pi \\left(\\dfrac{m}{2\\pi k_B T}\\right)^{3/2} v^2 \\, e^{-mv^2 / 2k_B T}",
      },
    ],
    trySteps: 3,
    terms: ["maxwell-boltzmann-distribution", "most-probable-speed"],
    physicists: ["otto-stern", "james-clerk-maxwell"],
    equations: [],
    problems: [],
  },
  EnergyLedgerScene: {
    namespace: "energyLedger",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "kinetic", color: "var(--color-cyan)" },
      { key: "potential", color: "var(--color-amber)" },
      { key: "heat", color: "var(--color-red)" },
      { key: "total" },
    ],
    controls: [{ key: "height" }, { key: "restitution" }, { key: "scrub" }],
    formulas: [
      { key: "ledger", tex: "m g h_0 = \\tfrac{1}{2}\\,m v^2 + m g h + Q" },
      { key: "bounce", tex: "E_{\\text{after}} = e^2\\,E_{\\text{before}}" },
    ],
    trySteps: 3,
    terms: [
      "conservation-of-energy",
      "kinetic-energy",
      "potential-energy",
      "coefficient-of-restitution",
      "heat",
    ],
    physicists: ["james-prescott-joule", "emilie-du-chatelet"],
    equations: [],
    problems: [],
  },
  CollisionOutcomeScene: {
    namespace: "collisionOutcome",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "projectile", color: "var(--color-amber)" },
      { key: "target", color: "var(--color-cyan)" },
      { key: "share", color: "var(--color-mint)" },
    ],
    controls: [{ key: "ratio" }, { key: "scrub" }],
    formulas: [
      {
        key: "velocities",
        tex: "v_1' = \\dfrac{m_1 - m_2}{m_1 + m_2}\\,v_0, \\quad v_2' = \\dfrac{2 m_1}{m_1 + m_2}\\,v_0",
      },
      { key: "share", tex: "\\dfrac{K_2}{K_0} = \\dfrac{4\\,m_1 m_2}{(m_1 + m_2)^2}" },
    ],
    trySteps: 3,
    terms: ["elastic-collision", "momentum", "kinetic-energy", "coefficient-of-restitution"],
    physicists: ["christiaan-huygens"],
    equations: [],
    problems: [],
  },
  GlancingCollisionScene: {
    namespace: "glancingCollision",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "projectile", color: "var(--color-amber)" },
      { key: "target", color: "var(--color-cyan)" },
      { key: "opening", color: "var(--color-mint)" },
      { key: "momentum" },
      { key: "energy" },
    ],
    controls: [{ key: "offset" }, { key: "ratio" }, { key: "scrub" }],
    formulas: [
      { key: "momentum", tex: "\\vec p_0 = \\vec p_1' + \\vec p_2'" },
      { key: "right", tex: "v_0^2 = v_1'^2 + v_2'^2 \\quad (m_1 = m_2)" },
    ],
    trySteps: 3,
    terms: ["elastic-collision", "momentum", "impact-parameter", "vector"],
    physicists: ["christiaan-huygens"],
    equations: [],
    problems: [],
  },
  EpicycleScene: {
    namespace: "epicycle",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "day" },
      { key: "distance", color: "var(--color-cyan)" },
      { key: "motion" },
      { key: "retrograde", color: "var(--color-magenta)" },
      { key: "speed" },
    ],
    controls: [{ key: "planet" }, { key: "ratio" }, { key: "loops" }, { key: "scrub" }],
    formulas: [
      { key: "distance", tex: "d = \\sqrt{R^2 + r^2 + 2Rr\\cos\\varphi}" },
      { key: "backwards", tex: "r\\,\\Omega > R\\,\\omega" },
    ],
    trySteps: 3,
    terms: ["ellipse", "eccentricity"],
    physicists: ["claudius-ptolemy", "hipparchus", "johannes-kepler"],
    equations: [],
    problems: [],
  },
  EpicycleEquivalenceScene: {
    namespace: "epicycleEquivalence",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "day" },
      { key: "earthView", color: "var(--color-cyan)" },
      { key: "sunView" },
      { key: "motion" },
      { key: "retrograde", color: "var(--color-magenta)" },
    ],
    controls: [{ key: "planet" }, { key: "orbit" }, { key: "scrub" }],
    formulas: [
      {
        key: "sight",
        tex: "\\vec{r}_{\\text{planet}} - \\vec{r}_{\\text{Earth}} = \\vec{r}_{\\text{planet}} + \\vec{r}_{\\text{Sun}}",
      },
      { key: "kepler", tex: "T^2 = a^3" },
    ],
    trySteps: 3,
    terms: ["vector", "semi-major-axis", "ellipse"],
    physicists: ["claudius-ptolemy", "nicolaus-copernicus", "johannes-kepler"],
    equations: [],
    problems: [],
  },
  IsochronismScene: {
    namespace: "isochronism",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "periodSmall", color: "var(--color-cyan)" },
      { key: "periodWide", color: "var(--color-magenta)" },
      { key: "lag" },
      { key: "perDay" },
    ],
    controls: [{ key: "small" }, { key: "wide" }, { key: "scrub" }],
    formulas: [
      {
        key: "exact",
        tex: "T = 4\\sqrt{\\dfrac{L}{g}}\\;K\\!\\left(\\sin\\tfrac{\\theta_0}{2}\\right)",
      },
      {
        key: "series",
        tex: "T \\approx 2\\pi\\sqrt{\\dfrac{L}{g}}\\left(1 + \\dfrac{\\theta_0^2}{16}\\right)",
      },
    ],
    trySteps: 3,
    terms: ["tautochrone", "elliptic-integral", "pendulum-clock"],
    physicists: ["galileo-galilei", "christiaan-huygens"],
    equations: ["small-angle-pendulum-period", "large-angle-pendulum-period"],
    problems: [],
  },
  QuadrantScene: {
    namespace: "quadrant",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "altitude", color: "var(--color-cyan)" },
      { key: "sighted", color: "var(--color-mint)" },
      { key: "latitude" },
    ],
    controls: [{ key: "tilt" }, { key: "place" }, { key: "target" }],
    formulas: [
      { key: "pole", tex: "\\varphi \\approx h_{\\text{Polaris}}" },
      { key: "meridian", tex: "\\varphi = 90^\\circ - h + \\delta" },
    ],
    trySteps: 3,
    terms: ["astrolabe", "telescope"],
    physicists: ["tycho-brahe", "claudius-ptolemy"],
    equations: [],
    problems: [],
  },
  QuadrantPrecisionScene: {
    namespace: "quadrantPrecision",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "arcminute", color: "var(--color-cyan)" },
      { key: "degree" },
      { key: "finest", color: "var(--color-red)" },
    ],
    controls: [
      { key: "radius" },
      { key: "instrument", color: "var(--color-amber)" },
      { key: "transversals", color: "var(--color-mint)" },
    ],
    formulas: [
      { key: "arc", tex: "s = R\\,\\theta" },
      { key: "limit", tex: "\\theta_{\\min} = \\dfrac{0.073\\ \\text{mm}}{R}" },
    ],
    trySteps: 3,
    terms: ["telescope", "ellipse"],
    physicists: ["tycho-brahe", "johannes-kepler"],
    equations: [],
    problems: [],
  },
  AstrolabeScene: {
    namespace: "astrolabe",
    prose: { before: 2, after: 0 },
    readouts: [
      { key: "altitude", color: "var(--color-mint)" },
      { key: "visible" },
      { key: "sunAltitude", color: "var(--color-amber)" },
      { key: "clock" },
      { key: "turning" },
    ],
    controls: [{ key: "star" }, { key: "time" }, { key: "date" }, { key: "latitude" }],
    formulas: [
      {
        key: "altitude",
        tex: "\\sin a = \\sin\\varphi\\,\\sin\\delta + \\cos\\varphi\\,\\cos\\delta\\,\\cos H",
      },
      {
        key: "horizon",
        tex: "\\rho = \\dfrac{R}{\\sin\\varphi},\\quad y_0 = \\dfrac{R}{\\tan\\varphi}",
      },
    ],
    trySteps: 3,
    terms: ["quadrant", "precession-of-equinoxes", "obliquity"],
    physicists: ["hipparchus", "claudius-ptolemy"],
    equations: [],
    problems: [],
  },
  StereographicScene: {
    namespace: "stereographic",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "landing", color: "var(--color-cyan)" },
      { key: "centre", color: "var(--color-amber)" },
      { key: "radius", color: "var(--color-amber)" },
    ],
    controls: [{ key: "declination" }, { key: "tilt" }],
    formulas: [
      { key: "landing", tex: "r = R\\,\\tan\\!\\left(\\dfrac{90^\\circ - \\delta}{2}\\right)" },
      {
        key: "tilted",
        tex: "d = R\\tan\\varepsilon,\\quad \\rho = \\dfrac{R}{\\cos\\varepsilon}",
      },
    ],
    trySteps: 3,
    terms: ["obliquity"],
    physicists: ["claudius-ptolemy", "hipparchus"],
    equations: [],
    problems: [],
  },
  EscapementScene: {
    namespace: "escapement",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "period", color: "var(--color-cyan)" },
      { key: "teeth", color: "var(--color-amber)" },
      { key: "dial", color: "var(--color-magenta)" },
      { key: "error" },
      { key: "state" },
      { key: "weight", color: "var(--color-amber)" },
    ],
    controls: [{ key: "length" }, { key: "speed" }],
    formulas: [
      { key: "period", tex: "T = 2\\pi\\sqrt{\\dfrac{L}{g}}" },
      { key: "wheel", tex: "\\text{1 period} = 2\\ \\text{beats} = 1\\ \\text{tooth}" },
    ],
    trySteps: 3,
    terms: ["isochronism", "simple-harmonic-oscillator", "damping"],
    physicists: ["christiaan-huygens", "galileo-galilei"],
    equations: ["small-angle-pendulum-period"],
    problems: [],
  },
  ClockRateScene: {
    namespace: "clockRate",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "steel", color: "var(--color-cyan)" },
      { key: "brass", color: "var(--color-amber)" },
      { key: "invar", color: "var(--color-mint)" },
      { key: "place", color: "var(--color-magenta)" },
      { key: "gravity" },
    ],
    controls: [{ key: "temperature" }, { key: "latitude" }],
    formulas: [
      {
        key: "heat",
        tex: "\\dfrac{\\Delta T}{T} \\approx \\tfrac{1}{2}\\,\\alpha\\,\\Delta\\theta",
      },
      {
        key: "gravity",
        tex: "\\dfrac{T}{T_{\\text{Paris}}} = \\sqrt{\\dfrac{g_{\\text{Paris}}}{g}}",
      },
    ],
    trySteps: 3,
    terms: ["gravitational-field", "equatorial-bulge", "isochronism"],
    physicists: ["isaac-newton", "christiaan-huygens"],
    equations: ["small-angle-pendulum-period"],
    problems: [],
  },
  TelescopeRaysScene: {
    namespace: "telescopeRays",
    prose: { before: 1, after: 0 },
    readouts: [
      { key: "magnification" },
      { key: "angle", color: "var(--color-magenta)" },
      { key: "light", color: "var(--color-amber)" },
      { key: "exitPupil" },
      { key: "enters" },
    ],
    controls: [{ key: "design" }, { key: "aperture" }, { key: "eyepiece" }],
    formulas: [
      { key: "power", tex: "M = \\dfrac{f_{\\text{o}}}{f_{\\text{e}}}" },
      { key: "exit", tex: "d_{\\text{exit}} = \\dfrac{D}{M}" },
    ],
    trySteps: 3,
    terms: ["focal-length", "thin-lens", "parabola"],
    physicists: ["galileo-galilei", "johannes-kepler", "isaac-newton"],
    equations: [],
    problems: [],
  },
  TelescopeResolutionScene: {
    namespace: "telescopeResolution",
    prose: { before: 1, after: 1 },
    readouts: [
      { key: "limit", color: "var(--color-cyan)" },
      { key: "dip", color: "var(--color-amber)" },
      { key: "stars" },
      { key: "seeing", color: "var(--color-red)" },
    ],
    controls: [{ key: "aperture" }, { key: "wavelength" }, { key: "separation" }],
    formulas: [
      { key: "limit", tex: "\\theta = 1.22\\,\\dfrac{\\lambda}{D}" },
      {
        key: "airy",
        tex: "I(v) = \\left(\\dfrac{2 J_1(v)}{v}\\right)^{2},\\quad v = \\dfrac{\\pi D \\theta}{\\lambda}",
      },
    ],
    trySteps: 3,
    terms: ["diffraction-em", "wavelength", "superposition-principle"],
    physicists: ["john-william-strutt-rayleigh", "edwin-hubble"],
    equations: [],
    problems: [],
  },
};

/** The guide for a scene, by its component name; undefined if it has none. */
export function getFigureGuide(component: string): FigureGuide | undefined {
  return Object.hasOwn(FIGURE_GUIDES, component) ? FIGURE_GUIDES[component] : undefined;
}

/** Component names of every scene that has a guide. */
export function figureGuideComponents(): string[] {
  return Object.keys(FIGURE_GUIDES);
}
