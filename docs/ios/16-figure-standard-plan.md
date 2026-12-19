# 16 — Every iOS figure at the Circular Motion standard: plan and rules

Written 2026-12-18. Status of every scene: [`17-figure-status.md`](17-figure-status.md).
The prompt that does the work: [`18-figure-loop-prompt.md`](18-figure-loop-prompt.md).

An agent doing a run reads **§4 and §5 only**. §1 to §3 are background for the owner.

---

## 1. Goal and scope

The app and the website are one platform: the same figures, with the same elements and the same
text. The four Circular Motion scenes on iOS prove the form: the article card is a preview
(drawing only, plays once and holds), and the full-view sheet has a tray with one stage card per
drawing, then playback and numbers, then parameters (`03-design-system.md` §3,
`05-scene-porting-playbook.md` §7). This work brings the other 108 scene files in
`ios/PhysicsPackages/Sources/PXScenes/Scenes/` to that form.

In scope: the 112 scene files that exist on iOS, and the web scene behind each one where the web
scene is itself outdated.

Out of scope: porting a scene that has no Swift file yet (list in §6), the JSXGraph scenes
(playbook §10), playgrounds, the article text, Hebrew articles, Hebrew in the app.

Decisions taken with the owner on 2026-12-18:

1. When the web scene is outdated, the run brings the web scene to the standard first and then
   ports it, in the same run. iOS stays a faithful port.
2. Order: topics whose web scenes are all current first, then the rest in reading order
   (classical mechanics, relativity, thermodynamics). The table is already in that order.
3. One run takes one topic: all of its scenes that exist on iOS.
4. The guide is part of a row. Web strings are written in English and Hebrew in the same change.
   The Hebrew article and Hebrew in the app are only recorded.

Calls made without asking, to change if the owner disagrees:

- On an outdated topic where iOS has only some of the page's figures, the web step covers only
  those figures. The rest of `docs/article-upgrade.md` is not part of a row.
- The status table is the lock between two runs (protocol in `17-figure-status.md`).

## 2. Circular Motion, element by element

Web: `app/[locale]/(topics)/classical-mechanics/circular-motion/` (`content.en.mdx`,
`content.he.mdx`, `page.tsx`), scenes in `components/physics/`, maths in
`lib/physics/circular-motion.ts` and `lib/physics/bend-grip.ts`, guides in
`lib/content/figure-guides.ts`, strings in `messages/{en,he}/scenes.json`.
iOS: `PXScenes/Scenes/classical-mechanics/`, maths in `PXMath/ClassicalMechanics/`
(`CircularMotion.swift`, `NewtonsCannon.swift`, `BendGrip.swift`).

What is the same in all four, and is the standard:

| Element | Web | iOS |
|---|---|---|
| Root | `scene-root` div | `SceneStack` |
| Drawing | `<SceneStage>` with the canvas | `SceneStage` with a `Canvas` in `ScenePlaybackStage` |
| Size | `useSceneSize({ ratio, maxHeight, fullView: "fill" })` | `.sceneAspectFilling(ratio:maxHeight:minHeight:)`, same ratio and maximum |
| Playback bar | `<SceneControls playback>` in `<ScenePanel>` | `ScenePlaybackBar(playback)` in `ScenePanel` |
| Numbers | `<SceneReadout items>` | `SceneReadout([SceneReadoutItem])`, same labels, values, colours and keys, in the same order |
| Remark | `<p>` under the readout | `SceneNote("…")`, same sentence |
| Parameters | `<SceneControlGroup>` with `<SceneSlider>` or a button | `SceneControls` with `SceneSlider` or a `Button` in `SceneControlRow` |
| Link to the guide | `useSceneHover(canvasRef, hitTest)`, `guideKey` on readouts and sliders | `.sceneLinkHitTest { }`, `guideKey:` on readouts and sliders, `\.pxFigureLink` for `activeKey` |
| Emphasis | `drawFocusRing`, wider line, plate label for the active key | `ctx.drawFocusRing`, wider line, `drawLabel(... plate:)` for the same key |
| Canvas text | `drawLabel` with a token font, names only | `ctx.drawLabel` with `SceneFont.text(g.u(n))`, the same names |
| Sizes | `u(n) = n × tokens.scale`, objects by `objectScale` | `g.u(n)`, `g.o(n)` in a `Geometry` struct; `SceneGeometry.textScale` |
| Strings | `useTranslations("scenes.<name>")` | English literals equal to `messages/en/scenes.json` |
| Accessibility | `role="img"`, `aria-label={t("aria")}` | `.accessibilityElement()`, `.accessibilityLabel(<the same sentence>)`, `.isImage` |
| Header comment | none | what it ports, the guide keys, and every divergence |

