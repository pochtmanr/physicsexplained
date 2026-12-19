# Physics.explained — curriculum roadmap

The full picture. Six branches. Each branch is a sequence of modules; each module is a small cluster of topics; each topic is one page on the site.

This index locks the shape so future content work can proceed without re-deciding what a "complete" physics.explained looks like. Per-branch docs (`01-…` through `06-…`) carry the punch-list detail — hook, seven-section outline, scenes, physicists, glossary — for every individual topic.

Figure numbering restarts inside each branch. § 01 runs FIG.01–FIG.31; § 02 starts FIG.01 again, and so on. This keeps the numbering stable when a branch adds or reorders modules later.

---

## The six branches

| § | Branch | Status | Modules | Topics |
|---|---|---|---|---|
| 01 | Classical Mechanics | 3 of 8 modules live (Kinematics & Newton, Oscillations, Orbital Mechanics) | 8 | 31 |
| 02 | Electromagnetism | coming-soon | 8 | ~32 |
| 03 | Thermodynamics | coming-soon | 8 | ~30 |
| 04 | Relativity | coming-soon | 9 | ~32 |
| 05 | Quantum Mechanics | coming-soon | 10 | ~36 |
| 06 | Modern Physics | coming-soon | 9 | ~32 |

Total target: ~193 topics at steady state. Live today: 11.

---

## § 01 · Classical Mechanics

**What it is.** Newton's legacy — forces, motion, and the machinery of the everyday world. Three hundred years old and still running the world you live in.

**Full doc:** [`01-classical-mechanics.md`](./01-classical-mechanics.md)

| # | Module | Figures | Status |
|---|---|---|---|
| 1 | Kinematics & Newton | FIG.01–04 | live |
| 2 | Conservation Laws | FIG.05–08 | coming |
| 3 | Rotation & Rigid Bodies | FIG.09–12 | coming |
| 4 | Oscillations | FIG.13–15 | live |
| 5 | Waves | FIG.16–19 | coming |
| 6 | Orbital Mechanics | FIG.20–23 | live |
| 7 | Fluids | FIG.24–27 | coming |
| 8 | Lagrangian & Hamiltonian | FIG.28–31 | coming |

---

## § 02 · Electromagnetism

**What it is.** Maxwell's four equations — the most important four lines in physics — unify electricity, magnetism, and light into a single field theory. Every radio, screen, wire, and star depends on them.

**Full doc:** [`02-electromagnetism.md`](./02-electromagnetism.md)

| # | Module | Topics |
|---|---|---|
| 1 | Electrostatics | Coulomb's law, fields, Gauss's law, potential, capacitance |
| 2 | Current & DC Circuits | Ohm, Kirchhoff, RC transients, power |
| 3 | Magnetostatics | Lorentz force, Biot–Savart, Ampère, solenoids |
| 4 | Electromagnetic Induction | Faraday, Lenz, inductance, LC/RL circuits, transformers |
| 5 | AC Circuits & Resonance | Phasors, impedance, RLC resonance, power factor |
| 6 | Maxwell's Equations | The synthesis, displacement current, the four lines |
| 7 | Electromagnetic Waves | Wave equation from Maxwell, polarization, Poynting, radiation |
| 8 | Optics | Geometric (reflection, refraction, lenses) and wave (interference, diffraction) |

---

## § 03 · Thermodynamics

**What it is.** Energy flows one way. Entropy only grows. Out of these two facts come steam engines, refrigerators, the arrow of time, and the heat death of the universe.

**Full doc:** [`03-thermodynamics.md`](./03-thermodynamics.md)

| # | Module | Topics |
|---|---|---|
| 1 | Temperature & Heat | Zeroth law, heat capacity, phase changes, calorimetry |
| 2 | The First Law | Internal energy, work, heat, PV diagrams, isothermal/adiabatic |
| 3 | The Second Law | Entropy, heat engines, Carnot, Clausius |
| 4 | Entropy & the Arrow of Time | Statistical entropy, Boltzmann, microstates, irreversibility |
| 5 | Kinetic Theory of Gases | Pressure from molecules, Maxwell–Boltzmann, mean free path |
| 6 | Statistical Mechanics | Partition function, ensembles, Gibbs, free energy |
| 7 | Phase Transitions | Critical phenomena, universality, Ising model |
| 8 | Applications & the Third Law | Refrigerators, absolute zero, BEC, heat death |

