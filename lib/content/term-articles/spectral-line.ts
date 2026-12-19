import type { TermArticle } from "./types";

export const spectralLine: TermArticle = {
  seo: {
    title: {
      en: "Spectral Line: Emission, Absorption and Atomic Fingerprints",
      he: "",
    },
    description: {
      en: "What a spectral line is, why atoms emit and absorb at sharp wavelengths, famous lines of hydrogen, sodium and mercury, and what widths and shifts reveal.",
      he: "",
    },
  },
  definition: [
    {
      en: "A spectral line is a narrow range of wavelengths at which a substance gives out or takes in much more light than at the wavelengths around it. Each line comes from a jump between two energy levels of an atom or molecule, at the wavelength $\\lambda = hc/\\Delta E$.",
      he: "",
    },
    {
      en: "A hot, thin gas shows bright *emission lines* on a dark background. A cooler gas in front of a hotter source of continuous light shows dark *absorption lines* at the same wavelengths, because its atoms take in exactly the photons they could give out. Since every element has its own [[term:energy-level|energy levels]], every element has its own pattern of lines, a fingerprint that identifies it in a laboratory flame or a star billions of light years away.",
      he: "",
    },
    {
      scene: "HydrogenSeriesScene",
      caption: {
        en: "Hydrogen's lines as jumps between its energy levels. The length of each arrow is the photon's energy; the strip places the same line by wavelength. Point at an arrow or a line to pair them.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why lines are sharp", he: "" },
      blocks: [
        {
          en: "An atom can hold energy only in fixed amounts, its [[term:stationary-state|stationary states]]. When it drops from one to a lower one it gives out one [[term:photon|photon]] carrying exactly the difference, so the photon's energy, and with it its wavelength, has one value. A spectrum of separate lines is the direct picture of a ladder of separate levels. This was [[person:niels-bohr|Niels Bohr]]'s explanation in 1913, and the hydrogen spectrum, with every line given by the [[term:rydberg-formula|Rydberg formula]], was its first success.",
          he: "",
        },
        {
          en: "Classical physics could not explain lines. An electron orbiting a nucleus would radiate at its orbital frequency, which would rise smoothly as it spiralled inwards, giving a smear of all frequencies. Hot solids and dense gases do give smooth spectra, the [[term:black-body|black-body]] glow; it is thin gases of free atoms that give lines.",
          he: "",
        },
        {
          en: "The same ladder works with energy brought by electrons in place of light. In the Franck–Hertz experiment of 1914, electrons lost energy to mercury atoms only in steps of about 4.9 eV, and the atoms then gave out the line at 253.65 nm whose photons carry 4.89 eV.",
          he: "",
        },
        {
          scene: "MercuryLevelsScene",
          caption: {
            en: "The lowest levels of mercury and the two ultraviolet lines they give. Raise the electron's energy to see which levels it can reach. Turn on hydrogen to compare the two ladders on one energy scale.",
            he: "",
          },
        },
      ],
    },
    {
      title: { en: "Air or vacuum?", he: "" },
      blocks: [
        {
          en: "Light travels about 0.03% slower in air than in vacuum, so its wavelength in air is 0.03% shorter. By long convention, tables give visible and near-infrared lines as measured in standard air and ultraviolet lines below 200 nm in vacuum, where air absorbs them anyway. Hα, the strongest visible line of hydrogen, is 656.28 nm in air and 656.47 nm in vacuum. Frequencies and energies do not depend on the medium, and astronomers working from space often quote vacuum wavelengths throughout. The NIST Atomic Spectra Database states which one each value is.",
          he: "",
        },
      ],
    },
    {
      title: { en: "What a line can tell", he: "" },
      blocks: [
        {
          en: "No line is infinitely narrow. The upper state lives only a short time, and that alone gives a *natural width*; for hydrogen's Lyman-α it is about 100 MHz, a millionth of the frequency. Atoms in a hot gas move towards and away from the observer, and the [[term:doppler-effect|Doppler effect]] spreads the line by their speeds, which measures the temperature. Collisions in a dense gas broaden it further, which measures the pressure. A magnetic field splits it, the Zeeman effect, which is how the Sun's magnetic fields are mapped.",
          he: "",
        },
        {
          en: "If the whole source moves, every line shifts by the same factor. That is how the speeds of stars are measured, how planets around other stars were first found, and how Vesto Slipher and Edwin Hubble found that distant galaxies recede. Because the pattern of lines keeps its shape, it can be recognised far from its laboratory wavelengths.",
          he: "",
        },
        {
          scene: "RedshiftSpectrumScene",
          caption: {
            en: "A galaxy's spectral lines as sent and as received. Raise the redshift: every wavelength is stretched by the same factor, so the pattern of lines slides along the log axis without changing shape.",
            he: "",
          },
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = \\frac{hc}{E_{\\text{upper}} - E_{\\text{lower}}}",
      text: {
        en: "Wavelength of the line from a jump between two levels. With hc = 1239.84 eV·nm, a 1.89 eV jump gives 656 nm.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\frac{1}{\\lambda} = R_{\\mathrm H}\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
      text: {
        en: "The Rydberg formula: every line of hydrogen from two whole numbers.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\lambda_{\\text{air}} = \\frac{\\lambda_{\\text{vac}}}{n_{\\text{air}}}, \\qquad n_{\\text{air}} \\approx 1.00028",
      text: {
        en: "Air and vacuum wavelengths. n_air is the refractive index of standard air, which varies slightly with wavelength.",
        he: "",
      },
    },
    {
      tex: "\\frac{\\Delta\\lambda}{\\lambda} \\approx \\frac{v}{c}",
      text: {
        en: "Doppler shift of a line for a source moving at speed v along the line of sight, much slower than light.",
        he: "",
      },
    },
  ],
  table: {
    title: { en: "Well-known spectral lines", he: "" },
    intro: {
      en: "Wavelengths from the NIST Atomic Spectra Database, in standard air above 200 nm and in vacuum below; the 21 cm line is given by its frequency. Letters in brackets are Joseph von Fraunhofer's 1814 names for the dark lines of the Sun.",
      he: "",
    },
    header: [
      { en: "Line", he: "" },
      { en: "Wavelength", he: "" },
      { en: "Where it is seen", he: "" },
    ],
    rows: [
      [{ en: "Hydrogen Lyman-α", he: "" }, "121.567 nm", { en: "ultraviolet; the early universe, redshifted into view", he: "" }],
      [{ en: "Mercury resonance line", he: "" }, "253.65 nm", { en: "fluorescent lamps; Franck–Hertz tubes", he: "" }],
      [{ en: "Calcium⁺ K and H (K, H)", he: "" }, "393.37, 396.85 nm", { en: "the strongest dark lines of the Sun", he: "" }],
      [{ en: "Hydrogen Hβ (F)", he: "" }, "486.13 nm", { en: "nebulae, stars", he: "" }],
      [{ en: "Mercury", he: "" }, "546.07 nm", { en: "mercury lamps; a standard for calibrating spectrometers", he: "" }],
      [{ en: "Sodium D₂ and D₁ (D)", he: "" }, "588.995, 589.592 nm", { en: "sodium street lamps, flames", he: "" }],
      [{ en: "Hydrogen Hα (C)", he: "" }, "656.28 nm", { en: "nebulae, the solar chromosphere", he: "" }],
      [{ en: "Hydrogen 21 cm line", he: "" }, "1420.405 751 768 MHz", { en: "cold gas of the Milky Way and other galaxies", he: "" }],
    ],
  },
  timeline: [
    {
      year: "1802",
      title: { en: "Dark gaps in sunlight", he: "" },
      text: {
        en: "William Hyde Wollaston sees a few dark lines in the solar spectrum and takes them for gaps between colours.",
        he: "",
      },
    },
    {
      year: "1814",
      title: { en: "Fraunhofer maps them", he: "" },
      text: {
        en: "[[person:joseph-fraunhofer|Joseph von Fraunhofer]] charts hundreds of dark lines in sunlight and labels the strongest with letters still in use.",
        he: "",
      },
    },
    {
      year: "1859–1860",
      title: { en: "Spectral analysis", he: "" },
      text: {
        en: "[[person:gustav-kirchhoff|Gustav Kirchhoff]] and Robert Bunsen show that each element has its own lines and that the Sun's dark lines are absorption by elements in its atmosphere. They find caesium in 1860 and rubidium in 1861 by their lines.",
        he: "",
      },
    },
    {
      year: "1868",
      title: { en: "Helium in the Sun", he: "" },
      text: {
        en: "A yellow line in the light of the solar prominences matches no known element. Norman Lockyer names its source helium; it is found on Earth in 1895.",
        he: "",
      },
    },
    {
      year: "1885",
      title: { en: "A pattern in hydrogen", he: "" },
      text: {
        en: "[[person:johann-balmer|Johann Balmer]] finds the rule behind the four visible lines of hydrogen.",
        he: "",
      },
    },
    {
      year: "1913",
      title: { en: "Lines explained", he: "" },
      text: {
        en: "[[person:niels-bohr|Bohr]] explains each line as a jump between two stationary states, with hν equal to the energy difference.",
        he: "",
      },
    },
    {
      year: "1951",
      title: { en: "The 21 cm line", he: "" },
      text: {
        en: "Harold Ewen and [[person:edward-mills-purcell|Edward Purcell]] detect the radio line of cold hydrogen predicted by Hendrik van de Hulst in 1944.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "What causes spectral lines?", he: "" },
      answer: {
        en: "Jumps between energy levels. An atom can hold only certain energies, so when it drops from one to another it gives out a photon of one exact energy, and so one wavelength. Absorption is the same jump upwards.",
        he: "",
      },
    },
    {
      question: { en: "What is the difference between emission and absorption lines?", he: "" },
      answer: {
        en: "Emission lines are bright lines from a hot, thin gas giving out light. Absorption lines are dark lines where a cooler gas in front of a bright source has taken light out. For one element they fall at the same wavelengths.",
        he: "",
      },
    },
    {
      question: { en: "Why does each element have different spectral lines?", he: "" },
      answer: {
        en: "Each element has a different nuclear charge and number of electrons, and so a different set of energy levels. The differences between those levels, and so the wavelengths of the lines, are unique to it.",
        he: "",
      },
    },
    {
      question: { en: "Why are spectral lines not perfectly sharp?", he: "" },
      answer: {
        en: "Excited states live only a short time, which gives every line a natural width. In a gas the motion of the atoms (Doppler broadening) and their collisions (pressure broadening) usually widen lines much more.",
        he: "",
      },
    },
  ],
  related: [
    "energy-level",
    "balmer-series",
    "rydberg-formula",
    "photon",
    "stationary-state",
    "doppler-effect",
    "redshift",
    "em-spectrum",
  ],
  links: [
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/lines_form.html",
      label: { en: "NIST Atomic Spectra Database: lines", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm",
      label: { en: "Strong lines of hydrogen, Basic Atomic Spectroscopic Data", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/sodiumtable2.htm",
      label: { en: "Strong lines of sodium, Basic Atomic Spectroscopic Data", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
  ],
};