Per scene:

| | FIG.04a `VelocityTriangleScene` | FIG.04b `CentripetalForceScene` | FIG.04c `AngularVelocityScene` | FIG.04d `NewtonsCannonScene` |
|---|---|---|---|---|
| Drawing | particle on a circle, v and v+dv tail to tail | three bodies on circles: string, gravity, friction | wheel with one rim point and its velocity | Earth, cannon, trajectory, ball |
| Canvases | 1 and 1 | web 1 with three cells; iOS 3 in a `SceneStageRow`, preview shows `previewCase` (string) | 1 and 1 | 1 and 1 |
| Canvas labels | `v`, `v+dv`, `dv`; `a_c = v²/r` when active | `v`, the force symbol, the cell title | `v = ωR`; `R = …`, `ω = …`, `T = …` when active | `Earth`; `v_orb = √(GM/R)` when active |
| Readouts (label → key) | `\|v\|` → `speed`, `\|dv\| = v·dθ` → `dv`, `a_c = v²/r` → `accel` | cell title with `T = 8 N` → `string`, `F_g = 3.5 × 10²² N` → `gravity`, `f_s = 4630 N` → `friction` | `T` → `period`, `ω = 2π/T` → `omega`, `v = ωR` → `speed`, `R` → `radius` | `v₀ / v_orb` → `muzzle`, `v_orb = √(GM/R)` → `vOrb`, `real Earth v_orb` → `real`, `path` → `regime` |
| Remark | "The speed stays the same; only the direction of v turns." | "Three different forces, one job: an inward pull of m·v²/r." | none | none |
| Controls (key) | none | button "Take the force away" / "Put the force back" (`release`) | slider "Period T", 0.5 to 5 s (`period`) | slider "Muzzle v₀", 0.6 to 1.25 (`muzzle`) |
| Playback, web | open-ended | `duration`: 3 laps, or release time + flight | `simulation` (angle stepped, so a new T does not jump) | open-ended |
| Playback, iOS | `ScenePlayback(cycle: period)` | `ScenePlayback(duration: 3 laps)` | `ScenePlayback(cycle: 4)` with a `Simulation` | `ScenePlayback(cycle: 6)` |
| Hit test targets | `dv`, `speed`, `accel` | `velocity`, `force`, the case key | `speed`, `period`, `radius`, `omega` | `muzzle`, `regime`, `vOrb` |
| Guide keys (readouts; controls) | `speed`, `dv`, `accel`; none | `force`, `velocity`, `string`, `gravity`, `friction`; `release` | `omega`, `speed`, `radius`; `period` | `vOrb`, `real`, `regime`; `muzzle` |
| Maths | `centripetalAccel` | `releasedOrbit` (`bend-grip.ts`) | `angularFromPeriod`, `linearFromAngular` | `orbitalVelocity`; the integration is in the web scene file and in `PXMath.NewtonsCannon` |
| Web tests | `tests/physics/circular-motion.test.ts` | `tests/physics/bend-grip.test.ts` | `tests/physics/circular-motion.test.ts` | `tests/physics/circular-motion.test.ts` |
| iOS tests | `CircularMotionTests`, `CircularMotionGoldenTests` | `CircularMotionGoldenTests` (`BendGrip`) | `CircularMotionTests`, `CircularMotionGoldenTests` | the same, with `Fixtures/gen-circular-motion-goldens.ts` |

Tests that cover the kit for every scene: `ScenePlaybackTests`, `SceneGeometryTests`,
`SceneControlWidthTests`, `AdaptiveLayoutRulesTests`, `FigureGuideTests`; on the web
`tests/components/physics/scene-kit.test.tsx`, `tests/content/figure-guide.test.tsx`. There is no
test per scene component on either side.

Differences that are accepted, each written in the Swift header comment:

