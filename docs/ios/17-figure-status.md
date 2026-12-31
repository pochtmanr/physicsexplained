# 17 — Figure status (iOS scenes against the Circular Motion standard)

One row per scene file in `ios/PhysicsPackages/Sources/PXScenes/Scenes/` (112 rows), grouped by
topic. Rules and the "done" checklist are in [`16-figure-standard-plan.md`](16-figure-standard-plan.md);
the prompt that works through this table is [`18-figure-loop-prompt.md`](18-figure-loop-prompt.md).

Filled 2026-12-18 from the code. 8 rows done, 104 to do: 33 with a current web scene, 71 with an
outdated one.

## How to read it

| Column | Values |
|---|---|
| Fig | The number in the figure's caption on the web page. It is what the reader sees, and it does not always match the topic's number in `branches.ts` (see the line under each topic). |
| Scene id | `static let id` in the Swift file, equal to the web component name. |
| Web | `current`: the web scene uses `SceneStage`, `useSceneHover` and `useTranslations`, has a guide entry and no animation loop of its own. `outdated`: anything else. |
| Status | `todo`, `in progress <tag>`, `done`, `blocked: <reason>`. |
| Kit | `yes` when the Swift scene's root is `SceneStack`. |
| Playback | For a current web scene, what the port must use: `duration` (web `duration`), `simulation` (web `simulation`), `cycle` (web playback with neither, open-ended), `static` (no playback). `after web step` until the web scene is current. A done row gives the value. |
| Readouts | `yes` when every number that changes is a `SceneReadoutItem` and none is drawn on the canvas. |
| Guide | `none`, `web` (entry in `lib/content/figure-guides.ts` with en and he strings), `published` (the owner has run `pnpm content:publish-guides` since). Guides were last published at web commit `67c25b2`; whether a `web` row is already live was not checked. |
| Tests | For a done row, the test files that cover its maths. `to check` on a row not yet worked. `none needed` when the scene has no maths outside its own file. |
| Owner | `no` until the owner has looked at it on the phone. Only the owner writes `yes`. |
| Notes | Playbook §7.1 group (A no kit, B no `SceneControls`, C `SceneTicker`, D `ScenePlayhead` / `SceneLegend`, E numbers formatted in the file), what is to be replaced, and for an outdated web scene what it lacks. |

## Taking rows (safe for two runs at once)

1. Take the first topic below whose rows are all `todo`. Never take part of a topic, and never a
   topic with a row `in progress` or `blocked`.
2. Make a tag: the time and four random letters, for example `2026-12-18T14:05-qhzt`.
3. For each row of the topic, replace `| todo |` with `| in progress <tag> |` by an exact-match
   edit of that one line. If an edit does not match, another run has the row: put back any rows
   you already marked and take the next topic.
4. Read the topic's rows again. Go on only if every row carries your tag.
5. At the end set each row to `done` or `blocked: <reason>` and fill its columns. A run that
   stops early puts its unfinished rows back to `todo`.

A row left `in progress` by a run that died is put back to `todo` by the owner, not by an agent.

## Part 1. Web scene is current: port it


### classical-mechanics/motion-in-a-straight-line

FIG.01 in `branches.ts`, module `kinematics-newton`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 01a | `InclinedPlaneScene` | current | done | yes | duration (roll time) | yes | web | `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24; ball or block a menu |
| 01b | `TangentZoomScene` | current | done | yes | static | yes | web | `MechanicsModule1GoldenTests` (golden), `SceneTicksTests` | no | brought to the new web version 2026-12-24; no pointer guidelines (touch) |
| 01c | `OresmeAreaScene` | current | done | yes | static | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24 |
| 01d | `FreeFallScene` | current | done | yes | simulation, rate 0.5 | yes | web | `FreeFallDragTests` (golden) | no | brought to the new web version 2026-12-24 |
| 01e | `KinematicsGraphScene` | current | done | yes | duration 5 s, scrub | yes | web | `MechanicsModule1GoldenTests` (golden), `SceneTicksTests`, `ScenePlaybackBarTests` | no | brought to the new web version 2026-12-24; no pointer guidelines (touch) |

### classical-mechanics/vectors-and-projectile-motion

FIG.02 in `branches.ts`, module `kinematics-newton`. Hebrew article: yes. Registered in
`SceneRegistry+MechanicsModule1Topics.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 02a | `VectorAdditionScene` | current | done | yes | static | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24; names on the clearest side (`LabelClearance.swift`) |
| 02b | `ProjectileScene` | current | done | yes | duration (the flight) | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24 |
| 02c | `MonkeyHunterScene` | current | done | yes | duration (the flight) | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24 |
| 02d | `ProjectileDragScene` | current | done | yes | duration (the flight) | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24; balls a menu |

### classical-mechanics/newtons-three-laws

FIG.03 in `branches.ts`, module `kinematics-newton`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 03a | `FirstLawScene` | current | done | yes | simulation | yes | web | `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24 |
| 03b | `FMaScene` | current | done | yes | simulation | yes | web | `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24 |
| 03c | `ActionReactionScene` | current | done | yes | duration | yes | web | `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24 |
| 03d | `FreeBodyDiagramScene` | current | done | yes | static | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24; situations a menu |

### classical-mechanics/circular-motion

FIG.04 in `branches.ts`, module `kinematics-newton`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 04a | `VelocityTriangleScene` | current | done | yes | cycle 4 s | yes | web | `CircularMotionTests`, `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24 |
| 04b | `CentripetalForceScene` | current | done | yes | duration 3 laps | yes | web | `CircularMotionGoldenTests` (`BendGrip`), `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24 |
| 04c | `AngularVelocityScene` | current | done | yes | cycle 4 s, simulation | yes | web | `CircularMotionTests`, `CircularMotionGoldenTests` | no | brought to the new web version 2026-12-24 |
| 04d | `BankedCurveScene` | current | done | yes | static | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24 |
| 04e | `NewtonsCannonScene` | current | done | yes | duration, scrub | yes | web | `MechanicsModule1GoldenTests` (golden) | no | rebuilt 2026-12-24 after the web scene, in km and km/s; the old integrator and its goldens are gone |

### classical-mechanics/friction-and-drag

FIG.05 in `branches.ts`, module `kinematics-newton`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 05a | `StaticKineticScene` | current | done | yes | duration, scrub | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24; surfaces a menu |
| 05b | `FrictionRampScene` | current | done | yes | simulation | yes | web | `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24 |
| 05c | `DragRegimesScene` | current | done | yes | static | yes | web | `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24 |
| 05d | `TerminalVelocityScene` | current | done | yes | duration, scrub | yes | web | `MechanicsModule1GoldenTests` (golden) | no | brought to the new web version 2026-12-24; drag law a menu |

### classical-mechanics/non-inertial-frames

FIG.06 in `branches.ts`, module `kinematics-newton`. Hebrew article: yes. Registered in
`SceneRegistry+MechanicsModule1Topics.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 06a | `CarouselScene` | current | done | yes | duration, rate 0.5, scrub | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24; point of view a menu linked to `frame` |
| 06b | `CoriolisTurntableScene` | current | done | yes | duration 2 s, scrub | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24 |
| 06c | `RotatingProjectileScene` | current | done | yes | duration (the throw), rate 0.5, scrub | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24 |
| 06d | `CoriolisGlobeScene` | current | done | yes | static | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24 |
| 06e | `FoucaultPendulumScene` | current | done | yes | duration 12 s (one day), scrub | yes | web | `MechanicsModule1GoldenTests` (golden) | no | new port 2026-12-24; no pointer measurement (touch) |

### classical-mechanics/energy-and-work

FIG.07 in `branches.ts`, module `conservation-laws`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 05a | `WorkScene` | current | todo | no | duration | no | web | to check | no | group B+C; `SceneTicker` |
| 05b | `EnergyBowlScene` | current | todo | no | simulation | no | web | to check | no | group A+C+E; `SceneTicker`; 3 formatted numbers |
| 05c | `PowerScene` | current | todo | no | duration | no | web | to check | no | group B+C; `SceneTicker` |

### classical-mechanics/momentum-and-collisions

FIG.08 in `branches.ts`, module `conservation-laws`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 06a | `CenterOfMassScene` | current | todo | no | duration | no | web | to check | no | group B+C; `SceneTicker` |
| 06b | `CollisionScene` | current | todo | no | duration | no | web | to check | no | group A+C+E; `SceneTicker`; 2 formatted numbers |

### thermodynamics/the-maxwell-boltzmann-distribution

FIG.18 in `branches.ts`, module `kinetic-theory`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 18a | `MaxwellBoltzmannScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartAGoldenTests` (golden) | no | rewritten 2026-12-27; gas is a menu; probe left out |
| 18b | `SternExperimentScene` | current | done | yes | simulation | yes | web | `ThermodynamicsM5PartAGoldenTests` (golden) | no | rewritten 2026-12-27; curves made off the main thread |
| 18c | `BoltzmannFactorScene` | current | done | yes | static | yes | web | existing `DistributionsTests` | no | rewritten 2026-12-27; probe left out |

### classical-mechanics/the-wobbling-earth

FIG.12 in `branches.ts`, module `rotation-rigid-bodies`. Hebrew article: yes. iOS has both of the page's figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 12a | `PoleStarCircleScene` | current | done | yes | duration 26 s, scrub, note | yes | web | `PoleStarsGoldenTests` (golden) | no | also in the dictionary article axial-precession |
| 12b | `ChandlerWobbleScene` | current | done | yes | duration 26 s, scrub, note | yes | web | `PolarMotionGoldenTests` (golden) | no | map above the graph below 520 pt wide, as on the web; the three Earths are a menu; pointer measurement left out |

## Part 2. Web scene is outdated: web first, then port


### classical-mechanics/oscillators-everywhere

FIG.18 in `branches.ts`, module `oscillations`. Hebrew article: yes. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 18b | `CoupledPendulumScene` | outdated | todo | no | after web step | no | none | to check | no | group A+C; `SceneTicker`; web lacks: cards, hover link, strings, guide, own loop |

### classical-mechanics/damped-and-driven-oscillations

FIG.19 in `branches.ts`, module `oscillations`. Hebrew article: no. iOS has 1 of the page's 4 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 19d | `DampedPendulumScene` | outdated | todo | no | after web step | no | none | to check | no | group A+C+E; `SceneTicker`; 1 formatted numbers; web lacks: cards, hover link, strings, guide, own loop |

### relativity/time-dilation

FIG.06 in `branches.ts`, module `sr-kinematics`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 06c | `SpacetimeClockScene` | outdated | todo | no | after web step | no | none | to check | no | group B+D; `SceneLegend`; web lacks: cards, hover link, strings, guide |

### relativity/the-lorentz-transformation

FIG.08 in `branches.ts`, module `sr-kinematics`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 08b | `InvariantIntervalScene` | outdated | todo | no | after web step | no | none | to check | no | group B+E; 1 formatted numbers; web lacks: cards, hover link, strings, guide |

### relativity/spacetime-diagrams

FIG.11 in `branches.ts`, module `spacetime-geometry`. Hebrew article: no.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 11a | `MinkowskiAxesScene` | outdated | todo | no | after web step | no | none | to check | no | group B+D+E; `SceneLegend`; 1 formatted numbers; web lacks: cards, hover link, strings, guide |
| 11b | `WorldlineConstructionScene` | outdated | todo | no | after web step | no | none | to check | no | group B+E; 1 formatted numbers; web lacks: cards, hover link, strings, guide |
| 11c | `BoostedFrameScene` | outdated | todo | no | after web step | no | none | to check | no | group B+D+E; `SceneLegend`; 2 formatted numbers; web lacks: cards, hover link, strings, guide |

### relativity/the-invariant-interval

FIG.12 in `branches.ts`, module `spacetime-geometry`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 12a | `IntervalScene` | outdated | todo | no | after web step | no | none | to check | no | group B; web lacks: cards, hover link, strings, guide |

### relativity/light-cones-and-causality

FIG.13 in `branches.ts`, module `spacetime-geometry`. Hebrew article: no. iOS has 2 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 13a | `LightConeScene` | outdated | todo | no | after web step | no | none | to check | no | group B; web lacks: cards, hover link, strings, guide |
| 13b | `CausalityTiltScene` | outdated | todo | no | after web step | no | none | to check | no | group B+E; 2 formatted numbers; web lacks: cards, hover link, strings, guide |

### relativity/four-vectors-and-proper-time

FIG.14 in `branches.ts`, module `spacetime-geometry`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 14b | `ProperTimeIntegralScene` | outdated | todo | no | after web step | no | none | to check | no | group A+E; 4 formatted numbers; web lacks: cards, hover link, strings, guide |

### relativity/the-twin-paradox

FIG.15 in `branches.ts`, module `spacetime-geometry`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 15a | `KinkedWorldlineScene` | outdated | todo | no | after web step | no | none | to check | no | group A+D+E; `ScenePlayhead`; `SceneLegend`; 4 formatted numbers; web lacks: cards, hover link, strings, guide, own loop |

### relativity/the-barn-pole-paradox

FIG.21 in `branches.ts`, module `sr-applications`. Hebrew article: no. iOS has 2 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 21a | `BarnFrameScene` | outdated | todo | no | after web step | no | none | to check | no | group A+D+E; `SceneLegend`; 3 formatted numbers; web lacks: cards, hover link, strings, guide |
| 21b | `PoleFrameScene` | outdated | todo | no | after web step | no | none | to check | no | group A+D+E; `SceneLegend`; 4 formatted numbers; web lacks: cards, hover link, strings, guide |

### relativity/bells-spaceship-paradox

