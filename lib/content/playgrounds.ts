/**
 * What each playground is, apart from the simulation itself: its branch, its
 * place in the index, what to read next. No React and no simulation code here,
 * so the server pages, the sitemap, the API and the iOS export can all read it
 * without loading the playgrounds.
 *
 * The simulations are registered in app/[locale]/play/_components/playground-meta.ts,
 * the text of the description pages is in lib/content/playground-pages/.
 * `pnpm playgrounds:export` copies both to the iOS app; run it after a change.
 */

export interface PlaygroundTopicRef {
  branch: string;
  topic: string;
}

export interface PlaygroundTermRef {
  slug: string;
  en: string;
  he: string;
}

export interface PlaygroundInfo {
  slug: string;
  /** Branch of physics: a taxonomy slug. */
  branch: string;
  /** True when the reader turns a camera around the scene. Flat benches carry no mark. */
  is3D: boolean;
  /** Place in the carousel at the top of the index, from 1. Left out: a small card. */
  featured?: number;
  /** The day it first went into the code, for the "Newest" order. */
  added: string;
  /** Picture under public/. The iOS app shows the same one (`PlaygroundPicture`). */
  image: string;
  /** Side of the picture a crop keeps, when it is not the middle. */
  focus?: "bottom" | "right";
  topics: readonly PlaygroundTopicRef[];
  terms: readonly PlaygroundTermRef[];
}

const topic = (branch: string, ...topics: string[]): PlaygroundTopicRef[] => topics.map((t) => ({ branch, topic: t }));
const term = (slug: string, en: string, he: string): PlaygroundTermRef => ({ slug, en, he });