- Hex colours of the web scene map to tokens (`#6FB8C6` → cyan, `#FF6ADE` → magenta);
  `tokens.textLabel` → `textDim`; `shadowBlur: 10` → shadow `radius: 5`.
- `tokens.scale` on the web comes from the window. On iOS it follows how far the drawing has grown
  in full view (`SceneGeometry.textScale`).
- A finger needs more reach than a pointer: `g.u(14)` where the web has `u(9)`.
- The web draws FIG.04b's three cells on one canvas. iOS has one `Canvas` per cell.
- The iOS transport bar has no scrubber.
- The app is English only, so the strings are literals. They must equal `messages/en`.

## 3. Web state, from the code

A web scene is **current** when its file uses `SceneStage`, `useSceneHover` and
`useTranslations`, has an entry in `lib/content/figure-guides.ts`, and has no animation loop of
its own (`useAnimationFrame`, `useSceneTick`, `requestAnimationFrame`). Counted 2026-12-18 over
`content.en.mdx` of all 183 topics: 528 figure slots, 70 current.

The owner's belief was "only the first module of classical mechanics and of electromagnetism".
The code says more than that:

| Branch | Current topics | Current single scenes elsewhere |
|---|---|---|
| Classical mechanics (35 topics, 96 slots, 37 current) | all of module 1, `kinematics-newton` (6 topics); **all of module 2, `conservation-laws`** (4 topics); `the-simple-pendulum` (6 of 6) | 1 of 4 in `damped-and-driven-oscillations`, 1 of 2 in `doppler-and-shock-waves`, 1 of 4 in `kepler` |
| Electromagnetism (66 topics, 198 slots, 23 current) | all of module 1, `electrostatics` (7 topics) | 2 of 3 in `diffraction-and-the-double-slit` |
| Relativity (61 topics, 184 slots, 6 current) | `the-event-horizon` (4 of 4) | 1 of 3 in `relativistic-doppler`, 1 of 3 in `dark-matter-and-dark-energy` |
| Thermodynamics (21 topics, 50 slots, 4 current) | `the-maxwell-boltzmann-distribution` (3 of 3) | 1 of 2 in `the-second-law` |

Every other topic is outdated. `pressure-and-buoyancy` has the cards and a guide but still runs
its own loop. Hebrew articles exist for 29 of 183 topics: 21 in classical mechanics, the 7 of
electrostatics, and `the-event-horizon`.

iOS, 112 scene files (classical mechanics 22, electromagnetism 18, relativity 22,
thermodynamics 50):

- 4 on the kit (Circular Motion).
- 37 with a current web scene: classical mechanics 15, electromagnetism 18, thermodynamics 4.
  These Swift files were ported from the web scene **as it was before its upgrade**
  (`FreeFallScene` still restarts by modulo and has no readouts), so each is a new port of the
  current web file, not a wrap of what is there.
- 71 with an outdated web scene: thermodynamics 46, relativity 22, classical mechanics 3
  (`CoupledPendulumScene`, `DampedPendulumScene`, and `BeatsScene`, which is on no topic page).

Other facts a run depends on:

- The app does not carry the guides. They are read from Supabase, where
  `pnpm content:publish-guides` puts them from `figure-guides.ts` and `scenes.json`. That is a
  write to the production database, so only the owner runs it. A guide written in a run is not on
  the phone until then.
- Caption numbers and topic numbers disagree in places: `friction-and-drag` is FIG.05 in
  `branches.ts` and its captions say FIG.04a to c; `energy-and-work` is FIG.07 with captions 05;
  `momentum-and-collisions` is FIG.08 with captions 06. This work does not renumber anything.
  Report it; do not fix it.
- `ios/AGENTS.md` says to branch per feature. The owner's standing instruction is to work on
  `main` in both repositories. Neither matters to a run, which does not commit.

---

## 4. Rules for a run

### 4.1 Who checks what

1. **The owner is the only tester.** No simulator, no `simctl`, no screenshots, no headless
   browser, no `pnpm dev` to look at a page. Finish the code, run the gate, say what to look at.