FIG.22 in `branches.ts`, module `sr-applications`. Hebrew article: no. iOS has 2 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 22a | `BellTwoRocketsScene` | outdated | todo | no | after web step | no | none | to check | no | group B+D+E; `ScenePlayhead`; `SceneLegend`; 3 formatted numbers; web lacks: cards, hover link, strings, guide, own loop |
| 22c | `BornRigidComparisonScene` | outdated | todo | no | after web step | no | none | to check | no | group B+D+E; `ScenePlayhead`; `SceneLegend`; 2 formatted numbers; web lacks: cards, hover link, strings, guide, own loop |

### relativity/manifolds-and-tangent-spaces

FIG.29 in `branches.ts`, module `tensor-calculus`. Hebrew article: no. iOS has 2 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 29b | `SphereManifoldScene` | outdated | todo | no | after web step | no | none | to check | no | group A+C+D; `SceneTicker`; `SceneLegend`; web lacks: cards, hover link, strings, guide, own loop |
| 29c | `TangentSpaceScene` | outdated | todo | no | after web step | no | none | to check | no | group B+D; `SceneLegend`; web lacks: cards, hover link, strings, guide |

### relativity/the-metric-tensor

FIG.31 in `branches.ts`, module `tensor-calculus`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 31a | `MetricEllipsesScene` | outdated | todo | no | after web step | no | none | to check | no | group A+C+D+E; `SceneTicker`; `SceneLegend`; 1 formatted numbers; web lacks: cards, hover link, strings, guide, own loop |

### relativity/christoffels-and-parallel-transport

FIG.32 in `branches.ts`, module `tensor-calculus`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 32c | `SphericalTriangleHolonomyScene` | outdated | todo | no | after web step | no | none | to check | no | group A+D+E; `SceneLegend`; 2 formatted numbers; web lacks: cards, hover link, strings, guide |

### relativity/geodesics

FIG.33 in `branches.ts`, module `tensor-calculus`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 33a | `GreatCircleGeodesicScene` | outdated | todo | no | after web step | no | none | to check | no | group A+C+D+E; `SceneTicker`; `SceneLegend`; 1 formatted numbers; web lacks: cards, hover link, strings, guide, own loop |

### relativity/the-riemann-tensor

FIG.34 in `branches.ts`, module `curvature-and-efe`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 34c | `RiemannVsFlatScene` | outdated | todo | no | after web step | no | none | to check | no | group A+D+E; `SceneLegend`; 1 formatted numbers; web lacks: cards, hover link, strings, guide |

### relativity/ricci-and-the-einstein-tensor

FIG.35 in `branches.ts`, module `curvature-and-efe`. Hebrew article: no. iOS has 1 of the page's 3 figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 35b | `RicciScalarHeatmapScene` | outdated | todo | no | after web step | no | none | to check | no | group A+E; 3 formatted numbers; web lacks: cards, hover link, strings, guide |

### thermodynamics/what-is-temperature

FIG.01 in `branches.ts`, module `temperature-and-heat`. Hebrew article: yes (2026-12-27).

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 01a | `ThermoscopeScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden) | no | rewritten 2026-12-27; also in `thermometer` |
| 01b | `LiquidThermometerScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; also in `thermometer`, `thermal-expansion` |
| 01c | `TemperatureScalesScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden), `ThermometryTests` | no | new port 2026-12-27; menu instead of buttons; probe left out; also in `temperature`, `kelvin-scale` |
| 01d | `ThermalEquilibriumScene` | current | done | yes | 300 s at 20× | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden) | no | rewritten 2026-12-27; menu instead of buttons; probe left out; also in `thermal-equilibrium`, `heat` |

### thermodynamics/heat-and-the-caloric-theory

FIG.02 in `branches.ts`, module `temperature-and-heat`. Hebrew article: yes (2026-12-27).

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 02a | `RumfordCannonScene` | current | done | yes | 24 s | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden) | no | rewritten 2026-12-27; pace is a line under the bar; probe left out; also in `caloric-theory` |
| 02b | `JoulePaddleScene` | current | done | yes | 0.8 s × descents − 0.2 s (15.8 s) | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden), `ThermodynamicsM1PartACoverageTests` (timing) | no | rewritten 2026-12-27; pace is a line under the bar; also in `mechanical-equivalent-of-heat` |

### thermodynamics/heat-capacity-and-calorimetry

FIG.03 in `branches.ts`, module `temperature-and-heat`. Hebrew article: yes (2026-12-27).

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 03a | `SpecificHeatBarScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden) | no | rewritten 2026-12-27; tap picks a row; menu instead of buttons; probe left out; also in `specific-heat-capacity`, `dulong-petit-law` |
| 03b | `CalorimeterMixtureScene` | current | done | yes | 10 s | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden) | no | rewritten 2026-12-27; menu instead of buttons; probe left out; also in `calorimetry`, `specific-heat-capacity`, `caloric-theory` |
| 03c | `CvCpPistonScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartAGoldenTests` (golden) | no | rewritten 2026-12-27; menu instead of buttons; also in `molar-heat-capacity` |

### thermodynamics/how-heat-travels

FIG.04 in `branches.ts`, module `temperature-and-heat`. Hebrew article: written in this wave.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 04a | `HeatConductionBarScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartBGoldenTests`, `ThermodynamicsM1PartBCoverageTests` | no | new; material and air layers are menus |
| 04b | `HeatTransferRateScene` | current | done | yes | duration 10 s | yes | web | same | no | new; the block is a menu |
| 04c | `ConvectionCellScene` | current | done | yes | simulation (cycle 10 s in a preview) | yes | web | same | no | new; schematic; 110 seeded specks as on the web; gravity is a menu |
| 04d | `CoolingCupScene` | current | done | yes | duration 12 s | yes | web | same | no | new |

### thermodynamics/phase-changes-and-latent-heat

FIG.05 in `branches.ts`, module `temperature-and-heat`. Hebrew article: written in this wave.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 05a | `BlackTwoGlobesScene` | current | done | yes | duration 12 h in 20 s | yes | web | same | no | new |
| 05b | `HeatingCurveScene` | current | done | yes | duration (follows mass and power) in 18 s | yes | web | same, `PhaseChangeTests` | no | old port replaced |
| 05c | `PhaseDiagramScene` | current | done | yes | static | yes | web | same | no | old port replaced; substance and view are menus |
| 05d | `SupercoolingScene` | current | done | yes | duration 6 s | yes | web | same | no | old port replaced |

### thermodynamics/internal-energy-and-the-first-law

FIG.06 in `branches.ts`, module `first-law`. Hebrew article: written in this wave.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 06a | `TwoRoutesSameEnergyScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | new port 2026-12-27; the two mixes are a menu |
| 06b | `FirstLawAccountingScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | rewritten 2026-12-27; processes are a menu |
| 06c | `ThreeDiscoveriesTimelineScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | rewritten 2026-12-27; a tap picks a point |

### thermodynamics/work-and-pv-diagrams

FIG.07 in `branches.ts`, module `first-law`. Hebrew article: written in this wave.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 07a | `PvDiagramScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | rewritten 2026-12-27; processes are a menu; ring can be dragged; probe left out |
| 07b | `TwoPathsPvScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | new port 2026-12-27; ring can be dragged; probe left out |
| 07c | `CycleWorkScene` | current | done | yes | duration 12 s | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | rewritten 2026-12-27; directions are a menu; ring can be dragged; probe left out |
| 07d | `ReversibleVsIrreversibleScene` | current | done | yes | duration 8 s | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | rewritten 2026-12-27; directions are a menu; probe left out |

### thermodynamics/isothermal-and-adiabatic-processes

FIG.08 in `branches.ts`, module `first-law`. Hebrew article: written in this wave.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 08a | `BicyclePumpScene` | current | done | yes | duration (time of the stroke, shown in 3 s), scrub | yes | web | `AdiabaticGoldenTests` (golden) | no | was 08b; web unchanged, port checked 2026-12-27; stroke buttons are a menu; probe left out |
| 08b | `JouleFreeExpansionScene` | current | done | yes | duration 9 s | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | new port 2026-12-27; gases are a menu |
| 08c | `IsothermalVsAdiabaticScene` | current | done | yes | static | yes | web | `ProcessesTests`, `PvPlotTests` | no | was 08a; web unchanged, port checked 2026-12-27; gas buttons are a menu; probe left out |
| 08d | `CloudFormationScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartAGoldenTests` (golden) | no | rewritten 2026-12-27; probe left out |

### thermodynamics/heat-engines-and-carnot

FIG.09 in `branches.ts`, module `second-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 09a | `CarnotCycleScene` | current | done | yes | duration 12 s, scrub | yes | web | `CarnotTests`, `ThermodynamicsM3PartAGoldenTests` (golden) | no | rewritten 2026-12-27; probe left out |
| 09b | `CarnotTheoremScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartAGoldenTests` (golden) | no | new port 2026-12-27; the two views are a menu; two readout names break into two lines |
| 09c | `EngineEfficiencyBarsScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartAGoldenTests` (golden) | no | was 09b; rewritten 2026-12-27; machines are a menu, a tap on a row picks it |

### thermodynamics/engine-cycles

FIG.10 in `branches.ts`, module `second-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 10a | `FourStrokeScene` | current | done | yes | duration 9.6 s, scrub | yes | web | `ThermodynamicsM3PartAGoldenTests` (golden) | no | new port 2026-12-27; engines are a menu; optional prop `engine` |
| 10b | `EngineCyclesScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartAGoldenTests` (golden) | no | new port 2026-12-27; cycles and axes are menus; optional prop `engine`; probe left out |
| 10c | `RankineCycleScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartAGoldenTests` (golden) | no | new port 2026-12-27; kinds of steam are a menu; probe left out |
| 10d | `CombinedCycleScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartAGoldenTests` (golden) | no | new port 2026-12-27 |

### thermodynamics/the-second-law

FIG.11 in `branches.ts`, module `second-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 11a | `EnergyAllowsEntropyForbidsScene` | current | done | yes | duration 300 s at 20×, scrub | yes | web | `ThermodynamicsM3PartBGoldenTests` (golden) | no | new port 2026-12-27; direction is a menu |
| 11b | `ClausiusVsKelvinScene` | current | done | yes | static | yes | web | `SecondLawTests` | no | was 11a; rewritten 2026-12-27; wirings are a menu |
| 11c | `PerpetualMotionScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartBGoldenTests` (golden) | no | was 11b; rewritten 2026-12-27; the two waters are a menu |

### thermodynamics/entropy-and-the-clausius-inequality

FIG.12 in `branches.ts`, module `second-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 12a | `EntropyTwoPathsScene` | current | done | yes | duration 8 s, scrub | yes | web | `ThermodynamicsM3PartBGoldenTests` (golden) | no | new port 2026-12-27; round ratios are a menu |
| 12b | `TsDiagramReduxScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartBGoldenTests` (golden) | no | was 12c; rewritten 2026-12-27; cycles are a menu; probe left out |
| 12c | `EntropyMixingScene` | current | done | yes | duration 18 s, scrub | yes | web | `ThermodynamicsM3PartBGoldenTests` (golden) | no | was 12a; rewritten 2026-12-27; gases are a menu; probe left out |
| 12d | `ReversibleVsIrreversibleDsScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartBGoldenTests` (golden) | no | was 12b; rewritten 2026-12-27 |

### thermodynamics/microstates-and-macrostates

FIG.13 in `branches.ts`, module `entropy-and-time`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 13a | `CoinMultiplicityScene` | current | done | yes | duration 12 s, scrub | yes | web | `ThermodynamicsM4PartAGoldenTests` (golden) | no | rewritten 2026-12-27; view is a menu; probe left out |
| 13b | `TwoBoxGasScene` | current | done | yes | duration 16 s, scrub | yes | web | `ThermodynamicsM4PartAGoldenTests` (golden) | no | rewritten 2026-12-27; probe left out |
| 13c | `EnergySharingScene` | current | done | yes | duration 14 s, scrub, no autoplay | yes | web | `ThermodynamicsM4PartAGoldenTests` (golden) | no | new port 2026-12-27; probe left out |

### thermodynamics/boltzmanns-entropy-formula

FIG.14 in `branches.ts`, module `entropy-and-time`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 14a | `MultiplyAddScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartAGoldenTests` (golden) | no | new port 2026-12-27 |
| 14b | `MultiplicityToEntropyScene` | current | done | yes | simulation, open-ended | yes | web | `ThermodynamicsM4PartAGoldenTests` (golden) | no | rewritten 2026-12-27; gases are a menu |

### thermodynamics/the-arrow-of-time

FIG.15 in `branches.ts`, module `entropy-and-time`. Hebrew article: yes. `MaxwellsDemonScene` left this page 2026-12-27; its port was removed 2026-12-30.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 15a | `ReversibleMoviesScene` | current | done | yes | duration 1.5, rate 0.25, scrub | yes | web | `ThermodynamicsM4PartBGoldenTests` (golden) | no | rewritten 2026-12-27; As filmed / Backwards is a menu, Surprise me a button; probe left out |
| 15b | `LoschmidtReversalScene` | current | done | yes | duration 3.2, rate 0.4, scrub | yes | web | `AtomsAndTimeGoldenTests` (golden start, then behaviour) | no | compared with the web 2026-12-27: no difference; no pointer guidelines (touch) |
| 15c | `DraggedBeadScene` | current | done | yes | duration 3 s, rate 0.5, scrub, note | yes | web | `AtomsAndTimeGoldenTests` (golden) | no | also in `arrow-of-time`; compared with the web 2026-12-27: no difference; no pointer guidelines (touch) |

### thermodynamics/the-ideal-gas-law

FIG.16 in `branches.ts`, module `kinetic-theory`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 16a | `BoyleTubeScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartAGoldenTests` (golden) | no | new port 2026-12-27; axis choice is a menu |
| 16b | `GasLawLinesScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartAGoldenTests` (golden) | no | new port 2026-12-27; pressure and gas are menus |
| 16c | `IdealVsRealGasScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartAGoldenTests` (golden) | no | rewritten 2026-12-27; temperature and gas are menus |

### thermodynamics/pressure-from-molecular-collisions

FIG.17 in `branches.ts`, module `kinetic-theory`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 17a | `MolecularPressureScene` | current | done | yes | simulation | yes | web | `ThermodynamicsM5PartAGoldenTests` (golden) | no | rewritten 2026-12-27; gas is a menu |
| 17b | `MeanFreePathScene` | current | done | yes | duration 40 s, scrub | yes | web | `ThermodynamicsM5PartAGoldenTests` (golden, first 40 ps) | no | new port 2026-12-27; run made off the main thread |

### thermodynamics/equipartition-and-degrees-of-freedom

FIG.19 in `branches.ts`, module `kinetic-theory`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 19a | `DegreesOfFreedomScene` | current | done | yes | duration 12 s, scrub, note | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | rewritten 2026-12-27; molecule is a menu |
| 19b | `EquipartitionFailureScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | rewritten 2026-12-27; temperatures are a menu; probe left out |

