import type { TermArticle } from "./types";

export const rydbergFormula: TermArticle = {
  seo: {
    title: {
      en: "Rydberg Formula: Every Hydrogen Line from Two Numbers",
      he: "",
    },
    description: {
      en: "What the Rydberg formula is, how to use it, the hydrogen series it gives from Lyman to Humphreys, where the Rydberg constant comes from, and its history.",
      he: "",
    },
  },
  definition: [
    {
      en: "The Rydberg formula gives the wavelength of every line in the spectrum of hydrogen from two whole numbers: $1/\\lambda = R_{\\mathrm H}\\,(1/n_1^2 - 1/n_2^2)$, with $n_2$ larger than $n_1$. The constant $R_{\\mathrm H}$, about $1.0968 \\times 10^7\\ \\mathrm{m^{-1}}$, is the Rydberg constant for hydrogen.",
      he: "",
    },
    {
      en: "Fix $n_1$ and let $n_2$ run through $n_1 + 1, n_1 + 2, \\dots$, and you get a *series* of lines that crowd together towards a limit at $1/\\lambda = R_{\\mathrm H}/n_1^2$. $n_1 = 1$ gives the Lyman series in the ultraviolet, $n_1 = 2$ the [[term:balmer-series|Balmer series]] in the visible and near ultraviolet, and $n_1 = 3, 4, 5, 6$ the Paschen, Brackett, Pfund and Humphreys series in the infrared.",
      he: "",
    },
    {
      scene: "HydrogenSeriesScene",
      caption: {
        en: "The Lyman, Balmer and Paschen series on hydrogen's energy levels. Each arrow is one pair n₂ → n₁ of the formula; the strip shows where the line falls on a log wavelength scale. Compare vacuum and air wavelengths.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "Using the formula", he: "" },
      blocks: [
        {
          en: "Take the strongest visible line of hydrogen, Hα, with $n_1 = 2$ and $n_2 = 3$. The bracket is $1/4 - 1/9 = 5/36$, so with $R_{\\mathrm H} = 1.09678 \\times 10^7\\ \\mathrm{m^{-1}}$ we get $1/\\lambda = 1.5233 \\times 10^6\\ \\mathrm{m^{-1}}$ and $\\lambda = 656.47$ nm. That is the wavelength in vacuum. Tables of visible lines give wavelengths in air, where light is about 0.03% slower, and there Hα is 656.28 nm.",
          he: "",
        },
        {
          en: "The formula works with $1/\\lambda$, the number of waves per metre, called the [[term:wavenumber|wavenumber]], because that is proportional to the photon's energy. Each line is a difference of two *terms* $R_{\\mathrm H}/n^2$. Walther Ritz saw in 1908 that this is general: the wavenumbers of an atom's lines are differences of a set of terms, so the sum or difference of two lines' wavenumbers is often another line. This combination principle was the strongest hint that lines come from pairs of something.",
          he: "",
        },
      ],
    },
    {
      title: { en: "Why it works", he: "" },
      blocks: [
        {
          en: "[[person:niels-bohr|Niels Bohr]] explained the terms in 1913. Each is an [[term:energy-level|energy level]] of the atom divided by $hc$, $E_n = -hcR/n^2$, and each line is one jump between two levels, sending out a photon of energy $E_{n_2} - E_{n_1}$. The two whole numbers of the formula are the [[term:quantum-number|quantum numbers]] of the two levels.",
          he: "",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "One line of the formula as one jump of the electron. Set the lower level to choose the series and the upper level to choose the line; the photon's wavelength is the Rydberg formula's answer.",
            he: "",
          },
        },
        {
          en: "Bohr's [[term:bohr-model|model]] also gave the constant. For an infinitely heavy nucleus, $R_\\infty = m_e e^4/(8\\varepsilon_0^2 h^3 c) = 10\\,973\\,731.568\\ \\mathrm{m^{-1}}$, one of the most precisely known constants in physics. A real nucleus moves a little as well, which replaces the electron's mass by the reduced mass and lowers the constant: $R_{\\mathrm H} = R_\\infty/(1 + m_e/m_p) = 10\\,967\\,758\\ \\mathrm{m^{-1}}$ for hydrogen. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] derives both.",
          he: "",
        },
      ],
    },
    {
      title: { en: "Beyond hydrogen", he: "" },
      blocks: [
        {
          en: "Any ion with a single electron and a nucleus of charge $Ze$ follows the same formula with $Z^2 R$ in place of $R$. Ionised helium, He⁺, has every wavenumber four times larger. Its jumps down to $n = 4$ look like Balmer's series with half-whole numbers, and their identification by Bohr in 1913 was one of the first triumphs of his theory.",
          he: "",
        },
        {
          en: "[[person:johannes-rydberg|Johannes Rydberg]]'s own aim was wider: a law for the series of all the elements. For the alkali metals, whose single outer electron sees the nucleus partly screened by the inner ones, he found that the terms are $R/(n - \\delta)^2$, with a correction $\\delta$, now called the quantum defect, for each kind of series. The formula with $n$ alone is exact only for one electron and one nucleus, and even then only until fine structure, spin and the Lamb shift are measured.",
          he: "",
        },
        {
          en: "That precision made hydrogen the test bench of every later theory, from Dirac's equation to quantum electrodynamics. Laser measurements of hydrogen's 1s–2s line, good to a few parts in $10^{15}$, are among the inputs that fix today's value of $R_\\infty$.",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\frac{1}{\\lambda} = R_{\\mathrm H}\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\qquad n_2 > n_1",
      text: {
        en: "The Rydberg formula for hydrogen. λ is the vacuum wavelength; n₁ picks the series, n₂ the line within it.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "R_\\infty = \\frac{m_e e^4}{8\\varepsilon_0^2 h^3 c} = 10\\,973\\,731.568\\ \\mathrm{m^{-1}}",
      text: {
        en: "The Rydberg constant from Bohr's theory, for an infinitely heavy nucleus (CODATA 2018 value).",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "R_{\\mathrm H} = \\frac{R_\\infty}{1 + m_e/m_p} \\approx 10\\,967\\,758\\ \\mathrm{m^{-1}}",
      text: {
        en: "The constant for real hydrogen, corrected for the proton's motion. Without the correction Hα would be off by 0.36 nm.",
        he: "",
      },
    },
    {
      tex: "\\frac{1}{\\lambda} = Z^2 R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)",
      text: {
        en: "The same formula for an ion with one electron and nuclear charge Ze: He⁺ (Z = 2), Li²⁺ (Z = 3).",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "The series of hydrogen", he: "" },
    intro: {
      en: "First line and series limit of each series, from the formula with R_H. Lyman wavelengths are in vacuum, the rest in standard air, as the NIST tables give them. The year is when the first lines of the series were reported.",
      he: "",
    },
    header: [
      { en: "Series", he: "" },
      { en: "Lower level n₁", he: "" },
      { en: "First line (nm)", he: "" },
      { en: "Limit (nm)", he: "" },
      { en: "Region", he: "" },
      { en: "Found", he: "" },
    ],
    rows: [
      [{ en: "Lyman", he: "" }, "1", "121.57", "91.18", { en: "ultraviolet", he: "" }, "1906"],
      [{ en: "Balmer", he: "" }, "2", "656.28", "364.60", { en: "visible and near ultraviolet", he: "" }, { en: "1885 (formula)", he: "" }],
      [{ en: "Paschen", he: "" }, "3", "1875.1", "820.4", { en: "infrared", he: "" }, "1908"],
      [{ en: "Brackett", he: "" }, "4", "4051", "1458", { en: "infrared", he: "" }, "1922"],
      [{ en: "Pfund", he: "" }, "5", "7458", "2279", { en: "infrared", he: "" }, "1924"],
      [{ en: "Humphreys", he: "" }, "6", "12 369", "3281", { en: "infrared", he: "" }, "1953"],
    ],
  },
  timeline: [
    {
      year: "1885",
      title: { en: "Balmer's rule", he: "" },
      text: {
        en: "[[person:johann-balmer|Johann Balmer]] fits the four visible hydrogen lines with λ = B m²/(m² − 4), the case n₁ = 2 of the later formula.",
        he: "",
      },
    },
    {
      year: "1888–1890",
      title: { en: "Rydberg's general formula", he: "" },
      text: {
        en: "[[person:johannes-rydberg|Rydberg]], in Lund, writes the series of many elements as differences of terms in the wavenumber. He finds the form in 1888 and publishes it in 1890.",
        he: "",
      },
    },
    {
      year: "1906–1908",
      title: { en: "Lyman and Paschen", he: "" },
      text: {
        en: "Theodore Lyman finds hydrogen lines in the far ultraviolet, Friedrich Paschen the first in the infrared. Walther Ritz states the combination principle.",
        he: "",
      },
    },
    {
      year: "1913",
      title: { en: "Bohr derives the constant", he: "" },
      text: {
        en: "[[person:niels-bohr|Bohr]] obtains the formula from his model and the constant from e, mₑ, h and c, and assigns the Pickering–Fowler lines to He⁺.",
        he: "",
      },
    },
    {
      year: "1922–1924",
      title: { en: "Further into the infrared", he: "" },
      text: {
        en: "Frederick Brackett and August Pfund find the series ending on n = 4 and n = 5.",
        he: "",
      },
    },
    {
      year: "1953",
      title: { en: "Humphreys", he: "" },
      text: {
        en: "Curtis Humphreys reports the series ending on n = 6, near 12 µm.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "How do you use the Rydberg formula?", he: "" },
      answer: {
        en: "Choose the lower level n₁ and the upper level n₂, work out 1/n₁² − 1/n₂², multiply by R_H = 1.0968 × 10⁷ m⁻¹ and take the reciprocal. For n₁ = 2, n₂ = 4 this gives 486.3 nm in vacuum, the line Hβ.",
        he: "",
      },
    },
    {
      question: { en: "What is the Rydberg constant?", he: "" },
      answer: {
        en: "The constant in the formula, R∞ = 10 973 731.568 m⁻¹ for an infinitely heavy nucleus. Multiplied by hc it is the Rydberg energy, 13.6057 eV, the ionisation energy of an idealised hydrogen atom.",
        he: "",
      },
    },
    {
      question: { en: "Does the Rydberg formula work for other elements?", he: "" },
      answer: {
        en: "Exactly only for atoms or ions with one electron, multiplied by Z². For alkali metals it works well with each n replaced by n − δ, where δ is a quantum defect. For other atoms it does not hold.",
        he: "",
      },
    },
    {
      question: { en: "What is the difference between the Balmer and Rydberg formulas?", he: "" },
      answer: {
        en: "Balmer's 1885 formula covers only the visible series of hydrogen, the lines that end on n = 2. Rydberg's lets the lower number be any whole number and so covers every series.",
        he: "",
      },
    },
  ],
  related: [
    "balmer-series",
    "spectral-line",
    "energy-level",
    "bohr-model",
    "quantum-number",
    "wavenumber",
    "ionization-energy",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786449008619945",
      label: { en: "J. R. Rydberg, On the structure of the line-spectra of the chemical elements (1890)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1002/andp.18852610506",
      label: { en: "J. J. Balmer, Notiz über die Spectrallinien des Wasserstoffs (1885)", he: "" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?ryd",
      label: { en: "Rydberg constant, CODATA 2018", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/Handbook/Tables/hydrogentable2.htm",
      label: { en: "Strong lines of hydrogen, Basic Atomic Spectroscopic Data", he: "" },
      publisher: "NIST",
    },
  ],
};