2. **The gate**, all of it green before a row is marked done:
   - always: `swift build --package-path ios/PhysicsPackages` and
     `swift test --package-path ios/PhysicsPackages`;
   - when anything under `ios/App/` or other iOS-only code changed (code inside
     `#if canImport(UIKit)` or `#if os(iOS)`, which `swift build` on the Mac does not compile):
     ```bash
     cd ios && xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
       -destination 'generic/platform=iOS Simulator' -skipMacroValidation build
     ```
     This compiles and boots nothing;
   - when anything in the web repository changed: `npx tsc --noEmit` and `pnpm test`.
   Never `pnpm build` (a `next dev` may be running in this folder), never `pnpm lint`.
3. A failure that the run did not cause is reported with its output and left alone. A row whose
   gate cannot be made green is `blocked: <reason>`, not done.

### 4.2 Fast and cheap

4. Read the rules (this section and §5), the topic's rows in the table, **one** reference scene
   (`NewtonsCannonScene.swift` for one drawing and a slider, `CentripetalForceScene.swift` for
   several drawings and a button), and the scenes of the topic being converted with their maths.
   Nothing else, with one exception: when the reference scene does not show a kit call the topic
   needs (`ScenePlayback(duration:)`, a `ScenePlayback.Simulation`, a button row), grep
   `ios/PhysicsPackages/Sources/PXScenes/Kit/` for its signature and open that part only. Do not
   read the playbook end to end, the scene corpus, or other topics.
5. Grep before opening a file. Open the part you need.
6. No subagents unless the owner asks. No plan, design or analysis document per scene.
7. Do not read back a file just edited. Build after every scene, not after the whole topic.
8. One report per run, 15 lines at most (§4.7).

### 4.3 The standard

9. The standard for a Swift scene is the reference scene and the checklist in §5. Check every
   file against those two before writing or changing it. The longer documents
   (`docs/ios/05-scene-porting-playbook.md` §7 and `docs/ios/03-design-system.md` §3 items 4 to 6
   for a Swift scene; `docs/figure-full-view.md` §6 and `components/physics/_shared/README.md`
   rules 7 to 13 for a web scene) are opened only when those two do not settle a question, and
   then only the part named here. A run that changes a web scene (§4.6) does read the two web
   ones. Fix whatever does not comply in the same change, in the files the run already touches.
   Something wrong in a file the run does not otherwise touch goes in the report.
10. **Web and iOS keep the same elements.** For every scene: the same guide keys; the same
    readouts in the same order, with the same labels, values, number formats, units and colours;
    the same remark; the same controls with the same labels, ranges, steps and starting values;
    the same playback kind and length; the same names drawn on the canvas; the same sentence for
    assistive technology. Constants are copied, not rounded.
11. The English strings in Swift equal the strings in `messages/en/scenes.json`, character for
    character. If a web string is wrong, change the web string (and its Hebrew) and copy it.
12. A divergence is allowed only when the platform forces it. It is written in the Swift file's
    header comment, in the form the reference scene's header uses. Three are standing and need
    no decision: `tokens.textLabel` → `textDim`; a canvas `shadowBlur: n` → a shadow `radius: n/2`;
    and anything the web draws from `hover.pointer` (measurement guidelines under the cursor) is
    left out, because a touch screen has no hovering pointer. A missing kit feature is not a
    divergence: see rule 17.
    A fourth is standing too: **a choice is a menu on iOS.** Where the web has a row of buttons
    that picks one of several options (presets, metals, modes, levels, angles), the Swift scene
    uses `SceneChoiceMenu` (`PXScenes/SceneChoiceMenu.swift`): the label in the controls' label
    column, a menu button naming the current option, the options in the web's order with the
    web's words. A row of chips cannot hold its words on a phone. Action buttons (Play, Reset,
    Fire, "Compare hydrogen") stay buttons. A value set off the options by a slider shows the
    menu's `custom` word. Quantum Module 1 follows this rule; older branches' chip rows move to
    it when their scenes are next touched.
13. Maths lives in `PXMath`, mirroring `lib/physics/*`, not in the scene. When a run adds or
    changes a `PXMath` function, it adds a test, and a golden fixture generated from the
    TypeScript original (`Tests/PXMathTests/Fixtures/gen-*.ts`) when the function is more than a
    one-line formula.

### 4.4 Layout, language, repository

14. Layout by `\.pxLayout` and measured sizes only. No device checks, no
    `UIDevice.userInterfaceIdiom`, no fixed `.frame(width:)` on a label or a value, no ideal width
    wider than the content needs. Leading and trailing, never left and right.
