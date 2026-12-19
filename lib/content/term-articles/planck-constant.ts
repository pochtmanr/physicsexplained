import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;
const PE = { branchSlug: "quantum", topicSlug: "the-photoelectric-effect" } as const;

export const planckConstant: TermArticle = {
  seo: {
    title: {
      en: "Planck Constant h: Value, Meaning and How It Was Fixed",
      he: "",
    },
    description: {
      en: "h = 6.62607015 × 10⁻³⁴ J·s exactly. What the Planck constant measures, why it is so small, how Millikan measured it and how it came to define the kilogram.",
      he: "",
    },
  },
  definition: [
    {
      en: "The Planck constant, written $h$, is the constant of nature that links the energy of a quantum of light to its [[term:frequency|frequency]]: $E = h\\nu$. Its value is exactly $6.62607015 \\times 10^{-34}$ J·s, fixed by definition since the revision of the SI on 20 May 2019. It sets the scale at which the world stops looking continuous and starts to come in steps.",
      he: "",
    },
    {
      en: "Its unit, the joule-second, is energy multiplied by time, which physicists call *action*. It is also the unit of [[term:angular-momentum|angular momentum]], and $h$ turns up wherever either is counted: in the energy of a [[term:photon|photon]], in the momentum of a photon, $p = h/\\lambda$, and in the sizes of atoms. The reduced Planck constant $\\hbar = h/2\\pi = 1.054571817\\ldots \\times 10^{-34}$ J·s is the same constant written for angular frequencies.",
      he: "",
    },
    {
      en: "[[person:max-planck|Max Planck]] introduced it on 14 December 1900 as the size of the *energy elements* $h\\nu$ that made his formula for the light of a hot body come out right. He imagined the energy of material oscillators in the walls of a cavity coming in such steps, not light itself. The figure below shows his assumption: a mode of frequency $\\nu$ may hold only $0, h\\nu, 2h\\nu, \\ldots$",
      he: "",
    },
    {
      scene: "ModeEnergyScene",
      caption: {
        en: "Energy steps of size hν, and what they do to the radiation of a cavity. Where hν is small compared with the thermal energy kT, the steps hardly matter. Where hν is large, a mode almost never gets enough energy for the first step, and the total stays finite. The rungs show the steps at the cutoff.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "Why h is so small", he: "" },
      blocks: [
        {
          en: "In everyday units, $h$ is tiny, and that is why everyday life looks continuous. A photon of green light at 500 nm carries $4.0 \\times 10^{-19}$ J, about 2.5 [[term:electron-volt|electronvolts]]. A light source sending out one watt at that wavelength emits $2.5 \\times 10^{18}$ photons every second, far too many for the eye to notice the graininess. A pendulum swinging once a second has energy steps of $6.6 \\times 10^{-34}$ J, unimaginably smaller than any energy it could ever be measured to have.",
          he: "",
        },
        {
          en: "Quantum effects take over where the actions involved are comparable with $h$: electrons in atoms, vibrations of molecules, light counted one photon at a time, matter near [[term:absolute-zero|absolute zero]]. In the hydrogen atom of the [[term:bohr-model|Bohr model]], the angular momentum of the electron is a whole multiple of $\\hbar$, and that alone fixes the size of the atom and the colours of its spectral lines.",
          he: "",
        },
        {
          heading: { en: "Handy combinations", he: "" },
        },
        {
          en: "Two combinations do most of the everyday work. $hc = 1239.84$ eV·nm turns a wavelength in nanometres into a photon energy in electronvolts: divide 1239.84 by the wavelength. And $h/e = 4.135667696 \\times 10^{-15}$ V·s, the Planck constant divided by the charge of the electron, is the slope of the stopping voltage against frequency in the [[term:photoelectric-effect|photoelectric effect]].",
          he: "",
        },
      ],
    },
    {
      title: { en: "How h was measured", he: "" },
      blocks: [
        {
          en: "Planck got the first value from the spectrum of a hot body. Two measured numbers, the constant of Wien's displacement law and the Stefan–Boltzmann constant, gave him both $h$ and Boltzmann's $k$. He found $h = 6.55 \\times 10^{-34}$ J·s, about 1% below the modern value. The story is on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "",
        },
        {
          en: "The first direct measurement came from light knocking electrons out of metal. Einstein predicted in 1905 that the energy needed to stop the fastest electrons rises in a straight line with the frequency of the light, with slope $h/e$ for every metal. [[person:robert-millikan|Robert Millikan]], who doubted Einstein's light quanta, worked on the experiment for years and in 1916 confirmed the straight line, finding $h = 6.57 \\times 10^{-34}$ J·s. The topic page [[/quantum/the-photoelectric-effect|the photoelectric effect]] goes through it.",
          he: "",
        },
        {
          scene: "StoppingVoltageScene",
          caption: {
            en: "Stopping voltage against frequency: the slope of every line is h/e. Each metal starts at its own threshold frequency, but all four lines are parallel, rising by 4.136 × 10⁻¹⁵ V for every hertz. Measuring that slope measures the Planck constant.",
            he: "",
          },
        },
        {
          en: "Late twentieth-century measurements used electrical effects that depend on $h$ exactly: the Josephson effect in superconductors and the quantum Hall effect. The most precise came from the watt balance, invented by Bryan Kibble at the National Physical Laboratory in Britain in 1975 and renamed the Kibble balance after his death. It weighs a mass against the force on a current-carrying coil in a magnetic field and expresses the result through $h$. Together with counting the atoms in nearly perfect spheres of silicon-28, Kibble balances pinned $h$ to about 1 part in 100 million by 2017.",
          he: "",
        },
      ],
    },
    {
      title: { en: "The constant that defines the kilogram", he: "" },
      blocks: [
        {
          en: "Until 2019 the kilogram was a cylinder of platinum and iridium kept in a vault near Paris, and $h$ was a measured quantity with an uncertainty. On 16 November 2018 the General Conference on Weights and Measures voted to turn this around. From 20 May 2019, $h$ has the exact value $6.62607015 \\times 10^{-34}$ J·s, and since a joule-second is a kilogram times metres squared per second, the kilogram follows from $h$, the metre and the second. A Kibble balance is now a way of making a kilogram, not of measuring $h$.",
          he: "",
        },
        {
          en: "The same revision fixed the [[term:boltzmann-constant|Boltzmann constant]], the electron charge and the Avogadro constant. The digits of $h$ were chosen from the 2017 special CODATA adjustment, $6.626070150(69) \\times 10^{-34}$ J·s, so that a kilogram stayed the same mass across the change. Planck himself had proposed in 1899 a system of natural units built from $h$, the speed of light and the constant of gravitation, the [[term:planck-scale|Planck scale]].",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E = h\\nu = \\frac{hc}{\\lambda}",
      text: {
        en: "The energy of one quantum of light of frequency ν or wavelength λ. With hc = 1239.84 eV·nm, light at 620 nm carries 2.00 eV per photon.",
        he: "",
      },
      topic: BBR,
    },
    {
      tex: "h = 6.62607015\\times10^{-34}\\ \\mathrm{J\\,s},\\qquad \\hbar = \\frac{h}{2\\pi} = 1.054571817\\ldots\\times10^{-34}\\ \\mathrm{J\\,s}",
      text: {
        en: "The exact SI value since 20 May 2019, and the reduced Planck constant ħ used with angular frequencies. In electronvolts, h = 4.135667696 × 10⁻¹⁵ eV·s.",
        he: "",
      },
      topic: BBR,
    },
    {
      tex: "eV_s = h\\nu - \\varphi",
      text: {
        en: "Einstein's photoelectric equation: the stopping voltage V_s rises with frequency with slope h/e, whatever the work function φ of the metal. Millikan measured h this way in 1916.",
        he: "",
      },
      topic: PE,
    },
    {
      tex: "p = \\frac{h}{\\lambda}",
      text: {
        en: "The momentum of a photon of wavelength λ. The same h sets the momentum kick that light gives to an electron in Compton scattering.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-momentum-of-light" },
    },
    {
      tex: "L = n\\,\\frac{h}{2\\pi} = n\\hbar,\\qquad n = 1, 2, 3, \\ldots",
      text: {
        en: "Bohr's rule of 1913 for the angular momentum of the electron in hydrogen. It fixes the radius of the atom and its energy levels.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "The energy of one photon across the spectrum", he: "" },
    intro: {
      en: "E = hc/λ for typical wavelengths, with the exact SI values of h and c. One electronvolt is 1.602176634 × 10⁻¹⁹ J.",
      he: "",
    },
    header: [
      { en: "Light", he: "" },
      { en: "Wavelength", he: "" },
      { en: "Frequency", he: "" },
      { en: "Photon energy", he: "" },
    ],
    rows: [
      [{ en: "FM radio", he: "" }, "3.0 m", "100 MHz", "4.1 × 10⁻⁷ eV"],
      [{ en: "Microwave oven, Wi-Fi", he: "" }, "12 cm", "2.45 GHz", "1.0 × 10⁻⁵ eV"],
      [{ en: "Peak of the microwave background", he: "" }, "1.06 mm", "282 GHz", "1.2 meV"],
      [{ en: "Thermal infrared, warm body", he: "" }, "10 µm", "30 THz", "0.124 eV"],
      [{ en: "Red light", he: "" }, "700 nm", "428 THz", "1.77 eV"],
      [{ en: "Green laser pointer", he: "" }, "532 nm", "564 THz", "2.33 eV"],
      [{ en: "Violet light", he: "" }, "400 nm", "749 THz", "3.10 eV"],
      [{ en: "Germicidal ultraviolet lamp", he: "" }, "254 nm", "1.18 PHz", "4.89 eV"],
      [{ en: "Medical X-rays", he: "" }, "0.1 nm", "3.0 × 10¹⁸ Hz", "12.4 keV"],
    ],
  },
  timeline: [
    {
      year: "1900",
      title: { en: "Energy elements hν", he: "" },
      text: {
        en: "On 14 December [[person:max-planck|Max Planck]] presents his derivation of the black-body spectrum to the German Physical Society, with a new constant h. From the data he gets 6.55 × 10⁻³⁴ J·s.",
        he: "",
      },
    },
    {
      year: "1905",
      title: { en: "Light quanta", he: "" },
      text: {
        en: "[[person:albert-einstein|Albert Einstein]] proposes that light itself comes in quanta of energy hν, and predicts the straight-line law of the photoelectric effect.",
        he: "",
      },
    },
    {
      year: "1913",
      title: { en: "h in the atom", he: "" },
      text: {
        en: "[[person:niels-bohr|Niels Bohr]] makes h/2π the unit of the electron's angular momentum in hydrogen, and with it explains the hydrogen spectrum.",
        he: "",
      },
    },
    {
      year: "1916",
      title: { en: "Millikan measures h directly", he: "" },
      text: {
        en: "[[person:robert-millikan|Robert Millikan]] publishes the photoelectric slope h/e for sodium and lithium and finds h = 6.57 × 10⁻³⁴ J·s.",
        he: "",
      },
    },
    {
      year: "1919",
      title: { en: "Nobel Prize for the quantum", he: "" },
      text: {
        en: "Planck receives the Nobel Prize in Physics for 1918, for his discovery of energy quanta.",
        he: "",
      },
    },
    {
      year: "1975",
      title: { en: "The watt balance", he: "" },
      text: {
        en: "Bryan Kibble at the National Physical Laboratory invents the moving-coil balance that will measure h to parts in a hundred million.",
        he: "",
      },
    },
    {
      year: "2018–2019",
      title: { en: "h becomes exact", he: "" },
      text: {
        en: "On 16 November 2018 the General Conference on Weights and Measures fixes h at 6.62607015 × 10⁻³⁴ J·s. The new SI, with the kilogram defined through h, takes effect on 20 May 2019.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the value of the Planck constant?", he: "" },
      answer: {
        en: "Exactly 6.62607015 × 10⁻³⁴ joule-seconds, by definition of the SI since 2019. In electronvolts it is 4.135667696 × 10⁻¹⁵ eV·s, and the reduced constant ħ = h/2π is 1.054571817 × 10⁻³⁴ J·s.",
        he: "",
      },
    },
    {
      question: { en: "What does the Planck constant mean in simple terms?", he: "" },
      answer: {
        en: "It is the exchange rate between frequency and energy for light and matter. Multiply a frequency by h and you get the smallest amount of energy that light of that frequency can carry.",
        he: "",
      },
    },
    {
      question: { en: "Why is the Planck constant exact now?", he: "" },
      answer: {
        en: "Because in 2019 the SI was redefined so that h has a fixed value and the kilogram is derived from it. What used to be a measurement of h is now a way of realising the kilogram.",
        he: "",
      },
    },
    {
      question: { en: "What is the difference between h and ħ?", he: "" },
      answer: {
        en: "ħ (h-bar) is h divided by 2π. It is used when frequencies are written as angular frequencies, E = ħω, and as the unit of angular momentum. The physics is the same; only the bookkeeping of 2π differs.",
        he: "",
      },
    },
    {
      question: { en: "How can the Planck constant be measured in a school lab?", he: "" },
      answer: {
        en: "With the photoelectric effect, or more simply with LEDs of several colours: the voltage at which each one starts to glow is roughly hc/(eλ). Plotting it against 1/λ gives a slope near hc/e.",
        he: "",
      },
    },
  ],
  related: [
    "photon",
    "planck-radiation-law",
    "photoelectric-effect",
    "stopping-voltage",
    "electron-volt",
    "boltzmann-constant",
    "planck-scale",
    "bohr-model",
    "black-body",
  ],
  links: [
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?h",
      label: { en: "Planck constant, exact SI value", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://www.nist.gov/si-redefinition/kilogram-kibble-balance",
      label: { en: "The Kibble balance and the kilogram", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://www.bipm.org/en/publications/si-brochure",
      label: { en: "The SI Brochure, with the defining constants of 2019", he: "" },
      publisher: "BIPM",
    },
    {
      url: "https://doi.org/10.1103/PhysRev.7.355",
      label: { en: "Millikan (1916), A direct photoelectric determination of Planck's h", he: "" },
      publisher: "Physical Review",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1918/planck/facts/",
      label: { en: "Max Planck, Nobel Prize in Physics 1918", he: "" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://en.wikipedia.org/wiki/Bryan_Kibble",
      label: { en: "Bryan Kibble and the invention of the watt balance in 1975", he: "" },
      publisher: "Wikipedia",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-2-photoelectric-effect",
      label: { en: "The photoelectric effect and the slope h/e", he: "" },
      publisher: "OpenStax",
    },
  ],
};
