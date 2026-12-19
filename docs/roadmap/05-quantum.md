# § 05 · Quantum Mechanics — curriculum v2

Twelve modules, forty-eight topics. The historical spine (every postulate arrives with the experiment that forced it), revised on 2026-12-19 by the lead-scientist plan: Compton is taught from the quantum side (kinematics stay in `relativity/compton-scattering`), Franck–Hertz is added, fine structure / Lamb shift / Zeeman / laser cooling belong to the modern-physics branch, and the branch ends with quantum information.

The registry is `lib/content/branches.ts` (`QUANTUM_MODULES`, `QUANTUM_TOPICS`). Rules: [`docs/quantum/charter.md`](../quantum/charter.md). Progress: [`docs/quantum/status.md`](../quantum/status.md). The v1 notes (hooks and section sketches for many of these topics, under old FIG numbers) are in [`docs/quantum/roadmap-v1-notes.md`](../quantum/roadmap-v1-notes.md); use them as raw material, not as a spec.

Every topic is announced as a coming-soon tile on the branch page (web and iOS) until it is built. A topic moves `coming-soon` → `draft` when its content exists, → `live` when it passes the definition of done.

## Map

### Module 1 · The Birth of Quantum

Five experiments between 1900 and 1914 that classical physics cannot explain: thermal radiation, photoemission, X-ray scattering, atomic spectra and inelastic electron collisions. Ends with energy levels measured directly.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 01 | Black-Body Radiation | `black-body-radiation` | 12 | A glowing oven, an infinite prediction, and Planck's act of desperation. |
| 02 | The Photoelectric Effect | `the-photoelectric-effect` | 11 | Brighter light frees more electrons, never faster ones. Einstein's Nobel paper. |
| 03 | The Momentum Of Light | `the-momentum-of-light` | 10 | X-rays bounce off electrons like billiard balls, and the photon becomes real. |
| 04 | The Bohr Atom | `the-bohr-atom` | 13 | An atom that should collapse in a trillionth of a second, and the rule that saves it. |
| 05 | The Franck–Hertz Experiment | `the-franck-hertz-experiment` | 10 | Electrons in mercury vapour lose energy in one fixed lump: 4.9 electronvolts. |

### Module 2 · Wave–Particle Duality

Matter gets a wavelength. From de Broglie's thesis to single-electron interference, and the wave packet as the bridge to a moving particle.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 06 | De Broglie Matter Waves | `de-broglie-matter-waves` | 10 | A prince's doctoral thesis gives every particle a wavelength. |
| 07 | Electron Diffraction | `electron-diffraction` | 10 | A cracked vacuum tube, a nickel crystal, and electrons that interfere. |
| 08 | The Double Slit, One At A Time | `the-double-slit-one-at-a-time` | 11 | Send electrons one by one and the interference pattern still builds up. |
| 09 | Wave Packets And Group Velocity | `wave-packets-and-group-velocity` | 11 | How a spread of waves becomes a particle that moves, and spreads. |

### Module 3 · The Wavefunction

The Born rule, the Schrödinger equation, stationary states and the classical limit of averages. Functions only; no bra-ket yet.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 10 | The Wavefunction And The Born Rule | `the-wavefunction-and-the-born-rule` | 11 | A complex number at every point, and its square is a probability. |
| 11 | The Schrödinger Equation | `the-schrodinger-equation` | 12 | Written over a Christmas holiday in the Alps, it runs all of chemistry. |
| 12 | Stationary States And Superposition | `stationary-states-and-superposition` | 11 | States that only spin their phase, and the motion that appears when you add two. |
| 13 | Expectation Values And Ehrenfest'S Theorem | `expectation-values-and-ehrenfest` | 10 | On average, quantum particles obey Newton. The averages are where it hides. |

### Module 4 · Bound States in One Dimension

The canonical solvable problems: wells, tunnelling, the oscillator and its algebra. Crank–Nicolson evolution reused across figures.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 14 | The Infinite Square Well | `infinite-square-well` | 10 | Confine a particle and its energy can take only certain values. |
| 15 | The Finite Square Well | `finite-square-well` | 11 | Walls you could climb over, and a wavefunction that leaks into them. |
| 16 | Quantum Tunnelling | `quantum-tunnelling` | 12 | Alpha decay, the Sun's fusion and the scanning tunnelling microscope. |
| 17 | The Quantum Harmonic Oscillator | `the-quantum-harmonic-oscillator` | 12 | Evenly spaced levels, and a ground state that never stops moving. |
| 18 | Ladder Operators And Coherent States | `ladder-operators-and-coherent-states` | 11 | Two operators that climb the spectrum, and the most classical quantum state. |

### Module 5 · The Formalism

States as vectors, observables as Hermitian operators, commutators, the uncertainty relation and the measurement postulate.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 19 | Hilbert Space And Dirac Notation | `hilbert-space-and-dirac-notation` | 11 | States as vectors, and the bracket notation that made the algebra readable. |
| 20 | Hermitian Operators And Observables | `hermitian-operators-and-observables` | 10 | Every measurable quantity is an operator with real eigenvalues. |
| 21 | Commutators | `commutators` | 10 | When the order of two measurements changes the answer. |
| 22 | The Uncertainty Principle | `the-uncertainty-principle` | 12 | Not clumsy instruments: a limit built into what a state is. |
| 23 | Measurement And Collapse | `measurement-and-collapse` | 11 | The postulate that turns amplitudes into outcomes. |

### Module 6 · Angular Momentum and Hydrogen