15. English and Hebrew are written by hand, directly in the files. No translation script, service
    or API, and no `pnpm content:translate`.
16. No commit, push, deploy, `pnpm content:publish*`, or any write to the production database
    unless the owner asks in that conversation.
17. The tree is shared and has uncommitted work from other sessions. Never revert, reformat or
    "clean up" a change you did not make. Touch only the files of your topic, the shared files a
    row needs (`figure-guides.ts`, `messages/*/scenes.json`, a `PXMath` file and its test), and
    the status table. If you ever stage, stage by path.
    **Kit gaps.** When the web kit (`components/physics/_shared/`) has something the scene uses
    and the Swift kit lacks (the transport bar's scrubber and note and the slider's `onCommit`
    were added this way; `niceTicks` too), the run adds it to `PXScenes/Kit/` or
    `SceneControlRow.swift`: additive only, default off, same name as on the web, with a test in
    `Tests/PXScenesTests`. Those files may carry another session's uncommitted edits; add, never
    rewrite. The addition is named in the report.
18. `project.yml` is the only way the Xcode project changes. A new file under `PhysicsPackages/`
    needs nothing; a new file under `App/` needs `xcodegen generate --spec project.yml`.

### 4.5 Procedure when the web scene is current

1. Take the topic and mark its rows (protocol in `17-figure-status.md`).
2. For each scene, read the web scene file and the Swift file. List for yourself: readouts,
   controls, playback, guide keys (from `figure-guides.ts`), canvas labels, strings.
3. Port or adjust the maths in `PXMath` first, with its test. `swift test`.
4. Rewrite the Swift scene on the kit: `SceneStack` root; `SceneStage` (one per drawing, in a
   `SceneStageRow(count:)` when there are several); `ScenePanel` with `ScenePlaybackBar`,
   `SceneReadout` and `SceneNote`; `SceneControls` with `SceneSlider` rows and buttons.
   Playback: web `duration` → `ScenePlayback(duration:)`; web `simulation` →
   a `ScenePlayback.Simulation`; web playback with neither → `ScenePlayback(cycle:)`; no web
   playback → no clock and no bar. Remove `SceneTicker`, `ScenePlayhead`, `SceneLegend*`, raw
   `Slider` rows and numbers drawn on the canvas from the scene.
5. Add `.sceneLinkHitTest` returning the guide keys, and the emphasis for `activeKey`.
6. `swift build` after each scene. The whole gate at the end.

### 4.6 Procedure when the web scene is outdated

Do the web scene first, then §4.5.

1. Apply `docs/figure-full-view.md` to the web scene: the wrappers, `useScenePlayback` instead of
   its own loop, `SceneSlider`, numbers into `SceneReadout`, `drawLabel` with token fonts, `u()`
   on every pixel constant, `useSceneHover` with a hit test. The inline figure must look as it did.
2. Check the physics against the article text while you are there (`docs/article-upgrade.md`
   item 2). Fix what is wrong and say so in the report.
3. Add the guide entry in `lib/content/figure-guides.ts`, and the scene's strings and
   `guide.items`, `guide.formulas`, `guide.try`, `guide.limits` in `messages/en/scenes.json` and
   `messages/he/scenes.json`, both by hand. Every key in the guide has a counterpart in the scene.
4. `npx tsc --noEmit` and `pnpm test`.
5. Only the figures that have a Swift file. Not the article text, the Hebrew article, problems,
   equations or the playground link.
6. Then port to iOS as in §4.5.

For the relativity scenes built on `ScenePlayhead` and `SceneLegend*` (group D): the playhead
becomes `ScenePlaybackBar`, a legend entry that carries a number becomes a `SceneReadoutItem`, and
one that only names a drawn thing becomes a canvas label.

`BeatsScene` has no topic page. Its row is taken last; the web step gives it a guide entry like
any other scene.

### 4.7 The report

At most 15 lines:

- the topic and the rows now `done` or `blocked`, with the reason;
- the gate: each command and pass or fail;
- what to open on the phone: the topic and the figure numbers, and for each one thing to look at
  that the code alone cannot settle (a label near an edge, three drawings side by side);
- whether a guide was added or changed, in which case the owner must run
  `pnpm content:publish-guides` before it shows in the app;
- divergences added, and anything found and left alone;
- one sentence saying that nothing was checked on a screen.