/** In the index's own order. */
export const PLAYGROUND_LIST: readonly PlaygroundInfo[] = [
  {
    slug: "spacecraft",
    branch: "classical-mechanics",
    is3D: true,
    featured: 1,
    added: "2026-12-11",
    image: "/images/play/spacecraft.avif",
    topics: topic("classical-mechanics", "kepler", "energy-in-orbit", "universal-gravitation"),
    terms: [
      term("ellipse", "Ellipse", "אליפסה"),
      term("eccentricity", "Eccentricity", "אקסצנטריות"),
      term("semi-major-axis", "Semi-major axis", "ציר ראשי למחצה"),
      term("escape-velocity", "Escape velocity", "מהירות מילוט"),
    ],
  },
  {
    slug: "black-hole",
    branch: "relativity",
    is3D: true,
    featured: 2,
    added: "2026-12-15",
    image: "/images/play/black-hole.avif",
    focus: "right",
    topics: topic("relativity", "the-event-horizon", "the-schwarzschild-metric", "light-deflection-and-lensing", "gravitational-redshift"),
    terms: [
      term("event-horizon", "Event horizon", "אופק האירועים"),
      term("schwarzschild-radius", "Schwarzschild radius", "רדיוס שוורצשילד"),
      term("gravitational-lensing", "Gravitational lensing", "עידוש כבידתי"),
      term("gravitational-redshift", "Gravitational redshift", "הסחה כבידתית לאדום"),
    ],
  },
  {
    slug: "wormhole",
    branch: "relativity",
    is3D: true,
    featured: 3,
    added: "2026-12-27",
    image: "/images/play/wormhole.avif",
    topics: topic("relativity", "einsteins-field-equations", "the-schwarzschild-metric", "singularity-theorems", "penrose-diagrams"),
    terms: [
      term("einstein-field-equations", "Einstein field equations", "משוואות השדה של איינשטיין"),
      term("energy-conditions", "Energy conditions", "תנאי האנרגיה"),
      term("gravitational-lensing", "Gravitational lensing", "עידוש כבידתי"),
      term("singularity", "Singularity", "סינגולריות"),
    ],
  },
  {
    slug: "orbital-mechanics",
    branch: "classical-mechanics",
    is3D: false,
    added: "2026-04-30",
    image: "/images/play/orbital-mechanics.avif",
    focus: "bottom",
    topics: topic("classical-mechanics", "universal-gravitation", "kepler", "tides-and-three-body", "energy-in-orbit"),
    terms: [
      term("inverse-square-law", "Inverse-square law", "חוק הריבוע ההפוך"),
      term("chaos", "Chaos", "כאוס"),
      term("tidal-force", "Tidal force", "כוח גאות"),
      term("ellipse", "Ellipse", "אליפסה"),
    ],
  },
  {
    slug: "quantum-light-lab",
    branch: "quantum",
    is3D: false,
    added: "2026-12-19",
    image: "/images/play/quantum-light-lab.avif",
    topics: topic(
      "quantum",
      "black-body-radiation",
      "the-photoelectric-effect",
      "the-momentum-of-light",
      "the-bohr-atom",
      "the-franck-hertz-experiment",
    ),
    terms: [
      term("black-body", "Black body", "גוף שחור"),
      term("work-function", "Work function", "פונקציית עבודה"),
      term("stopping-voltage", "Stopping voltage", "מתח עצירה"),
      term("spectral-line", "Spectral line", "קו ספקטרלי"),
    ],
  },
  {
    slug: "matter-wave-lab",
    branch: "quantum",
    is3D: false,
    added: "2026-12-23",
    image: "/images/play/matter-wave-lab.avif",
    topics: topic(
      "quantum",
      "the-double-slit-one-at-a-time",
      "de-broglie-matter-waves",
      "electron-diffraction",
      "wave-packets-and-group-velocity",
    ),
    terms: [
      term("de-broglie-wavelength", "De Broglie wavelength", "אורך גל דה ברויי"),
      term("wave-particle-duality", "Wave–particle duality", "דואליות גל־חלקיק"),
      term("which-path-information", "Which-path information", "מידע על המסלול"),
      term("braggs-law", "Bragg's law", "חוק בראג"),
    ],
  },
  {
    slug: "motion-lab",
    branch: "classical-mechanics",
    is3D: false,
    added: "2026-12-24",
    image: "/images/play/motion-lab.avif",
    topics: topic(
      "classical-mechanics",
      "vectors-and-projectile-motion",
      "friction-and-drag",
      "newtons-three-laws",
      "motion-in-a-straight-line",
      "non-inertial-frames",
      "circular-motion",
    ),
    terms: [
      term("projectile-motion", "Projectile motion", "תנועת קליע"),
      term("terminal-velocity", "Terminal velocity", "מהירות סופית"),
      term("drag-coefficient", "Drag coefficient", "מקדם גרר"),
      term("coriolis-force", "Coriolis force", "כוח קוריוליס"),
    ],
  },
  {
    slug: "electric-field-lab",
    branch: "electromagnetism",
    is3D: false,
    added: "2026-12-25",
    image: "/images/play/electric-field-lab.avif",
    topics: topic(
      "electromagnetism",
      "the-electric-field",
      "coulombs-law",
      "electric-potential",
      "gauss-law",
      "method-of-images",
      "conductors-and-shielding",
    ),
    terms: [
      term("field-line", "Field line", "קו שדה"),
      term("equipotential", "Equipotential", "משטח שווה־פוטנציאל"),
      term("electric-dipole", "Electric dipole", "דיפול חשמלי"),
      term("gaussian-surface", "Gaussian surface", "משטח גאוס"),
    ],
  },
  {
    slug: "relativity-lab",
    branch: "relativity",
    is3D: false,
    added: "2026-12-25",
    image: "/images/play/relativity-lab.avif",
    topics: topic(
      "relativity",
      "relative-simultaneity",
      "einsteins-two-postulates",
      "michelson-morley",
      "galilean-relativity",
      "maxwell-and-the-speed-of-light",
    ),
    terms: [
      term("time-dilation", "Time dilation", "התארכות הזמן"),
      term("length-contraction", "Length contraction", "התכווצות האורך"),
      term("simultaneity-relative", "Relativity of simultaneity", "יחסיות הבו־זמניות"),
      term("light-clock", "Light clock", "שעון אור"),
    ],
  },
  {
    slug: "gas-lab",
    branch: "thermodynamics",
    is3D: false,
    added: "2026-12-27",
    image: "/images/play/gas-lab.avif",
    topics: topic(
      "thermodynamics",
      "isothermal-and-adiabatic-processes",
      "internal-energy-and-the-first-law",
      "work-and-pv-diagrams",
      "heat-engines-and-carnot",
      "refrigerators-and-heat-pumps",
      "entropy-and-the-clausius-inequality",
      "the-arrow-of-time",
      "the-maxwell-boltzmann-distribution",
      "pressure-from-molecular-collisions",
      "what-is-temperature",
      "free-energies-and-maxwells-demon",
    ),
    terms: [
      term("free-expansion", "Free expansion", "התפשטות חופשית"),
      term("carnot-cycle", "Carnot cycle", "מחזור קרנו"),
      term("maxwells-demon", "Maxwell's demon", "השד של מקסוול"),
      term("entropy-of-mixing", "Entropy of mixing", "אנטרופיית ערבוב"),
    ],
  },
  {
    slug: "phase-lab",
    branch: "thermodynamics",
    is3D: false,
    added: "2026-12-30",
    image: "/images/play/phase-lab.avif",
    topics: topic(
      "thermodynamics",
      "the-ising-model",
      "the-clausius-clapeyron-relation",
      "phase-changes-and-latent-heat",
      "critical-phenomena-and-universality",
      "heat-capacity-and-calorimetry",
      "the-partition-function",
    ),
    terms: [
      term("phase-diagram", "Phase diagram", "דיאגרמת פאזות"),
      term("triple-point", "Triple point", "הנקודה המשולשת"),
      term("latent-heat", "Latent heat", "חום כמוס"),
      term("ising-model", "Ising model", "מודל איזינג"),
    ],
  },
];