### thermodynamics/brownian-motion

FIG.20 in `branches.ts`, module `kinetic-theory`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 20a | `BrownianWalkScene` | current | done | yes | duration 1500 s, rate 60, scrub, note | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | also in `brownian-motion` (term); rewritten 2026-12-27; interval is a menu; time of a mark under the pointer left out |
| 20b | `BrownianEnsembleScene` | current | done | yes | duration 120 s, rate 10, scrub, note | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | also in `einstein-relation`; new port 2026-12-27; probe left out |
| 20c | `PerrinHeightScene` | current | done | yes | static | yes | web | `AtomsAndTimeGoldenTests` (golden) | no | also in `avogadro-number`; compared with the web 2026-12-27: no difference; no pointer guidelines (touch) |

### thermodynamics/the-partition-function

FIG.21 in `branches.ts`, module `statistical-mechanics`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 21a | `SumOverStatesScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartAGoldenTests` (golden) | no | new port 2026-12-30 |
| 21b | `TwoLevelSystemScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartAGoldenTests` (golden) | no | rewritten 2026-12-30; cold, peak and hot are a menu |
| 21c | `PartitionToThermoScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartAGoldenTests` (golden) | no | rewritten 2026-12-30; system is a menu |

### thermodynamics/free-energies-and-maxwells-demon

FIG.22 in `branches.ts`, module `statistical-mechanics`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 22a | `GibbsCrossingScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartAGoldenTests` (golden) | no | new port 2026-12-30 |
| 22b | `DemonLedgerScene` | current | done | yes | duration 24 at 1.5, scrub | yes | web | `ThermodynamicsM6PartAGoldenTests` (golden) | no | new port 2026-12-30; run made off the main thread |
| 22c | `SzilardEngineScene` | current | done | yes | duration 9.2 s, scrub | yes | web | `ThermodynamicsM6PartAGoldenTests` (golden) | no | rewritten 2026-12-30; half is a menu; "Net" changes sides while positive |

### thermodynamics/fluctuations-and-dissipation

FIG.23 in `branches.ts`, module `statistical-mechanics`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 23a | `FluctuationScalingScene` | current | done | yes | duration 20 s, scrub | yes | web | `ThermodynamicsM6PartBGoldenTests` (golden) | no | rewritten 2026-12-30; scale is a menu; probe left out |
| 23b | `JohnsonNyquistScene` | current | done | yes | duration 8 s, scrub, note | yes | web | `ThermodynamicsM6PartBGoldenTests` (golden) | no | rewritten 2026-12-30; probe left out |
| 23c | `BrownianEnsembleScene` | current | done | yes | duration 120 s, rate 10, scrub, note | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | also 20b and in `einstein-relation`; web unchanged since the port |

### thermodynamics/bose-and-fermi-statistics

FIG.24 in `branches.ts`, module `statistical-mechanics`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 24a | `BoseCountingScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartBGoldenTests` (golden) | no | new port 2026-12-30; props `particles`, `states`; case is a menu |
| 24b | `QuantumDistributionsScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartBGoldenTests` (golden) | no | new port 2026-12-30; axis is a menu; probe left out |
| 24c | `FermiSeaScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartBGoldenTests` (golden) | no | new port 2026-12-30; metal is a menu |
| 24d | `DegeneracyMapScene` | current | done | yes | static | yes | web | `ThermodynamicsM6PartBGoldenTests` (golden) | no | new port 2026-12-30; gas is a menu |

### thermodynamics/the-clausius-clapeyron-relation

FIG.25 in `branches.ts`, module `phase-transitions`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 25a | `ClausiusClapeyronScene` | current | done | yes | static | yes | web | `ThermodynamicsM7PartAGoldenTests` (golden) | no | new port 2026-12-31; substance and line are menus |
| 25b | `BoilingAltitudeScene` | current | done | yes | static | yes | web | `ThermodynamicsM7PartAGoldenTests` (golden) | no | new port 2026-12-31; places are a menu |
| 25c | `SkateBladeScene` | current | done | yes | static | yes | web | `ThermodynamicsM7PartAGoldenTests` (golden) | no | new port 2026-12-31 |

### thermodynamics/critical-phenomena-and-universality

FIG.26 in `branches.ts`, module `phase-transitions`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 26a | `CriticalOpalescenceScene` | current | done | yes | static | yes | web | `ThermodynamicsM7PartBGoldenTests` (golden) | no | new port 2026-12-31; side of T_c is a menu |
| 26b | `CriticalExponentScene` | current | done | yes | static | yes | web | `ThermodynamicsM7PartBGoldenTests` (golden) | no | new port 2026-12-31; NIST densities as data; axes and fluid are menus; values under a pointer left out |
| 26c | `LandauFreeEnergyScene` | current | done | yes | static | yes | web | `ThermodynamicsM7PartBGoldenTests` (golden) | no | new port 2026-12-31; the well is a menu |
| 26d | `RgFlowScene` | current | done | yes | 8.4 s, scrub | yes | web | `ThermodynamicsM7PartBGoldenTests` (golden) | no | new port 2026-12-31 |

### thermodynamics/the-ising-model

FIG.27 in `branches.ts`, module `phase-transitions`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 27a | `Ising1dScene` | current | done | yes | simulation, open ended | yes | web | `ThermodynamicsM7PartAGoldenTests` (golden) | no | new port 2026-12-31; sweeps have 8 ms a frame at most |
| 27b | `PeierlsWallScene` | current | done | yes | static | yes | web | `ThermodynamicsM7PartAGoldenTests` (golden) | no | new port 2026-12-31 |
| 27c | `Ising2dScene` | current | done | yes | simulation, open ended | yes | web | `ThermodynamicsM7PartAGoldenTests` (golden) | no | new port 2026-12-31; speed is a menu; sweeps have 8 ms a frame at most |
| 27d | `IsingPhaseScene` | current | done | yes | simulation, 41 points | yes | web | `ThermodynamicsM7PartAGoldenTests` (golden) | no | new port 2026-12-31; size is a menu; T_c with a real subscript |

### Playground: phase-lab

Native Phase Lab in `PXScenes/Playground/PhaseLab/`, registered in `SceneRegistry+Playground.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| play | `PhaseLabPlayground` | current | done | yes | clock, 8 ms of sweeps a frame at most | yes | web | `PhaseLabGoldenTests` (golden), `PhaseLabTests` | no | new port 2026-12-31; needs the lead's catalogue, registry and App lines |

### No topic page

`BeatsScene` is in the Ask catalog (`lib/ask/scene-catalog.ts`) and on no topic page. Web file `components/physics/beats-scene.tsx`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| none | `BeatsScene` | outdated | todo | no | after web step | no | none | to check | no | group A+C+E; `SceneTicker`; 4 formatted numbers; web lacks: cards, hover link, strings, guide, own loop |

### thermodynamics/refrigerators-and-heat-pumps

FIG.28 in `branches.ts`, module `applications-and-the-third-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 28a | `ReverseCarnotScene` | current | done | yes | duration 12 s, scrub | yes | web | `ThermodynamicsM8aPartAGoldenTests` (golden) | no | new port 2026-12-31 |
| 28b | `VapourCompressionScene` | current | done | yes | duration 10 s | yes | web | `ThermodynamicsM8aPartAGoldenTests` (golden) | no | new port 2026-12-31; refrigerant is a menu |
| 28c | `HeatPumpSeasonScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aPartAGoldenTests` (golden) | no | new port 2026-12-31; source is a menu; reading under the pointer left out |

### thermodynamics/the-approach-to-absolute-zero

FIG.29 in `branches.ts`, module `applications-and-the-third-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 29a | `CoolingTimelineScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aPartBGoldenTests` (golden) | no | new port 2026-12-31; a tap on a mark chooses it; the kinds are a menu |
| 29b | `JouleThomsonInversionScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aPartBGoldenTests` (golden) | no | new port 2026-12-31; the gas is a menu |
| 29c | `AdiabaticDemagnetisationScene` | current | done | yes | 8 s, scrub | yes | web | `ThermodynamicsM8aPartBGoldenTests` (golden) | no | new port 2026-12-31; salt from `MagneticCooling` |
| 29d | `DopplerCoolingScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aPartBGoldenTests` (golden) | no | new port 2026-12-31 |

### thermodynamics/the-third-law

FIG.30 in `branches.ts`, module `applications-and-the-third-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 30a | `ThirdLawEntropyScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aPartAGoldenTests` (golden) | no | new port 2026-12-31; pair is a menu; reading under the pointer left out |
| 30b | `UnattainabilityScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aPartAGoldenTests` (golden) | no | new port 2026-12-31; salt and axis are menus |
| 30c | `IceRulesScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aPartAGoldenTests` (golden) | no | new port 2026-12-31; a tap moves a proton |

### thermodynamics/bose-einstein-condensation

FIG.31 in `branches.ts`, module `applications-and-the-third-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 31a | `DeBroglieOverlapScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bTopicsGoldenTests` (golden) | no | new port 2026-12-31 |
| 31b | `BoseCountingScene` | current | done | yes | static | yes | web | see thermodynamics/bose-and-fermi-statistics | no | reused from FIG.24, already native |
| 31c | `CondensateFractionScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bTopicsGoldenTests` (golden) | no | new port 2026-12-31 |
| 31d | `BecTimeOfFlightScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bTopicsGoldenTests` (golden) | no | new port 2026-12-31 |

### thermodynamics/thermodynamics-of-the-universe

FIG.32 in `branches.ts`, module `applications-and-the-third-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 32a | `CosmicEntropyBudgetScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bUniverseGoldenTests` (golden) | no | new port 2026-12-31; boundary is a menu; a tap on a line chooses it |
| 32b | `GravityClumpingScene` | current | done | yes | simulation, about 11 s | yes | web | `ThermodynamicsM8bUniverseGoldenTests` (golden) | no | new port 2026-12-31; start is a menu |
| 32c | `HawkingVersusCmbScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bUniverseGoldenTests` (golden) | no | new port 2026-12-31 |
| 32d | `FarFutureTimelineScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bUniverseGoldenTests` (golden) | no | new port 2026-12-31; protons are a menu |

### thermodynamics/thermodynamics-meets-life

FIG.33 in `branches.ts`, module `applications-and-the-third-law`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 33a | `SunEarthEntropyScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bTopicsGoldenTests` (golden) | no | new port 2026-12-31 |
| 33b | `MetabolicScalingScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bTopicsGoldenTests` (golden) | no | new port 2026-12-31; exponent is a menu; 422 species copied by script |
| 33c | `AtpCouplingScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bTopicsGoldenTests` (golden) | no | new port 2026-12-31 |
| 33d | `BenardCellsScene` | current | done | yes | simulation, 15 s | yes | web | `ThermodynamicsM8bTopicsGoldenTests` (golden) | no | new port 2026-12-31; steps limited by a frame budget |

## Part 3. Dictionary figures

Scenes named by the dictionary's term articles (`lib/content/term-articles/<slug>.ts`, read by the
app from `term_articles`). Swift files go in `PXScenes/Scenes/dictionary/`, registered in
`SceneRegistry+Dictionary.swift`; maths in `PXMath/Astronomy/` or the branch folder that fits.
A term is at parity when every row it names is `done` and the checklist in
`16-figure-standard-plan.md` §7 holds. Astrolabe is the finished example (2026-12-19).

### Term: astrolabe

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| definition | `AstrolabeScene` | current | done | yes | simulation, rate 1 (1 s = 1 h, one day) | yes | web | `AstrolabeGoldenTests` (golden) | no | star `<select>` is a menu; drag turns the rete, tap picks a star |
| section 2 | `StereographicScene` | current | done | yes | static | yes | web | `AstrolabeGoldenTests` (golden) | no | stacked below 560 pt wide, as on the web |

Guides: `AstrolabeScene` and the quantum scenes are in `figure_guides` and
`figure_guide_strings` in production (checked 2026-12-19 through the public API). Since
2026-12-19 the app refreshes guides and the scene catalog on every launch (`maxAge: 0` in
`App/Reader/SceneCatalogStore.swift`), so a newly published guide shows on the next launch.

### Term: abbe-number

