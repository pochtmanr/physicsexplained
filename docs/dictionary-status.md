# Dictionary status — letter A, web and iOS

One row per dictionary term whose English title starts with A (27 rows), with what each platform
has. The standard is [`dictionary-articles.md`](dictionary-articles.md) and the checklist
[`article-upgrade.md`](article-upgrade.md). For iOS figures it is
[`ios/16-figure-standard-plan.md`](ios/16-figure-standard-plan.md) §4–5. The prompt that works
through this table is [`dictionary-loop-prompt.md`](dictionary-loop-prompt.md).

Filled 2026-12-20 from the code and the live dictionary index (sorted by title, so
`aether-luminiferous` ("Luminiferous aether") belongs to L). 2 terms have a full article; 25 have
none. 1 row is iOS-only work (`absolute-zero`).

## How to read it

| Column | Values |
|---|---|
| Term | The slug. Its address is public: never rename it. |
| Article | `full`: `lib/content/term-articles/<slug>.ts`, registered in `index.ts`. `none`: the page shows only the stored text. |
| Figures | The scene ids the article uses. On a `todo` row: candidates from the related topic pages, as `Scene (g, i)`, where `g` = it has a guide in `lib/content/figure-guides.ts` and `i` = it has a Swift port. A `-` means it does not. Check a candidate's physics before reusing it. |
| Guides | `yes` when every figure in the article has a guide with en and he strings. |
| Hebrew | `yes` when the article's `he` strings are written (by hand). |
| Tests | `pass` when `tests/content/term-articles.test.ts` passes for it, followed by any new maths tests under `tests/physics/`. |
| Links | The topic page linked from the article; `pg:<slug>` when `playground:` is set. Playgrounds: `orbital-mechanics`, `spacecraft`, `black-hole`, `quantum-light-lab`. |
| iOS scenes | `native` when every figure has a Swift port registered in `ios/PhysicsPackages/Sources/PXScenes/SceneRegistry*.swift`. Otherwise it lists the ids still `missing` (the phone shows a snapshot or a placeholder). |
| Pictures | `none` (the term has none), `ok` (every picture decodes on iOS), `svg-needs-png` (an SVG with no PNG beside it), `wanted` (see "Pictures wanted"). |
| Publish | `not ready`, `ready` (done and waiting for the owner), `published` (written by the owner only). |
| Status | `todo`, `in progress <tag>`, `done`, `blocked: <reason>`. |
| Owner | `no` until the owner has looked at it on localhost and on the phone. Only the owner writes `yes`. |
| Notes | Anything a run skipped, and why. |

## Taking rows (safe for two runs at once)

1. Take the first row below whose Status is `todo`, unless the prompt names a term.
2. Make a tag: the time and four random letters, for example `2026-12-20T14:05-qhzt`.
3. Replace that row's `| todo |` with `| in progress <tag> |` by an exact-match edit of that one line.
   If the edit does not match, another run has the row: take the next one.
4. Read the row again. Go on only if it carries your tag.
5. At the end set it to `done` or `blocked: <reason>` and fill every column. A run that stops
   early puts its row back to `todo` and writes in Notes what it left.

A row left `in progress` by a run that died is put back to `todo` by the owner, not by an agent.
Edit only your own row, plus your own lines in "Pictures wanted".

## The table