---

## § 04 · Relativity

**What it is.** Space bends. Time stretches. Mass and energy are the same thing. Einstein's special and general relativity rewrote geometry itself — and predicted everything from GPS corrections to black holes.

**Full doc:** [`04-relativity.md`](./04-relativity.md)

| # | Module | Topics |
|---|---|---|
| 1 | Galilean Relativity | Inertial frames, Galilean transformations, Michelson–Morley |
| 2 | The Postulates of Special Relativity | Einstein 1905, the death of simultaneity |
| 3 | Time Dilation & Length Contraction | Muons, twins, moving clocks |
| 4 | Lorentz Transformations | Spacetime intervals, light cones, invariants |
| 5 | Four-Vectors & Relativistic Dynamics | Four-momentum, E=mc², massless particles |
| 6 | The Equivalence Principle | Elevators, gravitational redshift, the happiest thought |
| 7 | Curved Spacetime | Geodesics, metric tensor (light touch), gravity as geometry |
| 8 | Solutions of GR | Schwarzschild, black holes, Kerr, lensing |
| 9 | Gravitational Waves & Cosmology | LIGO, Friedmann equations, the expanding universe |

---

## § 05 · Quantum Mechanics

**What it is.** At small enough scales, the world stops behaving like a world. Particles are waves, measurements disturb reality, and probabilities replace certainties. Every transistor, laser, and MRI machine runs on quantum mechanics.

**Full doc:** [`05-quantum.md`](./05-quantum.md) (curriculum v2: 12 modules, 48 topics)

| # | Module | Topics |
|---|---|---|
| 1 | The Birth of Quantum | Black-body radiation, photoelectric effect, momentum of light, Bohr atom, Franck–Hertz |
| 2 | Wave–Particle Duality | de Broglie, electron diffraction, double slit one at a time, wave packets |
| 3 | The Wavefunction | Born rule, Schrödinger equation, stationary states, Ehrenfest |
| 4 | Bound States in One Dimension | Infinite well, finite well, tunnelling, oscillator, ladder operators |
| 5 | The Formalism | Hilbert space, observables, commutators, uncertainty, measurement |
| 6 | Angular Momentum and Hydrogen | Orbital angular momentum, hydrogen atom, orbitals |
| 7 | Spin | Stern–Gerlach, Pauli matrices, adding angular momentum, magnetic resonance |
| 8 | Identical Particles and Atoms | Exchange, Pauli exclusion and the periodic table, multi-electron atoms, quantum statistics |
| 9 | Approximation Methods | Perturbation theory, variational method, WKB, Fermi's golden rule |
| 10 | Entanglement and Bell | EPR, Bell's inequality, the Bell experiments, teleportation |
| 11 | The Measurement Problem | Schrödinger's cat, decoherence, interpretations |
| 12 | Quantum Information | Qubits, gates and circuits, algorithms |

---

## § 06 · Modern Physics

**What it is.** Where quantum mechanics meets relativity, and where physics meets its open frontier. Particle physics, nuclear physics, cosmology, and the questions we still can't answer about what the universe is made of.

**Full doc:** [`06-modern-physics.md`](./06-modern-physics.md)

