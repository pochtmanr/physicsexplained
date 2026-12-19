import type { TermArticle } from "./types";

export const nuclearAtom: TermArticle = {
  seo: {
    title: {
      en: "Nuclear Atom: Rutherford's Tiny, Heavy Nucleus",
      he: "",
    },
    description: {
      en: "What the nuclear atom is, how alpha particles bouncing off gold foil revealed the nucleus, how small it is, and why it made the atom a puzzle.",
      he: "",
    },
  },
  definition: [
    {
      en: "The nuclear atom is the picture of the atom as a tiny, dense, positively charged nucleus with light electrons around it. The nucleus holds all the positive charge and more than 99.9% of the mass, yet it is some ten thousand to a hundred thousand times smaller than the atom.",
      he: "",
    },
    {
      en: "The nucleus of hydrogen, a single proton, is about 1.7 fm across, or 1.7 × 10⁻¹⁵ m. The hydrogen atom is about 0.1 nm across, sixty thousand times larger. Blow the atom up to the size of a football stadium and the nucleus is a peppercorn on the centre spot. The size of an atom, how it bonds and nearly all of its chemistry are set by the electrons; its mass and its identity as an element are set by the nucleus, through its charge $+Ze$.",
      he: "",
    },
    {
      scene: "RutherfordScatteringScene",
      caption: {
        en: "Alpha particles on Coulomb hyperbolas around a gold nucleus. The closer the aim, the sharper the turn; only alphas aimed within d/2 of the centre come back. Switch to the beam to see how few that is, even in this narrow window.",
        he: "",
      },
    },
  ],
  sections: [
    {
      title: { en: "How alpha particles found it", he: "" },
      blocks: [
        {
          en: "In 1904 J. J. Thomson pictured the atom as a ball of evenly spread positive charge with electrons sitting in it. In such an atom no strong electric field exists anywhere, so a fast, heavy, doubly charged alpha particle should pass through a thin metal foil turned by a degree or so.",
          he: "",
        },
        {
          en: "At Manchester, [[person:ernest-rutherford|Ernest Rutherford]]'s assistant Hans Geiger and the student Ernest Marsden counted the flashes alpha particles made on a zinc sulphide screen. In 1909 they reported that about one alpha in 8000 bounced back from a platinum foil, turned through more than 90°. Spread-out charge cannot do that, even with many small kicks added up.",
          he: "",
        },
        {
          en: "Rutherford's answer, published in May 1911, put the positive charge and nearly all the mass in one small centre. An alpha passing close to it feels the full Coulomb repulsion of the nucleus and swings round on a hyperbola. The angle it is turned through depends on how far its line of flight misses the centre, the [[term:impact-parameter|impact parameter]]. Only alphas aimed almost straight at a nucleus are turned back, and the rarity of those bounces measures how small the target is.",
          he: "",
        },
        {
          en: "The theory made firm predictions: the number of alphas scattered through an angle θ should fall as $1/\\sin^4(\\theta/2)$, grow with the square of the nuclear charge and with the foil thickness, and fall with the square of the alpha's energy. Geiger and Marsden spent two years testing each of these and confirmed them in 1913. The [[/quantum/the-bohr-atom|topic on the Bohr atom]] follows the experiment in detail.",
          he: "",
        },
        {
          en: "Rutherford later called the first bounces “almost as incredible as if you fired a 15-inch shell at a piece of tissue paper and it came back and hit you”. He said it in a lecture of 1936, a quarter of a century on: it is a memory of the surprise, not a note made at the time.",
          he: "",
        },
      ],
    },
    {
      title: { en: "How small, and how heavy", he: "" },
      blocks: [
        {
          en: "Alpha scattering gives an upper limit on the size of the nucleus: as long as the scattering follows Rutherford's law, the alpha never touches it. A 7.7 MeV alpha aimed head-on at gold stops about 30 fm from the centre, so the gold nucleus must be smaller than that. Today's electron-scattering measurements give it a charge radius of 5.4 fm. For light nuclei the alpha does reach the nucleus, and the law breaks down; that is how nuclear forces were first noticed, around 1919.",
          he: "",
        },
        {
          en: "The electrons carry almost none of the mass. An electron is 1836 times lighter than a proton, so even in hydrogen the electron is only 0.054% of the atom's mass, and in heavy atoms about 0.02%. Matter is mostly empty of mass, though not empty of anything: the electrons' wave fills the atom, and it is their repulsion and the exclusion principle that keep a hand from passing through a table.",
          he: "",
        },
        {
          en: "The charge of the nucleus turned out to be the key to the periodic table. Antonius van den Broek suggested in 1913 that it equals an element's place in the table, and Henry Moseley's X-ray spectra proved it in 1913 and 1914: the number $Z$, the atomic number, counts the protons. The nucleus itself was later found to be made of protons and neutrons, the neutron discovered by James Chadwick in 1932.",
          he: "",
        },
      ],
    },
    {
      title: { en: "An atom that should not last", he: "" },
      blocks: [
        {
          en: "Rutherford's atom solved the scattering and created a worse problem. The electrons cannot sit still around a nucleus, or they would fall in. If they orbit, they accelerate, and an accelerating charge radiates, at the rate given by the [[term:larmor-formula|Larmor formula]]. A classical electron in hydrogen would spiral into the nucleus in about $1.6 \\times 10^{-11}$ s, giving out a smear of every frequency on the way.",
          he: "",
        },
        {
          en: "Real atoms last for ever and give out sharp [[term:spectral-line|spectral lines]]. In 1913 [[person:niels-bohr|Niels Bohr]] kept the nucleus and changed the rules for the electrons: in certain [[term:stationary-state|stationary states]] they do not radiate, and light comes out only when they jump between two of them. His [[term:bohr-model|model]] reproduced hydrogen's spectrum from the electron's charge and mass and Planck's constant.",
          he: "",
        },
        {
          scene: "BohrTransitionsScene",
          caption: {
            en: "Bohr's answer: the electron sits on fixed levels and jumps between them. Each jump sends out one photon carrying the energy difference. Pick the levels and read the photon's energy, wavelength and series.",
            he: "",
          },
        },
        {
          en: "Bohr's orbits were later dropped, but the nuclear atom was not. In quantum mechanics the electron of hydrogen is a standing wave around the nucleus, about $a_0 = 0.0529$ nm in size, and the lowest of its [[term:energy-level|energy levels]] cannot radiate because there is nothing lower to fall to.",
          he: "",
        },
      ],
    },
  ],
  formulas: [
    {
      tex: "b = \\frac{d}{2}\\cot\\frac{\\theta}{2}, \\qquad d = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{(2e)(Ze)}{K}",
      text: {
        en: "Deflection θ of an alpha particle with impact parameter b. d is the head-on distance of closest approach, where all of the alpha's kinetic energy K has become Coulomb potential energy.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
    {
      tex: "\\frac{dN}{d\\Omega} \\propto \\frac{Z^2}{K^2}\\,\\frac{1}{\\sin^4(\\theta/2)}",
      text: {
        en: "Rutherford's scattering law: how the number of alphas per unit solid angle depends on the angle, the nuclear charge and the alpha's energy. Geiger and Marsden confirmed each factor in 1913.",
        he: "",
      },
    },
    {
      tex: "t = \\frac{a_0^3}{4\\,r_e^2\\,c} \\approx 1.6\\times10^{-11}\\ \\mathrm{s}",
      text: {
        en: "How long a classical electron would take to spiral from the size of a hydrogen atom into the nucleus, radiating by the Larmor formula. r_e = 2.82 fm is the classical electron radius.",
        he: "",
      },
      topic: { branchSlug: "quantum", topicSlug: "the-bohr-atom" },
    },
  ],
  table: {
    title: { en: "Four nuclei and an alpha particle", he: "" },
    intro: {
      en: "Charge radii are root-mean-square values from electron scattering and atomic spectroscopy (CODATA 2018 for the proton, Angeli and Marinova 2013 for the rest). The head-on distance is for a 7.7 MeV alpha, the fastest of Geiger and Marsden's sources. Where it is close to the nuclear radius, the alpha feels nuclear forces and Rutherford's law fails. The last column is the electrons' share of the atom's mass.",
      he: "",
    },
    header: [
      { en: "Nucleus", he: "" },
      { en: "Charge Z", he: "" },
      { en: "Charge radius (fm)", he: "" },
      { en: "Head-on distance d (fm)", he: "" },
      { en: "Electrons' share of the mass", he: "" },
    ],
    rows: [
      [{ en: "Hydrogen-1 (proton)", he: "" }, "1", "0.841", "0.37", "0.054%"],
      [{ en: "Carbon-12", he: "" }, "6", "2.47", "2.2", "0.027%"],
      [{ en: "Aluminium-27", he: "" }, "13", "3.06", "4.9", "0.026%"],
      [{ en: "Gold-197", he: "" }, "79", "5.44", "29.5", "0.022%"],
      [{ en: "Uranium-238", he: "" }, "92", "5.86", "34.4", "0.021%"],
    ],
  },
  timeline: [
    {
      year: "1897",
      title: { en: "The electron", he: "" },
      text: {
        en: "J. J. Thomson shows that cathode rays are particles far lighter than any atom. Atoms have parts.",
        he: "",
      },
    },
    {
      year: "1904",
      title: { en: "Charge spread through the atom", he: "" },
      text: {
        en: "Thomson's model puts the electrons in rings inside a uniform ball of positive charge. The name *plum pudding* came later and was not his.",
        he: "",
      },
    },
    {
      year: "1909",
      title: { en: "Alphas bounce back", he: "" },
      text: {
        en: "Geiger and Marsden report that about one alpha particle in 8000 is turned back by more than 90° from a platinum foil.",
        he: "",
      },
    },
    {
      year: "1911",
      title: { en: "Rutherford's nucleus", he: "" },
      text: {
        en: "[[person:ernest-rutherford|Rutherford]] explains the bounces with a tiny, massive, charged centre and derives the angular law of scattering.",
        he: "",
      },
    },
    {
      year: "1913",
      title: { en: "Confirmed, and given a charge", he: "" },
      text: {
        en: "Geiger and Marsden confirm every prediction of the scattering law. Van den Broek proposes that the nuclear charge is the element's place in the periodic table, and [[person:niels-bohr|Bohr]] builds his model of hydrogen on the nucleus.",
        he: "",
      },
    },
    {
      year: "1913–1914",
      title: { en: "Moseley counts the charge", he: "" },
      text: {
        en: "Henry Moseley's X-ray spectra show that the charge number Z rises by one from each element to the next.",
        he: "",
      },
    },
    {
      year: "1932",
      title: { en: "The neutron", he: "" },
      text: {
        en: "James Chadwick discovers the neutron, the uncharged partner of the proton inside the nucleus.",
        he: "",
      },
    },
  ],
  questions: [
    {
      question: { en: "Who discovered the atomic nucleus?", he: "" },
      answer: {
        en: "Ernest Rutherford, in 1911, from experiments done in his Manchester laboratory by Hans Geiger and Ernest Marsden. They fired alpha particles at thin metal foils and found that a few bounced back, which only a small, concentrated charge could do.",
        he: "",
      },
    },
    {
      question: { en: "Is an atom really mostly empty space?", he: "" },
      answer: {
        en: "Its mass is almost all in the nucleus, which takes up between a trillionth and a million-billionth of the atom's volume. But the space is not empty: the electrons' wave fills it, and their charge and the exclusion principle make atoms hard to push into one another.",
        he: "",
      },
    },
    {
      question: { en: "Why don't electrons fall into the nucleus?", he: "" },
      answer: {
        en: "Classical physics says they should, in about a hundred-billionth of a second. Quantum mechanics gives the electron a lowest energy level, the [[term:ground-state|ground state]], with nothing below it to fall to; squeezing the electron closer would raise its energy, because a smaller wave has more momentum.",
        he: "",
      },
    },
    {
      question: { en: "What is the difference between the plum pudding and the nuclear model?", he: "" },
      answer: {
        en: "In Thomson's model the positive charge fills the whole atom, so nothing inside it can deflect an alpha strongly. In Rutherford's model the positive charge sits in a nucleus about 10⁻¹⁴ m across or smaller, and alphas that come close are turned through large angles.",
        he: "",
      },
    },
  ],
  related: [
    "bohr-model",
    "impact-parameter",
    "stationary-state",
    "larmor-formula",
    "energy-level",
    "ground-state",
    "spectral-line",
  ],
  links: [
    {
      url: "https://doi.org/10.1098/rspa.1909.0054",
      label: { en: "H. Geiger and E. Marsden, On a diffuse reflection of the α-particles (1909)", he: "" },
      publisher: "Proceedings of the Royal Society A",
    },
    {
      url: "https://doi.org/10.1080/14786440508637080",
      label: { en: "E. Rutherford, The scattering of α and β particles by matter and the structure of the atom (1911)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1080/14786440408634197",
      label: { en: "H. Geiger and E. Marsden, The laws of deflexion of α particles through large angles (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1080/14786441308635052",
      label: { en: "H. G. J. Moseley, The high-frequency spectra of the elements (1913)", he: "" },
      publisher: "Philosophical Magazine",
    },
    {
      url: "https://doi.org/10.1016/j.adt.2011.12.006",
      label: { en: "I. Angeli and K. P. Marinova, Table of experimental nuclear ground state charge radii (2013)", he: "" },
      publisher: "Atomic Data and Nuclear Data Tables",
    },
    {
      url: "https://physics.nist.gov/cgi-bin/cuu/Value?rp",
      label: { en: "Proton rms charge radius, CODATA 2018", he: "" },
      publisher: "NIST",
    },
  ],
};
