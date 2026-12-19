import type { TermArticle } from "./types";

export const quantumNumber: TermArticle = {
  seo: {
    title: {
      en: "Quantum Numbers: n, ℓ, mℓ and ms Explained",
      he: "",
    },
    description: {
      en: "What a quantum number is, the four numbers that label an electron in an atom, the values each can take, and how they build the periodic table.",
      he: "",
    },
  },
  definition: [
    {
      en: "A quantum number is a whole or half-whole number that labels one of the separate values a quantised quantity can take. In hydrogen the principal quantum number $n = 1, 2, 3, \\dots$ picks out one of the atom's energy levels, $E_n = -13.6\\ \\mathrm{eV}/n^2$.",
      he: "",
    },
    {
      en: "Quantities such as the energy of a bound electron or its angular momentum cannot take any value, only certain ones, and the quantum numbers count them off. An electron in an atom needs four: $n$, $\\ell$, $m_\\ell$ and $m_s$. Together they say which [[term:stationary-state|stationary state]] it is in, and the [[term:spectral-line|lines]] of a spectrum can be read as pairs of them, the state the electron left and the one it reached.",
      he: "",
    },
    {
      scene: "BohrTransitionsScene",
      caption: {
        en: "The principal quantum number n in Bohr's model of hydrogen. Each orbit is one value of n, with energy −13.6 eV/n² and radius n²a₀. A jump from one n to another gives one photon; pick the two values.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "Bohr's n", he: "" },
      blocks: [
        {
          en: "The first quantum number was [[person:niels-bohr|Niels Bohr]]'s, in 1913. In his [[term:bohr-model|model]] of hydrogen the electron's angular momentum is a whole multiple of $h/2\\pi$, $L = n\\hbar$, and that whole number fixes everything else: the radius $n^2 a_0$, the speed $\\alpha c/n$ and the energy $-13.6\\ \\mathrm{eV}/n^2$. It is the oldest quantum number and the only one that hydrogen's energy depends on, in Bohr's model and in Schrödinger's.",
          he: "",
        },
        {
          en: "In the spectrum $n$ is visible directly. Every hydrogen line comes from a jump between two values, and the [[term:rydberg-formula|Rydberg formula]] has exactly two whole numbers in it. Lines that end on the same lower value form a series: $n = 1$ the Lyman series in the ultraviolet, $n = 2$ the [[term:balmer-series|Balmer series]] in the visible, $n = 3$ the Paschen series in the infrared.",
          he: "",
        },
        {
          scene: "HydrogenSeriesScene",
          caption: {
            en: "Hydrogen's levels labelled by n, with the lines that end on n = 1, 2 and 3. Each arrow joins two values of n. Choose a series and step the upper level to see the lines crowd towards the limit.",
            he: "",
          },
        },
      ],
    },
    {
      title: { en: "The four numbers of an electron", he: "" },
      blocks: [
        {
          en: "Bohr's circles needed one number. Arnold Sommerfeld's ellipses of 1916 needed more: one for the shape of the orbit and one for its tilt in space. Quantum mechanics, from 1926, kept the idea and changed the meaning. Each number now belongs to a quantity that has a definite value in the state: the energy, the size of the orbital angular momentum, its component along one chosen axis, and the electron's spin along that axis.",
          he: "",
        },
        {
          en: "The principal quantum number $n$ sets the energy and, roughly, the size of the state. The orbital quantum number $\\ell$ runs from 0 to $n - 1$ and sets the orbital angular momentum, $\\sqrt{\\ell(\\ell+1)}\\,\\hbar$; chemists' letters s, p, d, f stand for $\\ell = 0, 1, 2, 3$. The magnetic quantum number $m_\\ell$ runs from $-\\ell$ to $+\\ell$ and gives the component of that angular momentum along an axis, $m_\\ell\\hbar$. The spin quantum number $m_s$ is $+\\tfrac12$ or $-\\tfrac12$.",
          he: "",
        },
        {
          en: "Counting the combinations gives $2n^2$ states for each $n$: 2, 8, 18, 32. In 1925 Wolfgang Pauli proposed that no two electrons in an atom can share all four numbers, the exclusion principle. Filled in order of energy, the states give the lengths of the rows of the periodic table. The fourth, two-valued number was interpreted the same year by George Uhlenbeck and Samuel Goudsmit as the electron's spin.",
          he: "",
        },
      ],
    },
    {
      title: { en: "Labels, not places", he: "" },
      blocks: [
        {
          en: "A quantum number names a state; it is not a position or a path. $n = 2$ in hydrogen means an energy of −3.4 eV, not a circle 0.21 nm across. The 2s state with $\\ell = 0$ has no orbital angular momentum at all, although Bohr's $n = 2$ orbit had $2\\hbar$.",
          he: "",
        },
        {
          en: "Quantum numbers exist because of symmetry. A quantity is conserved and quantised when the system does not change under some operation: turning about any axis for $\\ell$, turning about one axis for $m_\\ell$. When the symmetry is broken, the number can stop being *good*. In a magnetic field space has a preferred direction, states with different $m_\\ell$ get different energies, and lines split, the Zeeman effect.",
          he: "",
        },
        {
          en: "At very large values quantum numbers change so little from one state to the next that the steps blur and classical physics returns: this is the [[term:correspondence-principle|correspondence principle]]. Hydrogen atoms with $n$ above 100 are seen by radio telescopes in the gas between the stars, each one about a micrometre across.",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "E_n = -\\frac{13.6\\ \\mathrm{eV}}{n^2}, \\qquad n = 1, 2, 3, \\dots",
      text: {
        en: "Hydrogen's energy depends only on the principal quantum number, in Bohr's model and in quantum mechanics without fine structure.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "|\\mathbf L| = \\sqrt{\\ell(\\ell+1)}\\,\\hbar, \\qquad \\ell = 0, 1, \\dots, n-1",
      text: {
        en: "Size of the orbital angular momentum for orbital quantum number ℓ. The ground state has ℓ = 0 and no orbital angular momentum.",
        he: "",
      },
    },
    {
      tex: "L_z = m_\\ell\\,\\hbar, \\qquad m_\\ell = -\\ell, \\dots, +\\ell",
      text: {
        en: "Component of the orbital angular momentum along one chosen axis: 2ℓ + 1 possible values.",
        he: "",
      },
    },
    {
      tex: "\\sum_{\\ell=0}^{n-1} 2\\,(2\\ell+1) = 2n^2",
      text: {
        en: "Number of electron states for each n, counting both values of mₛ: 2, 8, 18, 32.",
        he: "",
      },
    },
  ],
  table: {
    title: { en: "The four quantum numbers of an electron in an atom", he: "" },
    intro: {
      en: "Allowed values, what each number fixes, and who introduced it. The old quantum theory had versions of the first three; quantum mechanics gave them their present meaning in 1926.",
      he: "",
    },
    header: [
      { en: "Number", he: "" },
      { en: "Allowed values", he: "" },
      { en: "What it fixes", he: "" },
      { en: "Introduced", he: "" },
    ],
    rows: [
      [
        { en: "Principal, n", he: "" },
        "1, 2, 3, …",
        { en: "energy and size", he: "" },
        { en: "Bohr, 1913", he: "" },
      ],
      [
        { en: "Orbital, ℓ", he: "" },
        "0 … n − 1",
        { en: "size of orbital angular momentum, shape (s, p, d, f)", he: "" },
        { en: "Sommerfeld, 1916", he: "" },
      ],
      [
        { en: "Magnetic, mℓ", he: "" },
        "−ℓ … +ℓ",
        { en: "orbital angular momentum along an axis", he: "" },
        { en: "Sommerfeld, 1916", he: "" },
      ],
      [
        { en: "Spin, mₛ", he: "" },
        "−½, +½",
        { en: "spin along an axis", he: "" },
        { en: "Pauli; Uhlenbeck and Goudsmit, 1925", he: "" },
      ],
    ],
  },
  timeline: [
    {
      year: "1913",
      title: { en: "The first quantum number", he: "" },
      text: {
        en: "[[person:niels-bohr|Bohr]] labels hydrogen's allowed orbits with the whole number n.",
        he: "",
      },
    },
    {
      year: "1916",
      title: { en: "Shape and tilt", he: "" },
      text: {
        en: "Arnold Sommerfeld adds numbers for the shape and the orientation of elliptical orbits.",
        he: "",
      },
    },
    {
      year: "1922",
      title: { en: "Space quantisation seen", he: "" },
      text: {
        en: "[[person:otto-stern|Otto Stern]] and Walther Gerlach send silver atoms through an uneven magnetic field and see the beam split in two: angular momentum along an axis takes only separate values.",
        he: "",
      },
    },
    {
      year: "1925",
      title: { en: "A fourth number and the exclusion principle", he: "" },
      text: {
        en: "Wolfgang Pauli adds a two-valued number and states that no two electrons share all four. Uhlenbeck and Goudsmit read it as spin.",
        he: "",
      },
    },
    {
      year: "1926",
      title: { en: "Numbers from a wave equation", he: "" },
      text: {
        en: "In Schrödinger's wave mechanics n, ℓ and mℓ come out of the equation for hydrogen, with no extra rules.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "What are the four quantum numbers?", he: "" },
      answer: {
        en: "The principal quantum number n (energy and size), the orbital quantum number ℓ (orbital angular momentum and shape), the magnetic quantum number mℓ (its direction along an axis) and the spin quantum number mₛ (spin up or down).",
        he: "",
      },
    },
    {
      question: { en: "Why can't two electrons have the same quantum numbers?", he: "" },
      answer: {
        en: "That is the Pauli exclusion principle. It follows from the fact that electrons are identical particles of half-whole spin: the wavefunction of two electrons must change sign when they are swapped, and it vanishes if they are in the same state.",
        he: "",
      },
    },
    {
      question: { en: "What does the principal quantum number tell you?", he: "" },
      answer: {
        en: "Mainly the energy: in hydrogen E = −13.6 eV/n², and in larger atoms which shell the electron belongs to. It also sets the size of the state, which grows roughly as n².",
        he: "",
      },
    },
    {
      question: { en: "Is n the same as the orbit number in the Bohr model?", he: "" },
      answer: {
        en: "It is the same number with the same energies, but it no longer means an orbit. In quantum mechanics n labels a stationary state, and several states with different ℓ and mℓ share each value of n.",
        he: "",
      },
    },
  ],
  related: [
    "energy-level",
    "bohr-model",
    "stationary-state",
    "angular-momentum",
    "ground-state",
    "excited-state",
    "rydberg-formula",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1002/andp.19163561702",
      label: { en: "A. Sommerfeld, Zur Quantentheorie der Spektrallinien (1916)", he: "" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1945/pauli/facts/",
      label: { en: "Wolfgang Pauli, Nobel Prize in Physics 1945, for the exclusion principle", he: "" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://doi.org/10.1002/andp.19263840404",
      label: { en: "E. Schrödinger, Quantisierung als Eigenwertproblem, part I (1926)", he: "" },
      publisher: "Annalen der Physik",
    },
  ],
};