Figure 1 is also on `electromagnetism/optical-dispersion`; it is in `Scenes/electromagnetism/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `AbbeDiagramScene` | current | done | yes | static | yes | web | `LightAndPhaseGoldenTests` (golden) | no | glass buttons are a menu; a tap on a point of the diagram also chooses |
| 2 | `AchromatScene` | current | done | yes | static | yes | web | `LightAndPhaseGoldenTests` (golden) | no | one menu for each lens; the three buttons take two lines where they do not fit |

### Term: abraham-lorentz-equation

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `RecoilRingDownScene` | current | done | yes | duration 10 s, scrub | yes | web | `RadiationRecoilGoldenTests` (golden) | no | a finger gets more reach around the charge; no pointer guidelines (touch) |
| 2 | `RecoilPushScene` | current | done | yes | duration 9.2 s, scrub, note | yes | web | `RadiationRecoilGoldenTests` (golden) | no | the three solutions are a menu; no pointer guidelines (touch) |

### Term: absolute-zero

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `GasToZeroScene` | current | done | yes | static | yes | web | `AbsoluteZeroGoldenTests` (golden) | no | gas buttons are a menu |
| 2 | `TemperatureLadderScene` | current | done | yes | static | yes | web | `AbsoluteZeroGoldenTests` (golden) | no | the two buttons stack where they do not fit |

### Term: action

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ActionThrowScene` | current | done | yes | static | yes | web | `ActionPathsGoldenTests` (golden) | no | the two shapes stay buttons and stack where they do not fit; pointer measurement left out |
| 2 | `ActionSaddleScene` | current | done | yes | static | yes | web | `ActionPathsGoldenTests` (golden) | no | pointer measurement left out |

### Term: adiabatic-demagnetisation

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `MagneticCoolingEntropyScene` | current | done | yes | static | yes | web | `MagneticCoolingGoldenTests` (golden) | no | a tap on the dotted line lights "ln 4"; pointer measurement left out |
| 2 | `MagneticCoolingStepsScene` | current | done | yes | duration 20 s, scrub, note | yes | web | `MagneticCoolingGoldenTests` (golden) | no | the two switch buttons stack where they do not fit; pointer measurement left out |

### Term: ac-frequency

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `MainsFrequencyScene` | current | done | yes | duration 10 s, scrub | yes | web | `MainsFrequencyGoldenTests` (golden) | no | the frequencies in use are a menu; no pointer guidelines (touch) |
| 2 | `GridBalanceScene` | current | done | yes | duration 60 s, scrub | yes | web | `MainsFrequencyGoldenTests` (golden) | no | the run is worked out when a slider moves, not per frame; a finger gets more reach around the dashed line; no pointer guidelines (touch) |

### Term: adiabatic-exponent

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `GammaTemperatureScene` | current | done | yes | static | yes | web | `AdiabaticGoldenTests` (golden) | no | temperature buttons are a menu |
| 2 | `ClementDesormesScene` | current | done | yes | duration 65 s, rate 8, scrub | yes | web | `AdiabaticGoldenTests` (golden) | no | gas buttons are a menu; the flask keeps room for the words "valve open" on its left |

### Term: adiabatic-process

Both figures belong to `thermodynamics/isothermal-and-adiabatic-processes`: rows 07a and 07b above.

### Term: aharonov-bohm-effect

Figure 1 is also on `electromagnetism/aharonov-bohm-effect`; it is in `Scenes/electromagnetism/`, with the drawing helpers in `AharonovBohmKit.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `TwoSlitWithSolenoidScene` | current | done | yes | duration 7 s | yes | web | `LightAndPhaseGoldenTests` (golden) | no | the field buttons are a menu |
| 2 | `TonomuraRingScene` | current | done | yes | static | yes | web | `LightAndPhaseGoldenTests` (golden) | no | the shell buttons are a menu; the fringes are a repeating gradient |

### Term: aharonov-bohm-phase

Both figures are also on `electromagnetism/aharonov-bohm-effect`; they are in `Scenes/electromagnetism/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `FluxPhaseShiftFringesScene` | current | done | yes | static | yes | web | `LightAndPhaseGoldenTests` (golden) | no | the charge buttons are a menu |
| 2 | `FieldFreeElectronPathsScene` | current | done | yes | duration 6 s, scrub | yes | web | `LightAndPhaseGoldenTests` (golden) | no | pointer guidelines left out |

### Term: ampere-unit

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ElectronPumpScene` | current | done | yes | duration 12.8 s, scrub | yes | web | `AmpereGoldenTests` (golden) | no | electrons per cycle are a menu |
| 2 | `ParallelWiresScene` | current | done | yes | static | yes | web | `AmpereGoldenTests` (golden) | no | examples are a menu; the two directions stay buttons and stack where they do not fit |

### Term: amperes-law-term

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `AmpereLoopWireScene` | current | done | yes | duration 8 s, scrub | yes | web | `AmpereGoldenTests` (golden) | no | also on the topic page amperes-law; shape buttons are a menu; on a phone the long distance label stays out of the label column |
| 2 | `RoundConductorFieldScene` | current | done | yes | static | yes | web | `AmpereGoldenTests` (golden) | no | conductor buttons are a menu |

### Term: amplitude-response

Figure 1 is also in the term `resonance` and on `classical-mechanics/damped-and-driven-oscillations` and `classical-mechanics/oscillators-everywhere`; it is in `Scenes/classical-mechanics/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ResonanceCurveScene` | current | done | yes | static | yes | web | `ResonanceGoldenTests` (golden) | no | pointer measurement left out |
| 2 | `SeismometerResponseScene` | current | done | yes | simulation, open-ended | yes | web | `ResonanceGoldenTests` (golden) | no | instrument above the graph below 500 pt wide, as on the web; pointer measurement left out |

### Term: angular-acceleration

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `AngularAccelerationScene` | current | done | yes | duration 6 s, scrub | yes | web | `RotationGoldenTests` (golden) | no | also on the topic page torque-and-rotational-dynamics; "After 3 s" is a menu; more room above the wheel for τ than on the web |
| 2 | `RimAccelerationScene` | current | done | yes | duration 1.22 s at α = 2 (follows α), rate 0.5, scrub | yes | web | `RotationGoldenTests` (golden) | no | more room above the wheel for αr than on the web |

### Term: angular-momentum

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `SkaterSpinScene` | current | done | yes | simulation, open-ended | yes | web | `RotationGoldenTests` (golden) | no | also on the topic page angular-momentum; turns anticlockwise |
| 2 | `PassingPuckScene` | current | done | yes | duration 6 s, scrub | yes | web | `RotationGoldenTests` (golden) | no | the two cord buttons stack where they do not fit; the ice is drawn a little smaller on a phone, to keep "v" off its arrow |

### Term: angular-velocity

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | `DiscSpeedScene` | current | done | yes | simulation, open-ended, rate 0.25 | yes | web | `RotationGoldenTests` (golden) | no | the two discs stay two buttons |

Figure 1, `AngularVelocityScene`, belongs to `circular-motion`.

### Term: anomalous-dispersion

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `AnomalousDispersionScene` | current | done | yes | static | yes | web | `LightAndPhaseGoldenTests` (golden) | no | pointer guidelines left out |
| 2 | `FastLightPulseScene` | current | done | yes | duration 8 s, scrub, note | yes | web | `LightAndPhaseGoldenTests` (golden) | no | both curves are worked out when a slider moves, not per frame; the two cut buttons stack where they do not fit |

### Term: anomalous-magnetic-moment

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `MuonSpinRingScene` | current | done | yes | duration 20 s, scrub, note | yes | web | `MagneticAnomalyGoldenTests` (golden) | no | the three muons are a menu; "→ momentum" and "→ spin" name the arrows above the numbers |
| 2 | `MagneticMomentTestScene` | current | done | yes | static | yes | web | `MagneticAnomalyGoldenTests` (golden) | no | particle and prediction stay buttons and stack where they do not fit; the number of the row under the pointer is left out |

### Term: antenna-gain

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `BeamGainScene` | current | done | yes | static | yes | web | `AntennaBeamGoldenTests` (golden) | no | a finger gets more reach around the receiver, the circle and the half-power lines |
| 2 | `DishGainScene` | current | done | yes | static | yes | web | `AntennaBeamGoldenTests` (golden) | no | the three real dishes are a menu; no pointer guidelines (touch) |

### Term: antinode

Figures 1 and 3 are also on `classical-mechanics/standing-waves-and-modes`; they are in `Scenes/classical-mechanics/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `StringModesScene` | current | done | yes | open-ended (cycle 2.5 s), note | yes | web | `ResonanceGoldenTests` (golden) | no | prop `startInFourier` for the topic's second string; the two views stay buttons and stack where they do not fit |
| 2 | `PipeAntinodesScene` | current | done | yes | open-ended (cycle 4.2 s), note | yes | web | `ResonanceGoldenTests` (golden) | no | a tap on a graph shows the web's pointer measurement, which guide step 4 asks for; the two ends stay buttons and stack where they do not fit |
| 3 | `ChladniScene` | current | done | yes | simulation, 10 s | yes | web | `ResonanceGoldenTests` (golden) | no | patterns are a menu; the plate is worked out once per pattern and drawn on a canvas of its own |

### Term: arrhenius-equation

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `ArrheniusPlotScene` | current | done | yes | static | yes | web | `AtomsAndTimeGoldenTests` (golden) | no | reactions and axes are menus; "Best fit" stays a button |

Figure 2, `MaxwellBoltzmannScene`, belongs to `the-maxwell-boltzmann-distribution`: row 16a above
(native, not yet on the current kit).

### Term: arrow-of-time

Figure 1, `LoschmidtReversalScene`, belongs to `thermodynamics/the-arrow-of-time`: row 13b above.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | `DraggedBeadScene` | current | done | yes | duration 3 s, rate 0.5, scrub, note | yes | web | `AtomsAndTimeGoldenTests` (golden) | no | the two run buttons stack where they do not fit; no pointer guidelines (touch) |

### Term: atmospheric-pressure

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `BarometerScene` | current | done | yes | static | yes | web | `AtmosphericPressureGoldenTests` (golden) | no | the example buttons are a menu |
| 2 | `PressureAltitudeScene` | current | done | yes | static | yes | web | `AtmosphericPressureGoldenTests` (golden) | no | places and axis buttons are menus |

### Term: avogadro-number

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `CrystalCountScene` | current | done | yes | static | yes | web | `AtomsAndTimeGoldenTests` (golden) | no | crystals are a menu; a tap on an atom or its line picks out that kind, where the web follows the pointer |
| 2 | `PerrinHeightScene` | current | done | yes | static | yes | web | `AtomsAndTimeGoldenTests` (golden) | no | the values are a menu; no pointer guidelines (touch) |

### Term: axial-precession

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `PoleStarCircleScene` | current | done | yes | duration 26 s, scrub, note | yes | web | `PoleStarsGoldenTests` (golden) | no | the five closest approaches are a menu |
| 2 | `PoleStarDistanceScene` | current | done | yes | static | yes | web | `PoleStarsGoldenTests` (golden) | no | sky above the graph below 520 pt wide, as on the web; pointer measurement left out |

### Quantum Module 1 terms

The 27 terms of `birth-of-quantum` name 23 scenes. 21 are the module's topic figures (rows under
§ 05 below) plus `BoltzmannFactorScene` (thermodynamics, already ported). The two that belong to
no quantum topic are here. Every one is checked by
`Tests/PXScenesTests/QuantumTermFigureCoverageTests.swift`; the live articles are pinned as
fixtures in `Tests/PXModelTests/Fixtures/term-article-{photon,black-body,spectral-line,bohr-model}.json`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| photon §4 | `DoubleSlitBuildupScene` | current | done | yes | duration 16 s, scrub (particle view) | yes | web | `QuantumDictionaryGoldenTests` (golden: intensities, photon count, the same 10,000 photons, bin shares) | no | new port 2026-12-19; drawing helpers in `Scenes/dictionary/SlitFigure.swift` (web `slit-figure.ts`), ready for `SingleSlitScene` and `DoubleSlitEnvelopeScene`; view and path rows are menus; pointer probe left out |
| spectral-line | `RedshiftSpectrumScene` | current | done | yes | static | yes | web | `QuantumDictionaryGoldenTests` (golden: model flux, shift, size then) | no | new port 2026-12-19; maths `PXMath/Quantum/RedshiftSpectrum.swift` (spectrum part of `lib/physics/redshift.ts`); pointer measurement left out |

### Older terms: scenes not yet ported

On 2026-12-19, 78 scenes named by term articles outside Quantum Module 1 have no port (e.g.
`projectile-motion`, `doppler-effect`, `momentum`, `telescope`); those figures read "figure
pending" on the phone. To list them, compare the `scene:` fields of
`lib/content/term-articles/*.ts` with the `static let id` values under `PXScenes/`.

## § 05 Quantum — Module 1

Scenes of the quantum branch, module `birth-of-quantum`. Swift files in `PXScenes/Scenes/quantum/`, maths in `PXMath/Quantum/`, one `SceneRegistry+Quantum<Topic>.swift` per topic.

### quantum/the-photoelectric-effect