---

## 5. When a row is done

Every item is a grep or an exit code. Tick all of them, then write `done`.

Swift file (`ios/PhysicsPackages/Sources/PXScenes/Scenes/<branch>/<Name>Scene.swift`):

- [ ] contains `SceneStack {` and at least one `SceneStage {`;
- [ ] contains none of `SceneTicker`, `ScenePlayhead`, `SceneLegend`, `Slider(` other than
      inside `SceneSlider(`, `TimelineView`;
- [ ] if the web scene has playback: contains `ScenePlayback(` (with `duration:` or `cycle:`,
      or with a `ScenePlayback.Simulation` set in `.onAppear` for a web `simulation`) and
      `ScenePlaybackBar(`, with `scrub:` and `note:` when the web `<SceneControls>` has them;
      if it has none: contains neither;
- [ ] one `SceneReadoutItem(` per item in the web scene's `SceneReadout`, each with the same
      `guideKey:`; no `String(format:` inside a `draw` function or passed to `drawLabel`, except
      a label the web scene also draws on its canvas;
- [ ] one `SceneSlider(` per web `<SceneSlider>`, with the same range, step and `guideKey:`,
      `onCommit:` when the web one has it, and `.accessibilityLabel(` with the web `ariaLabel`
      when the web label is a bare symbol;
- [ ] every key in the guide's `readouts` and `controls` appears in the file as a string;
- [ ] contains `.sceneLinkHitTest`, unless the guide has no key with something drawn for it;
- [ ] contains `.accessibilityLabel(` with the web `aria` sentence;
- [ ] every user-visible string literal is found unchanged in `messages/en/scenes.json`;
- [ ] no `.frame(width:` with a number, no `UIDevice`, no `.leading`/`.trailing` replaced by
      left/right;
- [ ] the header comment names the web file it ports, the guide keys, and each divergence.

Web side:

- [ ] the scene is `current` by the test in §3 (grep the five names);
- [ ] `figure-guides.ts` has the entry; `messages/en/scenes.json` and `messages/he/scenes.json`
      both have `<namespace>.guide` with the same keys.

Maths and tests:

- [ ] every `lib/physics` function the web scene imports has its counterpart in `PXMath`, and the
      scene calls it instead of repeating the formula;
- [ ] each `PXMath` function added or changed in the run has a test.

Gate and table:

- [ ] the gate in §4.1 is green, every command that applies;
- [ ] the row reads: Web `current`, Status `done`, Kit `yes`, Playback filled, Readouts `yes`,
      Guide `web`, Tests filled, Owner `no`.

The owner changes Owner to `yes` after looking at it on the phone, and Guide to `published` after
publishing.

## 6. Appendix: outside this work

Topics whose web scenes are current and that have no Swift scene at all (they fall back to
snapshots in the app): `vectors-and-projectile-motion` (3), `non-inertial-frames` (4),
`angular-momentum` (1), `noethers-theorem` (1), `the-simple-pendulum` (6), `coulombs-law` (3),
`the-event-horizon` (4). Porting these is new work under the playbook, not a row here.

Topics where iOS has only some of the page's figures are marked under their heading in the table.

## 7. A dictionary term at parity (iOS)

Model pages: `astrolabe` (2026-12-19) and the 27 terms of Quantum Module 1, e.g. `photon`
(2026-12-19). For each later term:

- [ ] every scene the article names is ported to the standard above, with a row in
      `17-figure-status.md` Part 3, maths ported with goldens from the TypeScript;
- [ ] the scenes are registered in `SceneRegistry+Dictionary.swift` and the shipping-coverage
      count in `SceneWave01RegistrationTests` is raised;
- [ ] a module's terms are listed with their scenes in a coverage test like
      `Tests/PXScenesTests/QuantumTermFigureCoverageTests.swift`, so no term ships with a
      "figure pending";
- [ ] the guides for those scenes are in `lib/content/figure-guides.ts` (and published);
- [ ] the formula cards render in light and dark (the shared `FormulaView`; nothing per term);
- [ ] Previous/Next (`App/Browse/TermPager.swift`) and the list's chips and row icon need
      nothing per term: they read the term's `meta.category`, which must be one of
      concept, phenomenon, instrument, unit;
- [ ] the owner checks the page on the phone.
