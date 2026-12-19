import type { TermArticle } from "./types";

export const balmerSeries: TermArticle = {
  seo: {
    title: {
      en: "Balmer Series: Hydrogen's Visible Lines Hα to Hδ",
      he: "",
    },
    description: {
      en: "What the Balmer series is, the wavelengths of Hα, Hβ, Hγ and Hδ, Balmer's 1885 formula and how Bohr explained it, and why astronomers use these lines.",
      he: "",
    },
  },
  definition: [
    {
      en: "The Balmer series is the family of hydrogen spectral lines given out when the electron falls from a higher level $n = 3, 4, 5, \\dots$ to the level $n = 2$, or taken in by the reverse jumps. Its first four lines are the only hydrogen lines the eye can see.",
      he: "",
    },
    {
      en: "Those four are Hα at 656.28 nm, Hβ at 486.13 nm, Hγ at 434.05 nm and Hδ at 410.17 nm, wavelengths in air from the NIST tables. Above them the lines crowd closer and closer in the near ultraviolet, towards the series limit at 364.6 nm, where the electron is no longer bound. All of them follow $1/\\lambda = R_{\\mathrm H}(1/2^2 - 1/n^2)$, the case $n_1 = 2$ of the [[term:rydberg-formula|Rydberg formula]].",
      he: "",
    },
    {
      scene: "HydrogenSeriesScene",
      caption: {
        en: "The Balmer arrows end on n = 2, between the Lyman and Paschen series. The strip places each line by wavelength. Select Hα and compare its two wavelengths, 656.47 nm in vacuum and 656.29 nm in air.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "Balmer's formula", he: "" },
      blocks: [
        {
          en: "Anders Ångström in Uppsala had measured the four visible hydrogen lines carefully for his 1868 atlas of the solar spectrum. [[person:johann-balmer|Johann Balmer]], a mathematics teacher at a girls' school in Basel and nearly sixty, looked for the rule behind them. In 1885 he published it: every wavelength is $\\lambda = B\\,m^2/(m^2 - 4)$, with $m = 3, 4, 5, 6$ and one constant $B = 364.56$ nm.",
          he: "",
        },
        {
          en: "It matched Ångström's values to a few parts in 100 000, and it predicted more. Balmer computed the next lines and learned that lines close to them had already been seen in the ultraviolet spectra of hot white stars. A rule found by trial in four numbers had given the fifth and those after it.",
          he: "",
        },
        {
          en: "Written for $1/\\lambda$, his formula is $1/\\lambda = (4/B)(1/2^2 - 1/m^2)$. [[person:johannes-rydberg|Johannes Rydberg]] saw from 1888 that replacing the 2 by any whole number describes other series. The constant $4/B$ is the Rydberg constant for hydrogen, up to the small difference between Balmer's air wavelengths and vacuum.",
          he: "",
        },
      ],
    },
    {
      title: { en: "Why n = 2", he: "" },
      blocks: [
        {
          en: "[[person:niels-bohr|Niels Bohr]] heard of Balmer's formula early in 1913 and said later that once he saw it, everything became clear to him. In his [[term:bohr-model|model]] hydrogen's [[term:energy-level|energy levels]] are $E_n = -13.6\\ \\mathrm{eV}/n^2$, and each Balmer line is one jump that ends on the second level. Hα, from 3 to 2, carries $13.6\\,(1/4 - 1/9) = 1.89$ eV. The series limit is the energy to free an electron from $n = 2$, 3.40 eV.",
          he: "",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "A Balmer jump in Bohr's model: set the lower level to 2 and raise the upper level. Each step adds less energy, and the lines crowd towards the series limit near 365 nm. The radii are in their true ratio.",
            he: "",
          },
        },
        {
          en: "Why are these lines visible when the others are not? The jumps to $n = 1$, the Lyman series, all carry more than 10.2 eV, far in the ultraviolet. Those to $n = 3$ and above all carry less than 1.51 eV, in the infrared. Only the drops to $n = 2$ carry between 1.89 and 3.40 eV, and the first four fall well inside the band, about 1.65 to 3.26 eV, that human eyes respond to. Hε, at 397 nm, sits at its violet edge. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] shows all three series side by side.",
          he: "",
        },
      ],
    },
    {
      title: { en: "In the sky and in the laboratory", he: "" },
      blocks: [
        {
          en: "Hydrogen is three quarters of the ordinary matter in the universe, and the Balmer lines are the most observed atomic lines in astronomy. Hα glows wherever hot stars ionise the hydrogen around them, in nebulae such as Orion's, and in the Sun's chromosphere, seen at the edge of the Moon in a total eclipse. Solar telescopes with narrow Hα filters watch flares and prominences every day.",
          he: "",
        },
        {
          en: "In stellar spectra the Balmer lines are dark, and their strength is a thermometer. To absorb a Balmer photon an atom must already sit in $n = 2$, 10.2 eV above the ground. In cool stars almost none do; in the hottest most hydrogen is ionised. The lines are strongest in stars of about 10 000 K. The Harvard classes of stars were first lettered by the strength of these lines, A for the strongest, before they were reordered by temperature.",
          he: "",
        },
        {
          en: "In the laboratory, Hα showed early that the simple formula is not the end. [[person:albert-michelson|Albert Michelson]] saw in 1887 that it is two close lines, the fine structure. In 1947 Willis Lamb and Robert Retherford found that the 2s and 2p states, equal in Dirac's theory, differ by about 1058 MHz, the Lamb shift, which launched quantum electrodynamics.",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda = B\\,\\frac{m^2}{m^2 - 4}, \\qquad B = 364.56\\ \\mathrm{nm},\\ m = 3, 4, 5, \\dots",
      text: {
        en: "Balmer's original formula of 1885, in wavelength. B is the series limit, in air.",
        he: "",
      },
    },
    {
      tex: "\\frac{1}{\\lambda} = R_{\\mathrm H}\\left(\\frac{1}{2^2} - \\frac{1}{n^2}\\right), \\qquad n = 3, 4, 5, \\dots",
      text: {
        en: "The same series in Rydberg's form, with vacuum wavelengths and R_H = 10 967 758 m⁻¹.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "h\\nu = E_n - E_2 = 13.6\\ \\mathrm{eV}\\left(\\frac{1}{4} - \\frac{1}{n^2}\\right)",
      text: {
        en: "Photon energy of a Balmer line from Bohr's energy levels: from 1.89 eV for Hα up to 3.40 eV at the series limit.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "The Balmer lines", he: "" },
    intro: {
      en: "Wavelengths in standard air from the NIST tables, photon energies from the Bohr levels with the proton's mass. Letters are Fraunhofer's names for the matching dark lines of the Sun. Hε lies almost on top of the calcium line H at 396.85 nm.",
      he: "",
    },
    header: [
      { en: "Line", he: "" },
      { en: "Jump", he: "" },
      { en: "Wavelength in air (nm)", he: "" },
      { en: "Photon energy (eV)", he: "" },
      { en: "Fraunhofer", he: "" },
    ],
    rows: [
      ["Hα", "3 → 2", "656.28", "1.889", "C"],
      ["Hβ", "4 → 2", "486.13", "2.550", "F"],
      ["Hγ", "5 → 2", "434.05", "2.856", "G′"],
      ["Hδ", "6 → 2", "410.17", "3.022", "h"],
      ["Hε", "7 → 2", "397.01", "3.122", "—"],
      ["H8", "8 → 2", "388.91", "3.187", "—"],
      [{ en: "Series limit", he: "" }, "∞ → 2", "364.60", "3.400", "—"],
    ],
  },
  timeline: [
    {
      year: "1814",
      title: { en: "Dark lines in the Sun", he: "" },
      text: {
        en: "[[person:joseph-fraunhofer|Fraunhofer]] labels the strongest solar lines. His C and F are the first two Balmer lines, seen in absorption.",
        he: "",
      },
    },
    {
      year: "1868",
      title: { en: "Ångström's measurements", he: "" },
      text: {
        en: "Anders Ångström's atlas of the solar spectrum gives the four visible hydrogen lines to a fraction of a tenth of a nanometre.",
        he: "",
      },
    },
    {
      year: "1885",
      title: { en: "Balmer's formula", he: "" },
      text: {
        en: "[[person:johann-balmer|Balmer]] publishes λ = B m²/(m² − 4) in Basel and in the *Annalen der Physik*, and predicts further lines.",
        he: "",
      },
    },
    {
      year: "1887",
      title: { en: "Hα is double", he: "" },
      text: {
        en: "[[person:albert-michelson|Michelson]] and Edward Morley's interferometer shows Hα as two close components.",
        he: "",
      },
    },
    {
      year: "1913",
      title: { en: "Bohr explains it", he: "" },
      text: {
        en: "[[person:niels-bohr|Bohr]] derives the series as jumps ending on the second stationary state of hydrogen.",
        he: "",
      },
    },
    {
      year: "1947",
      title: { en: "The Lamb shift", he: "" },
      text: {
        en: "Lamb and Retherford measure the small gap between the 2s and 2p levels, the lower level of every Balmer line.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the Balmer series in simple terms?", he: "" },
      answer: {
        en: "The set of light wavelengths hydrogen gives out when its electron drops to the second energy level. Four of them are visible, at 656, 486, 434 and 410 nm, and the rest are in the near ultraviolet.",
        he: "",
      },
    },
    {
      question: { en: "Why is the Balmer series visible?", he: "" },
      answer: {
        en: "Drops to the second level release between 1.89 and 3.40 eV, and photons of 1.65 to 3.26 eV are visible light. Drops to the first level release more than 10 eV (ultraviolet), and drops to the third level less than 1.51 eV (infrared).",
        he: "",
      },
    },
    {
      question: { en: "What is the wavelength of H-alpha?", he: "" },
      answer: {
        en: "656.28 nm in air, as the NIST tables list it, and 656.47 nm in vacuum. It is the jump from n = 3 to n = 2, with a photon energy of 1.89 eV.",
        he: "",
      },
    },
    {
      question: { en: "What is the Balmer series limit?", he: "" },
      answer: {
        en: "364.6 nm in air (364.7 nm in vacuum): the wavelength of a photon whose energy, 3.40 eV, just frees an electron from the n = 2 level. Beyond it the spectrum is continuous.",
        he: "",
      },
    },
  ],
  related: [
    "rydberg-formula",
    "spectral-line",
    "energy-level",
    "bohr-model",
    "excited-state",
    "ionization-energy",
  ],
  links: [
    {
      url: "https://doi.org/10.1002/andp.18852610506",
      label: { en: "J. J. Balmer, Notiz über die Spectrallinien des Wasserstoffs (1885)", he: "" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm",
      label: { en: "Strong lines of hydrogen, Basic Atomic Spectroscopic Data", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1080/14786449008619945",
      label: { en: "J. R. Rydberg, On the structure of the line-spectra of the chemical elements (1890)", he: "" },
      publisher: "Philosophical Magazine",
    },
  ],
};
