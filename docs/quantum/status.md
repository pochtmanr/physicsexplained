# § 05 Quantum Mechanics — status

Updated as work lands. Legend: ✅ done · 🔶 in progress · — not started.
Rules: [`charter.md`](charter.md). Curriculum: [`docs/roadmap/05-quantum.md`](../roadmap/05-quantum.md).

## Branch

| Item | State | Where |
|---|---|---|
| Registry: 12 modules, 48 topics, branch live | ✅ | `lib/content/branches.ts` |
| Branch page shows coming-soon tiles | ✅ | `app/[locale]/[branch]/page.tsx` |
| Coming-soon topics kept out of crawlers / reading order / catalogue | ✅ | `tests/content/quantum-announce.test.ts` |
| Problem route | ✅ | `app/[locale]/(topics)/quantum/[topic]/problems/[problemId]/page.tsx` |
| Per-topic content modules (guides, equations, problems) | ✅ | `lib/content/quantum/` |
| Glossary + physicist registry entries (Module 1) | ✅ | `lib/content/glossary.ts`, `lib/content/physicists.ts` |
| Glossary + physicist prose seed (EN) | ✅ | `content/seeds/quantum-module-1.json` |
| Glossary + physicist prose seed (HE) | ✅ | `content/seeds/quantum-module-1.he.json` |
| Branch intro, module titles, 48 topic tiles HE | ✅ | `messages/he/home.json` |
| iOS: branch live, coming-soon rows, indigo style | ✅ (migration 0029 applied) | `ios/App/Browse/*`, `supabase/migrations/0029_taxonomy_announced_topics.sql` |
| Quantum Light Lab (web, EN + HE) | ✅ | `components/playgrounds/quantum-light-lab/` |
| Quantum Light Lab (iOS; card picture is a stand-in) | 🔶 |
| iOS: the 25 Module 1 problems play natively (Train tab, `ProblemScreen`, `GET /api/problems/[id]`) | 🔶 compiled, phone check pending; the new route needs a web deploy | `ios/App/Train/`, `app/api/problems/[id]/route.ts` |
| iOS: every figure of the 27 term articles native (`DoubleSlitBuildupScene`, `RedshiftSpectrumScene` added), coverage test, choices as menus, short figure titles with the caption's rest in full view | 🔶 phone check pending | `ios/…/PXScenes/Scenes/dictionary/`, `Tests/PXScenesTests/QuantumTermFigureCoverageTests.swift` | `ios/…/PXScenes/Playground/QuantumLightLab/` |

## Module 1 · The Birth of Quantum

| FIG | Topic | Maths+tests | Figures (3) | Guides | EN essay | Problems (5) | Review | HE essay | HE strings | iOS ports | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | black-body-radiation | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 built, not committed | live |
| 02 | the-photoelectric-effect | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 built, not committed | live |
| 03 | the-momentum-of-light | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 built, not committed | live |
| 04 | the-bohr-atom | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 built, not committed | live |
| 05 | the-franck-hertz-experiment | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 built, not committed | live |

### Figures

| Topic | Scene components |
|---|---|
| black-body-radiation | `PlanckSpectrumScene` · `ModeEnergyScene` · `GlowColorScene` |
| the-photoelectric-effect | `PhotoelectricBenchScene` · `StoppingVoltageScene` · `PhotocurrentCurvesScene` |
| the-momentum-of-light | `ComptonCollisionScene` · `ComptonShiftGraphScene` · `ComptonSpectrumScene` |
| the-bohr-atom | `RutherfordScatteringScene` · `BohrTransitionsScene` · `HydrogenSeriesScene` |
| the-franck-hertz-experiment | `FranckHertzTubeScene` · `FranckHertzCurveScene` · `MercuryLevelsScene` |

### Dictionary articles (full, EN + HE)

black-body · ultraviolet-catastrophe · planck-constant · planck-radiation-law ·
rayleigh-jeans-law · wien-displacement-law · photon · photoelectric-effect ·
work-function · stopping-voltage · threshold-frequency · electron-volt ·
photon-momentum · compton-wavelength · compton-shift · nuclear-atom ·
stationary-state · bohr-model · energy-level · quantum-number · ground-state ·
excited-state · ionization-energy · rydberg-formula · spectral-line ·
balmer-series · correspondence-principle — all ✅, published EN + HE