FIG.02 in `branches.ts`. Registered in `SceneRegistry+QuantumPhotoelectric.swift`; maths in `PXMath/Quantum/Photoelectric.swift`, shared drawing helpers in `Scenes/quantum/PhotoelectricDrawing.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 02a | `PhotoelectricBenchScene` | current | done | yes | simulation, run 40 s; slider `onCommit` reruns an ended run (seek 0 under Reduce Motion) | yes | web | `QuantumPhotoelectricGoldenTests` (golden) | no | new port 2026-12-19; current readout and meter from `collectedFractionUniform`; metal choice a menu (`SceneChoiceMenu`) linked to `metal`; lamp glow a shadow of half the web blur |
| 02b | `StoppingVoltageScene` | current | done | yes | static | yes | web | `QuantumPhotoelectricGoldenTests` (golden) | no | new port 2026-12-19; pointer guidelines left out; metal choice a menu linked to `metal` |
| 02c | `PhotocurrentCurvesScene` | current | done | yes | static | yes | web | `QuantumPhotoelectricGoldenTests` (golden) | no | new port 2026-12-19; mode choice a menu (`SceneChoiceMenu`) linked to `mode`; pointer guidelines left out |

### quantum/the-momentum-of-light

FIG.03 in `branches.ts` (status `draft`). Registered in `SceneRegistry+QuantumTheMomentumOfLight.swift`. Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 03a | `ComptonSpectrumScene` | current | done | yes | static | yes | web | `QuantumComptonGoldenTests` (golden) | no | pointer guideline left out; Compton's angles a menu linked to `angle` |
| 03b | `ComptonCollisionScene` | current | done | yes | duration 4.5 s | yes | web | `QuantumComptonGoldenTests` (golden) | no | collision and triangle side by side from 560 pt, stacked below |
| 03c | `ComptonShiftGraphScene` | current | done | yes | static | yes | web | `QuantumComptonGoldenTests` (golden) | no | pointer guideline left out; axis choice a menu linked to `axis` |

### quantum/black-body-radiation

FIG.01 in `branches.ts`, module 1. Swift in `PXScenes/Scenes/quantum/`, registered in
`SceneRegistry+QuantumBlackBodyRadiation.swift`; maths in `PXMath/Quantum/Blackbody.swift`
(`Blackbody`, `BlackbodyColor`) and `PXMath/Electromagnetism/VisibleColor.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 01a | `GlowColorScene` | current | done | yes | static | yes | web | `BlackbodyGoldenTests` (golden) | no | new port 2026-12-19; preset choice a menu (`SceneChoiceMenu`) linked to `presets`; bar colours from a 400-entry table |
| 01b | `PlanckSpectrumScene` | current | done | yes | static | yes | web | `BlackbodyGoldenTests` (golden) | no | new port 2026-12-19; pointer guideline (value, RJ ÷ Planck) left out on touch |
| 01c | `ModeEnergyScene` | current | done | yes | static | yes | web | `BlackbodyGoldenTests` (golden) | no | new port 2026-12-19; pointer guideline left out on touch |

### quantum/the-bohr-atom

FIG.04 in `branches.ts`. Registered in `SceneRegistry+QuantumBohrAtom.swift` (with the dictionary figure below); maths in `PXMath/Quantum/Bohr.swift` and `BohrCorrespondence.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 04a | `RutherfordScatteringScene` | current | done | yes | duration 4 s (one alpha) or 11.52 s (beam), note | yes | web | `QuantumBohrGoldenTests` (golden) | no | new port 2026-12-19; mode choice a menu (`SceneChoiceMenu`) linked to `mode`; b slider only for one alpha |
| 04b | `BohrTransitionsScene` | current | done | yes | duration 4 s, note | yes | web | `QuantumBohrGoldenTests` (golden) | no | new port 2026-12-19; tap an orbit to excite (web click); line colour from `Bohr.wavelengthToRGB` |
| 04c | `HydrogenSeriesScene` | current | done | yes | static | yes | web | `QuantumBohrGoldenTests` (golden) | no | new port 2026-12-19; tap selects a line; pointer-only emphasis left out |
| dictionary (`correspondence-principle`) | `BohrCorrespondenceScene` | current | done | yes | static | yes | web | `QuantumBohrGoldenTests` (golden) | no | new port 2026-12-19; guide in `lib/content/quantum/dictionary-bohr.ts`; pointer guidelines left out, guideline always at the chosen n |

### quantum/the-franck-hertz-experiment

FIG.05 in `branches.ts`, module `birth-of-quantum`. Registered in `SceneRegistry+QuantumFranckHertz.swift`; maths in `PXMath/Quantum/FranckHertz.swift` (the electron model uses the web's seeded mulberry32 ensemble, so curves are point for point the web's). Hebrew article: yes.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 05a | `FranckHertzTubeScene` | current | done | yes | cycle 8 s (web open-ended simulation whose clock only adds dt), note "not to scale" | yes | web | `QuantumFranckHertzGoldenTests` (golden) | no | new port 2026-12-19; stream and atoms from the web seeds 1925/1914 |
| 05b | `FranckHertzCurveScene` | current | done | yes | static | yes | web | `QuantumFranckHertzGoldenTests` (golden, full 601-point curves and dips) | no | new port 2026-12-19; level choice a menu (`SceneChoiceMenu`) linked to `level`; pointer guidelines left out; curve cached per parameter set |
| 05c | `MercuryLevelsScene` | current | done | yes | static | yes | web | `QuantumFranckHertzGoldenTests` (golden) | no | new port 2026-12-19; `metastable`/`singlet` reached from drawn levels only, as on the web |

## § 05 Quantum — Module 2

Scenes of the quantum branch after `birth-of-quantum`. Swift files in `PXScenes/Scenes/quantum/`, maths in `PXMath/Quantum/`, one `SceneRegistry+Quantum<Topic>.swift` per topic.

### quantum/de-broglie-matter-waves

FIG.06 in `branches.ts`. Registered in `SceneRegistry+QuantumDeBroglieMatterWaves.swift`; maths in `PXMath/Quantum/MatterWaves.swift` and `MatterScale.swift`; number formats in `Scenes/quantum/MatterWaveFormat.swift` (`MatterWaveFormatTests`), shared paths in `MatterWaveDrawing.swift`, both ready for the dictionary figures.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 06a | `MatterWavelengthScene` | current | done | yes | static | yes | web | `QuantumMatterWavesGoldenTests` (golden) | no | new port 2026-12-23; body buttons are a menu ("Body") linked to `particle`; pointer reading left out |
| 06b | `WavelengthEnergyScene` | current | done | yes | static | yes | web | `QuantumMatterWavesGoldenTests` (golden) | no | new port 2026-12-23; pointer guidelines left out |
| 06c | `OrbitStandingWaveScene` | current | done | yes | duration 6.6 s, scrub | yes | web | `QuantumMatterWavesGoldenTests` (golden) | no | new port 2026-12-23; examples are a menu linked to `examples`; pointer guidelines left out |

### quantum/electron-diffraction

FIG.07 in `branches.ts`. Registered in `SceneRegistry+QuantumElectronDiffraction.swift`; maths in `PXMath/Quantum/ElectronDiffraction.swift` and `CrystalFigures.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 07a | `DavissonGermerScene` | current | done | yes | static | yes | web | `QuantumMatterWavesGoldenTests` (golden) | no | new port 2026-12-23; the tube and the rows stacked below 560 pt |
| 07b | `BraggPlanesScene` | current | done | yes | duration 8 s | yes | web | `QuantumMatterWavesGoldenTests` (golden) | no | new port 2026-12-23; "Go to order:" is a menu of the orders in reach; pointer guidelines left out; stacked below 560 pt |
| 07c | `ThomsonRingsScene` | current | done | yes | static | yes | web | `QuantumMatterWavesGoldenTests` (golden) | no | new port 2026-12-23; same 5000 spots as the web (seed 1927); pointer radius left out |

### quantum/the-double-slit-one-at-a-time

FIG.08 in `branches.ts`. Registered in `SceneRegistry+QuantumDoubleSlitOneAtATime.swift`; maths in `PXMath/Quantum/TwoPath.swift` and `OneAtATime.swift` (landing points from `DoubleSlit.swift`), shared drawing in `Scenes/quantum/SlitPatternPlot.swift` (web `pattern-kit.ts`).

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 08a | `ElectronBuildupScene` | current | done | yes | duration 20 s, scrub | yes | web | `QuantumMatterPacketsGoldenTests` (golden: the same 20,000 electrons and the same bars) | no | new port 2026-12-23; web seeds 2013/600; slits and paper frames are menus linked to `cover` and `frames`; pointer probe left out |
| 08b | `TwoPathPhasorScene` | current | done | yes | duration 16 s, no autoplay | yes | web | `QuantumMatterPacketsGoldenTests` (golden) | no | new port 2026-12-23; sideways drag on the graph moves the point; the four places are a menu linked to `jump`; arrows above the graph below 560 pt |
| 08c | `WhichPathScene` | current | done | yes | static | yes | web | `QuantumMatterPacketsGoldenTests` (golden: the same 5000 hits and rows) | no | new port 2026-12-23; web seeds 1996/2154/1982; sorting a menu linked to `sort`; pointer probe left out; V–D graph under the screen below 600 pt |

### quantum/wave-packets-and-group-velocity

FIG.09 in `branches.ts`. Registered in `SceneRegistry+QuantumWavePackets.swift`; maths in `PXMath/Quantum/WavePacket.swift` and `PacketFigures.swift`, number formats in `PacketFormat.swift` (web `format.ts`).

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 09a | `PacketBuilderScene` | current | done | yes | static | yes | web | `QuantumMatterPacketsGoldenTests` (golden) | no | new port 2026-12-23; amplitudes a menu linked to `shape`; pointer reading of one bar left out; spectrum under the sum below 560 pt |
| 09b | `PhaseGroupScene` | current | done | yes | duration 10 s, scrub; the remark on its own line under the bar | yes | web | `QuantumMatterPacketsGoldenTests` (golden) | no | new port 2026-12-23; kind a menu linked to `kind`; pointer guidelines left out |
| 09c | `PacketSpreadingScene` | current | done | yes | static | yes | web | `QuantumMatterPacketsGoldenTests` (golden) | no | new port 2026-12-23; body a menu linked to `body`; pointer guidelines left out |

### Dictionary figures of Module 2

Web `components/physics/dictionary-duality/`; each belongs to one term article, none to a topic page. Registered in `SceneRegistry+QuantumDuality.swift`; maths in `PXMath/Quantum/MicroscopeResolution.swift`, `CrystalLattice.swift`, `ElectronBiprism.swift` and `MatterRecords.swift`.

| Term | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `electron-microscope` | `MicroscopeResolutionScene` | current | done | yes | static | yes | web | `QuantumDualityGoldenTests` (golden) | no | new port 2026-12-23; pointer guidelines left out |
| `crystal-lattice` | `CrystalLatticeScene` | current | done | yes | static | yes | web | `QuantumDualityGoldenTests` (golden) | no | new port 2026-12-23; lattice and planes are menus ("Lattice", "Family of planes") linked to `lattice` and `planes` |
| `electron-biprism` | `ElectronBiprismScene` | current | done | yes | static | yes | web | `QuantumDualityGoldenTests` (golden) | no | new port 2026-12-23; pointer reading left out; graph under the beam below 560 pt |
| `matter-wave-interferometry` | `MatterRecordsScene` | current | done | yes | static | yes | web | `QuantumDualityGoldenTests` (golden), `MatterRecordsFormatTests` | no | new port 2026-12-23; experiments are a menu linked to `experiment`; below about 490 pt only the chosen point is named, as on the web |

Four more from the same web folder, registered in `SceneRegistry+QuantumDualityWaves.swift`; maths in `PXMath/Quantum/DispersionFigures.swift`, `QuantumEraser.swift` and `StarVisibility.swift`, on `PXMath/Electromagnetism/Dispersion.swift` and `PXMath/Astronomy/Telescope.swift` (the parts of the web `dispersion.ts` and `telescope.ts` they need).

| Term | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `dispersion-relation`, `group-velocity` | `DispersionRelationScene` | current | done | yes | static | yes | web | `QuantumDualityWavesGoldenTests` (golden) | no | new port 2026-12-23; kind a menu linked to `kind`; pointer guidelines left out |
| `group-velocity` | `WaterWaveGroupScene` | current | done | yes | duration 12 s, scrub; the remark on its own line under the bar | yes | web | `QuantumDualityWavesGoldenTests` (golden) | no | new port 2026-12-23; pointer guidelines left out |
| `quantum-eraser` | `QuantumEraserScene` | current | done | yes | static | yes | web | `QuantumDualityWavesGoldenTests` (golden: the same 6000 hits, answers and bars) | no | new port 2026-12-23; web seeds 1982/2208/25; the question a menu ("Markers") linked to `ask`; pointer probe left out; one stack below 560 pt |
| `fringe-visibility` | `StarVisibilityScene` | current | done | yes | static | yes | web | `QuantumDualityWavesGoldenTests` (golden) | no | new port 2026-12-23; pointer probe left out; curve under the fringes below 560 pt; fewer numbers under a narrow fringe graph |

## § 01 Classical mechanics — Module 1

### Dictionary figures of Mechanics Module 1

Web `components/physics/dictionary-motion/`; each belongs to one term article, none to a topic page. Registered in `SceneRegistry+MechanicsModule1Dictionary.swift`; Swift files in `PXScenes/Scenes/dictionary/`, shared drawing (picture beside graph) in `MotionFigure.swift` on `TermPlot.swift`; maths in `PXMath/ClassicalMechanics/EarthGravity.swift`, `DictionaryMotion.swift`, `DictionaryThrows.swift`, `WeightReadings.swift`, `DictionaryForces.swift`, `DryFriction.swift`, `FluidDrag.swift`, `MovingFrames.swift`, `LevelThrow.swift`, `ProjectileRange.swift` and `TerminalFall+Size.swift`.

