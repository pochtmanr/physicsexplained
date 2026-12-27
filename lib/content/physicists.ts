import type { Physicist } from "./types";
import { storageUrl } from "../storage-url";

/**
 * Structural metadata for every physicist referenced across the site.
 *
 * Localised prose (`name`, `shortName`, `oneLiner`, `bio`, `contributions`,
 * `majorWorks`) lives in Supabase (`content_entries` where `kind='physicist'`).
 * Fetch it via `getContentEntry("physicist", slug, locale)` from
 * `@/lib/content/fetch`.
 */
export const PHYSICISTS: readonly Physicist[] = [
  {
    slug: "galileo-galilei",
    born: "1564",
    died: "1642",
    nationality: "Italian",
    image: storageUrl("physicists/galileo-galilei.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      { branchSlug: "relativity", topicSlug: "inertial-vs-gravitational-mass" },
    ],
  },
  {
    slug: "isaac-newton",
    born: "1642",
    died: "1727",
    nationality: "English",
    image: storageUrl("physicists/isaac-newton.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
      { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
      { branchSlug: "relativity", topicSlug: "inertial-vs-gravitational-mass" },
    ],
  },
  {
    slug: "christiaan-huygens",
    born: "1629",
    died: "1695",
    nationality: "Dutch",
    image: storageUrl("physicists/christiaan-huygens.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      { branchSlug: "electromagnetism", topicSlug: "interference" },
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
    ],
  },
  {
    slug: "leon-foucault",
    born: "1819",
    died: "1868",
    nationality: "French",
    image: storageUrl("physicists/leon-foucault.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
      { branchSlug: "electromagnetism", topicSlug: "eddy-currents" },
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    ],
  },
  {
    slug: "gaspard-gustave-de-coriolis",
    born: "1792",
    died: "1843",
    nationality: "French",
    image: storageUrl("physicists/gaspard-gustave-de-coriolis.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    ],
  },
  {
    slug: "johannes-kepler",
    born: "1571",
    died: "1630",
    nationality: "German",
    image: storageUrl("physicists/johannes-kepler.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "tycho-brahe",
    born: "1546",
    died: "1601",
    nationality: "Danish",
    image: storageUrl("physicists/tycho-brahe.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "claudius-ptolemy",
    born: "c. 100",
    died: "c. 170",
    nationality: "Greco-Roman",
    image: storageUrl("physicists/claudius-ptolemy.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "nicolaus-copernicus",
    born: "1473",
    died: "1543",
    nationality: "Polish",
    image: storageUrl("physicists/nicolaus-copernicus.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "urbain-le-verrier",
    born: "1811",
    died: "1877",
    nationality: "French",
    image: storageUrl("physicists/urbain-le-verrier.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "kepler" },
    ],
  },
  {
    slug: "pierre-bouguer",
    born: "1698",
    died: "1758",
    nationality: "French",
    image: storageUrl("physicists/pierre-bouguer.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-simple-pendulum" },
    ],
  },
  {
    slug: "adrien-marie-legendre",
    born: "1752",
    died: "1833",
    nationality: "French",
    image: storageUrl("physicists/adrien-marie-legendre.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    ],
  },
  {
    slug: "nikola-tesla",
    born: "1856",
    died: "1943",
    nationality: "Serbian-American",
    image: storageUrl("physicists/nikola-tesla.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
      { branchSlug: "electromagnetism", topicSlug: "transformers" },
      { branchSlug: "electromagnetism", topicSlug: "ac-circuits-and-phasors" },
      { branchSlug: "electromagnetism", topicSlug: "rlc-circuits-and-resonance" },
    ],
  },
  {
    slug: "jules-lissajous",
    born: "1822",
    died: "1880",
    nationality: "French",
    image: storageUrl("physicists/jules-lissajous.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    ],
  },
  {
    slug: "henry-cavendish",
    born: "1731",
    died: "1810",
    nationality: "British",
    image: storageUrl("physicists/henry-cavendish.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "universal-gravitation" },
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "joseph-louis-lagrange",
    born: "1736",
    died: "1813",
    nationality: "Italian-French",
    image: storageUrl("physicists/joseph-louis-lagrange.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "tides-and-three-body" },
      { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
    ],
  },
  {
    slug: "henri-poincare",
    born: "1854",
    died: "1912",
    nationality: "French",
    image: storageUrl("physicists/henri-poincare.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "tides-and-three-body" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
    ],
  },
  {
    slug: "nicole-oresme",
    born: "c. 1320",
    died: "1382",
    nationality: "French",
    image: storageUrl("physicists/nicole-oresme.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "motion-in-a-straight-line" },
    ],
  },
  {
    slug: "robert-hooke",
    born: "1635",
    died: "1703",
    nationality: "English",
    image: storageUrl("physicists/robert-hooke.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "newtons-three-laws" },
      { branchSlug: "classical-mechanics", topicSlug: "oscillators-everywhere" },
    ],
  },
  {
    slug: "evangelista-torricelli",
    born: "1608",
    died: "1647",
    nationality: "Italian",
    image: storageUrl("physicists/evangelista-torricelli.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "vectors-and-projectile-motion" },
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "guillaume-amontons",
    born: "1663",
    died: "1705",
    nationality: "French",
    image: storageUrl("physicists/guillaume-amontons.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "george-gabriel-stokes",
    born: "1819",
    died: "1903",
    nationality: "Irish",
    image: storageUrl("physicists/george-gabriel-stokes.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "friction-and-drag" },
    ],
  },
  {
    slug: "gottfried-wilhelm-leibniz",
    born: "1646",
    died: "1716",
    nationality: "German",
    image: storageUrl("physicists/gottfried-wilhelm-leibniz.webp"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    ],
  },
  {
    slug: "emilie-du-chatelet",
    born: "1706",
    died: "1749",
    nationality: "French",
    image: storageUrl("physicists/emilie-du-chatelet.webp"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    ],
  },
  {
    slug: "james-prescott-joule",
    born: "1818",
    died: "1889",
    nationality: "English",
    image: storageUrl("physicists/james-prescott-joule.webp"),
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
      { branchSlug: "electromagnetism", topicSlug: "rlc-circuits-and-resonance" },
    ],
  },
  {
    slug: "thomas-young",
    born: "1773",
    died: "1829",
    nationality: "English",
    image: storageUrl("physicists/thomas-young.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      { branchSlug: "electromagnetism", topicSlug: "interference" },
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "james-watt",
    born: "1736",
    died: "1819",
    nationality: "Scottish",
    image: storageUrl("physicists/james-watt.webp"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
    ],
  },
  {
    slug: "rene-descartes",
    born: "1596",
    died: "1650",
    nationality: "French",
    image: storageUrl("physicists/rene-descartes.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "john-wallis",
    born: "1616",
    died: "1703",
    nationality: "English",
    image: storageUrl("physicists/john-wallis.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "leonhard-euler",
    born: "1707",
    died: "1783",
    nationality: "Swiss",
    image: storageUrl("physicists/leonhard-euler.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
      { branchSlug: "classical-mechanics", topicSlug: "the-lagrangian" },
      { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
    ],
  },
  {
    slug: "emmy-noether",
    born: "1882",
    died: "1935",
    nationality: "German",
    image: storageUrl("physicists/emmy-noether.webp"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "david-hilbert",
    born: "1862",
    died: "1943",
    nationality: "German",
    image: storageUrl("physicists/david-hilbert.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
    ],
  },
  {
    slug: "felix-klein",
    born: "1849",
    died: "1925",
    nationality: "German",
    image: storageUrl("physicists/felix-klein.webp"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
      { branchSlug: "relativity", topicSlug: "manifolds-and-tangent-spaces" },
    ],
  },
  {
    slug: "albert-einstein",
    born: "1879",
    died: "1955",
    nationality: "German-Swiss-American",
    image: storageUrl("physicists/albert-einstein.webp"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "noethers-theorem" },
      { branchSlug: "electromagnetism", topicSlug: "charge-invariance" },
      { branchSlug: "electromagnetism", topicSlug: "e-and-b-under-lorentz" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "magnetism-as-relativistic-electrostatics" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
      { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
      { branchSlug: "relativity", topicSlug: "time-dilation" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
      { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
      { branchSlug: "relativity", topicSlug: "mass-energy-equivalence" },
      { branchSlug: "relativity", topicSlug: "relativistic-collisions" },
      { branchSlug: "relativity", topicSlug: "the-barn-pole-paradox" },
      { branchSlug: "relativity", topicSlug: "einsteins-elevator" },
      { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
      { branchSlug: "relativity", topicSlug: "gravity-as-geometry" },
      { branchSlug: "relativity", topicSlug: "inertial-vs-gravitational-mass" },
      { branchSlug: "relativity", topicSlug: "the-riemann-tensor" },
      { branchSlug: "relativity", topicSlug: "ricci-and-the-einstein-tensor" },
      { branchSlug: "relativity", topicSlug: "the-stress-energy-tensor" },
      { branchSlug: "relativity", topicSlug: "einsteins-field-equations" },
      { branchSlug: "relativity", topicSlug: "the-newtonian-limit" },
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
    ],
  },
  {
    slug: "archimedes",
    born: "c. 287 BCE",
    died: "c. 212 BCE",
    nationality: "Greek (Syracusan)",
    image: storageUrl("physicists/archimedes.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "torque-and-rotational-dynamics" },
    ],
  },
  {
    slug: "jacob-steiner",
    born: "1796",
    died: "1863",
    nationality: "Swiss",
    image: storageUrl("physicists/jacob-steiner.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "moment-of-inertia" },
    ],
  },
  {
    slug: "elmer-sperry",
    born: "1860",
    died: "1930",
    nationality: "American",
    image: storageUrl("physicists/elmer-sperry.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
    ],
  },
  {
    slug: "hipparchus",
    born: "c. 190 BCE",
    died: "c. 120 BCE",
    nationality: "Greek",
    image: storageUrl("physicists/hipparchus.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "seth-carlo-chandler",
    born: "1846",
    died: "1913",
    nationality: "American",
    image: storageUrl("physicists/seth-carlo-chandler.avif"),
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "jean-d-alembert",
    born: "1717",
    died: "1783",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
      { branchSlug: "classical-mechanics", topicSlug: "non-inertial-frames" },
    ],
  },
  {
    slug: "brook-taylor",
    born: "1685",
    died: "1731",
    nationality: "English",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "beyond-small-angles" },
    ],
  },
  {
    slug: "daniel-bernoulli",
    born: "1700",
    died: "1782",
    nationality: "Swiss",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wave-equation" },
      { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
    ],
  },
  {
    slug: "william-rowan-hamilton",
    born: "1805",
    died: "1865",
    nationality: "Irish",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
    ],
  },
  {
    slug: "john-william-strutt-rayleigh",
    born: "1842",
    died: "1919",
    nationality: "English",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "dispersion-and-group-velocity" },
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "pythagoras",
    born: "c. 570 BCE",
    died: "c. 495 BCE",
    nationality: "Greek (Ionian)",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "joseph-fourier",
    born: "1768",
    died: "1830",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "ernst-chladni",
    born: "1756",
    died: "1827",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "hermann-von-helmholtz",
    born: "1821",
    died: "1894",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      { branchSlug: "classical-mechanics", topicSlug: "energy-and-work" },
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "classical-mechanics", topicSlug: "standing-waves-and-modes" },
    ],
  },
  {
    slug: "christian-doppler",
    born: "1803",
    died: "1853",
    nationality: "Austrian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
      { branchSlug: "relativity", topicSlug: "relativistic-doppler" },
    ],
  },
  {
    slug: "christophe-buys-ballot",
    born: "1817",
    died: "1890",
    nationality: "Dutch",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    ],
  },
  {
    slug: "ernst-mach",
    born: "1838",
    died: "1916",
    nationality: "Austrian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
      { branchSlug: "relativity", topicSlug: "galilean-relativity" },
    ],
  },
  {
    slug: "vesto-slipher",
    born: "1875",
    died: "1969",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "doppler-and-shock-waves" },
    ],
  },
  {
    slug: "simeon-denis-poisson",
    born: "1781",
    died: "1840",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "angular-momentum" },
      { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
      { branchSlug: "electromagnetism", topicSlug: "the-vector-potential" },
    ],
  },
  {
    slug: "konstantin-tsiolkovsky",
    born: "1857",
    died: "1935",
    nationality: "Russian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "momentum-and-collisions" },
    ],
  },
  {
    slug: "johann-bohnenberger",
    born: "1765",
    died: "1831",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
    ],
  },
  {
    slug: "pierre-simon-laplace",
    born: "1749",
    died: "1827",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "gyroscopes-and-precession" },
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
      { branchSlug: "electromagnetism", topicSlug: "method-of-images" },
    ],
  },
  {
    slug: "milutin-milankovic",
    born: "1879",
    died: "1958",
    nationality: "Serbian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-wobbling-earth" },
    ],
  },
  {
    slug: "blaise-pascal",
    born: "1623",
    died: "1662",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "simon-stevin",
    born: "1548",
    died: "1620",
    nationality: "Flemish",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "pressure-and-buoyancy" },
    ],
  },
  {
    slug: "giovanni-venturi",
    born: "1746",
    died: "1822",
    nationality: "Italian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "bernoullis-principle" },
    ],
  },
  {
    slug: "jean-poiseuille",
    born: "1797",
    died: "1869",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
    ],
  },
  {
    slug: "osborne-reynolds",
    born: "1842",
    died: "1912",
    nationality: "Irish",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "edward-mills-purcell",
    born: "1912",
    died: "1997",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
      { branchSlug: "electromagnetism", topicSlug: "magnetism-as-relativistic-electrostatics" },
    ],
  },
  {
    slug: "claude-louis-navier",
    born: "1785",
    died: "1836",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
      { branchSlug: "classical-mechanics", topicSlug: "viscosity-and-reynolds-number" },
    ],
  },
  {
    slug: "lewis-fry-richardson",
    born: "1881",
    died: "1953",
    nationality: "English",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
    ],
  },
  {
    slug: "andrey-kolmogorov",
    born: "1903",
    died: "1987",
    nationality: "Russian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "turbulence" },
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "pierre-louis-maupertuis",
    born: "1698",
    died: "1759",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
    ],
  },
  {
    slug: "pierre-de-fermat",
    born: "1607",
    died: "1665",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-principle-of-least-action" },
      { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
    ],
  },
  {
    slug: "joseph-liouville",
    born: "1809",
    died: "1882",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "the-hamiltonian" },
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "vladimir-arnold",
    born: "1937",
    died: "2010",
    nationality: "Russian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "jurgen-moser",
    born: "1928",
    died: "1999",
    nationality: "German-American",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "aleksandr-lyapunov",
    born: "1857",
    died: "1918",
    nationality: "Russian",
    relatedTopics: [
      { branchSlug: "classical-mechanics", topicSlug: "phase-space" },
    ],
  },
  {
    slug: "charles-augustin-de-coulomb",
    born: "1736",
    died: "1806",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
    ],
  },
  {
    slug: "benjamin-franklin",
    born: "1706",
    died: "1790",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
    ],
  },
  {
    slug: "alessandro-volta",
    born: "1745",
    died: "1827",
    nationality: "Italian",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "pieter-van-musschenbroek",
    born: "1692",
    died: "1761",
    nationality: "Dutch",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "capacitance-and-field-energy" },
    ],
  },
  {
    slug: "joseph-priestley",
    born: "1733",
    died: "1804",
    nationality: "British",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "coulombs-law" },
    ],
  },
  {
    slug: "carl-friedrich-gauss",
    born: "1777",
    died: "1855",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauss-law" },
    ],
  },
  {
    slug: "michael-faraday",
    born: "1791",
    died: "1867",
    nationality: "English",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electric-field" },
      { branchSlug: "electromagnetism", topicSlug: "conductors-and-shielding" },
      { branchSlug: "electromagnetism", topicSlug: "the-vector-potential" },
      { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
      { branchSlug: "electromagnetism", topicSlug: "lenz-law-and-motional-emf" },
      { branchSlug: "electromagnetism", topicSlug: "self-and-mutual-inductance" },
      { branchSlug: "electromagnetism", topicSlug: "energy-in-magnetic-fields" },
      { branchSlug: "electromagnetism", topicSlug: "eddy-currents" },
    ],
  },
  {
    slug: "pierre-curie",
    born: "1859",
    died: "1906",
    nationality: "French",
    image: storageUrl("physicists/pierre-curie.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "piezo-and-ferroelectricity" },
      { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
    ],
  },
  {
    slug: "hans-christian-orsted",
    born: "1777",
    died: "1851",
    nationality: "Danish",
    image: storageUrl("physicists/hans-christian-orsted.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
      { branchSlug: "electromagnetism", topicSlug: "biot-savart-law" },
    ],
  },
  {
    slug: "andre-marie-ampere",
    born: "1775",
    died: "1836",
    nationality: "French",
    image: storageUrl("physicists/andre-marie-ampere.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "amperes-law" },
      { branchSlug: "electromagnetism", topicSlug: "biot-savart-law" },
    ],
  },
  {
    slug: "jean-baptiste-biot",
    born: "1774",
    died: "1862",
    nationality: "French",
    image: storageUrl("physicists/jean-baptiste-biot.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "biot-savart-law" },
    ],
  },
  {
    slug: "felix-savart",
    born: "1791",
    died: "1841",
    nationality: "French",
    image: storageUrl("physicists/felix-savart.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "biot-savart-law" },
    ],
  },
  {
    slug: "hendrik-antoon-lorentz",
    born: "1853",
    died: "1928",
    nationality: "Dutch",
    image: storageUrl("physicists/hendrik-antoon-lorentz.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-lorentz-force" },
      { branchSlug: "electromagnetism", topicSlug: "radiation-reaction" },
      { branchSlug: "electromagnetism", topicSlug: "e-and-b-under-lorentz" },
      { branchSlug: "electromagnetism", topicSlug: "magnetism-as-relativistic-electrostatics" },
      { branchSlug: "relativity", topicSlug: "the-lorentz-transformation" },
    ],
  },
  {
    slug: "pierre-weiss",
    born: "1865",
    died: "1940",
    nationality: "French",
    image: storageUrl("physicists/pierre-weiss.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "ferromagnetism-and-hysteresis" },
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
    ],
  },
  {
    slug: "walther-meissner",
    born: "1882",
    died: "1974",
    nationality: "German",
    image: storageUrl("physicists/walther-meissner.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "superconductivity-and-meissner" },
    ],
  },
  {
    slug: "heike-kamerlingh-onnes",
    born: "1853",
    died: "1926",
    nationality: "Dutch",
    image: storageUrl("physicists/heike-kamerlingh-onnes.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "superconductivity-and-meissner" },
    ],
  },
  {
    slug: "joseph-henry",
    born: "1797",
    died: "1878",
    nationality: "American",
    image: storageUrl("physicists/joseph-henry.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "faradays-law" },
      { branchSlug: "electromagnetism", topicSlug: "self-and-mutual-inductance" },
    ],
  },
  {
    slug: "heinrich-lenz",
    born: "1804",
    died: "1865",
    nationality: "Russian",
    image: storageUrl("physicists/heinrich-lenz.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "lenz-law-and-motional-emf" },
    ],
  },
  {
    slug: "gustav-kirchhoff",
    born: "1824",
    died: "1887",
    nationality: "German",
    image: storageUrl("physicists/gustav-kirchhoff.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
      { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
      { branchSlug: "electromagnetism", topicSlug: "rlc-circuits-and-resonance" },
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "georg-ohm",
    born: "1789",
    died: "1854",
    nationality: "German",
    image: storageUrl("physicists/georg-ohm.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "dc-circuits-and-kirchhoff" },
      { branchSlug: "electromagnetism", topicSlug: "rc-circuits" },
    ],
  },
  {
    slug: "oliver-heaviside",
    born: "1850",
    died: "1925",
    nationality: "British",
    image: storageUrl("physicists/oliver-heaviside.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "transmission-lines" },
      { branchSlug: "electromagnetism", topicSlug: "the-four-equations" },
    ],
  },
  {
    slug: "james-clerk-maxwell",
    born: "1831",
    died: "1879",
    nationality: "Scottish",
    image: storageUrl("physicists/james-clerk-maxwell.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "displacement-current" },
      { branchSlug: "electromagnetism", topicSlug: "the-four-equations" },
      { branchSlug: "electromagnetism", topicSlug: "gauge-freedom-and-potentials" },
      { branchSlug: "electromagnetism", topicSlug: "maxwell-stress-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "larmor-formula" },
      { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    ],
  },
  {
    slug: "john-henry-poynting",
    born: "1852",
    died: "1914",
    nationality: "British",
    image: storageUrl("physicists/john-henry-poynting.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-poynting-vector" },
    ],
  },
  {
    slug: "willebrord-snell",
    born: "1580",
    died: "1626",
    nationality: "Dutch",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "fresnel-equations" },
      { branchSlug: "electromagnetism", topicSlug: "total-internal-reflection" },
      { branchSlug: "electromagnetism", topicSlug: "geometric-optics" },
      { branchSlug: "electromagnetism", topicSlug: "waveguides-and-fibers" },
    ],
  },
  {
    slug: "augustin-fresnel",
    born: "1788",
    died: "1827",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "fresnel-equations" },
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
      { branchSlug: "electromagnetism", topicSlug: "interference" },
    ],
  },
  {
    slug: "david-brewster",
    born: "1781",
    died: "1868",
    nationality: "Scottish",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "polarization-phenomena" },
      { branchSlug: "electromagnetism", topicSlug: "fresnel-equations" },
    ],
  },
  {
    slug: "joseph-fraunhofer",
    born: "1787",
    died: "1826",
    nationality: "Bavarian",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "diffraction-and-the-double-slit" },
      { branchSlug: "electromagnetism", topicSlug: "interference" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
    ],
  },
  {
    slug: "hippolyte-fizeau",
    born: "1819",
    died: "1896",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "deriving-the-em-wave-equation" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
      { branchSlug: "electromagnetism", topicSlug: "optical-dispersion" },
      { branchSlug: "relativity", topicSlug: "velocity-addition" },
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
    ],
  },
  {
    slug: "joseph-larmor",
    born: "1857",
    died: "1942",
    nationality: "Irish",
    image: storageUrl("physicists/joseph-larmor.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "larmor-formula" },
      { branchSlug: "electromagnetism", topicSlug: "electric-dipole-radiation" },
      { branchSlug: "electromagnetism", topicSlug: "synchrotron-radiation" },
    ],
  },
  {
    slug: "heinrich-hertz",
    born: "1857",
    died: "1894",
    nationality: "German",
    image: storageUrl("physicists/heinrich-hertz.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "antennas-and-radio" },
      { branchSlug: "electromagnetism", topicSlug: "deriving-the-em-wave-equation" },
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-spectrum" },
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    ],
  },
  {
    slug: "paul-dirac",
    born: "1902",
    died: "1984",
    nationality: "British",
    image: storageUrl("physicists/paul-dirac.avif"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "radiation-reaction" },
      { branchSlug: "electromagnetism", topicSlug: "magnetic-monopoles-and-duality" },
      { branchSlug: "relativity", topicSlug: "threshold-energy-and-pair-production" },
    ],
  },
  {
    slug: "hermann-minkowski",
    born: "1864",
    died: "1909",
    nationality: "German",
    image: storageUrl("physicists/hermann-minkowski.webp"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "the-electromagnetic-field-tensor" },
      { branchSlug: "electromagnetism", topicSlug: "e-and-b-under-lorentz" },
      { branchSlug: "electromagnetism", topicSlug: "four-potential-and-em-lagrangian" },
      { branchSlug: "electromagnetism", topicSlug: "magnetic-monopoles-and-duality" },
      { branchSlug: "relativity", topicSlug: "relative-simultaneity" },
      { branchSlug: "relativity", topicSlug: "spacetime-diagrams" },
      { branchSlug: "relativity", topicSlug: "the-invariant-interval" },
      { branchSlug: "relativity", topicSlug: "light-cones-and-causality" },
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
    ],
  },
  {
    slug: "hermann-weyl",
    born: "1885",
    died: "1955",
    nationality: "German",
    image: storageUrl("physicists/hermann-weyl.webp"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
      { branchSlug: "relativity", topicSlug: "the-metric-tensor" },
      { branchSlug: "relativity", topicSlug: "tensors-on-curved-space" },
    ],
  },
  {
    slug: "yakir-aharonov",
    born: "1932",
    died: "—",
    nationality: "Israeli",
    image: storageUrl("physicists/yakir-aharonov.webp"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    ],
  },
  {
    slug: "david-bohm",
    born: "1917",
    died: "1992",
    nationality: "American-British",
    image: storageUrl("physicists/david-bohm.webp"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "aharonov-bohm-effect" },
    ],
  },
  {
    slug: "richard-feynman",
    born: "1918",
    died: "1988",
    nationality: "American",
    image: storageUrl("physicists/richard-feynman.webp"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "classical-limit-of-qed" },
      { branchSlug: "relativity", topicSlug: "four-vectors-and-proper-time" },
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "chen-ning-yang",
    born: "1922",
    died: "—",
    nationality: "Chinese-American",
    image: storageUrl("physicists/chen-ning-yang.webp"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "robert-mills",
    born: "1927",
    died: "1999",
    nationality: "American",
    image: storageUrl("physicists/robert-mills.webp"),
    relatedTopics: [
      { branchSlug: "electromagnetism", topicSlug: "gauge-theory-origins" },
    ],
  },
  {
    slug: "edward-morley",
    born: "1838",
    died: "1923",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
    ],
  },
  {
    slug: "george-francis-fitzgerald",
    born: "1851",
    died: "1901",
    nationality: "Irish",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
      { branchSlug: "relativity", topicSlug: "length-contraction" },
    ],
  },
  {
    slug: "albert-michelson",
    born: "1852",
    died: "1931",
    nationality: "American (German-born)",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "michelson-morley" },
      { branchSlug: "relativity", topicSlug: "einsteins-two-postulates" },
      { branchSlug: "relativity", topicSlug: "maxwell-and-the-speed-of-light" },
    ],
  },
  {
    slug: "arthur-compton",
    born: "1892",
    died: "1962",
    nationality: "American",
    image: storageUrl("physicists/arthur-compton.avif"),
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "compton-scattering" },
      { branchSlug: "relativity", topicSlug: "four-momentum" },
      { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    ],
  },
  {
    slug: "roland-eotvos",
    born: "1848",
    died: "1919",
    nationality: "Hungarian",
    image: storageUrl("physicists/roland-eotvos.avif"),
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "inertial-vs-gravitational-mass" },
      { branchSlug: "relativity", topicSlug: "einsteins-elevator" },
    ],
  },
  {
    slug: "pound-rebka",
    born: "—",
    died: "—",
    nationality: "American",
    image: storageUrl("physicists/pound-rebka.avif"),
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "gravitational-redshift" },
      { branchSlug: "relativity", topicSlug: "einsteins-elevator" },
    ],
  },
  {
    slug: "bernhard-riemann",
    born: "1826",
    died: "1866",
    nationality: "German",
    image: storageUrl("physicists/bernhard-riemann.avif"),
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "manifolds-and-tangent-spaces" },
      { branchSlug: "relativity", topicSlug: "the-metric-tensor" },
      { branchSlug: "relativity", topicSlug: "the-riemann-tensor" },
    ],
  },
  {
    slug: "tullio-levi-civita",
    born: "1873",
    died: "1941",
    nationality: "Italian",
    image: storageUrl("physicists/tullio-levi-civita.avif"),
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "tensors-on-curved-space" },
      { branchSlug: "relativity", topicSlug: "christoffels-and-parallel-transport" },
      { branchSlug: "relativity", topicSlug: "geodesics" },
    ],
  },
  // ─── §09–§13 relativity sprint (2026-06-06)
  {
    slug: "karl-schwarzschild",
    born: "1873",
    died: "1916",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
    ],
  },
  {
    slug: "arthur-eddington",
    born: "1882-12-28",
    died: "1944-11-22",
    nationality: "British",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "the-classical-tests-summary" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
    ],
  },
  {
    slug: "irwin-shapiro",
    born: "1929",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "shapiro-delay" },
      { branchSlug: "relativity", topicSlug: "light-deflection-and-lensing" },
      { branchSlug: "relativity", topicSlug: "the-classical-tests-summary" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
    ],
  },
  {
    slug: "roy-kerr",
    born: "1934",
    died: "—",
    nationality: "New Zealander",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
      { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
      { branchSlug: "relativity", topicSlug: "the-schwarzschild-metric" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "john-archibald-wheeler",
    born: "1911",
    died: "2008",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "jacob-bekenstein",
    born: "1947",
    died: "2015",
    nationality: "Mexican-Israeli-American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
    ],
  },
  {
    slug: "stephen-hawking",
    born: "1942",
    died: "2018",
    nationality: "British",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "joseph-taylor",
    born: "1941",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
    ],
  },
  {
    slug: "russell-hulse",
    born: "1950",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "mercurys-perihelion" },
    ],
  },
  {
    slug: "rainer-weiss",
    born: "1932",
    died: "2025",
    nationality: "German-American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "polarization-modes" },
    ],
  },
  {
    slug: "kip-thorne",
    born: "1940",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "ligo-and-multi-messenger" },
      { branchSlug: "relativity", topicSlug: "binary-inspiral-and-the-chirp" },
      { branchSlug: "relativity", topicSlug: "linearized-gravity" },
      { branchSlug: "relativity", topicSlug: "no-hair-theorem" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "alexander-friedmann",
    born: "1888",
    died: "1925",
    nationality: "Russian",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "georges-lemaitre",
    born: "1894",
    died: "1966",
    nationality: "Belgian",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "edwin-hubble",
    born: "1889",
    died: "1953",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "henrietta-leavitt",
    born: "1868",
    died: "1921",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "arno-penzias",
    born: "1933",
    died: "2024",
    nationality: "German-American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
      { branchSlug: "relativity", topicSlug: "hubble-and-cosmological-redshift" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
    ],
  },
  {
    slug: "vera-rubin",
    born: "1928",
    died: "2016",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
      { branchSlug: "relativity", topicSlug: "the-flrw-metric" },
      { branchSlug: "relativity", topicSlug: "friedmann-equations" },
    ],
  },
  {
    slug: "fritz-zwicky",
    born: "1898",
    died: "1974",
    nationality: "Swiss",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "dark-matter-and-dark-energy" },
      { branchSlug: "relativity", topicSlug: "the-cmb-and-nucleosynthesis" },
    ],
  },
  {
    slug: "roger-penrose",
    born: "1931",
    died: "—",
    nationality: "British",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "singularity-theorems" },
      { branchSlug: "relativity", topicSlug: "penrose-diagrams" },
      { branchSlug: "relativity", topicSlug: "kerr-and-the-ergosphere" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
    ],
  },
  {
    slug: "leonard-susskind",
    born: "1940",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
      { branchSlug: "relativity", topicSlug: "the-event-horizon" },
    ],
  },
  {
    slug: "don-page",
    born: "1948",
    died: "—",
    nationality: "Canadian-American",
    relatedTopics: [
      { branchSlug: "relativity", topicSlug: "the-information-paradox" },
      { branchSlug: "relativity", topicSlug: "hawking-radiation" },
      { branchSlug: "relativity", topicSlug: "black-hole-thermodynamics" },
    ],
  },

  // ─── Module 1 temperature-and-heat (thermo sprint 2026-06-20) ───
  {
    slug: "daniel-fahrenheit",
    born: "1686",
    died: "1736",
    nationality: "Dutch-German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    ],
  },
  {
    slug: "anders-celsius",
    born: "1701",
    died: "1744",
    nationality: "Swedish",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
    ],
  },
  {
    slug: "lord-kelvin",
    born: "1824",
    died: "1907",
    nationality: "British",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "what-is-temperature" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "count-rumford",
    born: "1753",
    died: "1814",
    nationality: "American-British",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    ],
  },
  {
    slug: "humphry-davy",
    born: "1778",
    died: "1829",
    nationality: "British",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    ],
  },
  {
    slug: "joseph-black",
    born: "1728",
    died: "1799",
    nationality: "Scottish",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
    ],
  },
  {
    slug: "pierre-louis-dulong",
    born: "1785",
    died: "1838",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "alexis-petit",
    born: "1791",
    died: "1820",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
    ],
  },
  {
    slug: "benoit-clapeyron",
    born: "1799",
    died: "1864",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      { branchSlug: "thermodynamics", topicSlug: "phase-changes-and-latent-heat" },
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },

  // ─── Module 5 kinetic-theory (thermo sprint 2026-06-20) ───
  {
    slug: "robert-boyle",
    born: "1627",
    died: "1691",
    nationality: "Anglo-Irish",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "jacques-charles",
    born: "1746",
    died: "1823",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "amedeo-avogadro",
    born: "1776",
    died: "1856",
    nationality: "Italian",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "joseph-louis-gay-lussac",
    born: "1778",
    died: "1850",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "august-kronig",
    born: "1822",
    died: "1879",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "pressure-from-molecular-collisions" },
    ],
  },
  {
    slug: "otto-stern",
    born: "1888",
    died: "1969",
    nationality: "German-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-maxwell-boltzmann-distribution" },
    ],
  },
  {
    slug: "peter-debye",
    born: "1884",
    died: "1966",
    nationality: "Dutch-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "equipartition-and-degrees-of-freedom" },
      { branchSlug: "thermodynamics", topicSlug: "heat-capacity-and-calorimetry" },
      { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    ],
  },
  {
    slug: "robert-brown",
    born: "1773",
    died: "1858",
    nationality: "Scottish",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  {
    slug: "jean-baptiste-perrin",
    born: "1870",
    died: "1942",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  // ─── Module 2 first-law (thermo sprint 2026-06-20) ───
  {
    slug: "julius-von-mayer",
    born: "1814",
    died: "1878",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "internal-energy-and-the-first-law" },
      { branchSlug: "thermodynamics", topicSlug: "heat-and-the-caloric-theory" },
    ],
  },
  {
    slug: "sadi-carnot",
    born: "1796",
    died: "1832",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "work-and-pv-diagrams" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  // ─── Module 3 second-law (thermo sprint 2026-06-20) ───
  {
    slug: "lazare-carnot",
    born: "1753",
    died: "1823",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "rudolf-clausius",
    born: "1822",
    died: "1888",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    ],
  },
  {
    slug: "max-planck",
    born: "1858",
    died: "1947",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-second-law" },
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "ludwig-boltzmann",
    born: "1844",
    died: "1906",
    nationality: "Austrian",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "entropy-and-the-clausius-inequality" },
    ],
  },
  // ─── Module 4 Entropy & the Arrow of Time (thermo sprint 2026-06-20)
  {
    slug: "wilhelm-ostwald",
    born: "1853",
    died: "1932",
    nationality: "Baltic-German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },

  // ─── Module 6 statistical-mechanics (thermo sprint 2026-06-20) ───
  {
    slug: "josiah-willard-gibbs",
    born: "1839",
    died: "1903",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-partition-function" },
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
      { branchSlug: "thermodynamics", topicSlug: "boltzmanns-entropy-formula" },
    ],
  },
  {
    slug: "josef-loschmidt",
    born: "1821",
    died: "1895",
    nationality: "Austrian",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    ],
  },
  {
    slug: "ernst-zermelo",
    born: "1871",
    died: "1953",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-arrow-of-time" },
    ],
  },
  {
    slug: "leo-szilard",
    born: "1898",
    died: "1964",
    nationality: "Hungarian-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    ],
  },
  {
    slug: "rolf-landauer",
    born: "1927",
    died: "1999",
    nationality: "German-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    ],
  },
  {
    slug: "charles-bennett",
    born: "1943",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "free-energies-and-maxwells-demon" },
    ],
  },
  {
    slug: "john-b-johnson",
    born: "1887",
    died: "1970",
    nationality: "Swedish-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
    ],
  },
  {
    slug: "harry-nyquist",
    born: "1889",
    died: "1976",
    nationality: "Swedish-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
    ],
  },
  {
    slug: "ryogo-kubo",
    born: "1920",
    died: "1995",
    nationality: "Japanese",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
    ],
  },
  {
    slug: "marian-smoluchowski",
    born: "1872",
    died: "1917",
    nationality: "Polish",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "fluctuations-and-dissipation" },
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  // QM §05 Module 1 (prose in content/seeds/quantum-module-1.json)
  {
    slug: "wilhelm-wien",
    born: "1864",
    died: "1928",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "james-jeans",
    born: "1877",
    died: "1946",
    nationality: "British",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "otto-lummer",
    born: "1860",
    died: "1925",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "black-body-radiation" },
    ],
  },
  {
    slug: "philipp-lenard",
    born: "1862",
    died: "1947",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
    ],
  },
  {
    slug: "robert-millikan",
    born: "1868",
    died: "1953",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" },
      { branchSlug: "electromagnetism", topicSlug: "electric-potential" },
    ],
  },
  {
    slug: "ernest-rutherford",
    born: "1871",
    died: "1937",
    nationality: "New Zealander",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "niels-bohr",
    born: "1885",
    died: "1962",
    nationality: "Danish",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "johannes-rydberg",
    born: "1854",
    died: "1919",
    nationality: "Swedish",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "johann-balmer",
    born: "1825",
    died: "1898",
    nationality: "Swiss",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    ],
  },
  {
    slug: "james-franck",
    born: "1882",
    died: "1964",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "gustav-hertz",
    born: "1887",
    died: "1975",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-franck-hertz-experiment" },
    ],
  },
  {
    slug: "claude-cohen-tannoudji",
    born: "1933",
    died: "—",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "ernst-ising",
    born: "1900",
    died: "1998",
    nationality: "German-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "jacob-perkins",
    born: "1766",
    died: "1849",
    nationality: "Anglo-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
      { branchSlug: "thermodynamics", topicSlug: "heat-engines-and-carnot" },
    ],
  },
  {
    slug: "james-dewar",
    born: "1842",
    died: "1923",
    nationality: "Scottish",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "johannes-van-der-waals",
    born: "1837",
    died: "1923",
    nationality: "Dutch",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ideal-gas-law" },
    ],
  },
  {
    slug: "kenneth-wilson",
    born: "1936",
    died: "2013",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "lars-onsager",
    born: "1903",
    died: "1976",
    nationality: "Norwegian-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
    ],
  },
  {
    slug: "lev-landau",
    born: "1908",
    died: "1968",
    nationality: "Soviet",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "linus-pauling",
    born: "1901",
    died: "1994",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
    ],
  },
  {
    slug: "mario-molina",
    born: "1943",
    died: "2020",
    nationality: "Mexican",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    ],
  },
  {
    slug: "sherwood-rowland",
    born: "1927",
    died: "2012",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    ],
  },
  {
    slug: "steven-chu",
    born: "1948",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "thomas-andrews",
    born: "1813",
    died: "1885",
    nationality: "Irish",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "critical-phenomena-and-universality" },
      { branchSlug: "thermodynamics", topicSlug: "the-clausius-clapeyron-relation" },
    ],
  },
  {
    slug: "thomas-midgley",
    born: "1889",
    died: "1944",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "refrigerators-and-heat-pumps" },
    ],
  },
  {
    slug: "walther-nernst",
    born: "1864",
    died: "1941",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "wilhelm-lenz",
    born: "1888",
    died: "1957",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-ising-model" },
    ],
  },
  {
    slug: "william-giauque",
    born: "1895",
    died: "1982",
    nationality: "Canadian-American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
      { branchSlug: "thermodynamics", topicSlug: "the-third-law" },
    ],
  },
  {
    slug: "william-phillips",
    born: "1948",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "the-approach-to-absolute-zero" },
    ],
  },
  {
    slug: "louis-de-broglie",
    born: "1892",
    died: "1987",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
      { branchSlug: "quantum", topicSlug: "wave-packets-and-group-velocity" },
    ],
  },
  {
    slug: "paul-langevin",
    born: "1872",
    died: "1946",
    nationality: "French",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "de-broglie-matter-waves" },
      { branchSlug: "electromagnetism", topicSlug: "dia-and-paramagnetism" },
      { branchSlug: "relativity", topicSlug: "the-twin-paradox" },
      { branchSlug: "thermodynamics", topicSlug: "brownian-motion" },
    ],
  },
  {
    slug: "clinton-davisson",
    born: "1881",
    died: "1958",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "lester-germer",
    born: "1896",
    died: "1971",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "george-paget-thomson",
    born: "1892",
    died: "1975",
    nationality: "English",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "william-henry-bragg",
    born: "1862",
    died: "1942",
    nationality: "English",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "william-lawrence-bragg",
    born: "1890",
    died: "1971",
    nationality: "Australian-British",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "electron-diffraction" },
    ],
  },
  {
    slug: "claus-jonsson",
    born: "1930",
    died: "2024",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "akira-tonomura",
    born: "1942",
    died: "2012",
    nationality: "Japanese",
    relatedTopics: [
      { branchSlug: "quantum", topicSlug: "the-double-slit-one-at-a-time" },
    ],
  },
  {
    slug: "nikolaus-otto",
    born: "1832",
    died: "1891",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    ],
  },
  {
    slug: "rudolf-diesel",
    born: "1858",
    died: "1913",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "engine-cycles" },
    ],
  },
  {
    slug: "satyendra-nath-bose",
    born: "1894",
    died: "1974",
    nationality: "Indian",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-and-fermi-statistics" },
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "eric-cornell",
    born: "1961",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "carl-wieman",
    born: "1951",
    died: "—",
    nationality: "American",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "wolfgang-ketterle",
    born: "1957",
    died: "—",
    nationality: "German",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "bose-einstein-condensation" },
    ],
  },
  {
    slug: "erwin-schrodinger",
    born: "1887",
    died: "1961",
    nationality: "Austrian",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "thermodynamics-meets-life" },
    ],
  },
  {
    slug: "ilya-prigogine",
    born: "1917",
    died: "2003",
    nationality: "Belgian",
    relatedTopics: [
      { branchSlug: "thermodynamics", topicSlug: "thermodynamics-meets-life" },
    ],
  },
];

export function getPhysicist(slug: string): Physicist | undefined {
  return PHYSICISTS.find((p) => p.slug === slug);
}

export function getAllPhysicists(): readonly Physicist[] {
  return PHYSICISTS;
}