export function getPlaygroundInfo(slug: string): PlaygroundInfo | undefined {
  return PLAYGROUND_LIST.find((p) => p.slug === slug);
}

/** The large cards at the top of the index, in order. */
export const FEATURED_PLAYGROUNDS: readonly PlaygroundInfo[] = PLAYGROUND_LIST.filter((p) => p.featured !== undefined).sort(
  (a, b) => a.featured! - b.featured!,
);

/** An average says little below this many ratings, so none is shown. The iOS app uses the same number. */
export const MIN_RATINGS = 5;

/** From this many playgrounds the index offers a branch filter. The iOS app uses the same number. */
export const FILTER_THRESHOLD = 12;

export const PLAYGROUND_SORTS = ["featured", "rating", "newest", "name", "threeD", "branch"] as const;
export type PlaygroundSort = (typeof PLAYGROUND_SORTS)[number];

export function isPlaygroundSort(value: unknown): value is PlaygroundSort {
  return (PLAYGROUND_SORTS as readonly unknown[]).includes(value);
}

export interface SortableCard {
  slug: string;
  title: string;
  branch: string;
  is3D: boolean;
  added: string;
  featured?: number;
  /** Null until there are `MIN_RATINGS`. */
  rating: number | null;
}

/**
 * The small cards under the carousel. In the featured order they are the ones
 * the carousel does not show; any other order lists every playground, or the
 * list would leave out the very ones that come first. Ties keep the index's order.
 */
export function sortPlaygrounds<T extends SortableCard>(cards: readonly T[], sort: PlaygroundSort, locale: string): T[] {
  const all = [...cards];
  switch (sort) {
    case "featured":
      return all.filter((c) => c.featured === undefined);
    case "rating":
      return all.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    case "newest":
      return all.sort((a, b) => b.added.localeCompare(a.added));
    case "name":
      return all.sort((a, b) => a.title.localeCompare(b.title, locale));
    case "threeD":
      return all.sort((a, b) => Number(b.is3D) - Number(a.is3D));
    case "branch": {
      const order = [...new Set(all.map((c) => c.branch))];
      return all.sort((a, b) => order.indexOf(a.branch) - order.indexOf(b.branch));
    }
  }
}
