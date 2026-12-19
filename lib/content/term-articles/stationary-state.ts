import type { TermArticle } from "./types";

export const stationaryState: TermArticle = {
  seo: {
    title: {
      en: "Stationary State: Why an Atom Does Not Radiate",
      he: "",
    },
    description: {
      en: "What a stationary state is, why an atom in one gives out no light, how Bohr's postulate became a theorem, and how long excited states really last.",
      he: "",
    },
  },
  definition: [
    {
      en: "A stationary state is a state of an atom, or any quantum system, with one definite energy, in which nothing you can measure changes in time. An atom in a stationary state gives out no light; it radiates only when it passes from one stationary state to another.",
      he: "",
    },
    {
      en: "The photon that leaves carries the difference between the two energies, $h\\nu = E_{\\text{upper}} - E_{\\text{lower}}$. The allowed energies of a bound system are the [[term:energy-level|energy levels]] of the system; for an atom they form a discrete ladder, which is why atoms give out light only at sharp [[term:spectral-line|spectral lines]]. The lowest stationary state is the [[term:ground-state|ground state]] and the rest are [[term:excited-state|excited states]].",
      he: "",
    },
    {
      scene: "BohrTransitionsScene",
      caption: {
        en: "Stationary states of hydrogen, drawn as Bohr's orbits. On any orbit the electron does not radiate; a photon leaves only in the jump. Pick the two levels and read the photon's energy and wavelength.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "Bohr's postulate", he: "" },
      blocks: [
        {
          en: "[[person:niels-bohr|Niels Bohr]] introduced stationary states in 1913, in the first paper of his trilogy on the constitution of atoms. They broke the rules of classical electrodynamics outright. An electron circling a nucleus is accelerating, and by the [[term:larmor-formula|Larmor formula]] it should radiate and spiral inwards in about $10^{-11}$ s. Bohr simply declared that in certain orbits it does not.",
          he: "",
        },
        {
          en: "He offered no mechanism. What he had was success: with the stationary states fixed by one rule, $L = nh/2\\pi$, and light emitted only in jumps between them, his [[term:bohr-model|model]] gave the wavelengths of every hydrogen line and the [[term:rydberg-formula|Rydberg constant]] from the charge and mass of the electron, Planck's constant and the speed of light.",
          he: "",
        },
        {
          en: "The name is apt. In a stationary state the atom does not change. Light comes from a change, the jump, and the frequency of that light has nothing to do with how fast anything goes round; it is set by the energy drop alone. That was what puzzled [[person:ernest-rutherford|Rutherford]], who wrote to Bohr in March 1913 that the electron seemed to have to know beforehand where it was going to stop.",
          he: "",
        },
      ],
    },
    {
      title: { en: "Seen with electrons", he: "" },
      blocks: [
        {
          en: "If an atom can hold energy only in fixed amounts, it should also take energy only in fixed amounts, whatever brings it. In 1914 [[person:james-franck|James Franck]] and [[person:gustav-hertz|Gustav Hertz]] in Berlin sent electrons through mercury vapour. Below about 4.9 eV the electrons bounced off the atoms with no loss; above it they lost almost exactly 4.9 eV in a collision, and the vapour gave out ultraviolet light at 253.7 nm, the wavelength that $hc/4.9\\ \\mathrm{eV}$ predicts.",
          he: "",
        },
        {
          scene: "MercuryLevelsScene",
          caption: {
            en: "The lowest stationary states of mercury, on an energy axis. Raise the electron's energy: nothing can be excited below 4.67 eV, and each level comes within reach only when the electron has at least its energy.",
            he: "",
          },
        },
        {
          en: "Franck and Hertz at first took 4.9 eV for the energy needed to ionise mercury. Bohr argued in 1915 that it was the step to mercury's first radiating excited state, and the reading that won was his. Their current curve, with a dip every 4.9 V or so, is the most direct evidence that atoms have stationary states at all. The details, the offset of the first dip and the slowly widening gaps, are in the [[/quantum/the-franck-hertz-experiment|topic on the Franck–Hertz experiment]].",
          he: "",
        },
        {
          scene: "FranckHertzCurveScene",
          caption: {
            en: "Collector current of a mercury tube against accelerating voltage. Each dip is the voltage at which electrons can give up one more 4.9 eV step to the atoms. Change the contact potential and the dips move together; their spacing stays.",
            he: "",
          },
        },
      ],
    },
    {
      title: { en: "From postulate to theorem", he: "" },
      blocks: [
        {
          en: "In wave mechanics, from 1926, Bohr's postulate became something that can be proved. The electron is described by a wavefunction, and its states of definite energy are the solutions of the time-independent Schrödinger equation, $\\hat H\\psi = E\\psi$. Such a state changes in time only by a turning phase, $e^{-iEt/\\hbar}$, that is the same everywhere.",
          he: "",
        },
        {
          en: "Every measurable quantity depends on $|\\psi|^2$ or on products of $\\psi$ with its complex conjugate, and the phase cancels from all of them. The charge cloud of the electron therefore sits still, and a still charge does not radiate. In a superposition of two stationary states the two phases turn at different rates, the cloud sloshes at the frequency $(E_2 - E_1)/h$, and that is exactly the frequency of the light. The classical antenna is back, but only in the transition.",
          he: "",
        },
        {
          en: "The labels of the stationary states are [[term:quantum-number|quantum numbers]]: for hydrogen $n$, $\\ell$, $m_\\ell$ and $m_s$. Bohr's orbits did not survive, but the energies of his stationary states did. Schrödinger's equation gives hydrogen exactly the levels $-13.6\\ \\mathrm{eV}/n^2$ of the 1913 model.",
          he: "",
        },
      ],
    },
    {
      title: { en: "How long is stationary?", he: "" },
      blocks: [
        {
          en: "Strictly, only the ground state of an isolated atom lasts for ever. An excited state would be stationary if the atom were alone in the universe; in fact it is coupled to the electromagnetic field, and the field's own quantum fluctuations make it decay. The 2p state of hydrogen lasts on average 1.6 ns before it gives out a Lyman-α photon at 121.6 nm.",
          he: "",
        },
        {
          en: "A finite life means a slightly uncertain energy, about $\\hbar/\\tau$, and so a line of finite width: the natural width, $\\Delta\\nu = 1/(2\\pi\\tau)$. For the 2p state that is about 100 MHz, a millionth of the line's frequency. Some states have no fast way down. The 2s state of hydrogen cannot give out a single photon and reach 1s, so it lives about a tenth of a second and decays by giving out two. Such long-lived states are called metastable; mercury's 6³P₀ and 6³P₂ levels are examples.",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "h\\nu = E_{\\text{upper}} - E_{\\text{lower}}",
      text: {
        en: "Bohr's frequency condition: light is given out or taken in only in a jump between two stationary states, and its frequency is set by their energy difference.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\hat H\\,\\psi_n = E_n\\,\\psi_n",
      text: {
        en: "The time-independent Schrödinger equation. Its solutions are the stationary states and its allowed values E_n are the energy levels.",
        he: "",
      },
    },
    {
      tex: "\\Psi_n(\\mathbf r, t) = \\psi_n(\\mathbf r)\\,e^{-iE_n t/\\hbar} \\;\\Rightarrow\\; |\\Psi_n|^2 = |\\psi_n|^2",
      text: {
        en: "Why nothing changes: the time dependence of a stationary state is a phase factor, and every probability depends on the squared magnitude, from which the phase cancels.",
        he: "",
      },
    },
    {
      tex: "\\Delta\\nu = \\frac{1}{2\\pi\\tau}",
      text: {
        en: "The natural width of a line, in frequency, from the mean life τ of the upper state. A state that lives longer gives a sharper line.",
        he: "",
      },
    },
  ],
  table: {
    title: { en: "How long states last", he: "" },
    intro: {
      en: "Mean lives of some well-known states of free atoms, with the natural width they give their line, Δν = 1/(2πτ). Values are rounded from the NIST Atomic Spectra Database and standard measurements. In a gas, collisions and the Doppler effect usually make lines far wider than this.",
      he: "",
    },
    header: [
      { en: "State", he: "" },
      { en: "Mean life", he: "" },
      { en: "Natural width", he: "" },
      { en: "Light given out", he: "" },
    ],
    rows: [
      [{ en: "Hydrogen 1s (ground state)", he: "" }, { en: "stable", he: "" }, "0", { en: "none", he: "" }],
      [{ en: "Hydrogen 2p", he: "" }, "1.6 ns", "100 MHz", { en: "Lyman-α, 121.6 nm", he: "" }],
      [{ en: "Hydrogen 3p", he: "" }, "5.3 ns", "30 MHz", { en: "Lyman-β 102.6 nm, Hα 656.3 nm", he: "" }],
      [{ en: "Sodium 3p", he: "" }, "16 ns", "10 MHz", { en: "D lines, 589.0 and 589.6 nm", he: "" }],
      [{ en: "Mercury 6³P₁", he: "" }, { en: "about 120 ns", he: "" }, "1.3 MHz", { en: "253.65 nm (air)", he: "" }],
      [{ en: "Hydrogen 2s (metastable)", he: "" }, "0.12 s", "1.3 Hz", { en: "two photons together", he: "" }],
    ],
  },
  timeline: [
    {
      year: "1913",
      title: { en: "Bohr's stationary states", he: "" },
      text: {
        en: "[[person:niels-bohr|Bohr]] postulates orbits in which the electron does not radiate, and light only in jumps between them.",
        he: "",
      },
    },
    {
      year: "1914",
      title: { en: "Energy taken in steps", he: "" },
      text: {
        en: "[[person:james-franck|Franck]] and [[person:gustav-hertz|Hertz]] find that electrons lose energy to mercury atoms only in steps of about 4.9 eV, and that the vapour then emits at 253.7 nm.",
        he: "",
      },
    },
    {
      year: "1915",
      title: { en: "Bohr's reading", he: "" },
      text: {
        en: "Bohr argues that the 4.9 eV step excites mercury to a stationary state and does not ionise it, as Franck and Hertz had first thought.",
        he: "",
      },
    },
    {
      year: "1925",
      title: { en: "Nobel Prize for Franck and Hertz", he: "" },
      text: {
        en: "They receive the physics prize for discovering the laws that govern the impact of an electron upon an atom.",
        he: "",
      },
    },
    {
      year: "1926",
      title: { en: "Schrödinger's equation", he: "" },
      text: {
        en: "Erwin Schrödinger finds stationary states as the solutions of a wave equation. Their energies for hydrogen are Bohr's.",
        he: "",
      },
    },
    {
      year: "1927",
      title: { en: "Why excited states decay", he: "" },
      text: {
        en: "[[person:paul-dirac|Paul Dirac]]'s quantum theory of radiation treats the light field itself as quantised and explains spontaneous emission: excited states have finite lives.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "What is a stationary state in simple terms?", he: "" },
      answer: {
        en: "A state of an atom with one fixed energy, in which the atom does not change and does not give out light. Light comes out only when the atom jumps from one such state to a lower one.",
        he: "",
      },
    },
    {
      question: { en: "Does the electron stand still in a stationary state?", he: "" },
      answer: {
        en: "No. It has kinetic energy and, in most states, angular momentum. What is still is the probability cloud: the chance of finding the electron at each place does not change in time, so its charge does not slosh about and does not radiate.",
        he: "",
      },
    },
    {
      question: { en: "Why don't electrons radiate in stationary states?", he: "" },
      answer: {
        en: "In quantum mechanics a state of definite energy changes only by a phase, and the phase drops out of the charge distribution, which therefore stays still. Radiation needs an oscillating charge, which appears only in a mixture of two states, at the frequency of their energy difference over h.",
        he: "",
      },
    },
    {
      question: { en: "Is a stationary state the same as an energy level?", he: "" },
      answer: {
        en: "Nearly. The energy level is the energy; the stationary state is the state that has it. Several states can share one level, as the 2s and 2p states of hydrogen do in Bohr's and Schrödinger's theory.",
        he: "",
      },
    },
  ],
  related: [
    "energy-level",
    "bohr-model",
    "ground-state",
    "excited-state",
    "quantum-number",
    "spectral-line",
    "photon",
    "correspondence-principle",
  ],
  links: [
    {
      url: "https://doi.org/10.1080/14786441308634955",
      label: { en: "N. Bohr, On the constitution of atoms and molecules, part I (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://www.nobelprize.org/prizes/physics/1925/summary/",
      label: { en: "The Nobel Prize in Physics 1925: James Franck and Gustav Hertz", he: "" },
      publisher: "Nobel Prize Outreach",
    },
    {
      url: "https://doi.org/10.1002/andp.19263840404",
      label: { en: "E. Schrödinger, Quantisierung als Eigenwertproblem, part I (1926)", he: "" },
      publisher: "Annalen der Physik",
    },
    {
      url: "https://physics.nist.gov/PhysRefData/ASD/lines_form.html",
      label: { en: "NIST Atomic Spectra Database: lines and transition probabilities", he: "" },
      publisher: "NIST",
    },
  ],
};
