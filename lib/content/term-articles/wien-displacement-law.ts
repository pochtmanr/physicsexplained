import type { TermArticle } from "./types";

const BBR = { branchSlug: "quantum", topicSlug: "black-body-radiation" } as const;

export const wienDisplacementLaw: TermArticle = {
  seo: {
    title: {
      en: "Wien's Displacement Law: Peak Wavelength and Temperature",
      he: "",
    },
    description: {
      en: "Wien's law λ_max = b/T: the hotter a body, the shorter the wavelength it radiates most. The constant, examples from skin to stars, and the frequency peak.",
      he: "",
    },
  },
  definition: [
    {
      en: "Wien's displacement law says that the wavelength at which a [[term:black-body|black body]] radiates most strongly is inversely proportional to its absolute [[term:temperature|temperature]]: $\\lambda_{\\max} = b/T$, with $b = 2.897771955 \\times 10^{-3}$ m·K. Double the temperature and the peak moves to half the wavelength.",
      he: "",
    },
    {
      en: "A body at room temperature, about 300 K, peaks near 9.7 µm, deep in the infrared. A lamp filament at 2800 K peaks near 1.0 µm, still just outside the visible band. The surface of the Sun, at 5772 K, peaks at 502 nm, in the middle of what the eye can see. The cosmic microwave background, at 2.725 K, peaks at 1.06 mm. *Displacement* refers to the way the whole spectrum shifts along the wavelength axis as the temperature changes.",
      he: "",
    },
    {
      scene: "PlanckSpectrumScene",
      caption: {
        en: "The peak of the black-body spectrum moves as the temperature changes. The dot and the dashed line mark λ_max = b/T. Slide from the Sun's 5780 K down to 3000 K and the peak moves from 501 nm to about 966 nm; at 300 K it is at 9.66 µm, ten times farther out.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "Reading temperature from light", he: "" },
      blocks: [
        {
          en: "Turned around, the law is a thermometer that works at a distance: $T = b/\\lambda_{\\max}$. Find where the spectrum of a glowing object is brightest and you have its temperature. Astronomers use it for stars, whose spectra are close to black-body curves; industrial pyrometers use the same physics to read the temperature of molten steel and glass without touching them.",
          he: "",
        },
        {
          en: "It also explains why thermal cameras work in the band from about 8 to 14 µm. People, animals, buildings and roads, at 270 to 310 K, radiate most strongly near 10 µm, and the air is fairly transparent there. A star of 3500 K such as Betelgeuse peaks in the near infrared and looks reddish; one of 10 000 K such as Sirius peaks in the ultraviolet and looks bluish white.",
          he: "",
        },
        {
          scene: "GlowColorScene",
          caption: {
            en: "Temperature and the colour of a glow. The ball shows the colour of a black body at fixed brightness, the inset the visible slice of its spectrum with the peak marked. Below about 970 K the peak lies beyond 3 µm and an arrow gives its value.",
            he: "",
          },
        },
        {
          en: "The colour that the eye sees is not simply the colour of the peak wavelength. What matters is how the spectrum slopes across the narrow visible band. The Sun peaks at 502 nm, but its spectrum is nearly flat from 400 nm to 700 nm, so its light looks white, not green.",
          he: "",
        },
      ],
    },
    {
      title: { en: "Where the law comes from", he: "" },
      blocks: [
        {
          en: "[[person:wilhelm-wien|Wilhelm Wien]] found the law in 1893, seven years before anyone knew the full shape of the spectrum. He imagined radiation in a cavity with mirror walls, slowly compressed by a moving piston. Each reflection from the moving mirror shifts the wavelength by the Doppler effect, while thermodynamics says how the temperature rises during the compression. Together they show that compressing the cavity stretches the whole spectrum by a common factor: every feature, the peak included, moves in proportion to $1/T$. The constant $b$ had to be measured; [[person:otto-lummer|Otto Lummer]] and Ernst Pringsheim found about $2.94 \\times 10^{-3}$ m·K in 1899.",
          he: "",
        },
        {
          en: "Today the law follows by finding the maximum of [[term:planck-radiation-law|Planck's radiation law]]. With $x = hc/\\lambda k_{\\mathrm B}T$, setting the slope to zero gives $x = 5(1 - e^{-x})$, whose solution is $x = 4.965114\\ldots$ So $b = hc/(4.965\\,k_{\\mathrm B})$, fixed exactly by the [[term:planck-constant|Planck constant]], the speed of light and the [[term:boltzmann-constant|Boltzmann constant]]. In 1900 Planck ran this the other way, using the measured $b$ to find the ratio $h/k$. The derivation is on the topic page [[/quantum/black-body-radiation|black-body radiation]].",
          he: "",
        },
        {
          heading: { en: "Two different peaks", he: "" },
        },
        {
          en: "The peak depends on how the spectrum is plotted. Per unit frequency the maximum lies at $\\nu_{\\max} = 5.879 \\times 10^{10}$ Hz/K $\\times\\, T$, where $h\\nu/k_{\\mathrm B}T = 2.821$. For the Sun that is $3.39 \\times 10^{14}$ Hz, which corresponds to a wavelength of 883 nm, not 502 nm. For the microwave background the two peaks are at 1.06 mm and 160 GHz (1.87 mm). Neither peak is more physical than the other: an interval of one hertz and an interval of one nanometre cover different stretches of the spectrum. What does not depend on the choice is the scaling: every feature moves in proportion to $1/T$.",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "\\lambda_{\\max} = \\frac{b}{T},\\qquad b = 2.897771955\\times10^{-3}\\ \\mathrm{m\\,K}",
      text: {
        en: "Wien's displacement law for the spectrum per unit wavelength. T is the absolute temperature in kelvins. Handy form: λ_max in micrometres is 2898 divided by T.",
        he: "",
      },
      topic: BBR,
    },
    {
      tex: "b = \\frac{hc}{x_\\lambda k_{\\mathrm B}},\\qquad x_\\lambda = 5\\left(1 - e^{-x_\\lambda}\\right) \\;\\Rightarrow\\; x_\\lambda = 4.965114\\ldots",
      text: {
        en: "Where the constant comes from: the maximum of Planck's law per unit wavelength, written in terms of x = hc/(λk_BT).",
        he: "",
      },
      topic: BBR,
    },
    {
      tex: "\\nu_{\\max} = \\frac{x_\\nu k_{\\mathrm B}}{h}\\,T = 5.879\\times10^{10}\\ \\mathrm{Hz\\,K^{-1}}\\times T,\\qquad x_\\nu = 2.821439\\ldots",
      text: {
        en: "The peak of the spectrum per unit frequency. It does not correspond to λ_max: c/ν_max is 1.76 times longer.",
        he: "",
      },
      topic: BBR,
    },
    {
      tex: "T = \\frac{b}{\\lambda_{\\max}}",
      text: {
        en: "The law used as a thermometer. A star whose spectrum peaks at 290 nm has a surface near 10 000 K.",
        he: "",
      },
      topic: BBR,
    },
  ],
  table: {
    title: { en: "Peak wavelengths from the microwave sky to hot stars", he: "" },
    intro: {
      en: "Computed for ideal black bodies from λ_max = b/T and ν_max = 5.879 × 10¹⁰ Hz/K × T. Real objects are only approximately black, so the peaks are approximate too.",
      he: "",
    },
    header: [
      { en: "Body", he: "" },
      { en: "Temperature", he: "" },
      { en: "Peak per wavelength", he: "" },
      { en: "Peak per frequency", he: "" },
      { en: "Band of the peak", he: "" },
    ],
    rows: [
      [{ en: "Cosmic microwave background", he: "" }, "2.725 K", "1.06 mm", "160 GHz", { en: "Microwave", he: "" }],
      [{ en: "Liquid nitrogen", he: "" }, "77 K", "37.6 µm", "4.5 THz", { en: "Far infrared", he: "" }],
      [{ en: "Earth's surface", he: "" }, "288 K", "10.1 µm", "17 THz", { en: "Thermal infrared", he: "" }],
      [{ en: "Human body", he: "" }, "310 K", "9.3 µm", "18 THz", { en: "Thermal infrared", he: "" }],
      [{ en: "Lamp filament", he: "" }, "2800 K", "1.03 µm", "165 THz", { en: "Near infrared", he: "" }],
      [{ en: "Betelgeuse", he: "" }, "3600 K", "805 nm", "212 THz", { en: "Near infrared", he: "" }],
      [{ en: "Surface of the Sun", he: "" }, "5772 K", "502 nm", "339 THz", { en: "Visible", he: "" }],
      [{ en: "Sirius A", he: "" }, "9940 K", "292 nm", "584 THz", { en: "Ultraviolet", he: "" }],
      [{ en: "Rigel", he: "" }, "12 100 K", "239 nm", "711 THz", { en: "Ultraviolet", he: "" }],
    ],
  },
  timeline: [
    {
      year: "1893",
      title: { en: "The displacement law", he: "" },
      text: {
        en: "[[person:wilhelm-wien|Wilhelm Wien]] shows from thermodynamics and the Doppler effect that heating a black body shifts its whole spectrum in proportion to 1/T.",
        he: "",
      },
    },
    {
      year: "1896",
      title: { en: "Wien's distribution law", he: "" },
      text: {
        en: "Wien proposes a formula for the whole spectrum. It fits short wavelengths well and fails in the far infrared.",
        he: "",
      },
    },
    {
      year: "1899",
      title: { en: "The constant measured", he: "" },
      text: {
        en: "[[person:otto-lummer|Otto Lummer]] and Ernst Pringsheim, measuring cavity radiation in Berlin, confirm the law and find b near 2.94 × 10⁻³ m·K.",
        he: "",
      },
    },
    {
      year: "1900",
      title: { en: "b gives h/k", he: "" },
      text: {
        en: "[[person:max-planck|Max Planck]] uses the measured b and the Stefan–Boltzmann constant to obtain the first values of h and of Boltzmann's constant.",
        he: "",
      },
    },
    {
      year: "1911",
      title: { en: "Nobel Prize", he: "" },
      text: {
        en: "Wien receives the Nobel Prize in Physics for his discoveries regarding the laws governing the radiation of heat.",
        he: "",
      },
    },
    {
      year: "2019",
      title: { en: "An exact constant", he: "" },
      text: {
        en: "With h, c and the Boltzmann constant fixed exactly in the revised SI, b = 2.897771955… × 10⁻³ m·K is no longer measured but calculated.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "What does Wien's displacement law state?", he: "" },
      answer: {
        en: "That the peak wavelength of a black body's spectrum equals a constant divided by its absolute temperature, λ_max = 2.898 × 10⁻³ m·K / T. Hotter bodies peak at shorter wavelengths.",
        he: "",
      },
    },
    {
      question: { en: "What is the value of Wien's constant?", he: "" },
      answer: {
        en: "b = 2.897771955 × 10⁻³ m·K, or about 2898 µm·K. It follows exactly from h, c and the Boltzmann constant, all fixed in the SI since 2019.",
        he: "",
      },
    },
    {
      question: { en: "If the Sun peaks at green light, why is it not green?", he: "" },
      answer: {
        en: "Because the eye responds to the whole visible part of the spectrum, and the Sun's spectrum is nearly flat across it. Equal amounts of all visible wavelengths look white. The peak's position barely affects the colour.",
        he: "",
      },
    },
    {
      question: { en: "How do astronomers use Wien's law?", he: "" },
      answer: {
        en: "To estimate the surface temperatures of stars from where their spectra are brightest, or from their colour. Cool stars peak in the infrared, hot stars in the ultraviolet.",
        he: "",
      },
    },
    {
      question: { en: "Does Wien's law use Celsius or kelvin?", he: "" },
      answer: {
        en: "Kelvin, always. The law is about absolute temperature. A body at 27 °C is at 300 K, and its peak is 2898 µm·K ÷ 300 K = 9.7 µm.",
        he: "",
      },
    },
  ],
  related: [
    "planck-radiation-law",
    "black-body",
    "em-spectrum",
    "temperature",
    "rayleigh-jeans-law",
    "ultraviolet-catastrophe",
    "planck-constant",
    "cosmic-microwave-background",
    "wavelength",
  ],
  links: [
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?bwien",
      label: { en: "Wien wavelength displacement law constant, CODATA value", he: "" },
      publisher: "NIST",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1911/wien/facts/",
      label: { en: "Wilhelm Wien, Nobel Prize in Physics 1911", he: "" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation",
      label: { en: "Blackbody radiation, with Wien's law worked out", he: "" },
      publisher: "OpenStax",
    },
    {
      url: "https://www.nobelprize.org/uploads/2018/06/mather_lecture.pdf",
      label: { en: "John Mather's Nobel lecture: the black-body spectrum of the microwave background", he: "" },
      publisher: "Nobel Prize",
    },
    {
      url: "https://en.wikipedia.org/wiki/Wien%27s_displacement_law",
      label: { en: "Wien's displacement law: derivation and the frequency form", he: "" },
      publisher: "Wikipedia",
    },
  ],
};