| Term | Article | Figures | Guides | Hebrew | Tests | Links | iOS scenes | Pictures | Publish | Status | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `astrolabe` | full | `AstrolabeScene`, `StereographicScene` | yes | yes | pass | via glossary (kepler) | native | ok | published | done | no | iOS showed no picture: the illustration is an SVG. Fixed 2026-12-20: `astrolabe.png` beside it and `ImageURLResolver` reads site SVGs as PNG. Live after the next web deploy. |
| `absolute-zero` | full | `GasToZeroScene`, `TemperatureLadderScene` | yes | yes | pass | what-is-temperature, the-ideal-gas-law | native | none | published | done | no | Both scenes ported 2026-12-23; they reach the phone with the next app build. |
| `abbe-number` | none | `PrismSpectrumScene` (-, -), `AbbeDiagramScene` (-, -), `RainbowFormationScene` (-, -) | - | - | - | optical-dispersion | - | wanted | not ready | todo | no | |
| `abraham-lorentz-equation` | none | `AbrahamLorentzPhaseScene` (-, -), `RunawayVsReducedOrderScene` (-, -), `RadiationReactionTimescaleScene` (-, -) | - | - | - | radiation-reaction | - | none | not ready | todo | no | |
| `ac-frequency` | none | `PhasorDiagramScene` (-, -), `ImpedanceTriangleScene` (-, -), `PowerFactorScene` (-, -) | - | - | - | ac-circuits-and-phasors | - | none | not ready | todo | no | |
| `acceleration` | full | `KinematicsGraphScene`, `VelocityTriangleScene`, `InclinedPlaneScene` | yes | yes | pass | motion-in-a-straight-line, newtons-three-laws, circular-motion | native | none | ready | done | no | All three scenes reused unchanged, no new scene. `TangentZoomScene` and `FreeFallScene` not used: they belong to `derivative` and `free-fall`. |
| `action` | none | `SnellFermatScene` (-, -) | - | - | - | the-principle-of-least-action | - | none | not ready | todo | no | One candidate only; a second figure (action over trial paths) likely needs building. |
| `adiabatic-demagnetisation` | none | none on a topic page | - | - | - | the-approach-to-absolute-zero (check) | - | wanted | not ready | todo | no | Not in `lib/content/glossary.ts` (database row only, from `seed-em-03.ts`). Add the glossary entry first: category, related topics, related terms. |
| `adiabatic-exponent` | none | `BicyclePumpScene` (-, i), `IsothermalVsAdiabaticScene` (-, i), `CloudFormationScene` (-, i), `DegreesOfFreedomScene` (-, i), `EquipartitionFailureScene` (-, i) | - | - | - | isothermal-and-adiabatic-processes | - | none | not ready | todo | no | Do it after `adiabatic-process` so the two do not tell the same story or chase the same search. |
| `adiabatic-process` | none | `BicyclePumpScene` (-, i), `IsothermalVsAdiabaticScene` (-, i), `CloudFormationScene` (-, i), `PvDiagramScene` (-, i), `ReversibleVsIrreversibleScene` (-, i) | - | - | - | isothermal-and-adiabatic-processes | - | none | not ready | todo | no | Ports exist; guides do not. |
| `aharonov-bohm-effect` | none | `TwoSlitWithSolenoidScene` (-, -), `FluxPhaseShiftFringesScene` (-, -), `FieldFreeElectronPathsScene` (-, -) | - | - | - | aharonov-bohm-effect | - | wanted | not ready | todo | no | Shares scenes with `aharonov-bohm-phase`: the effect is the experiment, the phase is the formula. |
| `aharonov-bohm-phase` | none | same as `aharonov-bohm-effect` | - | - | - | aharonov-bohm-effect | - | none | not ready | todo | no | Do it after `aharonov-bohm-effect` and reuse its ports. |
| `ampere-unit` | none | `AmpereLoopWireScene` (-, -), `SolenoidFieldScene` (-, -), `ToroidFieldScene` (-, -) | - | - | - | amperes-law | - | wanted | not ready | todo | no | A unit: the 2019 definition (fixed elementary charge) and the old force-between-wires definition. The force-between-wires figure probably needs building. |
| `amperes-law-term` | none | `AmpereLoopWireScene` (-, -), `SolenoidFieldScene` (-, -), `ToroidFieldScene` (-, -) | - | - | - | amperes-law | - | none | not ready | todo | no | |
| `amplitude-response` | none | `ResonanceCurveScene` (g, -), `DampedRegimesScene` (-, -), `QualityFactorScene` (-, -), `DampedPendulumScene` (-, i) | - | - | - | damped-and-driven-oscillations | - | none | not ready | todo | no | `resonance` already has an article: link to it, do not repeat it. |
| `angular-acceleration` | none | `AngularAccelerationScene` (-, -), `TorqueLeverScene` (-, -) | - | - | - | torque-and-rotational-dynamics | - | none | not ready | todo | no | Glossary `visualization: "angular-acceleration"` has no guide line in `visualization-scenes.ts`. |
| `angular-momentum` | none | `SkaterSpinScene` (g, -) | - | - | - | angular-momentum | - | wanted | not ready | todo | no | One candidate only. |
| `angular-velocity` | none | `AngularVelocityScene` (g, i), `CentripetalForceScene` (g, i), `VelocityTriangleScene` (g, i), `NewtonsCannonScene` (g, i) | - | - | - | circular-motion | - | none | not ready | todo | no | Candidates already at the standard on both platforms. |
| `anomalous-dispersion` | none | `PrismSpectrumScene` (-, -), `AbbeDiagramScene` (-, -) | - | - | - | optical-dispersion | - | none | not ready | todo | no | Needs a graph of n(ω) across an absorption line; probably a new scene. Do it after `abbe-number`. |
| `anomalous-magnetic-moment` | none | `RunningCouplingAndCorrectionsScene` (-, -), `CoherentStatePoissonScene` (-, -), `PhotonNumberToClassicalFieldScene` (-, -) | - | - | - | classical-limit-of-qed | - | wanted | not ready | todo | no | Candidates fit poorly: g − 2 precession is likely a new scene. Check every value of a_e and a_μ against a source opened (CODATA, Fermilab 2023/2025). |
| `antenna-gain` | none | `HalfWaveDipolePatternScene` (-, -), `RadioPathLossScene` (-, -), `Hertz1888ApparatusScene` (-, -) | - | - | - | antennas-and-radio | - | wanted | not ready | todo | no | |
| `antinode` | none | `StringModesScene` (-, -), `ChladniScene` (-, -) | - | - | - | standing-waves-and-modes | - | wanted | not ready | todo | no | |
| `arrhenius-equation` | none | `BoltzmannFactorScene` (g, i), `MaxwellBoltzmannScene` (g, i) | - | - | - | the-maxwell-boltzmann-distribution | - | none | not ready | todo | no | Glossary `visualization: "BoltzmannFactorScene"` has no guide line in `visualization-scenes.ts`. An Arrhenius plot (ln k against 1/T) is likely a new scene. |
| `arrow-of-time` | none | `ReversibleMoviesScene` (-, i), `LoschmidtReversalScene` (-, i), `MaxwellsDemonScene` (-, i), `MultiplicityToEntropyScene` (-, i) | - | - | - | the-arrow-of-time | - | none | not ready | todo | no | `entropy` and `second-law-of-thermodynamics` already have articles: link to them. |
| `atmospheric-pressure` | full | `BarometerScene`, `PressureAltitudeScene` | yes | yes | pass, `tests/physics/atmospheric-pressure.test.ts` | pressure-and-buoyancy, the-ideal-gas-law | native | ok | ready | done | no | `BuoyancyScene` not used: it does not show air pressure. Maths in `lib/physics/atmospheric-pressure.ts`. Labels not checked in a browser. |
| `avogadro-number` | none | `PerrinCountingScene` (-, i), `BrownianWalkScene` (-, i), `GasLawsTripleScene` (-, i) | - | - | - | the-ideal-gas-law | - | wanted | not ready | todo | no | Exact value since 2019: 6.02214076 × 10²³ mol⁻¹. |
| `axial-precession` | none | `ChandlerWobbleScene` (-, -) | - | - | - | the-wobbling-earth | - | wanted | not ready | todo | no | Glossary `visualization: "chandler-wobble"` has no guide line. Needs a pole-star-over-26,000-years figure; likely a new scene. |

