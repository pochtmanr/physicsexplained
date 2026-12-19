import type { TermArticle } from "./types";

export const correspondencePrinciple: TermArticle = {
  seo: {
    title: {
      en: "Correspondence Principle: Quantum Meets Classical",
      he: "",
    },
    description: {
      en: "What Bohr's correspondence principle says, how hydrogen's quantum jumps turn into classical radiation at large n, and how it led to matrix mechanics.",
      he: "",
    },
  },
  definition: [
    {
      en: "The correspondence principle says that quantum theory must agree with classical physics wherever classical physics is known to work, usually in the limit of large quantum numbers. Niels Bohr made it the guide for building the early quantum theory of atoms.",
      he: "",
    },
    {
      en: "In Bohr's model of hydrogen the frequency of light from the jump $n \\to n - 1$ is, for large $n$, almost exactly the frequency at which the electron goes round orbit $n$. That is the frequency at which a classical charge on that orbit would radiate. Between high orbits, quantum jumps imitate a classical antenna; between low ones they do not resemble it at all.",
      he: "",
    },
    {
      scene: "BohrCorrespondenceScene",
      caption: {
        en: "Photon frequency over the classical orbital frequency, against n. The ratio is 3 for the jump 2 → 1 and falls towards 1 as n grows. Choose Δn = 2 or 3: those jumps match the second and third harmonics of the orbit.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "The matching in hydrogen", he: "" },
      blocks: [
        {
          en: "A classical electron on a circle of radius $r$ at speed $v$ radiates at its orbital frequency $f = v/2\\pi r$, and on an elliptical orbit also at the whole multiples $2f, 3f, \\dots$, the harmonics. In Bohr's model the orbital frequency of level $n$ is $f_n = 2R_\\infty c/n^3$, about $6.58 \\times 10^{15}$ Hz on the innermost orbit.",
          he: "",
        },
        {
          en: "The photon from $n$ to $n - 1$ has $\\nu = R_\\infty c\\,[1/(n-1)^2 - 1/n^2]$. For large $n$ the bracket is close to $2/n^3$, and $\\nu$ approaches $f_n$; the difference shrinks as $3/(2n)$. In fact $\\nu$ always lies between the orbital frequencies of the two orbits, the one the electron leaves and the one it reaches. A jump of $\\Delta n$ levels gives, in the same limit, the harmonic $\\Delta n \\cdot f_n$. The figure shows all three.",
          he: "",
        },
        {
          en: "[[person:niels-bohr|Bohr]] turned this around in 1913. Not yet knowing the energy levels, he required that at large $n$ the light from neighbouring orbits should have the classical frequency. That fixed the constant in his energy formula and gave the [[term:rydberg-formula|Rydberg constant]] from $e$, $m_e$, $h$ and $c$. The rule $L = n\\hbar$ that textbooks start from was, in his first paper, one consequence among several.",
          he: "",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "Bohr's orbits with the electron going round, slowed down. On n = 1 it turns once every 1.5 × 10⁻¹⁶ s, and the period grows as n³. Click the outer orbit and compare how slowly it turns there with the photon it sends out.",
            he: "",
          },
        },
      ],
    },
    {
      title: { en: "A tool for guessing", he: "" },
      blocks: [
        {
          en: "From 1918 Bohr used the principle less as a check than as a way to find rules nobody knew. In *On the Quantum Theory of Line-Spectra* he matched each quantum jump to one harmonic in the classical motion. If a harmonic is missing from the classical orbit, the matching jump should not happen: that gave selection rules. If a harmonic is strong, the matching line should be bright: Hendrik Kramers used this in 1919 to estimate the intensities of hydrogen lines.",
          he: "",
        },
        {
          en: "Bohr gave the principle its name in 1920, in an address to the Physical Society in Berlin. Arnold Sommerfeld called it Bohr's magic wand. It worked, but only roughly, and only by borrowing orbits that were known to be wrong.",
          he: "",
        },
        {
          en: "Werner Heisenberg's paper of July 1925, which founded matrix mechanics, came straight out of this programme. He kept the link between each jump and one Fourier component of the motion and dropped the orbits altogether, writing the theory in terms of the arrays of jump frequencies and amplitudes that can be observed. Those arrays became matrices.",
          he: "",
        },
      ],
    },
    {
      title: { en: "The principle today", he: "" },
      blocks: [
        {
          en: "In its modern, broader sense the principle says that classical mechanics is a limit of quantum mechanics: of large quantum numbers, of actions large compared with $h$, of many quanta in one state. Paul Ehrenfest showed in 1927 that the average position and momentum of a quantum particle obey Newton's equations when the forces change little over the size of its [[term:wave-packet|wave packet]]. A wave packet made of many neighbouring high levels of hydrogen does go round the nucleus at the classical frequency, as experiments with highly excited atoms have shown.",
          he: "",
        },
        {
          en: "Nature runs the test every day. Clouds of ionised gas in the Milky Way are full of hydrogen atoms recombining into levels around $n = 100$, each a micrometre across. Their jumps give radio lines. The line from $n = 110$ to 109, called H109α, arrives at 5008.9 MHz, and the electron on Bohr's orbit 110 would go round 4943 million times a second: quantum and classical agree to 1.4%.",
          he: "",
        },
        {
          en: "The limit is subtle. Large systems do not lose interference automatically, and entanglement does not fade with size. Why everyday objects look classical is now explained mostly by decoherence, the leaking of quantum phase into the environment. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] shows the principle where it began.",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "f_n = \\frac{v_n}{2\\pi r_n} = \\frac{2R_\\infty c}{n^3}",
      text: {
        en: "Orbital frequency of the electron on Bohr orbit n, the frequency a classical charge on that orbit would radiate at.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\nu_{n \\to n-1} = R_\\infty c\\left(\\frac{1}{(n-1)^2} - \\frac{1}{n^2}\\right) = R_\\infty c\\,\\frac{2n-1}{n^2(n-1)^2}",
      text: {
        en: "Frequency of the photon from a jump of one level, from Bohr's energy levels.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\frac{\\nu_{n \\to n-1}}{f_n} = \\frac{n(2n-1)}{2(n-1)^2} = 1 + \\frac{3}{2n} + \\dots \\;\\to\\; 1",
      text: {
        en: "How fast quantum and classical agree: 3 for n = 2, 1.17 for n = 10, 1.015 for n = 100.",
        he: "",
      },
    },
    {
      tex: "\\frac{d}{dt}\\langle x\\rangle = \\frac{\\langle p\\rangle}{m}, \\qquad \\frac{d}{dt}\\langle p\\rangle = \\left\\langle -\\frac{\\partial V}{\\partial x} \\right\\rangle",
      text: {
        en: "Ehrenfest's theorem: quantum averages follow Newton's laws, exactly when the force is the same across the wave packet and nearly when it changes little.",
        he: "",
      },
    },
  ],
  table: {
    title: { en: "Quantum jump against classical orbit in hydrogen", he: "" },
    intro: {
      en: "Computed from the Bohr model with R∞ (CODATA 2018). The ratio is the same for any nuclear mass. With the proton's mass, the jump 110 → 109 gives 5008.9 MHz, the observed frequency of the radio line H109α.",
      he: "",
    },
    header: [
      { en: "Upper level n", he: "" },
      { en: "Orbital frequency fₙ", he: "" },
      { en: "Photon frequency, n → n − 1", he: "" },
      { en: "Ratio", he: "" },
    ],
    rows: [
      ["2", "822.5 THz", "2467 THz", "3.000"],
      ["3", "243.7 THz", "456.9 THz", "1.875"],
      ["5", "52.64 THz", "74.02 THz", "1.406"],
      ["10", "6.580 THz", "7.717 THz", "1.173"],
      ["20", "822.5 GHz", "888.5 GHz", "1.080"],
      ["50", "52.64 GHz", "54.26 GHz", "1.031"],
      ["100", "6.580 GHz", "6.680 GHz", "1.015"],
      ["110", "4.943 GHz", "5.012 GHz", "1.014"],
      ["1000", "6.580 MHz", "6.590 MHz", "1.0015"],
    ],
  },
  timeline: [
    {
      year: "1913",
      title: { en: "Fixing hydrogen's levels", he: "" },
      text: {
        en: "[[person:niels-bohr|Bohr]] requires agreement with classical radiation at large n and obtains the Rydberg constant.",
        he: "",
      },
    },
    {
      year: "1918",
      title: { en: "On the Quantum Theory of Line-Spectra", he: "" },
      text: {
        en: "Bohr matches each quantum jump to a harmonic of the classical motion and derives selection rules.",
        he: "",
      },
    },
    {
      year: "1919",
      title: { en: "Intensities", he: "" },
      text: {
        en: "Hendrik Kramers, in his doctoral thesis, uses the matching to estimate how bright hydrogen's lines are.",
        he: "",
      },
    },
    {
      year: "1920",
      title: { en: "The name", he: "" },
      text: {
        en: "In an address to the Physical Society in Berlin on 27 April, Bohr calls it the correspondence principle.",
        he: "",
      },
    },
    {
      year: "1925",
      title: { en: "Matrix mechanics", he: "" },
      text: {
        en: "Werner Heisenberg keeps the correspondence between jumps and Fourier components and drops the orbits.",
        he: "",
      },
    },
    {
      year: "1927",
      title: { en: "Ehrenfest's theorem", he: "" },
      text: {
        en: "Paul Ehrenfest shows that quantum averages obey Newton's equations.",
        he: "",
      },
    },
    {
      year: "1965",
      title: { en: "Radio lines from big atoms", he: "" },
      text: {
        en: "Bertil Höglund and Peter Mezger detect H109α at 5009 MHz in nebulae, a jump between levels where quantum and classical frequencies nearly agree.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is the correspondence principle in simple terms?", he: "" },
      answer: {
        en: "The rule that quantum physics must give the same answers as classical physics for large, everyday systems. In an atom that means very high energy levels, where the steps between levels are tiny.",
        he: "",
      },
    },
    {
      question: { en: "Who came up with the correspondence principle?", he: "" },
      answer: {
        en: "Niels Bohr. He used the idea in his 1913 papers on the hydrogen atom, developed it from 1918 and named it in 1920.",
        he: "",
      },
    },
    {
      question: { en: "Does classical physics emerge from quantum physics at large n?", he: "" },
      answer: {
        en: "For frequencies, yes: in hydrogen the jump n → n − 1 gives almost the orbital frequency when n is large. For the full classical picture the electron must be in a wave packet of many levels; a single high stationary state is still spread around the nucleus and does not move.",
        he: "",
      },
    },
    {
      question: { en: "How is the correspondence principle used today?", he: "" },
      answer: {
        en: "As a check on any new theory, which must reduce to the old one where the old one works, and through semiclassical methods that build approximate quantum answers from classical orbits, as in highly excited atoms and molecules.",
        he: "",
      },
    },
  ],
  related: [
    "bohr-model",
    "quantum-number",
    "stationary-state",
    "energy-level",
    "wave-packet",
    "harmonic-series",
    "larmor-formula",
  ],
  links: [
    {
      url: "https://plato.stanford.edu/entries/bohr-correspondence/",
      label: { en: "Bohr's correspondence principle", he: "" },
      publisher: "Stanford Encyclopedia of Philosophy",
    },
    {
      url: "https://www.gutenberg.org/ebooks/47464",
      label: { en: "N. Bohr, The Theory of Spectra and Atomic Constitution: Three Essays (1922)", he: "" },
      publisher: "Project Gutenberg",
    },
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1007/BF01328377",
      label: { en: "W. Heisenberg, Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen (1925)", he: "" },
      publisher: "Zeitschrift für Physik",
    },
    {
      url: "https://doi.org/10.1126/science.150.3694.339",
      label: { en: "B. Höglund and P. G. Mezger, Hydrogen emission line n₁₁₀ → n₁₀₉ (1965)", he: "" },
      publisher: "Science",
    },
  ],
};