| Term | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `velocity` | `LapVelocityScene` | current | done | yes | duration, one lap at 8×, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `velocity` | `RelativeVelocityScene` | current | done | yes | duration 12 s, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; observers a menu ("Observer") linked to `frame`; pointer reading left out |
| `derivative` | `DerivativeCurveScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; curves a menu ("Curve") linked to `curve`; pointer reading left out |
| `free-fall` | `FallWorldsScene` | current | done | yes | duration (the fall), scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; worlds a menu ("World") linked to `world`; a name is drawn only where it fits; pointer reading left out |
| `gravitational-acceleration` | `GravityLatitudeScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `gravitational-acceleration` | `GravityDepthScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; "mantle" stands upright where its band is narrow; pointer reading left out |
| `kinematic-equations` | `BrakingGraphsScene` | current | done | yes | duration (the stop), scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `vector` | `VectorAngleScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `parabola` | `ParabolaFocusScene` | current | done | yes | duration, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; a new focal length keeps the pulses at the same share of their way |
| `parabola` | `ThrowEllipseScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; views a menu ("View") linked to `view`; pointer reading left out |
| `range` | `RangeSpeedScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; balls a menu ("Ball") linked to `ball`; pointer reading left out |
| `monkey-and-hunter` | `MonkeyHeightsScene` | current | done | yes | duration (the flight), scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; places a menu ("Gravity") linked to `gravity`; pointer reading left out |
| `weight` | `LiftScaleScene` | current | done | yes | duration (the ride), scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; rides a menu ("Ride") linked to `ride`; pointer reading left out |
| `weight` | `WeightHeightScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; menus "Standing" (`support`) and "Places" (`places`); pointer reading left out |
| `force` | `ForceLawsScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; forces a menu ("Law") linked to `law`; stacked below 500 pt; pointer reading left out |
| `normal-force` | `NormalForceScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; cases a menu ("Case") linked to `kind`; stacked below 500 pt; pointer reading left out |
| `mass` | `InertialBalanceScene` | current | done | yes | simulation, 12 s | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; ground or orbit a menu ("Place") linked to `place`; stacked below 500 pt; pointer reading left out |
| `inertia` | `TwoSlopesScene` | current | done | yes | duration (the run), scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `newtons-laws-of-motion` | `CollisionLawsScene` | current | done | yes | duration 2 s at 0.4×, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; stacked below 520 pt; pointer reading left out |
| `friction` | `FrictionContactScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; faces a menu ("Face") linked to `face`; pointer reading left out |
| `static-friction` | `StaticRestScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pairs a menu ("Materials") linked to `pair`; pointer reading left out |
| `kinetic-friction` | `SlidingStopScene` | current | done | yes | duration (the slide), scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `kinetic-friction` | `BrakeFrictionScene` | current | done | yes | duration (the stop) at 5×, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `drag` | `CyclistDragScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; riders a menu ("Rider") linked to `rider`; pointer reading left out |
| `drag-coefficient` | `SphereDragScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; balls a menu ("Ball", "Custom" once the slider moves) linked to `ball`; pointer reading left out |
| `drag-coefficient` | `DragShapesScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; shapes a menu ("Shape") linked to `shape` |
| `stokes-law` | `FallingBallScene` | current | done | yes | duration (the fall) in 5 s, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; liquids a menu ("Liquid") linked to `liquid`; pointer reading left out |
| `stokes-law` | `OilDropScene` | current | done | yes | duration (down and up) in 8 s, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `inertial-frame` | `FreeBallFramesScene` | current | done | yes | duration 4 s, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `fictitious-force` | `HangingLampScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; observers a menu ("Seen from") linked to `frame`; pointer reading left out |
| `centrifugal-force` | `SpinningWaterScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `foucault-pendulum` | `LatitudeConeScene` | current | done | yes | duration, one turn of the Earth at 2 h/s, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24 |
| `projectile-motion` | `ProjectileDropScene` | current | done | yes | duration (the fall) at ¼×, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; web in `components/physics/`; pointer reading left out |
| `projectile-motion` | `ProjectileRangeScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; web in `components/physics/`; balls a menu ("Ball") linked to `air`; pointer reading left out |
| `coriolis-force` | `CoriolisLatitudeScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; web in `components/physics/`; pointer reading left out |
| `coriolis-force` | `CoriolisTwoViewsScene` | current | done | yes | duration (the roll) at 0.4×, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; web in `components/physics/` |
| `centripetal-force` | `BendGripScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; web in `components/physics/`; road and graph axis are menus; pointer reading left out |
| `terminal-velocity` | `SkydiverSpeedScene` | current | done | yes | duration 20 s, scrub | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; web in `components/physics/`; pointer reading left out |
| `terminal-velocity` | `TerminalSpeedSizeScene` | current | done | yes | static | yes | web | `MechanicsModule1DictionaryGoldenTests` (golden) | no | new port 2026-12-24; web in `components/physics/`; pointer reading left out |

## § 02 Electromagnetism — Module 1

Ported 2026-12-24. Page figures are in `PXScenes/Scenes/electromagnetism/`, dictionary figures in `PXScenes/Scenes/dictionary/`, maths in `PXMath/Electromagnetism/`.

### electromagnetism/coulombs-law

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 01a | `TorsionBalanceScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | new port 2026-12-24; trials menu; graph below the balance on a phone |
| 01b | `TwoChargeForceScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | new port 2026-12-24 |
| 01c | `ChargeSuperpositionScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | new port 2026-12-24; sign menu; tap adds or removes a charge, drag moves it |
| 01d | `DipoleFieldScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | new port 2026-12-24; movable probe |

### electromagnetism/the-electric-field

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 02a | `FieldLinesPointScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | rewritten 2026-12-24; sign menu |
| 02b | `FieldLinesDipoleScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | rewritten 2026-12-24; movable probe |
| 02c | `FieldLinesParallelPlatesScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | rewritten 2026-12-24 |
| 02d | `ElectronDeflectionScene` | current | done | yes | duration, note | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | new port 2026-12-24; a new setting keeps the electron's place in its flight |

### electromagnetism/gauss-law

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 03a | `FluxThroughSurfaceScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | rewritten 2026-12-24; the normal turns under a finger |
| 03b | `GaussianSurfacesScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) + `ElectromagnetismModule1PagesACoverageTests` (sums) | no | rewritten 2026-12-24; shape menu; movable charge |
| 03c | `GaussSymmetryScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | rewritten 2026-12-24; three canvases, stacked on a phone |
| 03d | `ChargedBallFieldScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | new port 2026-12-24; ball or shell menu; graph below on a phone |

### electromagnetism/electric-potential

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 04a | `VoltageRampScene` | current | done | yes | duration 5 s | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) + `ElectromagnetismModule1PagesACoverageTests` (sums) | no | rewritten 2026-12-24; route menu |
| 04b | `PotentialSurfaceScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) + `ElectromagnetismModule1PagesACoverageTests` (sums) | no | rewritten 2026-12-24; charges menu; landscape below the map on a phone |
| 04c | `PotentialProfileScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) + `ElectromagnetismModule1PagesACoverageTests` (sums) | no | new port 2026-12-24; charges menu; movable cursor |
| 04d | `EquipotentialLinesScene` | current | done | yes | static | yes | web | `ElectromagnetismM1PagesAGoldenTests` (golden) | no | rewritten 2026-12-24; movable probe |

### electromagnetism/capacitance-and-field-energy

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 05a | `ParallelPlateCapacitorScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24 |
| 05b | `CapacitorChargingScene` | current | done | yes | simulation | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) + `ElectromagnetismModule1PagesBCoverageTests` (run) | no | rewritten 2026-12-24 |
| 05c | `EnergyDensityScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24 |
| 05d | `PlateSeparationScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; battery menu |

### electromagnetism/conductors-and-shielding

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 06a | `ConductorChargeDistributionScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24 |
| 06b | `FaradayCageScene` | current | done | yes | duration, scrub | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24; clock remark under the bar |
| 06c | `ChargeInsideCageScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; earthing menu; also in the dictionary |
| 06d | `SharpPointScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24 |
| 06e | `LightningShelterScene` | current | done | yes | duration, loop | yes | web | none (a drawing, no maths) | no | rewritten 2026-12-24; body menu; clock remark under the bar |

### electromagnetism/method-of-images

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 07a | `ImageChargePlaneScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24; view menu |
| 07b | `InducedChargeScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24 |
| 07c | `ImageEnergyScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; charge menu |
| 07d | `ImageChargeSphereScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24; sphere menu |

### Dictionary figures of Electromagnetism Module 1

| Term | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `electric-charge` | `ChargeTransferScene` | current | done | yes | duration 8 s, scrub | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; ways are a menu ("Experiment"); under Reduce Motion a new way does not play; pointer reading left out |
| `elementary-charge` | `ChargeUnitScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `coulomb-unit` | `ChargeScaleScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `coulomb-unit` | `BatteryChargeScene` | current | done | yes | duration = the charge, shown in 8 s, scrub, note | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `torsion-balance` | `CavendishBalanceScene` | current | done | yes | duration 5400 s at 450, scrub, note | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `superposition-principle` | `CrossingPulsesScene` | current | done | yes | duration 6 s, scrub | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `electric-field` | `TestChargeFieldScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; tap or sideways drag moves the test charge |
| `electric-field` | `FieldFalloffScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; axes are a menu; pointer reading left out |
| `field-line` | `FieldLinePairScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; none |
| `field-line` | `LineDensityScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `field-line` | `ReleasedChargeScene` | current | done | yes | duration = the bead's run, shown in 5 s, scrub | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; medium is a menu; a new angle keeps the share of the run, not the seconds; under Reduce Motion a new medium does not play |
| `electric-dipole` | `BondDipoleScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; molecules are a menu ("Molecule", "other angle"); pointer reading left out |
| `electric-dipole` | `DipoleInFieldScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `charge-density` | `ChargedRodScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `charge-density` | `ChargeGrainsScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; pointer reading left out |
| `flux` | `FluxThroughHoopScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; flows are a menu ("Flow or field"); pointer reading left out |
| `gaussian-surface` | `SphereFluxScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; inside/outside is a menu ("Case"); tap or sideways drag moves the charge; pointer reading left out |
| `gradient` | `SlopeMapScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; tap or sideways drag moves the walker; pointer reading left out |
| `line-integral` | `PathWorkScene` | current | done | yes | duration 8 s, scrub | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; choices are menus ("Force", "Path"); under Reduce Motion a new choice does not replay |
| `divergence` | `BoxFlowScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; flows are a menu ("Flow"); tap or sideways drag moves the box |
| `divergence` | `ChargedLayersScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; tap or sideways drag moves the place; pointer reading left out |
| `laplace-equation` | `RelaxationGridScene` | current | done | yes | duration 15 s, scrub | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; set-ups are a menu ("Walls"); tap or sideways drag marks a square; under Reduce Motion new walls do not replay; pointer reading left out |
| `laplace-equation` | `CircleMeanScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsAGoldenTests` (golden) | no | new port 2026-12-24; tap or sideways drag moves the circle; pointer reading left out |
| `electric-potential-term` | `TestChargePotentialScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; source menu |
| `volt` | `VoltEnergyScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; sources menu, shows the voltage when the slider leaves them |
| `volt` | `JosephsonStepsScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; the curve is integrated off the main thread and follows a drag a moment later |
| `equipotential` | `StepVoltageScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; two readouts share guide entry `feet` |
| `permittivity` | `PermittivitySlopeScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; material menu |
| `permittivity` | `ElectricLightSpeedScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; experiment menu |
| `dielectric-constant` | `WaterDielectricScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `capacitance-term` | `CapacitorShapesScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; shape menu |
| `capacitance-term` | `CapacitorNetworkScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; connection menu |
| `capacitor` | `CapacitorSmoothingScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `leyden-jar` | `LeydenJarChargingScene` | current | done | yes | duration, scrub | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; outer coating menu |
| `leyden-jar` | `LeydenBatteryScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `farad` | `FaradTankScene` | current | done | yes | duration, scrub | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `farad` | `FaradPlatesScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; filling menu |
| `field-energy-density` | `BallFieldEnergyScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `capacitor-charging` | `CapacitorTimerScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `electrical-conductor` | `ResistivityLadderScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `electrical-conductor` | `HeatAndConductionScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `induced-charge` | `InductionStepsScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; order menu; the sentence of each step stands above the readouts |
| `induced-charge` | `NeutralPullScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; ball menu |
| `image-charge` | `ImagePotentialScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; conductor menu |
| `dielectric-breakdown` | `PaschenCurveScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; three-figure numbers are always written out |
| `dielectric-breakdown` | `AvalancheScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |
| `lightning-rod` | `RollingSphereScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24; radius menu |
| `lightning-rod` | `RodTipFieldScene` | current | done | yes | static | yes | web | `ElectromagnetismModule1TermsBGoldenTests` (golden) | no | new port 2026-12-24 |

## § 04 Relativity — Module 1

Ported 2026-12-24. Page figures are in `PXScenes/Scenes/relativity/`, dictionary figures in `PXScenes/Scenes/dictionary/`, maths in `PXMath/Relativity/`.

### relativity/galilean-relativity

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 01a | `ShipCabinDropScene` | current | done | yes | duration (the fall, 0.64 s) at ¼×, scrub, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24 |
| 01b | `InertialFramesScene` | current | done | yes | duration 4.01 s, scrub | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; view a menu linked to `view` |
| 01c | `GalileanBoatScene` | current | done | yes | duration 3 s, scrub | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; names of the velocity arrows drawn under the arrows |
| 01d | `MaxwellNotGalileanScene` | current | done | yes | duration 1 s at ¼×, scrub, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; wave a menu linked to `wave` |

### relativity/maxwell-and-the-speed-of-light

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 02a | `FizeauWheelScene` | current | done | yes | duration 10 s, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; pointer measurement left out |
| 02b | `FoucaultRotatingMirrorScene` | current | done | yes | duration 4.6 s, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; also the figure of the term `rotating-mirror` |
| 02c | `CFromMuEpsilonScene` | current | done | yes | duration 6 s, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24 |
| 02d | `HertzSparkGapScene` | current | done | yes | duration 8 s, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24 |

### relativity/michelson-morley

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 03a | `InterferometerApparatusScene` | current | done | yes | duration 12 s, scrub, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; instruments a menu ("Instrument") linked to `instrument`; strips under the plan on a phone |
| 03b | `InterferometerArmsScene` | current | done | yes | duration 3.2 s at ½×, scrub, note | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; also the figure of the term `michelson-morley-experiment` |
| 03c | `FringePredictionVsDataScene` | current | done | yes | static | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; readings copied from the web file by script; a tap on a point writes its value |
| 03d | `AetherWindAttemptScene` | current | done | yes | duration 12 s, scrub, note (the month) | yes | web | `RelativityModule1PagesAGoldenTests` (golden) | no | new port 2026-12-24; month names written out in English; graph under the orbit on a phone |

### relativity/einsteins-two-postulates

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 04a | `Einstein1905PaperScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden), `RelativityModule1PagesBCoverageTests` (quotations) | no | new port 2026-12-24; passage menu; a tap on a pin chooses its passage |
| 04b | `PostulateComparisonScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; menu for who moves |
| 04c | `LightClockScene` | current | done | yes | duration (one tick of the moving clock), scrub | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; frame menu; also term `light-clock` |
| 04d | `PostulatesToGammaScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden), `RelativityModule1PagesBCoverageTests` (text) | no | new port 2026-12-24; menus for the eight speeds and the scale |

