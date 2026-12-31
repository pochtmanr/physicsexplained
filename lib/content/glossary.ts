import type { GlossaryCategory, GlossaryTerm } from "./types";
import { storageUrl } from "../storage-url";

export const GLOSSARY: readonly GlossaryTerm[] = [
  {
    slug: "pendulum-clock",
    category: "instrument",
    illustration: "/images/dictionary/pendulum-clock.avif",
    relatedPhysicists: ["christiaan-huygens", "galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "telescope",
    category: "instrument",
    images: [
      { src: storageUrl("dictionary/newton-telescope.avif") },
      { src: storageUrl("dictionary/home-telescope.avif") },
      { src: storageUrl("dictionary/jwst.avif") },
    ],
    relatedPhysicists: ["galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "quadrant",
    category: "instrument",
    illustration: "/images/dictionary/quadrant.svg",
    relatedPhysicists: ["tycho-brahe", "johannes-kepler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "astrolabe",
    category: "instrument",
    illustration: "/images/dictionary/astrolabe.svg",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "isochronism",
    category: "concept",
    visualization: "isochronism",
    relatedPhysicists: ["galileo-galilei", "christiaan-huygens"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "restoring-force",
    category: "concept",
    visualization: "restoring-force",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "phase-portrait",
    category: "concept",
    visualization: "phase-portrait",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "simple-harmonic-oscillator",
    category: "concept",
    visualization: "shm-oscillator",
    relatedPhysicists: ["galileo-galilei", "christiaan-huygens", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "epicycle",
    category: "concept",
    visualization: "epicycle",
    relatedPhysicists: ["claudius-ptolemy", "nicolaus-copernicus", "johannes-kepler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "ellipse",
    category: "concept",
    visualization: "ellipse-construction",
    relatedPhysicists: ["johannes-kepler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "focus",
    category: "concept",
    visualization: "ellipse-construction",
    relatedPhysicists: ["johannes-kepler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "eccentricity",
    category: "concept",
    visualization: "eccentricity-slider",
    relatedPhysicists: ["johannes-kepler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "semi-major-axis",
    category: "concept",
    visualization: "ellipse-construction",
    relatedPhysicists: ["johannes-kepler", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "inverse-square-law",
    category: "concept",
    visualization: "inverse-square",
    relatedPhysicists: ["isaac-newton", "johannes-kepler", "charles-augustin-de-coulomb"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    ],
  },
  {
    slug: "tautochrone",
    category: "concept",
    visualization: "cycloid",
    relatedPhysicists: ["christiaan-huygens"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "cycloid",
    category: "concept",
    visualization: "cycloid",
    relatedPhysicists: ["christiaan-huygens"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "elliptic-integral",
    category: "concept",
    visualization: "elliptic-integral",
    relatedPhysicists: ["adrien-marie-legendre"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    ],
  },
  {
    slug: "separatrix",
    category: "concept",
    visualization: "separatrix",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    ],
  },
  {
    slug: "libration",
    category: "concept",
    visualization: "separatrix",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    ],
  },
  {
    slug: "nonlinear-dynamics",
    category: "concept",
    visualization: "nonlinear-dynamics",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    ],
  },
  {
    slug: "potential-well",
    category: "concept",
    visualization: "energy-diagram",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    ],
  },
  {
    slug: "damping",
    category: "concept",
    visualization: "damped-pendulum",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    ],
  },
  {
    slug: "q-factor",
    category: "concept",
    visualization: "damped-pendulum",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    ],
  },
  {
    slug: "resonance",
    category: "phenomenon",
    visualization: "resonance-curve",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    ],
  },
  {
    slug: "normal-modes",
    category: "concept",
    visualization: "coupled-pendulum",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    ],
  },
  {
    slug: "beats",
    category: "phenomenon",
    visualization: "beats",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    ],
  },
  {
    slug: "shell-theorem",
    category: "concept",
    visualization: "shell-theorem",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    ],
  },
  {
    slug: "gravitational-field",
    category: "concept",
    visualization: "gravity-field",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
    ],
  },
  {
    slug: "vis-viva",
    category: "concept",
    visualization: "vis-viva",
    relatedPhysicists: ["isaac-newton", "johannes-kepler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    ],
  },
  {
    slug: "escape-velocity",
    category: "concept",
    visualization: "grav-potential",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    ],
  },
  {
    slug: "hohmann-transfer",
    category: "concept",
    visualization: "hohmann",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    ],
  },
  {
    slug: "tidal-force",
    category: "phenomenon",
    visualization: "tidal-force",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "tides-and-three-body" },
    ],
  },
  {
    slug: "roche-limit",
    category: "concept",
    visualization: "roche-limit",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "tides-and-three-body" },
    ],
  },
  {
    slug: "lagrange-points",
    category: "concept",
    visualization: "lagrange-points",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "tides-and-three-body" },
    ],
  },
  {
    slug: "gravity-assist",
    category: "concept",
    visualization: "gravity-assist",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-in-orbit" },
    ],
  },
  {
    slug: "velocity",
    category: "concept",
    relatedPhysicists: ["galileo-galilei", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    ],
  },
  {
    slug: "acceleration",
    category: "concept",
    relatedPhysicists: ["galileo-galilei", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    ],
  },
  {
    slug: "free-fall",
    category: "phenomenon",
    relatedPhysicists: ["galileo-galilei", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    ],
  },
  {
    slug: "kinematic-equations",
    category: "concept",
    relatedPhysicists: ["galileo-galilei", "nicole-oresme"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    ],
  },
  {
    slug: "derivative",
    category: "concept",
    relatedPhysicists: ["isaac-newton", "nicole-oresme"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    ],
  },
  {
    slug: "inertia",
    category: "concept",
    visualization: "first-law",
    relatedPhysicists: ["isaac-newton", "galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    ],
  },
  {
    slug: "mass",
    category: "concept",
    visualization: "f-ma",
    relatedPhysicists: ["isaac-newton", "galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    ],
  },
  {
    slug: "force",
    category: "concept",
    visualization: "f-ma",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    ],
  },
  {
    slug: "newtons-laws-of-motion",
    category: "concept",
    visualization: "action-reaction",
    relatedPhysicists: ["isaac-newton", "galileo-galilei", "robert-hooke"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    ],
  },
  {
    slug: "inertial-frame",
    category: "concept",
    visualization: "first-law",
    relatedPhysicists: ["isaac-newton", "galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
      { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    ],
  },
  {
    slug: "vector",
    category: "concept",
    visualization: "vector-addition",
    relatedPhysicists: ["isaac-newton", "galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    ],
  },
  {
    slug: "projectile-motion",
    category: "phenomenon",
    visualization: "projectile",
    relatedPhysicists: ["galileo-galilei", "evangelista-torricelli", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    ],
  },
  {
    slug: "parabola",
    category: "concept",
    visualization: "projectile",
    relatedPhysicists: ["galileo-galilei", "evangelista-torricelli"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    ],
  },
  {
    slug: "range",
    category: "concept",
    visualization: "projectile",
    relatedPhysicists: ["galileo-galilei", "evangelista-torricelli"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    ],
  },
  {
    slug: "monkey-and-hunter",
    category: "phenomenon",
    visualization: "monkey-hunter",
    relatedPhysicists: ["galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
    ],
  },
  {
    slug: "friction",
    category: "concept",
    visualization: "friction-ramp",
    relatedPhysicists: ["guillaume-amontons", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "static-friction",
    category: "concept",
    visualization: "friction-ramp",
    relatedPhysicists: ["guillaume-amontons"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "kinetic-friction",
    category: "concept",
    visualization: "friction-ramp",
    relatedPhysicists: ["guillaume-amontons"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "drag",
    category: "concept",
    visualization: "drag-regimes",
    relatedPhysicists: ["george-gabriel-stokes", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "terminal-velocity",
    category: "concept",
    visualization: "terminal-velocity",
    relatedPhysicists: ["george-gabriel-stokes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "stokes-law",
    category: "concept",
    visualization: "drag-regimes",
    relatedPhysicists: ["george-gabriel-stokes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "work",
    category: "concept",
    visualization: "work",
    relatedPhysicists: ["gottfried-wilhelm-leibniz", "thomas-young"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    ],
  },
  {
    slug: "kinetic-energy",
    category: "concept",
    visualization: "energy-bowl",
    relatedPhysicists: ["emilie-du-chatelet", "thomas-young"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    ],
  },
  {
    slug: "potential-energy",
    category: "concept",
    visualization: "energy-bowl",
    relatedPhysicists: ["gottfried-wilhelm-leibniz", "joseph-louis-lagrange"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    ],
  },
  {
    slug: "conservation-of-energy",
    category: "concept",
    visualization: "energy-bowl",
    relatedPhysicists: ["james-prescott-joule", "emilie-du-chatelet", "emmy-noether"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
    ],
  },
  {
    slug: "power",
    category: "concept",
    visualization: "power",
    relatedPhysicists: ["james-watt"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    ],
  },
  {
    slug: "momentum",
    category: "concept",
    visualization: "collision",
    relatedPhysicists: ["rene-descartes", "christiaan-huygens", "john-wallis", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "impulse",
    category: "concept",
    visualization: "collision",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "center-of-mass",
    category: "concept",
    visualization: "center-of-mass",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "elastic-collision",
    category: "concept",
    visualization: "collision",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "inelastic-collision",
    category: "concept",
    visualization: "collision",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "coefficient-of-restitution",
    category: "concept",
    visualization: "collision",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "angular-momentum",
    category: "concept",
    visualization: "skater-spin",
    images: [{ src: "/images/dictionary/skater-spin.avif" }],
    relatedPhysicists: ["johannes-kepler", "leonhard-euler", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    ],
  },
  {
    slug: "moment-of-inertia",
    category: "concept",
    visualization: "skater-spin",
    relatedPhysicists: ["leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
      { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
    ],
  },
  {
    slug: "torque",
    category: "concept",
    visualization: "torque-lever",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    ],
  },
  {
    slug: "centripetal-force",
    category: "concept",
    visualization: "skater-spin",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    ],
  },
  {
    slug: "precession",
    category: "phenomenon",
    visualization: "gyroscope",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
    ],
  },
  {
    slug: "symmetry",
    category: "concept",
    visualization: "symmetry-triptych",
    relatedPhysicists: ["emmy-noether", "felix-klein"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
    ],
  },
  {
    slug: "noethers-theorem",
    category: "concept",
    visualization: "symmetry-triptych",
    relatedPhysicists: ["emmy-noether", "david-hilbert", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "lagrangian",
    category: "concept",
    visualization: "lagrangian",
    relatedPhysicists: ["joseph-louis-lagrange", "emmy-noether"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
    ],
  },
  {
    slug: "invariance",
    category: "concept",
    visualization: "symmetry-triptych",
    relatedPhysicists: ["emmy-noether"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
    ],
  },
  {
    slug: "moment-arm",
    category: "concept",
    visualization: "torque-lever",
    relatedPhysicists: ["archimedes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    ],
  },
  {
    slug: "lever",
    category: "instrument",
    visualization: "torque-lever",
    relatedPhysicists: ["archimedes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    ],
  },
  {
    slug: "static-equilibrium",
    category: "concept",
    visualization: "torque-lever",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    ],
  },
  {
    slug: "angular-acceleration",
    category: "concept",
    visualization: "angular-acceleration",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    ],
  },
  {
    slug: "parallel-axis-theorem",
    category: "concept",
    visualization: "parallel-axis-theorem",
    relatedPhysicists: ["jacob-steiner"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
    ],
  },
  {
    slug: "radius-of-gyration",
    category: "concept",
    visualization: "radius-of-gyration",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
    ],
  },
  {
    slug: "principal-axes",
    category: "concept",
    visualization: "principal-axes",
    relatedPhysicists: ["leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
    ],
  },
  {
    slug: "gyroscope",
    category: "instrument",
    visualization: "gyroscope",
    relatedPhysicists: ["leon-foucault", "elmer-sperry"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
    ],
  },
  {
    slug: "nutation",
    category: "phenomenon",
    visualization: "gyroscope",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "euler-angles",
    category: "concept",
    visualization: "euler-angles",
    relatedPhysicists: ["leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
    ],
  },
  {
    slug: "axial-precession",
    category: "phenomenon",
    visualization: "pole-star-circle",
    images: [{ src: "/images/dictionary/star-trails-pole.avif" }],
    relatedPhysicists: ["hipparchus", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "chandler-wobble",
    category: "phenomenon",
    visualization: "chandler-wobble",
    relatedPhysicists: ["seth-carlo-chandler", "leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "equatorial-bulge",
    category: "phenomenon",
    visualization: "equatorial-bulge",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "wave-equation",
    category: "concept",
    relatedPhysicists: ["jean-d-alembert", "brook-taylor", "daniel-bernoulli", "leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "wavelength",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "frequency",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "phase-velocity",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton", "john-william-strutt-rayleigh", "jean-d-alembert"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
      { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    ],
  },
  {
    slug: "superposition-principle",
    category: "concept",
    relatedPhysicists: ["jean-d-alembert", "daniel-bernoulli"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    ],
  },
  {
    slug: "standing-wave",
    category: "concept",
    relatedPhysicists: ["joseph-fourier", "hermann-von-helmholtz"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "mode",
    category: "concept",
    relatedPhysicists: ["joseph-fourier", "leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "node",
    category: "concept",
    relatedPhysicists: ["ernst-chladni"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "antinode",
    category: "concept",
    images: [{ src: "/images/dictionary/chladni-plate.avif" }],
    relatedPhysicists: ["ernst-chladni"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "harmonic-series",
    category: "concept",
    relatedPhysicists: ["pythagoras", "hermann-von-helmholtz"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "fourier-series",
    category: "concept",
    relatedPhysicists: ["joseph-fourier"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "doppler-effect",
    category: "phenomenon",
    relatedPhysicists: ["christian-doppler", "christophe-buys-ballot"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    ],
  },
  {
    slug: "redshift",
    category: "phenomenon",
    relatedPhysicists: ["christian-doppler", "vesto-slipher"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    ],
  },
  {
    slug: "blueshift",
    category: "phenomenon",
    relatedPhysicists: ["christian-doppler", "vesto-slipher"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    ],
  },
  {
    slug: "sonic-boom",
    category: "phenomenon",
    relatedPhysicists: ["ernst-mach"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    ],
  },
  {
    slug: "mach-number",
    category: "concept",
    relatedPhysicists: ["ernst-mach"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    ],
  },
  {
    slug: "dispersion",
    category: "phenomenon",
    relatedPhysicists: ["isaac-newton", "john-william-strutt-rayleigh"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    ],
  },
  {
    slug: "group-velocity",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton", "john-william-strutt-rayleigh"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
      { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    ],
  },
  {
    slug: "wave-packet",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
      { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    ],
  },
  {
    slug: "refractive-index",
    category: "concept",
    relatedPhysicists: ["rene-descartes", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    ],
  },
  {
    slug: "rocket-equation",
    category: "concept",
    relatedPhysicists: ["konstantin-tsiolkovsky", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "cross-product",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    ],
  },
  {
    slug: "central-force",
    category: "concept",
    relatedPhysicists: ["isaac-newton", "johannes-kepler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
    ],
  },
  {
    slug: "continuous-symmetry",
    category: "concept",
    visualization: "symmetry-triptych",
    relatedPhysicists: ["emmy-noether"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
    ],
  },
  {
    slug: "rolling-without-slipping",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
      { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
    ],
  },
  {
    slug: "perpendicular-axis-theorem",
    category: "concept",
    relatedPhysicists: ["leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
    ],
  },
  {
    slug: "inertial-navigation",
    category: "concept",
    relatedPhysicists: ["leon-foucault", "johann-bohnenberger", "elmer-sperry"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
    ],
  },
  {
    slug: "precession-of-equinoxes",
    category: "phenomenon",
    visualization: "chandler-wobble",
    relatedPhysicists: ["hipparchus", "isaac-newton", "jean-d-alembert"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "obliquity",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "milankovitch-cycles",
    category: "phenomenon",
    relatedPhysicists: ["milutin-milankovic"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "pressure",
    category: "concept",
    relatedPhysicists: ["blaise-pascal", "simon-stevin"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "pascal-unit",
    category: "unit",
    relatedPhysicists: ["blaise-pascal"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "buoyancy",
    category: "concept",
    relatedPhysicists: ["archimedes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "hydrostatic",
    category: "concept",
    relatedPhysicists: ["simon-stevin", "blaise-pascal"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "atmospheric-pressure",
    category: "concept",
    images: [
      { src: "/images/dictionary/mercury-barometer.avif" },
      { src: "/images/dictionary/magdeburg-hemispheres.avif" },
    ],
    relatedPhysicists: ["evangelista-torricelli", "blaise-pascal"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "bernoullis-principle",
    category: "concept",
    relatedPhysicists: ["daniel-bernoulli", "leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
    ],
  },
  {
    slug: "streamline",
    category: "concept",
    relatedPhysicists: ["leonhard-euler", "daniel-bernoulli"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
    ],
  },
  {
    slug: "incompressible-flow",
    category: "concept",
    relatedPhysicists: ["daniel-bernoulli", "leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
    ],
  },
  {
    slug: "venturi-effect",
    category: "phenomenon",
    relatedPhysicists: ["giovanni-venturi", "daniel-bernoulli"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
    ],
  },
  {
    slug: "viscosity",
    category: "concept",
    relatedPhysicists: ["isaac-newton", "jean-poiseuille", "george-gabriel-stokes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
    ],
  },
  {
    slug: "reynolds-number",
    category: "concept",
    relatedPhysicists: ["osborne-reynolds"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "laminar-flow",
    category: "concept",
    relatedPhysicists: ["jean-poiseuille", "osborne-reynolds"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
    ],
  },
  {
    slug: "poiseuille-flow",
    category: "phenomenon",
    relatedPhysicists: ["jean-poiseuille"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
    ],
  },
  {
    slug: "newtonian-fluid",
    category: "concept",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
    ],
  },
  {
    slug: "turbulence",
    category: "phenomenon",
    relatedPhysicists: ["claude-louis-navier", "george-gabriel-stokes", "lewis-fry-richardson", "andrey-kolmogorov"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "navier-stokes-equations",
    category: "concept",
    relatedPhysicists: ["claude-louis-navier", "george-gabriel-stokes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "vortex",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "energy-cascade",
    category: "phenomenon",
    relatedPhysicists: ["lewis-fry-richardson", "andrey-kolmogorov"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "kolmogorov-spectrum",
    category: "phenomenon",
    relatedPhysicists: ["andrey-kolmogorov"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "action",
    category: "concept",
    relatedPhysicists: ["pierre-louis-maupertuis", "leonhard-euler", "joseph-louis-lagrange"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
    ],
  },
  {
    slug: "principle-of-least-action",
    category: "concept",
    relatedPhysicists: ["pierre-louis-maupertuis", "leonhard-euler", "joseph-louis-lagrange", "pierre-de-fermat"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
    ],
  },
  {
    slug: "stationary-action",
    category: "concept",
    relatedPhysicists: ["leonhard-euler", "joseph-louis-lagrange"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
    ],
  },
  {
    slug: "fermats-principle",
    category: "concept",
    relatedPhysicists: ["pierre-de-fermat"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
    ],
  },
  {
    slug: "euler-lagrange-equations",
    category: "concept",
    relatedPhysicists: ["joseph-louis-lagrange", "leonhard-euler"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
    ],
  },
  {
    slug: "generalised-coordinates",
    category: "concept",
    relatedPhysicists: ["joseph-louis-lagrange"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
    ],
  },
  {
    slug: "constraint",
    category: "concept",
    relatedPhysicists: ["joseph-louis-lagrange"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
    ],
  },
  {
    slug: "hamiltonian",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
    ],
  },
  {
    slug: "conjugate-momentum",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton", "joseph-louis-lagrange"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
    ],
  },
  {
    slug: "hamiltons-equations",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
    ],
  },
  {
    slug: "poisson-bracket",
    category: "concept",
    relatedPhysicists: ["simeon-denis-poisson", "william-rowan-hamilton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
    ],
  },
  {
    slug: "liouvilles-theorem",
    category: "concept",
    relatedPhysicists: ["joseph-liouville", "william-rowan-hamilton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "symplectic",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton", "joseph-liouville"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "phase-space",
    category: "concept",
    relatedPhysicists: ["william-rowan-hamilton", "joseph-liouville", "henri-poincare"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
    ],
  },
  {
    slug: "chaos",
    category: "phenomenon",
    relatedPhysicists: ["henri-poincare", "aleksandr-lyapunov"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
      { branchSlug: "classical-mechanics", topicSlug: "tides-and-three-body" },
    ],
  },
  {
    slug: "lyapunov-exponent",
    category: "concept",
    relatedPhysicists: ["aleksandr-lyapunov"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "kam-theorem",
    category: "concept",
    relatedPhysicists: ["andrey-kolmogorov", "vladimir-arnold", "jurgen-moser"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "poincare-recurrence",
    category: "phenomenon",
    relatedPhysicists: ["henri-poincare", "ernst-zermelo", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "angular-velocity",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "circular-motion" },
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    ],
  },
  {
    slug: "weight",
    category: "concept",
    relatedPhysicists: ["isaac-newton", "galileo-galilei"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
      { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    ],
  },
  {
    slug: "normal-force",
    category: "concept",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "gravitational-acceleration",
    category: "concept",
    relatedPhysicists: ["galileo-galilei", "christiaan-huygens", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
    ],
  },
  {
    slug: "drag-coefficient",
    category: "concept",
    relatedPhysicists: ["isaac-newton", "george-gabriel-stokes"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "fictitious-force",
    category: "concept",
    relatedPhysicists: ["jean-d-alembert", "gaspard-gustave-de-coriolis"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    ],
  },
  {
    slug: "foucault-pendulum",
    category: "instrument",
    relatedPhysicists: ["leon-foucault"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    ],
  },
  {
    slug: "centrifugal-force",
    category: "concept",
    relatedPhysicists: ["christiaan-huygens"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    ],
  },
  {
    slug: "coriolis-force",
    category: "concept",
    relatedPhysicists: ["gaspard-gustave-de-coriolis"],
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    ],
  },
  {
    slug: "forced-oscillation",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "damped-and-driven-oscillations" },
    ],
  },
  {
    slug: "amplitude-response",
    category: "concept",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "damped-and-driven-oscillations" },
    ],
  },
  {
    slug: "electric-charge",
    category: "concept",
    relatedPhysicists: ["benjamin-franklin", "charles-augustin-de-coulomb", "robert-millikan"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    ],
  },
  {
    slug: "coulomb-unit",
    category: "unit",
    relatedPhysicists: ["charles-augustin-de-coulomb"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    ],
  },
  {
    slug: "electric-field",
    category: "concept",
    relatedPhysicists: ["michael-faraday", "james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    ],
  },
  {
    slug: "field-line",
    category: "concept",
    relatedPhysicists: ["michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    ],
  },
  {
    slug: "flux",
    category: "concept",
    relatedPhysicists: ["carl-friedrich-gauss", "michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    ],
  },
  {
    slug: "gaussian-surface",
    category: "concept",
    relatedPhysicists: ["carl-friedrich-gauss"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "divergence",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    ],
  },
  {
    slug: "gradient",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    ],
  },
  {
    slug: "line-integral",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    ],
  },
  {
    slug: "electric-potential-term",
    category: "concept",
    relatedPhysicists: ["alessandro-volta", "simeon-denis-poisson"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    ],
  },
  {
    slug: "volt",
    category: "unit",
    relatedPhysicists: ["alessandro-volta"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    ],
  },
  {
    slug: "equipotential",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "capacitance-term",
    category: "concept",
    relatedPhysicists: ["alessandro-volta", "henry-cavendish"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "farad",
    category: "unit",
    relatedPhysicists: ["michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "field-energy-density",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "faraday-cage",
    category: "instrument",
    relatedPhysicists: ["michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "induced-charge",
    category: "concept",
    relatedPhysicists: ["michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
      { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    ],
  },
  {
    slug: "image-charge",
    category: "concept",
    relatedPhysicists: ["lord-kelvin"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    ],
  },
  {
    slug: "polarization",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "polarization-and-bound-charges" },
    ],
  },
  {
    slug: "polarization-density",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "polarization-and-bound-charges" },
    ],
  },
  {
    slug: "bound-charge",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "polarization-and-bound-charges" },
    ],
  },
  {
    slug: "electric-susceptibility",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
    ],
  },
  {
    slug: "dielectric-term",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
    ],
  },
  {
    slug: "permittivity",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "dielectric-constant",
    category: "concept",
    relatedPhysicists: ["michael-faraday", "henry-cavendish"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "displacement-field",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dielectrics-and-the-d-field" },
    ],
  },
  {
    slug: "boundary-conditions-em",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "boundary-conditions-at-interfaces" },
    ],
  },
  {
    slug: "piezoelectricity",
    category: "phenomenon",
    relatedPhysicists: ["pierre-curie"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "piezo-and-ferroelectricity" },
    ],
  },
  {
    slug: "ferroelectricity",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "piezo-and-ferroelectricity" },
    ],
  },
  {
    slug: "lorentz-force",
    category: "concept",
    relatedPhysicists: ["hendrik-antoon-lorentz"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
    ],
  },
  {
    slug: "magnetic-field",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
      { branchSlug: "electromagnetism", topicSlug: "biot-savart-law" },
    ],
  },
  {
    slug: "tesla-unit",
    category: "unit",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
    ],
  },
  {
    slug: "current-density",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "biot-savart-law" },
      { branchSlug: "electromagnetism", topicSlug: "amperes-law" },
    ],
  },
  {
    slug: "biot-savart-law-term",
    category: "concept",
    relatedPhysicists: ["jean-baptiste-biot", "felix-savart"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "biot-savart-law" },
    ],
  },
  {
    slug: "ampere-unit",
    category: "unit",
    images: [{ src: "/images/dictionary/kibble-balance.avif" }],
    relatedPhysicists: ["andre-marie-ampere"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "amperes-law" },
    ],
  },
  {
    slug: "amperes-law-term",
    category: "concept",
    relatedPhysicists: ["andre-marie-ampere"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "amperes-law" },
    ],
  },
  {
    slug: "solenoid",
    category: "instrument",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "amperes-law" },
    ],
  },
  {
    slug: "toroid",
    category: "instrument",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "amperes-law" },
    ],
  },
  {
    slug: "vector-potential",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-vector-potential" },
    ],
  },
  {
    slug: "gauge-transformation",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-vector-potential" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
      { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    ],
  },
  {
    slug: "magnetic-dipole-term",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetic-dipoles" },
    ],
  },
  {
    slug: "magnetic-moment",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetic-dipoles" },
    ],
  },
  {
    slug: "weber-unit",
    category: "unit",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetic-dipoles" },
    ],
  },
  {
    slug: "curl",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "amperes-law" },
      { branchSlug: "electromagnetism", topicSlug: "the-vector-potential" },
    ],
  },
  {
    slug: "magnetization",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetization-and-the-h-field" },
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
      { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
    ],
  },
  {
    slug: "h-field",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetization-and-the-h-field" },
    ],
  },
  {
    slug: "magnetic-susceptibility",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetization-and-the-h-field" },
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
    ],
  },
  {
    slug: "magnetic-permeability",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetization-and-the-h-field" },
    ],
  },
  {
    slug: "diamagnetism",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
      { branchSlug: "electromagnetism", topicSlug: "superconductivity-and-meissner" },
    ],
  },
  {
    slug: "paramagnetism",
    category: "phenomenon",
    relatedPhysicists: ["pierre-curie"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
    ],
  },
  {
    slug: "adiabatic-demagnetisation",
    category: "phenomenon",
    images: [{ src: "/images/dictionary/adr-cryostat.avif" }],
    relatedPhysicists: ["william-giauque", "peter-debye"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "ferromagnetism",
    category: "phenomenon",
    relatedPhysicists: ["pierre-curie", "pierre-weiss"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
    ],
  },
  {
    slug: "magnetic-domain",
    category: "concept",
    relatedPhysicists: ["pierre-weiss"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
    ],
  },
  {
    slug: "hysteresis-loop",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
      { branchSlug: "electromagnetism", topicSlug: "piezo-and-ferroelectricity" },
    ],
  },
  {
    slug: "curie-temperature",
    category: "concept",
    relatedPhysicists: ["pierre-curie"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
    ],
  },
  {
    slug: "meissner-effect",
    category: "phenomenon",
    relatedPhysicists: ["walther-meissner"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "superconductivity-and-meissner" },
    ],
  },
  {
    slug: "critical-temperature",
    category: "concept",
    relatedPhysicists: ["heike-kamerlingh-onnes"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "superconductivity-and-meissner" },
    ],
  },
  {
    slug: "electromagnetic-induction",
    category: "phenomenon",
    relatedPhysicists: ["michael-faraday", "joseph-henry"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
    ],
  },
  {
    slug: "faradays-law-term",
    category: "concept",
    relatedPhysicists: ["michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
    ],
  },
  {
    slug: "lenzs-law-term",
    category: "concept",
    relatedPhysicists: ["heinrich-lenz"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "lenz-law-and-motional-emf" },
    ],
  },
  {
    slug: "emf",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
      { branchSlug: "electromagnetism", topicSlug: "lenz-law-and-motional-emf" },
    ],
  },
  {
    slug: "motional-emf",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "lenz-law-and-motional-emf" },
    ],
  },
  {
    slug: "self-inductance",
    category: "concept",
    relatedPhysicists: ["joseph-henry"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "self-and-mutual-inductance" },
    ],
  },
  {
    slug: "mutual-inductance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "self-and-mutual-inductance" },
    ],
  },
  {
    slug: "henry-unit",
    category: "unit",
    relatedPhysicists: ["joseph-henry"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "self-and-mutual-inductance" },
    ],
  },
  {
    slug: "back-emf",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "self-and-mutual-inductance" },
    ],
  },
  {
    slug: "eddy-current",
    category: "phenomenon",
    relatedPhysicists: ["leon-foucault"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "eddy-currents" },
    ],
  },
  {
    slug: "magnetic-energy-density",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "energy-in-magnetic-fields" },
    ],
  },
  {
    slug: "flux-linkage",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
      { branchSlug: "electromagnetism", topicSlug: "self-and-mutual-inductance" },
    ],
  },
  {
    slug: "ohms-law-term",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
      { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    ],
  },
  {
    slug: "resistance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    ],
  },
  {
    slug: "resistor",
    category: "instrument",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    ],
  },
  {
    slug: "kirchhoff-voltage-law",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    ],
  },
  {
    slug: "kirchhoff-current-law",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    ],
  },
  {
    slug: "voltage-divider",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
    ],
  },
  {
    slug: "rc-time-constant",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    ],
  },
  {
    slug: "capacitor-charging",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "rl-time-constant",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "rl-circuits" },
    ],
  },
  {
    slug: "quality-factor",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "rlc-circuits-and-resonance" },
    ],
  },
  {
    slug: "phasor",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ac-circuits-and-phasors" },
    ],
  },
  {
    slug: "impedance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ac-circuits-and-phasors" },
      { branchSlug: "electromagnetism", topicSlug: "transmission-lines" },
    ],
  },
  {
    slug: "reactance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ac-circuits-and-phasors" },
    ],
  },
  {
    slug: "ac-frequency",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ac-circuits-and-phasors" },
    ],
  },
  {
    slug: "transformer",
    category: "instrument",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "transformers" },
    ],
  },
  {
    slug: "turns-ratio",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "transformers" },
    ],
  },
  {
    slug: "transmission-line-term",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "transmission-lines" },
    ],
  },
  {
    slug: "characteristic-impedance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "transmission-lines" },
    ],
  },
  {
    slug: "standing-wave-ratio",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "transmission-lines" },
    ],
  },
  {
    slug: "displacement-current",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "displacement-current" },
      { branchSlug: "electromagnetism", topicSlug: "the-four-equations" },
    ],
  },
  {
    slug: "maxwell-equations-term",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-four-equations" },
    ],
  },
  {
    slug: "lorenz-gauge",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-freedom-and-potentials" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
    ],
  },
  {
    slug: "coulomb-gauge",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-freedom-and-potentials" },
    ],
  },
  {
    slug: "poynting-vector",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-poynting-vector" },
    ],
  },
  {
    slug: "poynting-theorem",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-poynting-vector" },
    ],
  },
  {
    slug: "maxwell-stress-tensor",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "maxwell-stress-tensor" },
    ],
  },
  {
    slug: "field-momentum",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "maxwell-stress-tensor" },
    ],
  },
  {
    slug: "radiation-pressure-term",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "maxwell-stress-tensor" },
    ],
  },
  {
    slug: "back-reaction",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "maxwell-stress-tensor" },
    ],
  },
  {
    slug: "em-wave-equation-term",
    category: "concept",
    relatedPhysicists: ["james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "deriving-the-em-wave-equation" },
    ],
  },
  {
    slug: "transverse-wave-em",
    category: "concept",
    relatedPhysicists: ["james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "deriving-the-em-wave-equation" },
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
    ],
  },
  {
    slug: "speed-of-light",
    category: "concept",
    relatedPhysicists: ["james-clerk-maxwell", "hippolyte-fizeau", "leon-foucault"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "deriving-the-em-wave-equation" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    ],
  },
  {
    slug: "plane-wave-term",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
    ],
  },
  {
    slug: "linear-polarization",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "circular-polarization",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "elliptical-polarization",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "polarization-axis",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "light-polarization",
    category: "phenomenon",
    relatedPhysicists: ["augustin-fresnel", "david-brewster"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "em-spectrum",
    category: "concept",
    relatedPhysicists: ["james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
    ],
  },
  {
    slug: "wavelength-em",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
    ],
  },
  {
    slug: "wavenumber",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "plane-waves-and-polarization" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
    ],
  },
  {
    slug: "group-velocity-em",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "index-of-refraction" },
      { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
    ],
  },
  {
    slug: "skin-depth",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "skin-depth-in-conductors" },
    ],
  },
  {
    slug: "s-polarization",
    category: "concept",
    relatedPhysicists: ["augustin-fresnel"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "fresnel-equations" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "p-polarization",
    category: "concept",
    relatedPhysicists: ["augustin-fresnel"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "fresnel-equations" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "total-internal-reflection-term",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "total-internal-reflection" },
      { branchSlug: "electromagnetism", topicSlug: "waveguides-and-fibers" },
    ],
  },
  {
    slug: "critical-angle",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "total-internal-reflection" },
      { branchSlug: "electromagnetism", topicSlug: "waveguides-and-fibers" },
    ],
  },
  {
    slug: "optical-dispersion-term",
    category: "phenomenon",
    relatedPhysicists: ["isaac-newton"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
    ],
  },
  {
    slug: "abbe-number",
    category: "concept",
    images: [{ src: "/images/dictionary/abbe-achromat.avif" }],
    relatedPhysicists: ["joseph-fraunhofer", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
      { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
    ],
  },
  {
    slug: "anomalous-dispersion",
    category: "phenomenon",
    relatedPhysicists: ["hendrik-antoon-lorentz", "steven-chu"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
    ],
  },
  {
    slug: "snells-law",
    category: "concept",
    relatedPhysicists: ["willebrord-snell", "rene-descartes"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "fresnel-equations" },
      { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
      { branchSlug: "electromagnetism", topicSlug: "total-internal-reflection" },
    ],
  },
  {
    slug: "thin-lens",
    category: "instrument",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
    ],
  },
  {
    slug: "focal-length",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
    ],
  },
  {
    slug: "constructive-interference",
    category: "phenomenon",
    relatedPhysicists: ["thomas-young"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "interference" },
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    ],
  },
  {
    slug: "destructive-interference",
    category: "phenomenon",
    relatedPhysicists: ["thomas-young"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "interference" },
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    ],
  },
  {
    slug: "coherence-length",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "interference" },
    ],
  },
  {
    slug: "diffraction-em",
    category: "phenomenon",
    relatedPhysicists: ["christiaan-huygens", "thomas-young", "joseph-fraunhofer"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    ],
  },
  {
    slug: "huygens-principle",
    category: "concept",
    relatedPhysicists: ["christiaan-huygens"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
      { branchSlug: "electromagnetism", topicSlug: "interference" },
    ],
  },
  {
    slug: "single-slit-diffraction",
    category: "phenomenon",
    relatedPhysicists: ["joseph-fraunhofer"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    ],
  },
  {
    slug: "double-slit-diffraction",
    category: "phenomenon",
    relatedPhysicists: ["thomas-young"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "brewster-angle",
    category: "concept",
    relatedPhysicists: ["david-brewster"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
      { branchSlug: "electromagnetism", topicSlug: "fresnel-equations" },
    ],
  },
  {
    slug: "birefringence",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "malus-law",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
    ],
  },
  {
    slug: "optical-fiber",
    category: "instrument",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "waveguides-and-fibers" },
      { branchSlug: "electromagnetism", topicSlug: "total-internal-reflection" },
    ],
  },
  {
    slug: "waveguide-mode",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "waveguides-and-fibers" },
    ],
  },
  {
    slug: "numerical-aperture",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "waveguides-and-fibers" },
    ],
  },
  // §10.1 larmor-formula
  {
    slug: "larmor-formula",
    category: "concept",
    relatedPhysicists: ["joseph-larmor"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "larmor-formula" },
    ],
  },
  {
    slug: "larmor-power",
    category: "concept",
    relatedPhysicists: ["joseph-larmor"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "larmor-formula" },
    ],
  },
  // §10.2 electric-dipole-radiation
  {
    slug: "near-field-zone",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-dipole-radiation" },
    ],
  },
  {
    slug: "far-field-zone",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-dipole-radiation" },
      { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
    ],
  },
  {
    slug: "retarded-time",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-dipole-radiation" },
      { branchSlug: "electromagnetism", topicSlug: "radiation-reaction" },
    ],
  },
  // §10.3 antennas-and-radio
  {
    slug: "hertzian-dipole",
    category: "concept",
    relatedPhysicists: ["heinrich-hertz"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
      { branchSlug: "electromagnetism", topicSlug: "electric-dipole-radiation" },
    ],
  },
  {
    slug: "antenna-gain",
    category: "concept",
    images: [{ src: "/images/dictionary/dish-antenna.avif" }],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
    ],
  },
  {
    slug: "radiation-pattern",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
      { branchSlug: "electromagnetism", topicSlug: "electric-dipole-radiation" },
    ],
  },
  // §10.4 synchrotron-radiation
  {
    slug: "synchrotron-radiation",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "synchrotron-radiation" },
    ],
  },
  {
    slug: "relativistic-beaming",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "synchrotron-radiation" },
    ],
  },
  // §10.5 bremsstrahlung
  {
    slug: "bremsstrahlung",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "bremsstrahlung" },
    ],
  },
  {
    slug: "duane-hunt-limit",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "bremsstrahlung" },
    ],
  },
  // §10.6 radiation-reaction
  {
    slug: "abraham-lorentz-equation",
    category: "concept",
    relatedPhysicists: ["hendrik-antoon-lorentz"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "radiation-reaction" },
    ],
  },
  {
    slug: "runaway-solution",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "radiation-reaction" },
    ],
  },
  {
    slug: "self-energy-divergence",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "radiation-reaction" },
    ],
  },
  {
    slug: "charge-invariance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "charge-invariance" },
    ],
  },
  {
    slug: "four-current",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "charge-invariance" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
    ],
  },
  {
    slug: "four-vector",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "charge-invariance" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
    ],
  },
  {
    slug: "lorentz-transformation-of-fields",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "e-and-b-under-lorentz" },
    ],
  },
  {
    slug: "boost-mixing-e-and-b",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "e-and-b-under-lorentz" },
      { branchSlug: "electromagnetism", topicSlug: "magnetism-as-relativistic-electrostatics" },
    ],
  },
  {
    slug: "lorentz-invariants-of-em-field",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "e-and-b-under-lorentz" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
    ],
  },
  {
    slug: "electromagnetic-field-tensor",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "magnetic-monopoles-and-duality" },
    ],
  },
  {
    slug: "dual-field-tensor",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "magnetic-monopoles-and-duality" },
    ],
  },
  {
    slug: "length-contraction-of-current",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetism-as-relativistic-electrostatics" },
    ],
  },
  {
    slug: "four-potential",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
      { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    ],
  },
  {
    slug: "em-lagrangian-density",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
    ],
  },
  // EM §12 — Foundations
  {
    slug: "gauge-group",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "non-abelian-gauge",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "yang-mills-equations",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "aharonov-bohm-phase",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    ],
  },
  {
    slug: "dirac-quantization-condition",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetic-monopoles-and-duality" },
    ],
  },
  {
    slug: "electromagnetic-duality",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetic-monopoles-and-duality" },
    ],
  },
  {
    slug: "coherent-state",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
    ],
  },
  {
    slug: "running-coupling",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
    ],
  },
  {
    slug: "anomalous-magnetic-moment",
    category: "concept",
    images: [{ src: "/images/dictionary/muon-g-2-ring.avif" }],
    relatedPhysicists: ["paul-dirac"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
    ],
  },
  {
    slug: "classical-limit-of-qed",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
    ],
  },
  // Backfill (existing in Supabase, missing from glossary.ts):
  {
    slug: "gauge-invariance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
    ],
  },
  {
    slug: "gauge-theory-origins",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "aharonov-bohm-effect",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    ],
  },
  {
    slug: "magnetic-monopole",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "magnetic-monopoles-and-duality" },
    ],
  },
  // RT §01 — SR Foundations
  {
    slug: "galilean-invariance",
    category: "concept",
    relatedPhysicists: ["galileo-galilei", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "galilean-relativity" },
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    ],
  },
  {
    slug: "aether-luminiferous",
    category: "concept",
    relatedPhysicists: ["albert-michelson", "edward-morley", "james-clerk-maxwell", "hendrik-antoon-lorentz"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    ],
  },
  {
    slug: "two-postulates",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    ],
  },
  {
    slug: "simultaneity-relative",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    ],
  },
  // RT §02 — SR Kinematics
  {
    slug: "time-dilation",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "time-dilation" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    ],
  },
  {
    slug: "length-contraction",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "hendrik-antoon-lorentz", "george-francis-fitzgerald"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "length-contraction" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
    ],
  },
  {
    slug: "lorentz-transformation",
    category: "concept",
    relatedPhysicists: ["hendrik-antoon-lorentz", "henri-poincare", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      { branchSlug: "relativity", topicSlug: "time-dilation" },
      { branchSlug: "relativity", topicSlug: "length-contraction" },
      { branchSlug: "electromagnetism", topicSlug: "e-and-b-under-lorentz" },
    ],
  },
  {
    slug: "velocity-addition-relativistic",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "hippolyte-fizeau"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "velocity-addition" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    ],
  },
  {
    slug: "relativistic-doppler",
    category: "phenomenon",
    relatedPhysicists: ["christian-doppler", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
    ],
  },
  {
    slug: "transverse-doppler",
    category: "phenomenon",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
      { branchSlug: "relativity", topicSlug: "time-dilation" },
    ],
  },
  // RT §03 — Spacetime Geometry
  {
    slug: "spacetime",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "spacetime-diagrams" },
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
    ],
  },
  {
    slug: "world-line",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "spacetime-diagrams" },
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      { branchSlug: "relativity", topicSlug: "the-twin-paradox" },
    ],
  },
  {
    slug: "proper-time",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      { branchSlug: "relativity", topicSlug: "the-twin-paradox" },
      { branchSlug: "relativity", topicSlug: "time-dilation" },
    ],
  },
  {
    slug: "invariant-interval",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski", "henri-poincare"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      { branchSlug: "relativity", topicSlug: "spacetime-diagrams" },
      { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
    ],
  },
  {
    slug: "light-cone",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
    ],
  },
  {
    slug: "spacelike",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
    ],
  },
  {
    slug: "timelike",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
    ],
  },
  {
    slug: "null-interval",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
    ],
  },
  // RT §04 — Relativistic Dynamics
  {
    slug: "four-momentum",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "four-momentum" },
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      { branchSlug: "relativity", topicSlug: "relativistic-collisions" },
      { branchSlug: "relativity", topicSlug: "compton-scattering" },
    ],
  },
  {
    slug: "four-velocity",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      { branchSlug: "relativity", topicSlug: "four-momentum" },
    ],
  },
  {
    slug: "four-acceleration",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      { branchSlug: "relativity", topicSlug: "the-twin-paradox" },
    ],
  },
  {
    slug: "four-force",
    category: "concept",
    relatedPhysicists: ["hermann-minkowski"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      { branchSlug: "relativity", topicSlug: "four-momentum" },
    ],
  },
  {
    slug: "rest-energy",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
      { branchSlug: "relativity", topicSlug: "four-momentum" },
    ],
  },
  {
    slug: "mass-energy-equivalence",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
      { branchSlug: "relativity", topicSlug: "relativistic-collisions" },
      { branchSlug: "relativity", topicSlug: "threshold-energy-and-pair-production" },
    ],
  },
  {
    slug: "threshold-energy",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "paul-dirac"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "threshold-energy-and-pair-production" },
      { branchSlug: "relativity", topicSlug: "relativistic-collisions" },
    ],
  },
  {
    slug: "pair-production",
    category: "phenomenon",
    relatedPhysicists: ["paul-dirac", "arthur-compton"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "threshold-energy-and-pair-production" },
      { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
    ],
  },
  {
    slug: "compton-shift",
    category: "phenomenon",
    relatedPhysicists: ["arthur-compton"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "compton-scattering" },
      { branchSlug: "relativity", topicSlug: "four-momentum" },
      { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    ],
  },
  // RT §05 — SR Applications
  {
    slug: "barn-pole-paradox",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-barn-pole-paradox" },
      { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
      { branchSlug: "relativity", topicSlug: "length-contraction" },
    ],
  },
  {
    slug: "bell-spaceship-paradox",
    category: "concept",
    relatedPhysicists: [],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "bells-spaceship-paradox" },
      { branchSlug: "relativity", topicSlug: "length-contraction" },
    ],
  },
  {
    slug: "born-rigidity",
    category: "concept",
    relatedPhysicists: [],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "bells-spaceship-paradox" },
      { branchSlug: "relativity", topicSlug: "length-contraction" },
    ],
  },
  {
    slug: "gps-correction",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "gps-as-relativity" },
      { branchSlug: "relativity", topicSlug: "time-dilation" },
      { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
    ],
  },
  {
    slug: "precision-lorentz-tests",
    category: "concept",
    relatedPhysicists: ["hendrik-antoon-lorentz", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "precision-tests-of-sr" },
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
    ],
  },
  // RT §06 — Equivalence Principle
  {
    slug: "equivalence-principle",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "roland-eotvos"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "einsteins-elevator" },
      { branchSlug: "relativity", topicSlug: "inertial-vs-gravitational-mass" },
      { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
      { branchSlug: "relativity", topicSlug: "gravity-as-geometry" },
    ],
  },
  {
    slug: "weak-equivalence-principle",
    category: "concept",
    relatedPhysicists: ["roland-eotvos", "galileo-galilei"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "inertial-vs-gravitational-mass" },
      { branchSlug: "relativity", topicSlug: "einsteins-elevator" },
    ],
  },
  {
    slug: "einstein-equivalence-principle",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "einsteins-elevator" },
      { branchSlug: "relativity", topicSlug: "gravity-as-geometry" },
      { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
    ],
  },
  {
    slug: "eotvos-parameter",
    category: "concept",
    relatedPhysicists: ["roland-eotvos"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "inertial-vs-gravitational-mass" },
      { branchSlug: "relativity", topicSlug: "einsteins-elevator" },
    ],
  },
  {
    slug: "mossbauer-effect",
    category: "phenomenon",
    relatedPhysicists: ["pound-rebka"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
    ],
  },
  // RT §07 — Tensor Calculus
  {
    slug: "manifold",
    category: "concept",
    relatedPhysicists: ["bernhard-riemann"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "manifolds-and-tangent-spaces" },
    ],
  },
  {
    slug: "tangent-space",
    category: "concept",
    relatedPhysicists: ["bernhard-riemann"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "manifolds-and-tangent-spaces" },
    ],
  },
  {
    slug: "metric-tensor",
    category: "concept",
    relatedPhysicists: ["bernhard-riemann", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-metric-tensor" },
      { branchSlug: "relativity", topicSlug: "tensors-on-curved-space" },
    ],
  },
  {
    slug: "christoffel-symbols",
    category: "concept",
    relatedPhysicists: ["tullio-levi-civita"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "christoffels-and-parallel-transport" },
      { branchSlug: "relativity", topicSlug: "geodesics" },
    ],
  },
  {
    slug: "parallel-transport",
    category: "concept",
    relatedPhysicists: ["tullio-levi-civita"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "christoffels-and-parallel-transport" },
      { branchSlug: "relativity", topicSlug: "the-riemann-tensor" },
    ],
  },
  {
    slug: "holonomy",
    category: "concept",
    relatedPhysicists: [],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "christoffels-and-parallel-transport" },
      { branchSlug: "relativity", topicSlug: "the-riemann-tensor" },
    ],
  },
  {
    slug: "geodesic-equation",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "tullio-levi-civita"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "geodesics" },
      { branchSlug: "relativity", topicSlug: "christoffels-and-parallel-transport" },
    ],
  },
  // RT §08 — Curvature & Einstein's Field Equations
  {
    slug: "riemann-tensor",
    category: "concept",
    relatedPhysicists: ["bernhard-riemann"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-riemann-tensor" },
      { branchSlug: "relativity", topicSlug: "ricci-and-the-einstein-tensor" },
    ],
  },
  {
    slug: "ricci-tensor",
    category: "concept",
    relatedPhysicists: ["bernhard-riemann"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "ricci-and-the-einstein-tensor" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
    ],
  },
  {
    slug: "ricci-scalar",
    category: "concept",
    relatedPhysicists: ["bernhard-riemann"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "ricci-and-the-einstein-tensor" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
    ],
  },
  {
    slug: "einstein-tensor",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "ricci-and-the-einstein-tensor" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
    ],
  },
  {
    slug: "stress-energy-tensor",
    category: "concept",
    relatedPhysicists: [],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-stress-energy-tensor" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
    ],
  },
  {
    slug: "einstein-field-equations",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "david-hilbert"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
      { branchSlug: "relativity", topicSlug: "the-newtonian-limit" },
    ],
  },
  {
    slug: "newtonian-limit",
    category: "concept",
    relatedPhysicists: ["isaac-newton", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-newtonian-limit" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
    ],
  },
  // RT §07 forward-ref alias ─ covariant-derivative (used inline in §07.4 prose)
  {
    slug: "covariant-derivative",
    category: "concept",
    relatedPhysicists: ["tullio-levi-civita"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "christoffels-and-parallel-transport" },
      { branchSlug: "relativity", topicSlug: "the-riemann-tensor" },
    ],
  },
  // RT §08 alias forward-ref ─ gravitational-redshift (topic exists from RT3; glossary alias)
  {
    slug: "gravitational-redshift",
    category: "phenomenon",
    relatedPhysicists: ["albert-einstein", "pound-rebka"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
      { branchSlug: "relativity", topicSlug: "the-newtonian-limit" },
    ],
  },
  // ─── §09–§13 relativity sprint (2026-06-06)
  {
    slug: "schwarzschild-metric",
    category: "concept",
    relatedPhysicists: ["karl-schwarzschild", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "shapiro-delay" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "schwarzschild-radius",
    category: "concept",
    relatedPhysicists: ["karl-schwarzschild"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
    ],
  },
  {
    slug: "birkhoffs-theorem",
    category: "concept",
    relatedPhysicists: ["karl-schwarzschild"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
    ],
  },
  {
    slug: "perihelion-precession",
    category: "phenomenon",
    visualization: "A Kepler ellipse drawn as a slowly rotating rosette, with the dashed line of apsides marching forward each revolution while the body sweeps fastest near perihelion.",
    relatedPhysicists: ["urbain-le-verrier", "albert-einstein", "karl-schwarzschild"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-classical-tests-summary" },
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
    ],
  },
  {
    slug: "gravitational-lensing",
    category: "phenomenon",
    relatedPhysicists: ["albert-einstein", "arthur-eddington", "fritz-zwicky"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
    ],
  },
  {
    slug: "einstein-ring",
    category: "phenomenon",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "impact-parameter",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
    ],
  },
  {
    slug: "shapiro-delay",
    category: "phenomenon",
    relatedPhysicists: ["irwin-shapiro", "albert-einstein", "karl-schwarzschild"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "shapiro-delay" },
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-classical-tests-summary" },
    ],
  },
  {
    slug: "event-horizon",
    category: "concept",
    visualization: "A (ct, r) spacetime diagram with future light cones tipping from 45° far out to vertical at r = r_s and leaning fully inward beyond it, with the horizon marked as the surface where the inflow speed of space first reaches the speed of light.",
    relatedPhysicists: ["karl-schwarzschild", "john-archibald-wheeler", "roger-penrose", "stephen-hawking"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
    ],
  },
  {
    slug: "frame-dragging",
    category: "phenomenon",
    relatedPhysicists: ["roy-kerr", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
    ],
  },
  {
    slug: "ergosphere",
    category: "concept",
    relatedPhysicists: ["roy-kerr", "roger-penrose", "john-archibald-wheeler"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
    ],
  },
  {
    slug: "penrose-process",
    category: "phenomenon",
    relatedPhysicists: ["roger-penrose", "roy-kerr", "stephen-hawking"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
    ],
  },
  {
    slug: "penrose-diagram",
    category: "concept",
    visualization: "A finite triangular 'diamond' for Minkowski space with labeled corners i+, i-, i0 and slanted null-infinity edges script-I-plus and script-I-minus, light rays drawn as 45-degree lines; and the four-region Schwarzschild diamond with crossed 45-degree horizons and horizontal squiggly singularities capping the interior regions.",
    relatedPhysicists: ["roger-penrose", "karl-schwarzschild", "john-archibald-wheeler"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
    ],
  },
  {
    slug: "no-hair-theorem",
    category: "concept",
    visualization: "Three sliders — M, J, Q — controlling a horizon disk that grows with mass, flattens and swirls with spin, and glows with charge, alongside a multipole tower in which every moment beyond mass and spin is locked to M₂ = −Ma².",
    relatedPhysicists: ["john-archibald-wheeler", "roy-kerr", "stephen-hawking", "roger-penrose", "jacob-bekenstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "bekenstein-hawking-entropy",
    category: "concept",
    relatedPhysicists: ["jacob-bekenstein", "stephen-hawking", "john-archibald-wheeler"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
    ],
  },
  {
    slug: "surface-gravity",
    category: "concept",
    relatedPhysicists: ["stephen-hawking", "jacob-bekenstein", "roy-kerr"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "hawking-radiation",
    category: "phenomenon",
    relatedPhysicists: ["stephen-hawking", "jacob-bekenstein", "john-archibald-wheeler"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "gravitational-wave",
    category: "phenomenon",
    visualization: "A flat coordinate grid crossed by a transverse ripple, with a ring of test masses stretching and squeezing as wavefronts pass.",
    relatedPhysicists: ["albert-einstein", "rainer-weiss", "kip-thorne", "joseph-taylor", "russell-hulse"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
      { branchSlug: "relativity", topicSlug: "polarization-modes" },
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
    ],
  },
  {
    slug: "transverse-traceless-gauge",
    category: "concept",
    visualization: "Three coordinate frames acting on one ring of test masses: two arbitrary gauges full of swirl and wobble, and the TT gauge showing only a clean stretch-and-squeeze.",
    relatedPhysicists: ["albert-einstein", "james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
      { branchSlug: "relativity", topicSlug: "polarization-modes" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
    ],
  },
  {
    slug: "strain",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "rainer-weiss", "kip-thorne"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "polarization-modes" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
    ],
  },
  {
    slug: "quadrupole-radiation",
    category: "phenomenon",
    relatedPhysicists: ["albert-einstein", "joseph-taylor", "russell-hulse"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "polarization-modes" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
    ],
  },
  {
    slug: "chirp-mass",
    category: "concept",
    relatedPhysicists: ["joseph-taylor", "russell-hulse", "kip-thorne"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
    ],
  },
  {
    slug: "neutron-star",
    category: "phenomenon",
    relatedPhysicists: ["russell-hulse", "joseph-taylor", "fritz-zwicky"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "interferometer",
    category: "instrument",
    relatedPhysicists: ["albert-michelson", "rainer-weiss", "kip-thorne"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
      { branchSlug: "relativity", topicSlug: "polarization-modes" },
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
    ],
  },
  {
    slug: "multi-messenger-astronomy",
    category: "concept",
    relatedPhysicists: ["rainer-weiss", "kip-thorne"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
    ],
  },
  {
    slug: "scale-factor",
    category: "concept",
    relatedPhysicists: ["alexander-friedmann", "georges-lemaitre", "edwin-hubble"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
    ],
  },
  {
    slug: "comoving-coordinates",
    category: "concept",
    relatedPhysicists: ["alexander-friedmann", "georges-lemaitre"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
    ],
  },
  {
    slug: "flrw-metric",
    category: "concept",
    relatedPhysicists: ["alexander-friedmann", "georges-lemaitre", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
    ],
  },
  {
    slug: "friedmann-equations",
    category: "concept",
    relatedPhysicists: ["alexander-friedmann", "georges-lemaitre", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "critical-density",
    category: "concept",
    relatedPhysicists: ["alexander-friedmann", "georges-lemaitre"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "cosmological-constant",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "georges-lemaitre"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "hubble-constant",
    category: "concept",
    relatedPhysicists: ["edwin-hubble", "henrietta-leavitt", "georges-lemaitre"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
    ],
  },
  {
    slug: "cosmological-redshift",
    category: "phenomenon",
    relatedPhysicists: ["edwin-hubble", "georges-lemaitre"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
    ],
  },
  {
    slug: "cosmic-microwave-background",
    category: "phenomenon",
    relatedPhysicists: ["arno-penzias", "georges-lemaitre", "alexander-friedmann"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "big-bang-nucleosynthesis",
    category: "phenomenon",
    relatedPhysicists: ["georges-lemaitre", "alexander-friedmann", "arno-penzias"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "recombination",
    category: "phenomenon",
    relatedPhysicists: ["georges-lemaitre", "arno-penzias"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
    ],
  },
  {
    slug: "dark-matter",
    category: "concept",
    relatedPhysicists: ["fritz-zwicky", "vera-rubin"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
    ],
  },
  {
    slug: "dark-energy",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
    ],
  },
  {
    slug: "singularity",
    category: "concept",
    relatedPhysicists: ["roger-penrose", "stephen-hawking", "karl-schwarzschild"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
    ],
  },
  {
    slug: "trapped-surface",
    category: "concept",
    relatedPhysicists: ["roger-penrose", "stephen-hawking"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
    ],
  },
  {
    slug: "energy-conditions",
    category: "concept",
    relatedPhysicists: ["roger-penrose", "stephen-hawking", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "cosmic-censorship",
    category: "concept",
    relatedPhysicists: ["roger-penrose", "stephen-hawking", "kip-thorne"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
    ],
  },
  {
    slug: "unitarity",
    category: "concept",
    relatedPhysicists: ["leonard-susskind", "stephen-hawking", "don-page"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
    ],
  },
  {
    slug: "page-curve",
    category: "phenomenon",
    relatedPhysicists: ["don-page", "stephen-hawking", "leonard-susskind"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
    ],
  },
  {
    slug: "planck-scale",
    category: "concept",
    visualization: "domain-map",
    relatedPhysicists: ["albert-einstein", "roger-penrose"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "what-relativity-doesnt-say" },
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
    ],
  },
  {
    slug: "quantum-gravity",
    category: "concept",
    visualization: "open-questions-board",
    relatedPhysicists: ["albert-einstein", "stephen-hawking", "roger-penrose"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "what-relativity-doesnt-say" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
    ],
  },

  // ─── Module 1 temperature-and-heat (thermo sprint 2026-06-20) ───
  {
    slug: "temperature",
    category: "concept",
    relatedPhysicists: ["galileo-galilei", "lord-kelvin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "thermometer",
    category: "instrument",
    relatedPhysicists: ["galileo-galilei", "daniel-fahrenheit", "anders-celsius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    ],
  },
  {
    slug: "thermal-equilibrium",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    ],
  },
  {
    slug: "zeroth-law-of-thermodynamics",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    ],
  },
  {
    slug: "kelvin-scale",
    category: "concept",
    relatedPhysicists: ["lord-kelvin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
    ],
  },
  {
    slug: "absolute-zero",
    category: "concept",
    relatedPhysicists: ["lord-kelvin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
    ],
  },
  {
    slug: "heat",
    category: "concept",
    relatedPhysicists: ["james-prescott-joule", "count-rumford"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    ],
  },
  {
    slug: "caloric-theory",
    category: "concept",
    relatedPhysicists: ["count-rumford", "humphry-davy"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    ],
  },
  {
    slug: "mechanical-equivalent-of-heat",
    category: "concept",
    relatedPhysicists: ["james-prescott-joule"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    ],
  },
  {
    slug: "joule",
    category: "unit",
    relatedPhysicists: ["james-prescott-joule"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    ],
  },
  {
    slug: "calorie",
    category: "unit",
    relatedPhysicists: ["james-prescott-joule"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    ],
  },
  {
    slug: "specific-heat-capacity",
    category: "concept",
    relatedPhysicists: ["joseph-black"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    ],
  },
  {
    slug: "molar-heat-capacity",
    category: "concept",
    relatedPhysicists: ["pierre-louis-dulong", "alexis-petit"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "calorimetry",
    category: "concept",
    relatedPhysicists: ["joseph-black"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    ],
  },
  {
    slug: "dulong-petit-law",
    category: "concept",
    relatedPhysicists: ["pierre-louis-dulong", "alexis-petit"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "cv-cp",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    ],
  },
  {
    slug: "phase",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "phase-transition",
    category: "phenomenon",
    relatedPhysicists: ["joseph-black"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    ],
  },
  {
    slug: "latent-heat",
    category: "concept",
    relatedPhysicists: ["joseph-black"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "latent-heat-of-fusion",
    category: "concept",
    relatedPhysicists: ["joseph-black"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "latent-heat-of-vaporisation",
    category: "concept",
    relatedPhysicists: ["joseph-black"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "triple-point",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    ],
  },
  {
    slug: "critical-point",
    category: "concept",
    relatedPhysicists: ["thomas-andrews", "johannes-van-der-waals", "benoit-clapeyron"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    ],
    visualization: "SealedTubeScene",
  },

  // ─── Module 5 kinetic-theory (thermo sprint 2026-06-20) ───
  {
    slug: "ideal-gas-law",
    category: "concept",
    visualization: "GasLawRectangleScene",
    relatedPhysicists: ["robert-boyle", "jacques-charles", "amedeo-avogadro"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    ],
  },
  {
    slug: "boyles-law",
    category: "concept",
    visualization: "BoyleTubeScene",
    relatedPhysicists: ["robert-boyle"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "charles-law",
    category: "concept",
    visualization: "GasLawLinesScene",
    relatedPhysicists: ["jacques-charles", "joseph-louis-gay-lussac"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "avogadro-number",
    category: "concept",
    images: [{ src: "/images/dictionary/avogadro-silicon-sphere.avif" }],
    relatedPhysicists: ["amedeo-avogadro", "jean-baptiste-perrin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  {
    slug: "gas-constant",
    category: "concept",
    visualization: "GasConstantLimitScene",
    relatedPhysicists: ["amedeo-avogadro"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "compressibility-factor",
    category: "concept",
    visualization: "IdealVsRealGasScene",
    relatedPhysicists: ["johannes-van-der-waals", "heike-kamerlingh-onnes"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "kinetic-theory",
    category: "concept",
    visualization: "MolecularPressureScene",
    relatedPhysicists: ["daniel-bernoulli", "august-kronig", "james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  // ─── Module 4 Entropy & the Arrow of Time (thermo sprint 2026-06-20)
  {
    slug: "microstate",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann", "james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "macrostate",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann", "james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "multiplicity",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "fundamental-postulate-of-statistical-mechanics",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
    ],
  },
  {
    slug: "ensemble",
    category: "concept",
    relatedPhysicists: ["josiah-willard-gibbs", "james-clerk-maxwell", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
    ],
  },
  {
    slug: "boltzmann-constant",
    category: "unit",
    relatedPhysicists: ["max-planck", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "rms-speed",
    category: "concept",
    visualization: "RmsRecipeScene",
    relatedPhysicists: ["james-clerk-maxwell", "rudolf-clausius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "mean-free-path",
    category: "concept",
    visualization: "MeanFreePathScene",
    relatedPhysicists: ["james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    ],
  },
  {
    slug: "maxwell-boltzmann-distribution",
    category: "concept",
    visualization: "SpeedCensusScene",
    relatedPhysicists: ["james-clerk-maxwell", "otto-stern", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "boltzmann-factor",
    category: "concept",
    visualization: "AirLayersScene",
    relatedPhysicists: ["james-clerk-maxwell", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "most-probable-speed",
    category: "concept",
    visualization: "PeakBalanceScene",
    relatedPhysicists: ["james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "arrhenius-equation",
    category: "concept",
    visualization: "BoltzmannFactorScene",
    relatedPhysicists: ["james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "equipartition-theorem",
    category: "concept",
    visualization: "EqualSquaresScene",
    relatedPhysicists: ["james-clerk-maxwell", "peter-debye", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  // ─── Module 2 first-law (thermo sprint 2026-06-20) ───
  {
    slug: "internal-energy",
    category: "concept",
    relatedPhysicists: ["julius-von-mayer", "hermann-von-helmholtz"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    ],
  },
  {
    slug: "first-law-of-thermodynamics",
    category: "concept",
    relatedPhysicists: ["julius-von-mayer", "james-prescott-joule", "hermann-von-helmholtz"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "state-function",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "work-thermodynamic",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "pv-diagram",
    category: "concept",
    relatedPhysicists: ["benoit-clapeyron", "sadi-carnot"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    ],
  },
  {
    slug: "isobaric-process",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "isochoric-process",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "isothermal-process",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "adiabatic-process",
    category: "concept",
    relatedPhysicists: ["simeon-denis-poisson"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "reversible-process",
    category: "concept",
    relatedPhysicists: ["sadi-carnot"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  // ─── Module 3 second-law (thermo sprint 2026-06-20) ───
  {
    slug: "heat-engine",
    category: "concept",
    relatedPhysicists: ["sadi-carnot", "lord-kelvin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "quasi-static-process",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
    ],
  },
  {
    slug: "adiabatic-exponent",
    category: "concept",
    relatedPhysicists: ["simeon-denis-poisson"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "degrees-of-freedom",
    category: "concept",
    visualization: "DegreesOfFreedomScene",
    relatedPhysicists: ["james-clerk-maxwell"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "debye-temperature",
    category: "concept",
    visualization: "DebyeFitScene",
    relatedPhysicists: ["peter-debye", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "phonon",
    category: "concept",
    visualization: "PhononChainScene",
    relatedPhysicists: ["peter-debye", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "brownian-motion",
    category: "phenomenon",
    visualization: "BrownianWalkScene",
    relatedPhysicists: ["robert-brown", "albert-einstein", "jean-baptiste-perrin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  {
    slug: "diffusion",
    category: "phenomenon",
    visualization: "SpreadingDyeScene",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
    ],
  },
  {
    slug: "einstein-relation",
    category: "concept",
    visualization: "BrownianEnsembleScene",
    relatedPhysicists: ["albert-einstein", "jean-baptiste-perrin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
    ],
  },
  {
    slug: "random-walk",
    category: "concept",
    visualization: "CoinWalkScene",
    relatedPhysicists: ["albert-einstein", "marian-smoluchowski"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  {
    slug: "free-expansion",
    category: "concept",
    relatedPhysicists: ["james-prescott-joule"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
    ],
  },
  {
    slug: "heat-reservoir",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "isothermal-and-adiabatic-processes" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "carnot-cycle",
    category: "concept",
    relatedPhysicists: ["sadi-carnot", "benoit-clapeyron"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "carnot-efficiency",
    category: "concept",
    relatedPhysicists: ["sadi-carnot", "lord-kelvin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "efficiency",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "working-substance",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "second-law-of-thermodynamics",
    category: "concept",
    relatedPhysicists: ["rudolf-clausius", "lord-kelvin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    ],
  },
  {
    slug: "clausius-statement",
    category: "concept",
    relatedPhysicists: ["rudolf-clausius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    ],
  },
  {
    slug: "kelvin-planck-statement",
    category: "concept",
    relatedPhysicists: ["lord-kelvin", "max-planck"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    ],
  },
  {
    slug: "perpetual-motion",
    category: "concept",
    relatedPhysicists: ["lord-kelvin"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    ],
  },
  {
    slug: "clausius-inequality",
    category: "concept",
    relatedPhysicists: ["rudolf-clausius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    ],
  },
  {
    slug: "entropy",
    category: "concept",
    relatedPhysicists: ["rudolf-clausius", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    ],
  },
  {
    slug: "entropy-of-mixing",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    ],
  },
  {
    slug: "isentropic-process",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "heat-death",
    category: "concept",
    visualization: "LastDifferencesScene",
    relatedPhysicists: ["rudolf-clausius", "lord-kelvin", "hermann-von-helmholtz"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "thermodynamics-of-the-universe" },
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    ],
  },
  {
    slug: "boltzmann-entropy-formula",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann", "max-planck"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
      { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    ],
  },
  {
    slug: "extensive-quantity",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },

  // ─── Module 6 statistical-mechanics (thermo sprint 2026-06-20) ───
  {
    slug: "partition-function",
    category: "concept",
    visualization: "PartitionToThermoScene",
    relatedPhysicists: ["josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "intensive-quantity",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "boltzmann-distribution",
    category: "concept",
    visualization: "LevelSharesScene",
    relatedPhysicists: ["josiah-willard-gibbs", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "canonical-ensemble",
    category: "concept",
    relatedPhysicists: ["josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
    ],
    visualization: "BathContactScene",
  },
  {
    slug: "microcanonical-ensemble",
    category: "concept",
    relatedPhysicists: ["josiah-willard-gibbs", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "microstates-and-macrostates" },
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "arrow-of-time",
    category: "concept",
    relatedPhysicists: ["arthur-eddington"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "loschmidt-paradox",
    category: "concept",
    relatedPhysicists: ["josef-loschmidt", "ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    ],
  },
  {
    slug: "past-hypothesis",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    ],
  },
  {
    slug: "maxwells-demon",
    category: "concept",
    relatedPhysicists: ["james-clerk-maxwell", "leo-szilard", "rolf-landauer", "charles-bennett"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    ],
  },
  {
    slug: "grand-canonical-ensemble",
    category: "concept",
    relatedPhysicists: ["josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
    visualization: "OpenWindowScene",
  },
  {
    slug: "enthalpy",
    category: "concept",
    visualization: "VaporisationHeatScene",
    relatedPhysicists: ["josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
    ],
  },
  {
    slug: "helmholtz-free-energy",
    category: "concept",
    visualization: "WorkFromBathScene",
    relatedPhysicists: ["hermann-von-helmholtz", "josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
    ],
  },
  {
    slug: "gibbs-free-energy",
    category: "concept",
    visualization: "GibbsCrossingScene",
    relatedPhysicists: ["josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    ],
  },
  {
    slug: "legendre-transform",
    category: "concept",
    visualization: "TangentFootScene",
    relatedPhysicists: ["adrien-marie-legendre", "josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    ],
  },
  {
    slug: "szilard-engine",
    category: "concept",
    visualization: "SzilardEngineScene",
    relatedPhysicists: ["leo-szilard"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    ],
  },
  {
    slug: "landauer-principle",
    category: "concept",
    visualization: "ResetOrFlipScene",
    relatedPhysicists: ["rolf-landauer", "charles-bennett"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    ],
  },
  {
    slug: "fluctuation",
    category: "phenomenon",
    visualization: "FluctuationScalingScene",
    relatedPhysicists: ["albert-einstein", "marian-smoluchowski"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  {
    slug: "fluctuation-dissipation-theorem",
    category: "concept",
    relatedPhysicists: ["ryogo-kubo", "albert-einstein", "harry-nyquist"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
    visualization: "KicksAndDragScene",
  },
  {
    slug: "johnson-noise",
    category: "phenomenon",
    visualization: "JohnsonNyquistScene",
    relatedPhysicists: ["john-b-johnson", "harry-nyquist"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
    ],
  },
  {
    slug: "critical-opalescence",
    category: "phenomenon",
    relatedPhysicists: ["marian-smoluchowski", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    ],
    visualization: "CriticalOpalescenceScene",
  },
  // QM §05 Module 1 — The Birth of Quantum (prose in content/seeds/quantum-module-1.json)
  {
    slug: "black-body",
    category: "concept",
    relatedPhysicists: ["max-planck", "gustav-kirchhoff"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "ultraviolet-catastrophe",
    category: "phenomenon",
    relatedPhysicists: ["john-william-strutt-rayleigh", "james-jeans"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "planck-constant",
    category: "concept",
    relatedPhysicists: ["max-planck", "robert-millikan"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    ],
  },
  {
    slug: "planck-radiation-law",
    category: "concept",
    relatedPhysicists: ["max-planck"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "rayleigh-jeans-law",
    category: "concept",
    relatedPhysicists: ["john-william-strutt-rayleigh", "james-jeans"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "wien-displacement-law",
    category: "concept",
    relatedPhysicists: ["wilhelm-wien"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "photon",
    category: "concept",
    relatedPhysicists: ["albert-einstein", "arthur-compton"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    ],
  },
  {
    slug: "photoelectric-effect",
    category: "phenomenon",
    relatedPhysicists: ["albert-einstein", "philipp-lenard", "heinrich-hertz"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    ],
  },
  {
    slug: "work-function",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    ],
  },
  {
    slug: "stopping-voltage",
    category: "concept",
    relatedPhysicists: ["robert-millikan", "philipp-lenard"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    ],
  },
  {
    slug: "threshold-frequency",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    ],
  },
  {
    slug: "electron-volt",
    category: "unit",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "photon-momentum",
    category: "concept",
    relatedPhysicists: ["arthur-compton", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    ],
  },
  {
    slug: "compton-wavelength",
    category: "concept",
    relatedPhysicists: ["arthur-compton"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    ],
  },
  {
    slug: "nuclear-atom",
    category: "concept",
    relatedPhysicists: ["ernest-rutherford"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "stationary-state",
    category: "concept",
    relatedPhysicists: ["niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "bohr-model",
    category: "concept",
    relatedPhysicists: ["niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "energy-level",
    category: "concept",
    relatedPhysicists: ["niels-bohr", "james-franck", "gustav-hertz"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "quantum-number",
    category: "concept",
    relatedPhysicists: ["niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "ground-state",
    category: "concept",
    relatedPhysicists: ["niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "excited-state",
    category: "concept",
    relatedPhysicists: ["niels-bohr", "james-franck"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "ionization-energy",
    category: "concept",
    relatedPhysicists: ["niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "rydberg-formula",
    category: "concept",
    relatedPhysicists: ["johannes-rydberg"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "spectral-line",
    category: "phenomenon",
    relatedPhysicists: ["johann-balmer", "gustav-kirchhoff"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "balmer-series",
    category: "phenomenon",
    relatedPhysicists: ["johann-balmer", "johannes-rydberg"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "correspondence-principle",
    category: "concept",
    relatedPhysicists: ["niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "de-broglie-wavelength",
    category: "concept",
    relatedPhysicists: ["louis-de-broglie"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "matter-wave",
    category: "concept",
    relatedPhysicists: ["louis-de-broglie", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "wave-particle-duality",
    category: "concept",
    relatedPhysicists: ["louis-de-broglie", "albert-einstein", "niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "electron-diffraction",
    category: "phenomenon",
    relatedPhysicists: ["clinton-davisson", "lester-germer", "george-paget-thomson"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "davisson-germer-experiment",
    category: "phenomenon",
    relatedPhysicists: ["clinton-davisson", "lester-germer"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "braggs-law",
    category: "concept",
    relatedPhysicists: ["william-lawrence-bragg", "william-henry-bragg"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "crystal-lattice",
    category: "concept",
    relatedPhysicists: ["william-lawrence-bragg", "william-henry-bragg"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "electron-microscope",
    category: "instrument",
    relatedPhysicists: ["louis-de-broglie", "akira-tonomura"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "which-path-information",
    category: "concept",
    relatedPhysicists: ["niels-bohr", "richard-feynman"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "complementarity",
    category: "concept",
    relatedPhysicists: ["niels-bohr"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "probability-amplitude",
    category: "concept",
    relatedPhysicists: ["richard-feynman"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "fringe-visibility",
    category: "concept",
    relatedPhysicists: ["albert-michelson"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "quantum-eraser",
    category: "phenomenon",
    relatedPhysicists: ["john-archibald-wheeler"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "electron-biprism",
    category: "instrument",
    relatedPhysicists: ["claus-jonsson", "akira-tonomura"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "matter-wave-interferometry",
    category: "concept",
    relatedPhysicists: ["louis-de-broglie", "akira-tonomura"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    ],
  },
  {
    slug: "dispersion-relation",
    category: "concept",
    relatedPhysicists: ["louis-de-broglie"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    ],
  },
  {
    slug: "wave-packet-spreading",
    category: "phenomenon",
    relatedPhysicists: ["louis-de-broglie"],
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    ],
  },
  {
    slug: "elementary-charge",
    category: "concept",
    relatedPhysicists: ["robert-millikan"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    ],
  },
  {
    slug: "electric-dipole",
    category: "concept",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    ],
  },
  {
    slug: "torsion-balance",
    category: "instrument",
    relatedPhysicists: ["charles-augustin-de-coulomb", "henry-cavendish"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    ],
  },
  {
    slug: "charge-density",
    category: "concept",
    relatedPhysicists: ["carl-friedrich-gauss", "simeon-denis-poisson"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "laplace-equation",
    category: "concept",
    relatedPhysicists: ["pierre-simon-laplace", "simeon-denis-poisson"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "electrical-conductor",
    category: "concept",
    relatedPhysicists: ["michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "capacitor",
    category: "instrument",
    relatedPhysicists: ["alessandro-volta", "michael-faraday"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "leyden-jar",
    category: "instrument",
    images: [{ src: "/images/dictionary/leyden-jar.avif" }],
    relatedPhysicists: ["pieter-van-musschenbroek", "benjamin-franklin"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "dielectric-breakdown",
    category: "phenomenon",
    relatedPhysicists: ["benjamin-franklin"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "lightning-rod",
    category: "instrument",
    relatedPhysicists: ["benjamin-franklin"],
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "galilean-transformation",
    category: "concept",
    relatedPhysicists: ["galileo-galilei", "isaac-newton"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "galilean-relativity" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    ],
  },
  {
    slug: "absolute-time",
    category: "concept",
    relatedPhysicists: ["isaac-newton", "ernst-mach", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "galilean-relativity" },
      { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
    ],
  },
  {
    slug: "rotating-mirror",
    category: "instrument",
    relatedPhysicists: ["leon-foucault", "albert-michelson", "hippolyte-fizeau"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    ],
  },
  {
    slug: "michelson-morley-experiment",
    category: "phenomenon",
    relatedPhysicists: ["albert-michelson", "edward-morley"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
    ],
  },
  {
    slug: "stellar-aberration",
    category: "phenomenon",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
    ],
  },
  {
    slug: "light-clock",
    category: "concept",
    relatedPhysicists: ["albert-einstein"],
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
      { branchSlug: "relativity", topicSlug: "time-dilation" },
    ],
  },
  {
    slug: "clausius-clapeyron-relation",
    category: "concept",
    visualization: "ClausiusClapeyronScene",
    relatedPhysicists: ["benoit-clapeyron", "rudolf-clausius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "coexistence-curve",
    category: "concept",
    visualization: "SealedVesselScene",
    relatedPhysicists: ["benoit-clapeyron", "rudolf-clausius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    ],
  },
  {
    slug: "phase-diagram",
    category: "concept",
    visualization: "PhaseDiagramScene",
    relatedPhysicists: ["thomas-andrews", "benoit-clapeyron"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "critical-exponent",
    category: "concept",
    visualization: "ExponentDialScene",
    relatedPhysicists: ["kenneth-wilson", "lev-landau"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "universality",
    category: "concept",
    visualization: "ThreeLatticesScene",
    relatedPhysicists: ["kenneth-wilson", "lars-onsager"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "renormalisation-group",
    category: "concept",
    visualization: "BlockSpinScene",
    relatedPhysicists: ["kenneth-wilson"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    ],
  },
  {
    slug: "order-parameter",
    category: "concept",
    visualization: "AlloyOrderScene",
    relatedPhysicists: ["lev-landau"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "mean-field-theory",
    category: "concept",
    relatedPhysicists: ["lev-landau", "johannes-van-der-waals"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
    visualization: "SelfConsistentFieldScene",
  },
  {
    slug: "ising-model",
    category: "concept",
    visualization: "Ising2dScene",
    relatedPhysicists: ["ernst-ising", "wilhelm-lenz", "lars-onsager"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    ],
  },
  {
    slug: "ferromagnet",
    category: "phenomenon",
    visualization: "MagnetCurvesScene",
    relatedPhysicists: ["ernst-ising", "wilhelm-lenz"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "spin",
    category: "concept",
    relatedPhysicists: ["ernst-ising", "wilhelm-lenz"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
    visualization: "SilverBeamScene",
  },
  {
    slug: "monte-carlo-method",
    category: "concept",
    visualization: "PiPointsScene",
    relatedPhysicists: ["lars-onsager"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  {
    slug: "refrigerator",
    category: "instrument",
    visualization: "VapourCompressionScene",
    relatedPhysicists: ["jacob-perkins", "albert-einstein", "leo-szilard"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    ],
  },
  {
    slug: "heat-pump",
    category: "instrument",
    visualization: "HeatPumpSeasonScene",
    relatedPhysicists: ["jacob-perkins", "sadi-carnot"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "coefficient-of-performance",
    category: "concept",
    visualization: "RatingAgainstLiftScene",
    relatedPhysicists: ["sadi-carnot"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "reverse-carnot-cycle",
    category: "concept",
    visualization: "CarnotBothWaysScene",
    relatedPhysicists: ["sadi-carnot"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
    ],
  },
  {
    slug: "vapour-compression-cycle",
    category: "concept",
    visualization: "VapourCompressionScene",
    relatedPhysicists: ["jacob-perkins", "thomas-midgley"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "cryogenics",
    category: "concept",
    visualization: "CryogenBoilOffScene",
    relatedPhysicists: ["heike-kamerlingh-onnes", "james-dewar"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "joule-thomson-effect",
    category: "phenomenon",
    visualization: "JouleThomsonInversionScene",
    relatedPhysicists: ["james-prescott-joule", "james-dewar"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    ],
  },
  {
    slug: "dewar-flask",
    category: "instrument",
    visualization: "FlaskLeakScene",
    relatedPhysicists: ["james-dewar", "heike-kamerlingh-onnes"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "laser-cooling",
    category: "concept",
    visualization: "MolassesCloudScene",
    relatedPhysicists: ["steven-chu", "claude-cohen-tannoudji", "william-phillips"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "third-law-of-thermodynamics",
    category: "concept",
    visualization: "EntropyAreaScene",
    relatedPhysicists: ["walther-nernst", "max-planck", "william-giauque"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "nernst-theorem",
    category: "concept",
    visualization: "NernstTangentScene",
    relatedPhysicists: ["walther-nernst", "max-planck"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
    ],
  },
  {
    slug: "residual-entropy",
    category: "concept",
    visualization: "LeftoverEntropyScene",
    relatedPhysicists: ["linus-pauling", "william-giauque"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  // ── Thermodynamics, added 2026-12-27 for the branch rewrite ──
  {
    slug: "thermal-expansion",
    category: "phenomenon",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    ],
  },
  {
    slug: "thermal-conduction",
    category: "phenomenon",
    relatedPhysicists: ["joseph-fourier"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
    ],
  },
  {
    slug: "convection",
    category: "phenomenon",
    relatedPhysicists: ["count-rumford"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
    ],
  },
  {
    slug: "thermal-radiation",
    category: "phenomenon",
    relatedPhysicists: ["gustav-kirchhoff"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "how-heat-travels" },
    ],
  },
  {
    slug: "supercooling",
    category: "phenomenon",
    relatedPhysicists: ["daniel-fahrenheit"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "thermodynamic-system",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
    ],
  },
  {
    slug: "equation-of-state",
    category: "concept",
    relatedPhysicists: ["benoit-clapeyron", "johannes-van-der-waals"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "irreversible-process",
    category: "concept",
    relatedPhysicists: ["rudolf-clausius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    ],
  },
  {
    slug: "carnots-theorem",
    category: "concept",
    relatedPhysicists: ["sadi-carnot", "rudolf-clausius"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "otto-cycle",
    category: "concept",
    relatedPhysicists: ["nikolaus-otto"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    ],
  },
  {
    slug: "diesel-cycle",
    category: "concept",
    relatedPhysicists: ["rudolf-diesel"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    ],
  },
  {
    slug: "rankine-cycle",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    ],
  },
  {
    slug: "gibbs-paradox",
    category: "concept",
    relatedPhysicists: ["josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "h-theorem",
    category: "concept",
    relatedPhysicists: ["ludwig-boltzmann", "josef-loschmidt", "ernst-zermelo"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    ],
  },
  {
    slug: "van-der-waals-equation",
    category: "concept",
    visualization: "VdwCorrectionsScene",
    relatedPhysicists: ["johannes-van-der-waals"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "mole",
    category: "unit",
    visualization: "MoleCubesScene",
    relatedPhysicists: ["amedeo-avogadro"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "chemical-potential",
    category: "concept",
    relatedPhysicists: ["josiah-willard-gibbs"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" },
    ],
    visualization: "MatterFlowScene",
  },
  {
    slug: "bose-einstein-distribution",
    category: "concept",
    relatedPhysicists: ["satyendra-nath-bose", "albert-einstein"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" },
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
    visualization: "PhotonsInAWaveScene",
  },
  {
    slug: "fermi-dirac-distribution",
    category: "concept",
    relatedPhysicists: ["paul-dirac"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" },
    ],
    visualization: "FermiStepScene",
  },
  {
    slug: "thermal-de-broglie-wavelength",
    category: "concept",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
    visualization: "WaveOverlapScene",
  },
  {
    slug: "vapour-pressure",
    category: "concept",
    relatedPhysicists: ["rudolf-clausius", "benoit-clapeyron"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    ],
    visualization: "VapourBalanceScene",
  },
  {
    slug: "correlation-length",
    category: "concept",
    relatedPhysicists: ["kenneth-wilson"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
    visualization: "CorrelationDecayScene",
  },
  {
    slug: "premelting",
    category: "phenomenon",
    relatedPhysicists: ["michael-faraday"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    ],
    visualization: "MoltenLayersScene",
  },
  {
    slug: "refrigerant",
    category: "concept",
    visualization: "BoilingPressuresScene",
    relatedPhysicists: ["thomas-midgley"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    ],
  },
  {
    slug: "dilution-refrigerator",
    category: "instrument",
    visualization: "DilutionLoopScene",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "bose-einstein-condensate",
    category: "phenomenon",
    visualization: "TrapLevelsScene",
    relatedPhysicists: ["satyendra-nath-bose", "albert-einstein", "eric-cornell", "carl-wieman", "wolfgang-ketterle"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "superfluidity",
    category: "phenomenon",
    visualization: "FilmFlowScene",
    relatedPhysicists: ["lev-landau"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "evaporative-cooling",
    category: "concept",
    visualization: "EvaporationCutsScene",
    relatedPhysicists: ["eric-cornell", "carl-wieman", "wolfgang-ketterle"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "dissipative-structure",
    category: "concept",
    visualization: "DishPatternScene",
    relatedPhysicists: ["ilya-prigogine"],
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "thermodynamics-meets-life" },
    ],
  },
];

export function getTerm(slug: string): GlossaryTerm | undefined {
  return GLOSSARY.find((t) => t.slug === slug);
}

export function getAllTerms(): readonly GlossaryTerm[] {
  return GLOSSARY;
}

export function getTermsByCategory(
  category: GlossaryCategory,
): readonly GlossaryTerm[] {
  return GLOSSARY.filter((t) => t.category === category);
}
