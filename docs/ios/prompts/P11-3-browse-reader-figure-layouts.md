# P11-3 — Browse, reader and figure full view in every width class

Release 1.1, phase B, session 3 of 13. Prerequisites: P11-2 merged. Can run in
parallel with P11-4 (different files). iOS repo work.
Branch: `feat/p11-3-browse-reader-figure`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §1.3 (rows Browse
  hub, Branch / topic list, Reader, Figure full view), §2.1 (expanded figure), §3.2.
- `/Volumes/RomanSSD/physics/docs/figure-full-view.md` §1–§3 (the web's full
  view: what stays fixed, cards, scale). The guide panel (§4) is 1.3. Build the
  trailing panel so it can host it later.
- `/Volumes/RomanSSD/physics/docs/ios/03-design-system.md` §3 (cards), §5 (reading width, control grid).
- `/Volumes/RomanSSD/physics/docs/ios/04-block-rendering-spec.md` §6 (asides).
- `App/Browse/BrowseHomeView.swift`, `BranchListView.swift`, `BranchView.swift`,
  `EntryIndexView.swift`, `BrowseSidebar.swift`, `App/Browse/TopicScreen.swift`.
- `PhysicsPackages/Sources/PXDesign/Components/SceneCardFrame.swift` (whole file,
  especially `FullscreenFigure` and the `.fullScreenCover`).
- `PhysicsPackages/Sources/PXBlocks/Figures/FigureView.swift`, `PXScenes/SceneGeometry.swift`.

## Task
1. **Browse hub, branch list, branch view, entry indexes:** implement the §1.3
   columns (1 / 2 / 2 / 3) with a `LazyVGrid` whose column count comes from
   `\.pxLayout.widthClass`, plus a max content width of 1100 at `wide`. Keep
   `BrowseHomeView`'s equal-height card trick (the hidden badge, design system §5).
2. **Reader:** the reading column at `PXMeasure.readingWidth` from `medium`
   up. The aside rail appears at `regular`+ only when there is room (680 + 240
   + margins), otherwise asides stay inline. Figures may exceed the text
   measure: cap 760 at `medium`, 900 at `wide`. When `isShort`, cap the figure
   height at 80 % of the viewport. Rule 4 still applies: the column must not
   move structurally.
3. **Figure full view keeps state.** Introduce a `SceneHost` state box (in
   PXDesign or PXScenes; mind the layering: PXDesign cannot import PXScenes)
   that owns the scene's live state and is created by the inline card. The full
   view renders the **same** host, so the expanded scene continues from where
   it was, and closing returns it to the card in the state it has reached.
   Today's `content` builder is called a second time, so scenes reset. Choose
   the mechanism: (a) hoist each scene's state into an `@Observable` passed in
   via the host, or (b) present the full view as an overlay in the same view
   hierarchy, so the content view is moved rather than recreated. Prototype
   (b) first: it needs no per-scene changes. If (b) cannot keep the zoom
   transition and Liquid Glass chrome, fall back to (a) for the scene families
   with long-running state (N-body-like, oscillators) and accept a reset for
   static figures. Record the choice in `05-scene-porting-playbook.md`.
4. **Full view layout:** at `compact`/`medium`, figure on top and controls
   below in a scroll. At `regular`/`wide` and when `isShort`, figure leading
   (~60 %) and a trailing panel (min 320, 360 at `wide`) holding the controls
   on the shared control grid. The panel is a named view
   (`FigureSidePanel`), so 1.3 can add the guide. Text and strokes scale up in
   the full view as on the web (`docs/figure-full-view.md` §3) via
   `SceneGeometry`, not per scene.
5. **Gallery fixtures** for the layouts: `physicsexplained://gallery/section/layoutReader`
   renders a fixed article with two figures and asides, so the user can resize
   without network.

## Do NOT
- No guide content (1.3), no playback-standard changes (1.3).
- No idiom checks; no `horizontalSizeClass` in screen code.
- Do not change scene physics or golden fixtures.
- Do not touch Ask, Play, Account or Paywall screens (P11-4).

## Acceptance criteria
- Each §1.3 Browse and Reader cell matches on the devices in plan §1.3 "Device mapping".
- Expanding a running figure continues its motion; collapsing returns it to
  the card in its current state; the zoom transition still works.
- The resize drill (§7) still passes, including with the full view open.
- iPhone portrait reader is unchanged except for intentional figure caps.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPad Pro 13-inch (M5)' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://tab/browse
xcrun simctl openurl booted physicsexplained://browse/branch/classical-mechanics
xcrun simctl openurl booted physicsexplained://browse/topic/classical-mechanics/energy-and-work
xcrun simctl openurl booted physicsexplained://gallery/section/layoutReader
```
Ask the user to check the hub, a branch, the reader and an expanded figure on
iPhone 17e, iPhone 17 Pro Max (landscape), iPhone Duo (both displays), iPad
mini (A20 Pro), iPad Pro 13-inch (M5) at 1/3, 1/2, 2/3 and full, in light and dark.