### relativity/relative-simultaneity

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 05a | `TrainAndPlatformScene` | current | done | yes | duration 6.4 s, scrub | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; slow-motion note under the bar |
| 05b | `TwoFrameLightningScene` | current | done | yes | duration 7.6 s, scrub | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; slow-motion note under the bar; also term `simultaneity-relative` |
| 05c | `SpacetimeDiagramScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | rewritten 2026-12-24 (was 05b); registered in `registerSceneWave01()` |
| 05d | `SimultaneitySliderScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24 |

### Dictionary figures of Relativity Module 1

| Term | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `two-postulates` | `MovingLampScene` | current | done | yes | duration 4.5 s, scrub | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; signal menu; note under the bar |
| `two-postulates` | `DoubleStarLightScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; rule menu; a finger places the day line |
| `light-clock` | `LyingLightClockScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; mirror menu |
| `time-dilation` | `GammaCurveScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; speed buttons are a menu |
| `time-dilation` | `MuonMountainScene` | current | done | yes | duration 6 s, scrub | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; note under the bar |
| `simultaneity-relative` | `EventOrderScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; B moves by drag, tap or sliders |
| `lorentz-transformation` | `BoostGridScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden) | no | new port 2026-12-24; event moves by drag, tap or sliders; rule menu |
| `lorentz-transformation` | `GalileanLimitScene` | current | done | yes | static | yes | web | `RelativityModule1PagesBGoldenTests` (golden), `RelativityModule1PagesBCoverageTests` (text) | no | new port 2026-12-24; examples menu |
| `galilean-invariance` | `CollisionTwoFramesScene` | current | done | yes | 3 s | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons; probe left out |
| `galilean-transformation` | `GalileanRulersScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; no choices to change |
| `absolute-time` | `SharedNowScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons |
| `absolute-time` | `ClockLagScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons; menu reads "other speed" off the examples; probe left out |
| `speed-of-light` | `LightTravelScene` | current | done | yes | trip at the target's pace | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons; pace is a line under the bar |
| `speed-of-light` | `LightSpeedHistoryScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; name under the pointer left out |
| `rotating-mirror` | `AirOrWaterScene` | current | done | yes | 4.5 s | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons; pace is a line under the bar; probe left out |
| `aether-luminiferous` | `AetherModelsScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons |
| `aether-luminiferous` | `LightInWindScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; probe left out |
| `michelson-morley-experiment` | `AetherSearchesScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; tap or sideways drag chooses a run |
| `interferometer` | `MovingMirrorScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons; probe left out |
| `interferometer` | `EtalonPeaksScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; probe left out |
| `stellar-aberration` | `TiltedTelescopeScene` | current | done | yes | 4 s | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons |
| `stellar-aberration` | `AberrationYearScene` | current | done | yes | 12 s | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons; probe left out |
| `length-contraction` | `TrainAndPlatformLengthScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons; probe left out |
| `length-contraction` | `PassingCubePhotoScene` | current | done | yes | static | yes | web | `RelativityModule1TermsGoldenTests` (golden) | no | new port 2026-12-24; menus instead of rows of buttons |
| `galilean-invariance` | `FreeBallFramesScene` | current | done | yes | see its Mechanics row | yes | web | see its Mechanics row | no | already ported with Mechanics Module 1; web file and strings unchanged, nothing edited 2026-12-24 |
| `galilean-transformation` | `RelativeVelocityScene` | current | done | yes | see its Mechanics row | yes | web | see its Mechanics row | no | already ported with Mechanics Module 1; web file and strings unchanged, nothing edited 2026-12-24 |

### dictionary, Thermodynamics module 1

Registered in `SceneRegistry+ThermodynamicsM1.swift`; Swift files in `Scenes/thermodynamics/`, maths in `PXMath/Thermodynamics/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| term | `SensorScalesScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `thermometer`, `zeroth-law-of-thermodynamics`; probe left out |
| term | `GasThermometerLimitScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `kelvin-scale`; menu instead of buttons; probe left out |
| term | `ZerothLawScene` | current | done | yes | 400 s at 20× | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `thermal-equilibrium`, `zeroth-law-of-thermodynamics`; no sign on a flow that rounds to zero; probe left out |
| term | `RadiantExchangeScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `thermal-radiation`; menu instead of buttons; probe left out |
| term | `SupercoolingCurveScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `supercooling`; probe left out |
| term | `EinsteinSolidScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `dulong-petit-law`, `molar-heat-capacity`; menus instead of buttons; probe left out |
| term | `CoolingCorrectionScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `calorimetry`; probe left out |
| term | `WaterDensityScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartCGoldenTests` (golden) | no | new port 2026-12-27; in `thermal-expansion`; menu instead of buttons; probe left out |
| heat | `HeatOrWorkScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27; buttons kept: presets that set two sliders |
| calorie | `WaterCalorieCurveScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27; calorie is a menu |
| calorie, joule | `EnergyLadderScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27 |
| joule | `OneJouleLiftScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27 |
| mechanical-equivalent-of-heat | `EquivalentMeasurementsScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27; range is a menu |
| latent-heat-of-fusion | `MeltingIceDrinkScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27 |
| latent-heat-of-vaporisation | `VaporisationHeatScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27 |
| phase-transition | `CoexistenceDomeScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27 |
| triple-point | `TriplePointCellScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27 |
| phase | `PhaseDensityScene` | current | done | yes | static | yes | web | `ThermodynamicsM1PartDGoldenTests` (golden) | no | new port 2026-12-27 |

### dictionary, Thermodynamics module 2

Registered in `SceneRegistry+ThermodynamicsM2.swift`; Swift files in `Scenes/dictionary/`, maths in `PXMath/Thermodynamics/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| internal-energy | `GasEnergySharesScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; probe left out |
| state-function | `LapTotalsScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; probe left out |
| thermodynamic-system | `ThreeVesselsScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27; probe left out; the room line takes no tap (its key has no guide entry on the web) |
| thermodynamic-system | `ChooseBoundaryScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons |
| enthalpy | `EnthalpyLevelsScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons |
| work-thermodynamic | `LoadedPistonScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27 |
| quasi-static-process | `PistonWavesScene` | current | done | yes | duration 8 s, scrub | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27 |
| reversible-process | `RoundTripCostScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartBGoldenTests` (golden) | no | new port 2026-12-27 |
| irreversible-process | `HeatingInStepsScene` | current | done | yes | duration 8 s, scrub | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; pointer guideline left out |
| free-expansion | `ThreeExpansionsScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; pointer guideline left out |
| heat-reservoir | `ReservoirSizeScene` | current | done | yes | duration 6 s, scrub | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; pointer guideline left out |
| equation-of-state | `StateEquationScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; pointer guideline left out |
| isobaric-process | `IsobaricHeatingScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; pointer guideline left out |
| isochoric-process | `ClosedJarScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; pointer guideline left out |
| isothermal-process | `IsothermDoublingsScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; pointer guideline left out |
| cv-cp | `HeatCapacityPairScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; pointer guideline left out |
| second-law-of-thermodynamics | `HeatFlowBlocksScene` | current | done | yes | duration 300 s at 20×, scrub | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; also in the articles that share it; menu instead of buttons; pointer guideline left out |
| entropy | `GasSpreadingScene` | current | done | yes | duration 60 s at 2×, scrub | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; also in the articles that share it; same seeded run as the web; presets are a menu; pointer guideline left out |
| second-law-of-thermodynamics | `HeatEngineLimitScene` | current | done | yes | static | yes | web | `ThermodynamicsM2PartCGoldenTests` (golden) | no | new port 2026-12-27; also in the articles that share it; stations are a menu; pointer guideline left out |

### dictionary, Thermodynamics module 3

Registered in `SceneRegistry+ThermodynamicsM3PartC.swift` and `…PartD.swift`; Swift files in `Scenes/dictionary/`, maths in `PXMath/Thermodynamics/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| heat-engine | `LoadLiftingEngineScene` | current | done | yes | duration 12 s, scrub | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27 |
| working-substance, carnots-theorem | `ThreeFillingsScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27; fillings are a menu; probe left out |
| efficiency | `EfficiencyChainScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27; two menus instead of buttons |
| carnot-efficiency | `CarnotLimitCurveScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| isentropic-process | `RubbingPistonScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| isentropic-process | `IsentropicEfficiencyScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; probe left out |
| diesel-cycle | `DieselCycleScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartAGoldenTests` (golden) | no | new port 2026-12-27; `EngineCyclesScene` opened on Diesel, with a guide of its own |
| diesel-cycle | `CompressionIgnitionScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons; probe left out |
| rankine-cycle | `SteamPlantScene` | current | done | yes | duration 16 s, scrub | yes | web | `ThermodynamicsM3PartCGoldenTests` (golden) | no | new port 2026-12-27; menu instead of buttons |
| clausius-statement | `UphillHeatScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartDGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| kelvin-planck-statement | `ReturnStrokeScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartDGoldenTests` (golden) | no | new port 2026-12-27; path is a menu; probe left out |
| perpetual-motion | `OverbalancedWheelScene` | current | done | yes | duration 16 s, scrub | yes | web | `ThermodynamicsM3PartDGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| clausius-inequality | `ClausiusSumScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartDGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| entropy-of-mixing | `UnmixingCostScene` | current | done | yes | static | yes | web | `ThermodynamicsM3PartDGoldenTests` (golden) | no | new port 2026-12-27; probe left out |

### dictionary, Thermodynamics module 4