## Pictures wanted

Photos and drawings for the owner, or a run, to download. The rules:
- Use only public-domain or CC images, and note the licence and the author.
- Save each file under the name given, in any format. The run that uses it converts it to AVIF in
  `public/images/dictionary/` and adds it to the term's `images` in `glossary.ts`.
- Since 2026-12-23 a run may download them itself. Read the licence on the file's own source page
  (public domain, CC0, CC BY or CC BY-SA only; nothing "non-commercial" or "no derivatives"),
  convert to AVIF, at most 1600 px wide, and write the author, licence and source link in State. Where the licence
  asks for credit, the caption gives it. No such picture: leave it out and say so in State.
- Mark a line `have` when the file is in place.

| Term | What it should show | Save as | Where to look | State |
|---|---|---|---|---|
| `abbe-number` | An achromatic doublet: a crown and a flint lens cemented together, or a cutaway | `abbe-achromat` | Wikimedia Commons: "achromatic doublet", "achromatic lens" | wanted |
| `adiabatic-demagnetisation` | An adiabatic demagnetisation refrigerator (ADR) or its paramagnetic salt pill | `adr-cryostat` | Wikimedia Commons: "adiabatic demagnetization refrigerator"; NASA images (public domain) | wanted |
| `aharonov-bohm-effect` | Tonomura's 1986 electron-holography result (toroidal magnet, shifted fringes) | `aharonov-bohm-tonomura` | Only if a freely licensed copy exists. Otherwise skip it: the figures carry the idea | wanted |
| `ampere-unit` | A Kibble (watt) balance, the instrument behind the 2019 SI | `kibble-balance` | NIST images (public domain); Wikimedia Commons: "Kibble balance" | wanted |
| `angular-momentum` | A figure skater in a fast spin with arms pulled in | `skater-spin` | Wikimedia Commons: "scratch spin", "figure skating spin" | wanted |
| `anomalous-magnetic-moment` | The Muon g−2 storage ring at Fermilab | `muon-g-2-ring` | Fermilab image library (free with credit); Wikimedia Commons: "Muon g-2" | wanted |
| `antenna-gain` | A large parabolic dish antenna (a radio telescope or a deep-space-network dish) | `dish-antenna` | NASA DSN images (public domain); Wikimedia Commons: "parabolic antenna" | wanted |
| `antinode` | A Chladni plate pattern in sand, or a vibrating string photographed showing nodes | `chladni-plate` | Wikimedia Commons: "Chladni plate" | wanted |
| `atmospheric-pressure` | The Magdeburg hemispheres engraving (Schott, 1672), and a mercury barometer | `magdeburg-hemispheres`, `mercury-barometer` | Wikimedia Commons: "Magdeburg hemispheres" (the engraving is public domain), "mercury barometer" | have. `magdeburg-hemispheres.avif`: Gaspar Schott, in Guericke, *Experimenta nova*, 1672, public domain, https://commons.wikimedia.org/wiki/File:Magdeburg.jpg. `mercury-barometer.avif`: Franz van Duns, CC BY-SA 4.0 (credited in the caption), https://commons.wikimedia.org/wiki/File:Mercury_barometer_-_Pariser_Maasz_-_Germany_-_19th_century.jpg |
| `avogadro-number` | The silicon-28 sphere of the Avogadro project | `avogadro-silicon-sphere` | Wikimedia Commons: "Avogadro project", "silicon sphere"; check the licence (PTB/CSIRO) | wanted |
| `axial-precession` | Star trails around the north celestial pole, with Polaris near the centre | `star-trails-pole` | Wikimedia Commons: "star trails Polaris" | wanted |
