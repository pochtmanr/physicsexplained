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
| iOS: branch live, coming-soon rows, indigo style | ✅ (rows need migration 0029 applied) | `ios/App/Browse/*`, `supabase/migrations/0029_taxonomy_announced_topics.sql` |
| Quantum Light Lab (web) | — | `components/playgrounds/quantum-light-lab/` |
| Quantum Light Lab (iOS) | — | `ios/…/PXScenes/Playground/QuantumLightLab/` |

## Module 1 · The Birth of Quantum

| FIG | Topic | Maths+tests | Figures (3) | Guides | EN essay | Problems (5) | Review | HE essay | HE strings | iOS ports | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | black-body-radiation | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 | — | — | — | draft |
| 02 | the-photoelectric-effect | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 | — | — | — | draft |
| 03 | the-momentum-of-light | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 | — | — | — | draft |
| 04 | the-bohr-atom | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 | — | — | — | draft |
| 05 | the-franck-hertz-experiment | ✅ | ✅ | ✅ | ✅ | ✅ | 🔶 | — | — | — | draft |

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
balmer-series · correspondence-principle — all —

## Publishing (owner only, in this order)

```
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-seeds
DOTENV_CONFIG_PATH=.env.local pnpm content:publish --only quantum/<topic>   # each live topic
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-taxonomy
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-problems
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-guides
DOTENV_CONFIG_PATH=.env.local pnpm content:publish-term-articles
DOTENV_CONFIG_PATH=.env.local pnpm ask:sync-scenes
```
Then rebuild and swap on `core-apps` (`docs/deploy.md`).