| # | Module | Topics |
|---|---|---|
| 1 | Atomic Physics | Fine and hyperfine structure, Zeeman, Lamb shift, laser cooling |
| 2 | Nuclear Physics | Binding energy, α/β/γ decay, fission, fusion, nucleosynthesis |
| 3 | Particle Physics I — the Zoo and the Model | Electron 1897 → Higgs 2012, the Standard Model table |
| 4 | Particle Physics II — Interactions | Electromagnetic, weak, strong. QED, QCD, confinement |
| 5 | Symmetries & Gauge Theories | Noether redux, U(1)/SU(2)/SU(3), Higgs mechanism |
| 6 | Quantum Field Theory (gentle) | Why fields, Feynman diagrams, virtual particles, vacuum energy |
| 7 | Cosmology | Big Bang, inflation, CMB, dark matter, dark energy |
| 8 | Beyond the Standard Model | Neutrino masses, SUSY, string theory (skeptical), hierarchy problem |
| 9 | Open Problems | Quantum gravity, measurement, fine-tuning, multiverse |

---

## Out of scope (for now)

The six branches above cover the canonical undergraduate physics curriculum. A few adjacent fields could become their own branches later, but aren't committed:

- **§ 07 · Condensed Matter / Solid State** — band theory, phonons, superconductivity, semiconductors, topological phases. The largest live subfield of physics research. Could fairly carry its own branch once the basics are in place; parts of it currently live inside Thermo (phase transitions, Ising) and Quantum (multi-particle systems).
- **§ 08 · Plasma Physics** — the fourth state of matter. Fusion devices, tokamaks, magnetohydrodynamics, astrophysical plasmas. A narrower field than the others, but with its own distinct tools.
- **§ 09 · Biophysics / Medical Physics** — molecular motors, imaging modalities, radiotherapy, the physics of life. Applied rather than foundational, but visually rich.

Standard "fields" that are *not* getting their own branch — they already live inside an existing one:

- **Optics** → § 02 Electromagnetism Module 8
- **Acoustics** → § 01 Classical Mechanics Module 5 (Waves)
- **Astrophysics** → split across § 04 Relativity Module 9 and § 06 Modern Physics Module 7
- **Chaos & non-linear dynamics** → sits across § 01 Module 3 (rigid bodies) and Module 7 (fluids / turbulence)

Commit to the six branches first. Add § 07+ only when the core six are substantially live and the gap is obvious from reader behaviour.

---

## Conventions that apply everywhere

**FIG numbering.** Per-branch. § 01 uses FIG.01–31, § 02 restarts at FIG.01. Printed on every topic as the eyebrow.

**Topic shape.** Every topic is a single page with seven sections, 2–3 interactive scenes, 10–12 minutes reading. Sections, scenes, and reading time are specified in the per-branch docs.

**Voice.** Galileo-chandelier. Every topic hook names a specific person or moment — Galileo timing a chandelier, Carnot writing his only book at 28, Aspect in Paris 1982. Kurzgesagt meets Stripe docs. Terse, no ceremony. Calculus shown when it clarifies, skipped when it obscures.

**Math rendering.** KaTeX via rehype-katex. No MathJax.

**Scene skeleton.** Copy an existing scene (`damped-pendulum-scene.tsx`, `kinematics-graph-scene.tsx`, `projectile-scene.tsx`) — all use `useAnimationFrame`, `useThemeColors`, canvas + ResizeObserver, cyan `#5BE9FF` accent, JetBrains Mono for HUD text.

**Physics functions.** Pure TypeScript modules in `lib/physics/*.ts`. One module per topic or per coherent cluster. Unit-tested via vitest. Never import React.

**Content adds.** New physicists: direct edit to `lib/content/physicists.ts` + `messages/<locale>/physicists.json`. New glossary terms: direct edit to `lib/content/glossary.ts` + `messages/<locale>/glossary.json`. New topic: append to `CLASSICAL_MECHANICS_TOPICS` (or equivalent) in `lib/content/branches.ts`, flip `status` when the page is live.

**i18n.** Every topic ships with `content.en.mdx` first. Hebrew translation (`content.he.mdx`) is the last step of each topic, wired via `HeContent` in `page.tsx`.

**Definition of done per topic.** `content.en.mdx` replaces skeleton → scenes render → physicists/glossary live with cross-links → `status: "live"` + `readingMinutes: N` in `branches.ts` → `npx tsc --noEmit` clean → manual smoke test at `/en/{branch}/{topic}` → (optional) Hebrew shipped.