Registered in `SceneRegistry+ThermodynamicsM4.swift` and `…M4PartB.swift`; Swift files in `Scenes/dictionary/`, maths in `PXMath/Thermodynamics/DictionaryM4Set1.swift` to `…Set4.swift`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| microstate | `GasListScene` | current | done | yes | duration 16 s, scrub | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| microstate | `DiceGridScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; counting is a menu; probe left out |
| macrostate | `GaugeReadingScene` | current | done | yes | duration 16 s, scrub | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| multiplicity | `MultiplicityPeakScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| fundamental-postulate-of-statistical-mechanics | `EqualVisitsScene` | current | done | yes | duration 14 s, scrub | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; hop rule is a menu; probe left out |
| boltzmann-entropy-formula | `ArrangementScaleScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; example slider is a menu; probe left out |
| boltzmann-constant | `ThermalEnergyLineScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; comparison slider is a menu; probe left out |
| boltzmann-constant | `BoltzmannMeasuredScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; source slider is a menu; probe left out |
| residual-entropy | `IceRuleScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; placing is a menu; probe left out |
| residual-entropy | `LeftoverEntropyScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; range is a menu; probe left out |
| gibbs-paradox | `MixingJumpScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartDGoldenTests` (golden) | no | new port 2026-12-27; pair slider and kind are menus; probe left out |
| ensemble | `EnsembleCopiesScene` | current | done | yes | duration 20 s, scrub | yes | web | `ThermodynamicsM4PartCGoldenTests` (golden) | no | new port 2026-12-27; walls are a menu; probe left out |
| microcanonical-ensemble | `FixedEnergyStatesScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartCGoldenTests` (golden) | no | new port 2026-12-27 |
| extensive-quantity, intensive-quantity | `AddingUpScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartCGoldenTests` (golden) | no | new port 2026-12-27 |
| extensive-quantity | `ExtensiveRangeScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartCGoldenTests` (golden) | no | new port 2026-12-27; shares above 100% written in full; probe left out |
| intensive-quantity | `WeightedMeanScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartCGoldenTests` (golden) | no | new port 2026-12-27; quantity is a menu; probe left out |
| h-theorem | `SettlingGasScene` | current | done | yes | duration 14 s, scrub | yes | web | `ThermodynamicsM4PartEGoldenTests` (golden) | no | new port 2026-12-27; start and size are menus; run worked out off the main thread; probe left out |
| poincare-recurrence | `ReturningHandsScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartEGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| poincare-recurrence | `EhrenfestUrnScene` | current | done | yes | duration 14 s, scrub | yes | web | `ThermodynamicsM4PartEGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| past-hypothesis | `TwoPastsScene` | current | done | yes | static | yes | web | `ThermodynamicsM4PartEGoldenTests` (golden) | no | new port 2026-12-27; what we use is a menu; probe left out |
| maxwells-demon | `SortingDoorScene` | current | done | yes | duration 24, rate 1.5, scrub | yes | web | `ThermodynamicsM4PartEGoldenTests` (golden) | no | new port 2026-12-27; door is a menu; run worked out off the main thread; probe left out |

### dictionary, Thermodynamics module 5

Registered in `SceneRegistry+ThermodynamicsM5.swift` and `…M5PartB.swift`; Swift files in `Scenes/dictionary/`, maths in `PXMath/Thermodynamics/`.

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| boyles-law | `BagAtDepthScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; depth filled at is a menu; probe left out |
| charles-law | `HotAirLiftScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; air outside is a menu; probe left out |
| gas-constant | `GasConstantLimitScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; gas is a menu; probe left out |
| ideal-gas-law | `GasLawRectangleScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; the answer is a menu; probe left out |
| mole | `MoleCubesScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; substance is a menu |
| mole | `HydrogenRecipeScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| compressibility-factor | `VolumeRatioCylindersScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; gas is a menu |
| van-der-waals-equation | `ExcludedVolumeScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; gas is a menu |
| van-der-waals-equation | `VdwCorrectionsScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; gas is a menu; probe left out |
| kinetic-theory | `GasDragPressureScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; gap is a menu; probe left out |
| mean-free-path | `FreePathScaleScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets12GoldenTests` (golden) | no | new port 2026-12-27; vessel and gas are menus; probe left out |
| brownian-motion | `WanderOrSinkScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | new port 2026-12-27; time and material are menus; probe left out |
| random-walk | `CoinWalkScene` | current | done | yes | duration 12 s, scrub | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| random-walk | `WayHomeScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | new port 2026-12-27; chances worked out once, off the main thread; probe left out |
| diffusion | `SpreadingDyeScene` | current | done | yes | duration 12 s, scrub | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | new port 2026-12-27; substance is a menu; probe left out |
| diffusion | `DiffusionClockScene` | current | done | yes | static | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | new port 2026-12-27; substance is a menu; probe left out |
| einstein-relation | `PushedCloudScene` | current | done | yes | duration 12 s, scrub, note | yes | web | `ThermodynamicsM5PartBGoldenTests` (golden) | no | new port 2026-12-27; probe left out |
| rms-speed | `RmsRecipeScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27 |
| rms-speed | `RmsGasesScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27; gas is a menu; probe left out |
| most-probable-speed | `PeakBalanceScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27 |
| maxwell-boltzmann-distribution | `SpeedCensusScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27; width is a menu |
| boltzmann-factor | `AirLayersScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27; gas is a menu |
| boltzmann-distribution | `LevelSharesScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27; system is a menu; a very small Z is written with a power of ten |
| boltzmann-distribution | `RotorLevelsScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27 |
| equipartition-theorem | `EqualSquaresScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27; energy is a menu; probe left out |
| phonon | `PhononChainScene` | current | done | yes | duration 12 s, scrub, note | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27 |
| debye-temperature | `DebyeFitScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27; go to, solid and view are menus; probe left out |
| debye-temperature, phonon | `DebyeModesScene` | current | done | yes | static | yes | web | `ThermodynamicsM5Sets34GoldenTests` (golden) | no | new port 2026-12-27; solid and view are menus; probe left out; a very small number of phonons is written with a power of ten |

### dictionary, Thermodynamics module 6

Registered in `SceneRegistry+ThermodynamicsM6.swift`; Swift files in `Scenes/dictionary/`, maths in `PXMath/Thermodynamics/`. The first column is the term.

| Term | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| partition-function | `StateProductScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| canonical-ensemble | `BathContactScene` | current | done | yes | duration 25 s, scrub | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; bath is a menu; probe left out |
| canonical-ensemble | `EnergyPeakScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| grand-canonical-ensemble | `OpenWindowScene` | current | done | yes | duration 30 s, scrub | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; run made off the main thread; probe left out |
| grand-canonical-ensemble | `OxygenSiteScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| thermal-de-broglie-wavelength | `WaveOverlapScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; gas is a menu; probe left out |
| thermal-de-broglie-wavelength | `WavelengthRangeScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; particle is a menu; probe left out |
| chemical-potential | `MatterFlowScene` | current | done | yes | duration 20 s, scrub | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; run made off the main thread; probe left out |
| chemical-potential | `GasPotentialScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Set1GoldenTests` (golden) | no | new port 2026-12-30; gas is a menu; probe left out |
| `helmholtz-free-energy` | `WorkFromBathScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| `helmholtz-free-energy` | `SlidingWallScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| `gibbs-free-energy` | `ReactionValleyScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| `legendre-transform` | `TangentFootScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; `show` is a menu |
| `legendre-transform` | `RectangleSplitScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; law is a menu |
| `landauer-principle` | `ResetOrFlipScene` | current | done | yes | duration 6.2 s, scrub | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; action is a menu |
| `landauer-principle` | `ErasureHasteScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| `szilard-engine` | `WrongNoteScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| `fluctuation` | `WestgrenCountsScene` | current | done | yes | duration 12 s, scrub, note | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| `fluctuation-dissipation-theorem` | `KicksAndDragScene` | current | done | yes | duration 8 s, scrub | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |
| `fluctuation-dissipation-theorem` | `RestAndReleaseScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; both experiments run off the main thread, noise made once; probe left out |
| `johnson-noise` | `JohnsonReadingsScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; graph is a menu; probe left out |
| `bose-einstein-distribution` | `PhotonsInAWaveScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; example is a menu; tiny numbers read "≈ 0"; probe left out |
| `fermi-dirac-distribution` | `FermiStepScene` | current | done | yes | static | yes | web | `ThermodynamicsM6Sets23GoldenTests` (golden) | no | new port 2026-12-30; probe left out |

### dictionary, Thermodynamics module 7

Registered in `SceneRegistry+ThermodynamicsM7Dictionary12.swift` and `SceneRegistry+ThermodynamicsM7Dictionary34.swift`; Swift files in `Scenes/dictionary/`, maths in `PXMath/Thermodynamics/`. The first column is the term.

| Term | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `clausius-clapeyron-relation` | `LatentHeatLineScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; liquid is a menu; probe left out |
| `vapour-pressure` | `VapourBalanceScene` | current | done | yes | duration 10 s, scrub | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; probe left out |
| `vapour-pressure` | `VapourCurvesScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; probe left out |
| `coexistence-curve` | `SealedVesselScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; filling is a menu; probe left out |
| `premelting` | `MoltenLayersScene` | current | done | yes | duration 12 s | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; probe left out |
| `premelting` | `FilmThicknessScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; method is a menu; probe left out |
| `critical-point` | `SealedTubeScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; mean density is a menu; probe left out |
| `critical-point` | `DensityIsobarsScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; pressure is a menu; probe left out |
| `critical-exponent` | `ExponentDialScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; axes are a menu; probe left out |
| `critical-opalescence` | `LightThroughFluidScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; depth is a menu; probe left out |
| `universality` | `ThreeLatticesScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets12GoldenTests` (golden) | no | new port 2026-12-31; lattice and axes are menus; J/k_B stands in the name of the number; probe left out |
| renormalisation-group | `BlockSpinScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; lattices made off the main thread; temperature is a menu |
| renormalisation-group | `CouplingStaircaseScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; model is a menu |
| order-parameter | `AlloyOrderScene` | current | done | yes | simulation, open ended | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; run of `IsingKit`; what is shown is a menu |
| order-parameter | `SmoothOrJumpScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31 |
| mean-field-theory | `SelfConsistentFieldScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31 |
| mean-field-theory | `AverageAgainstExactScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; lattice is a menu |
| correlation-length | `CorrelationDecayScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; lattices averaged off the main thread |
| correlation-length | `CorrelationReachScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; fluid is a menu |
| ising-model | `TinyLatticeScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; a tap turns a spin; probe left out |
| ferromagnet | `MagnetCurvesScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; axis is a menu; probe left out |
| ferromagnet | `FieldSwingScene` | current | done | yes | simulation, about 13 s | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31 |
| spin | `SilverBeamScene` | current | done | yes | duration 10 s, scrub | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; kind of atoms is a menu |
| spin | `TurnedMagnetScene` | current | done | yes | static | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; probe left out |
| monte-carlo-method | `PiPointsScene` | current | done | yes | duration 12 s, scrub | yes | web | `ThermodynamicsM7Sets34GoldenTests` (golden) | no | new port 2026-12-31; probe left out |

### dictionary, Thermodynamics module 8a

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `refrigerator` | `FreezerThermostatScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31; probe left out |
| `heat-pump` | `HeatingEmissionsScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31; region is a menu; probe left out |
| `coefficient-of-performance` | `RatingAgainstLiftScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31; machine and purpose are menus; probe left out |
| `reverse-carnot-cycle` | `CarnotBothWaysScene` | current | done | yes | duration 12 s, scrub | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31; direction is a menu; probe left out |
| `cryogenics` | `CryogenBoilOffScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31; liquid is a menu; probe left out |
| `dilution-refrigerator` | `DilutionLoopScene` | current | done | yes | duration 12 s | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31 |
| `dilution-refrigerator` | `HeliumMixtureScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31 |
| `third-law-of-thermodynamics` | `EntropyAreaScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31; solid is a menu; probe left out |
| `nernst-theorem` | `NernstTangentScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSets13GoldenTests` (golden) | no | new port 2026-12-31; probe left out |
| vapour-compression-cycle | `PressureEnthalpyScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSet2GoldenTests` (golden) | no | new port 2026-12-31 |
| refrigerant | `BoilingPressuresScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSet2GoldenTests` (golden) | no | new port 2026-12-31; the fluid is a menu |
| refrigerant | `LeakedKilogramScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSet2GoldenTests` (golden) | no | new port 2026-12-31; the refrigerant is a menu; masses from 100 g are written plainly |
| joule-thomson-effect | `PorousPlugScene` | current | done | yes | 7 s | yes | web | `ThermodynamicsM8aSet2GoldenTests` (golden) | no | new port 2026-12-31; the gas is a menu |
| dewar-flask | `FlaskLeakScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSet2GoldenTests` (golden) | no | new port 2026-12-31; wall, contents and outside are menus |
| dewar-flask | `EmptyingGapScene` | current | done | yes | static | yes | web | `ThermodynamicsM8aSet2GoldenTests` (golden) | no | new port 2026-12-31; the walls are a menu |

### dictionary, Thermodynamics module 8b

| Fig | Scene id | Web | Status | Kit | Playback | Readouts | Guide | Tests | Owner | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| `bose-einstein-condensate` | `TrapLevelsScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bSet1GoldenTests` (golden) | no | new port 2026-12-31; counting rule is a menu; probe left out |
| `bose-einstein-condensate` | `CondensateFringesScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bSet1GoldenTests` (golden) | no | new port 2026-12-31; kind of cloud is a menu |
| `superfluidity` | `FilmFlowScene` | current | done | yes | duration 12 s | yes | web | `ThermodynamicsM8bSet1GoldenTests` (golden) | no | new port 2026-12-31; note under the player |
| `superfluidity` | `CriticalSpeedScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bSet1GoldenTests` (golden) | no | new port 2026-12-31; liquid is a menu; probe left out |
| `evaporative-cooling` | `EvaporationCutsScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bSet1GoldenTests` (golden) | no | new port 2026-12-31 |
| `evaporative-cooling` | `EvaporationRaceScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bSet1GoldenTests` (golden) | no | new port 2026-12-31; probe left out |
| laser-cooling | `MolassesCloudScene` | current | done | yes | simulation, 10 ms | yes | web | `ThermodynamicsM8bSet2GoldenTests` (golden) | no | new port 2026-12-31; the beams are a menu |
| laser-cooling | `BeamStopScene` | current | done | yes | 6 s, scrubber | yes | web | `ThermodynamicsM8bSet2GoldenTests` (golden) | no | new port 2026-12-31; the atom is a menu |
| heat-death | `LastDifferencesScene` | current | done | yes | 10 s, scrubber | yes | web | `ThermodynamicsM8bSet2GoldenTests` (golden) | no | new port 2026-12-31; the start is a menu |
| heat-death | `CoolingSkyScene` | current | done | yes | static | yes | web | `ThermodynamicsM8bSet2GoldenTests` (golden) | no | new port 2026-12-31; dark energy is a menu |
| dissipative-structure | `DishPatternScene` | current | done | yes | simulation | yes | web | `ThermodynamicsM8bSet2GoldenTests` (golden) | no | new port 2026-12-31; the supply is a menu; the dish is one picture; steps of a frame are limited in time |
| dissipative-structure | `FlaskClockScene` | current | done | yes | simulation | yes | web | `ThermodynamicsM8bSet2GoldenTests` (golden) | no | new port 2026-12-31; "Add some X" stays a button |