## Module 2 · Wave–Particle Duality

| FIG | Topic | Maths+tests | Figures (3) | Guides | EN essay | Problems (5) | Review | HE essay | HE strings | iOS ports | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 06 | de-broglie-matter-waves | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 committed, phone check pending | live |
| 07 | electron-diffraction | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 committed, phone check pending | live |
| 08 | the-double-slit-one-at-a-time | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 committed, phone check pending | live |
| 09 | wave-packets-and-group-velocity | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 committed, phone check pending | live |

| Topic | Scene components |
|---|---|
| de-broglie-matter-waves | `MatterWavelengthScene` · `WavelengthEnergyScene` · `OrbitStandingWaveScene` |
| electron-diffraction | `DavissonGermerScene` · `BraggPlanesScene` · `ThomsonRingsScene` |
| the-double-slit-one-at-a-time | `ElectronBuildupScene` · `TwoPathPhasorScene` · `WhichPathScene` |
| wave-packets-and-group-velocity | `PacketBuilderScene` · `PhaseGroupScene` · `PacketSpreadingScene` |
| dictionary only (`components/physics/dictionary-duality/`) | `MicroscopeResolutionScene` · `CrystalLatticeScene` · `ElectronBiprismScene` · `MatterRecordsScene` · `DispersionRelationScene` · `WaterWaveGroupScene` · `QuantumEraserScene` · `StarVisibilityScene` |

Dictionary articles (full, EN + HE): de-broglie-wavelength · matter-wave · wave-particle-duality ·
electron-diffraction · davisson-germer-experiment · braggs-law · crystal-lattice · electron-microscope ·
which-path-information · complementarity · probability-amplitude · fringe-visibility · quantum-eraser ·
electron-biprism · matter-wave-interferometry · dispersion-relation · wave-packet-spreading ·
wave-packet · group-velocity · phase-velocity (the last three were stubs; their short glossary text is replaced too).

Scientists (EN + HE): louis-de-broglie · paul-langevin · clinton-davisson · lester-germer ·
george-paget-thomson · william-henry-bragg · william-lawrence-bragg · claus-jonsson · akira-tonomura.

Playground: Matter Wave Lab, `/play/matter-wave-lab`, `components/playgrounds/matter-wave-lab/`; iOS: `PXScenes/Playground/MatterWaveLab/`, phone check pending; its card picture is a stand-in.

Text for terms and scientists: `content/seeds/quantum-module-2.*.json`. Publish them with
`pnpm content:publish-seeds --only quantum-module-2`, never without `--only`: the older seeds would overwrite newer live text.

## Publishing (owner only, in this order)

```
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-seeds --only quantum-module-<n>
DOTENV_CONFIG_PATH=.env.local pnpm content:publish --only quantum/<topic>   # each live topic
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-taxonomy
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-problems
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-guides
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-term-articles
DOTENV_CONFIG_PATH=.env.local pnpm ask:sync-scenes
```
Then rebuild and swap on `core-apps` (`docs/deploy.md`).

## Shipped

- 2026-12-19 · `aa53ad0`: Module 1 live on the web (topics, problems, guides, seeds, EN term articles published).
- 2026-12-19 · `6422ab3`: Hebrew for all 27 term articles and the Quantum Light Lab; term articles published EN + HE.

- 2026-12-23 · `909986fe`: Module 2 live on the web (topics, lab, 20 terms, 9 scientists, EN + HE); iOS port in `ios` d82385b.

## Still open

- iOS: the 16 scene ports and the Light Lab are committed (`ios` 31b224e); the term-article figures, menus and figure titles are in `ios` 31e6085; phone checks pending.
- Migration 0029 is applied; run `content:publish-taxonomy` if the app does not yet show the coming-soon rows.
- iOS problems: native player and Train tab compiled; deploy the web (new `GET /api/problems/[id]`, bearer in the check route) before the app can load them, then check on the phone.
- `ask:sync-scenes` not yet run for the new scenes.