Quantised rotation and the exact hydrogen solution; Bohr's levels recovered, orbitals drawn. Fine structure links to modern physics.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 24 | Orbital Angular Momentum | `orbital-angular-momentum` | 11 | Quantised rotation and the spherical harmonics that describe it. |
| 25 | The Hydrogen Atom | `the-hydrogen-atom` | 13 | Schrödinger's equation solved exactly for the simplest atom, Bohr's levels recovered. |
| 26 | Hydrogen Orbitals | `hydrogen-orbitals` | 10 | The shapes behind every chemistry textbook: s, p, d and f. |

### Module 7 · Spin

The angular momentum with no classical picture: Stern–Gerlach, Pauli matrices, adding spins, and magnetic resonance (NMR/MRI).

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 27 | The Stern–Gerlach Experiment | `the-stern-gerlach-experiment` | 11 | A beam of silver atoms splits in two, and nobody yet knows why. |
| 28 | Spin One-Half And The Pauli Matrices | `spin-one-half-and-pauli-matrices` | 11 | An angular momentum with no classical picture, and three 2×2 matrices. |
| 29 | Addition Of Angular Momentum | `addition-of-angular-momentum` | 11 | How two spins combine into singlets and triplets. |
| 30 | Magnetic Resonance | `magnetic-resonance` | 12 | Precessing spins, Rabi flips and the physics inside every MRI scanner. |

### Module 8 · Identical Particles and Atoms

Exchange symmetry, the exclusion principle, the periodic table and the two quantum statistics (links thermodynamics BEC).

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 31 | Identical Particles And Exchange | `identical-particles-and-exchange` | 11 | Two electrons cannot be told apart, and that changes everything. |
| 32 | Pauli Exclusion And The Periodic Table | `pauli-exclusion-and-the-periodic-table` | 12 | One rule about fermions builds Mendeleev's table. |
| 33 | Multi-Electron Atoms | `multi-electron-atoms` | 11 | Helium has no exact solution. Screening and Hund's rules do the work. |
| 34 | Quantum Statistics | `quantum-statistics` | 12 | Fermi–Dirac and Bose–Einstein: how crowds of identical particles fill states. |

### Module 9 · Approximation Methods

What physicists do when nothing is solvable: perturbation theory, variational bounds, WKB and transition rates.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 35 | Perturbation Theory | `perturbation-theory` | 12 | Solve the easy problem exactly, then correct it step by step. |
| 36 | The Variational Method | `the-variational-method` | 10 | Any guess gives an upper bound on the ground-state energy. |
| 37 | The Wkb Approximation | `the-wkb-approximation` | 11 | When the potential changes slowly, the wave follows the classical path. |
| 38 | Transitions And Fermi'S Golden Rule | `transitions-and-fermis-golden-rule` | 12 | Why atoms emit light, and the rule that sets how fast. |

### Module 10 · Entanglement and Bell

EPR, Bell's theorem, the experiments that tested it (Nobel 2022) and the information-theoretic consequences.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 39 | The Epr Argument | `the-epr-argument` | 11 | Einstein, Podolsky and Rosen ask whether the quantum description is complete. |
| 40 | Bell'S Inequality | `bells-inequality` | 12 | A philosophical dispute turned into a number you can measure. |
| 41 | The Bell Experiments | `the-bell-experiments` | 11 | From Clauser's photons to the loophole-free tests of 2015. |
| 42 | Teleportation And No-Cloning | `teleportation-and-no-cloning` | 11 | You cannot copy an unknown state, but you can move it. |

### Module 11 · The Measurement Problem

The cat, decoherence and the interpretations, presented as competing answers to one well-posed question.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 43 | Schrödinger'S Cat | `schrodingers-cat` | 10 | A thought experiment meant to show the theory was absurd. |
| 44 | Decoherence | `decoherence` | 12 | Why the everyday world looks classical: the environment is always watching. |
| 45 | Interpretations Of Quantum Mechanics | `interpretations-of-quantum-mechanics` | 13 | Copenhagen, pilot waves, many worlds, QBism: same predictions, different worlds. |

### Module 12 · Quantum Information

Qubits, gates and algorithms: the branch's applications capstone.

| FIG | Topic | Slug | Min | Hook line |
|---|---|---|---|---|
| 46 | Qubits And The Bloch Sphere | `qubits-and-the-bloch-sphere` | 10 | Every state of a two-level system is a point on a sphere. |
| 47 | Quantum Gates And Circuits | `quantum-gates-and-circuits` | 11 | Rotations on the sphere, entangling gates and the circuit model. |
| 48 | Quantum Algorithms | `quantum-algorithms` | 12 | Interference as a computing resource: Deutsch, Grover and Shor. |

## Delivery waves

1. **Wave 1 — Module 1 complete** on web and iOS: essays EN+HE, 15 guided figures, 25 problems, ~26 full dictionary articles, the Quantum Light Lab playground, native iOS figure ports. Spec: the Module 1 section of the wave-1 plan, mirrored in `docs/quantum/status.md`.
2. **Wave 2 — Module 2** (duality), with the double slit as the visual centrepiece.
3. **Wave 3 — Modules 3–4**: the Schrödinger machinery and the 1-D problems (shared Crank–Nicolson integrator in `lib/physics/quantum/schrodinger.ts`).
4. Then Modules 5–6, 7–8, 9, 10–12, one module at a time, never by topic count.

## Definition of done per topic

`docs/article-upgrade.md` in full, plus `docs/quantum/charter.md` §6 review signed off in `status.md`, plus iOS ports of every figure to `docs/ios/16-figure-standard-plan.md`.
