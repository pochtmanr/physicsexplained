// Guides of the figures that only dictionary articles of wave 6, term set 3, use.
// Equations belong in the topic files; link existing ones.
// Sources of the figures' data (opened 2026-12-30): Westgren's counts, S. Chandrasekhar, Rev. Mod. Phys. 15, 1 (1943), p. 50,
// eq. (392) and table III; Johnson's readings, J. B. Johnson, Phys. Rev. 32, 97 (1928), figures 4 and 6.
import type { FigureGuide } from "../figure-guides";

export const guides: Readonly<Record<string, FigureGuide>> = {
  // fluctuation
  WestgrenCountsScene: {
    namespace: "westgrenCounts",
    prose: { before: 2, after: 1 },
    readouts: [
      { key: "now", color: "var(--color-amber)" },
      { key: "counts", color: "var(--color-cyan)" },
      { key: "deviation" },
      { key: "misplaced" },
    ],
    controls: [{ key: "mean" }, { key: "run" }],
    formulas: [
      { key: "poisson", tex: "P(n) = \\dfrac{\\nu^{n}}{n!}\\,e^{-\\nu}" },
      { key: "spread", tex: "\\langle (\\Delta n)^2\\rangle = \\nu" },
    ],
    trySteps: 4,
    terms: ["fluctuation", "brownian-motion", "diffusion"],
    physicists: ["marian-smoluchowski"],
    equations: ["relative-fluctuation-of-a-count"],
    problems: [],
  },
  // fluctuation-dissipation-theorem
  KicksAndDragScene: {
    namespace: "kicksAndDrag",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "now", color: "var(--color-magenta)" },
      { key: "settled", color: "var(--color-amber)" },
      { key: "liquid", color: "var(--color-mint)" },
      { key: "one", color: "var(--color-cyan)" },
    ],
    controls: [{ key: "drag" }, { key: "kicks" }, { key: "run" }],
    formulas: [
      { key: "law", tex: "m\\,\\dfrac{dv}{dt} = -\\dfrac{v}{\\mu} + F(t)" },
      { key: "balance", tex: "S_F = \\dfrac{4k_BT}{\\mu}" },
    ],
    trySteps: 4,
    terms: ["fluctuation-dissipation-theorem", "brownian-motion", "drag"],
    physicists: ["ryogo-kubo", "albert-einstein"],
    equations: ["thermal-force-noise", "einstein-mobility-relation"],
    problems: [],
  },
  RestAndReleaseScene: {
    namespace: "restAndRelease",
    prose: { before: 2, after: 2 },
    readouts: [
      { key: "jitter", color: "var(--color-cyan)" },
      { key: "release", color: "var(--color-magenta)" },
      { key: "law" },
      { key: "fade" },
      { key: "rms" },
    ],
    controls: [{ key: "stiffness" }, { key: "viscosity" }, { key: "temperature" }],
    formulas: [
      { key: "theorem", tex: "\\dfrac{\\langle x(t)\\rangle}{F} = \\dfrac{\\langle x(0)\\,x(t)\\rangle}{k_BT}" },
      { key: "spread", tex: "\\langle x^2\\rangle = \\dfrac{k_BT}{\\kappa}" },
    ],
    trySteps: 4,
    terms: ["fluctuation-dissipation-theorem", "equipartition-theorem", "viscosity"],
    physicists: ["ryogo-kubo"],
    equations: ["equipartition-energy"],
    problems: [],
  },
  // johnson-noise
  JohnsonReadingsScene: {
    namespace: "johnsonReadings",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "miss" }, { key: "least" }],
    controls: [{ key: "slope" }, { key: "graph" }],
    formulas: [{ key: "law", tex: "\\langle V^2 \\rangle = 4k_BT\\,R\\,\\Delta f" }],
    trySteps: 4,
    terms: ["johnson-noise", "resistance"],
    physicists: ["john-b-johnson", "harry-nyquist"],
    equations: ["johnson-nyquist-noise"],
    problems: ["fluctuations-and-dissipation-easy-the-hiss-of-a-resistor"],
  },
  // bose-einstein-distribution
  PhotonsInAWaveScene: {
    namespace: "photonsInAWave",
    prose: { before: 1, after: 2 },
    readouts: [
      { key: "ratio" },
      { key: "mean", color: "var(--color-magenta)" },
      { key: "spread", color: "var(--color-cyan)" },
      { key: "empty", color: "var(--color-mint)" },
      { key: "independent", color: "var(--color-amber)" },
    ],
    controls: [{ key: "wavelength" }, { key: "temperature" }, { key: "preset" }],
    formulas: [
      { key: "mean", tex: "\\langle n\\rangle = \\dfrac{1}{e^{h\\nu/k_BT} - 1}" },
      { key: "chance", tex: "P(n) = \\left(1 - e^{-h\\nu/k_BT}\\right) e^{-nh\\nu/k_BT}" },
    ],
    trySteps: 4,
    terms: ["bose-einstein-distribution", "photon", "planck-radiation-law"],
    physicists: ["satyendra-nath-bose", "max-planck"],
    equations: ["bose-einstein-distribution"],
    problems: [],
  },
  // fermi-dirac-distribution
  FermiStepScene: {
    namespace: "fermiStep",
    prose: { before: 2, after: 1 },
    readouts: [{ key: "share" }, { key: "empty" }, { key: "kT" }, { key: "width", color: "var(--color-amber)" }],
    controls: [{ key: "temperature" }, { key: "energy" }],
    formulas: [
      { key: "law", tex: "f(\\varepsilon) = \\dfrac{1}{e^{(\\varepsilon-\\mu)/k_BT} + 1}" },
      { key: "mirror", tex: "f(\\mu + \\delta) = 1 - f(\\mu - \\delta)" },
    ],
    trySteps: 4,
    terms: ["fermi-dirac-distribution", "chemical-potential", "energy-level"],
    physicists: ["paul-dirac"],
    equations: ["fermi-dirac-distribution"],
    problems: ["bose-and-fermi-statistics-medium-one-level-three-laws"],
  },
};
