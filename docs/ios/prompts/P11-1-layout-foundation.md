# P11-1 — Layout foundation: width classes, Gallery probe, iPhone Duo facts

Release 1.1, phase A, session 1 of 13. Prerequisites: none. iOS repo work.
Branch: `feat/p11-1-layout-foundation`. Work in `/Volumes/RomanSSD/physics/ios`.

## Read first
- `/Volumes/RomanSSD/physics/ios/AGENTS.md`: rules and the verify loops.
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §0.2, §0.3, §1, §8 risk 6.
- `/Volumes/RomanSSD/physics/docs/ios/01-architecture.md` §2 (layering), §7 (Gallery).
- `PhysicsPackages/Sources/PXDesign/PXLayout.swift` (`PXSpacing`, `PXMeasure`).
- Every current `horizontalSizeClass` reader: `App/RootView.swift:53`,
  `App/Browse/BrowseTab.swift:15`, `App/Browse/TopicScreen.swift:27`,
  `PXBlocks/Views/BlockListView.swift:20`, `PXBlocks/Formula/FormulaView.swift:37`,
  `PXScenes/Scenes/relativity/RiemannVsFlatScene.swift:30`,
  `PXScenes/Scenes/relativity/SceneLegend.swift:54`.
- `PhysicsPackages/Tests/PXArchitectureTests/`.
- `App/Gallery/GalleryView.swift` (how sections and deep links are registered).

## Task
0. **Triage the flaky test crash.** `swift test --package-path PhysicsPackages`
   sometimes exits 1 because a test bundle's `swiftpm-testing-helper` dies
   with signal 11 (seen once in PXAskTests and once in PXMathTests, mid-run, with
   all assertions passing). Run it 5 times, then 5 times with `--no-parallel`.
   Find the test that is running when it crashes (the last `◇ started` without
   a matching `✔`). Fix it if it is ours: shared mutable state, a `nonisolated(unsafe)`,
   a global cache touched from parallel tests. If it is a toolchain bug, record
   a minimal reproducer in `docs/ios/08-risk-register.md` and add a
   `--no-parallel` note to `ios/AGENTS.md`. The fast loop must be reliably green
   at the end.
1. **`PXDesign/PXLayoutClass.swift`**: `PXWidthClass` (`compact`, `medium`,
   `regular`, `wide`; `Comparable`), `PXLayoutContext` (width, height,
   widthClass, isShort, systemHorizontalSizeClass), the threshold constants
   (560 / 840 / 1180; short = height < 500) with doc comments explaining each,
   the `\.pxLayout` environment entry, and a pure `PXLayoutContext.init(size:systemSizeClass:)`
   so classification is unit-testable.
2. **`PXAdaptiveRoot`** + `.pxAdaptiveRoot()`: measures its own size with
   `onGeometryChange(for: CGSize.self)` and injects `\.pxLayout`. It updates the
   environment only when the class or `isShort` changes, or when the width moves
   by ≥ 1 pt. Apply it at the root in `PhysicsExplainedApp`, and inside the detail
   columns of the Browse and Ask split views.
3. **Tests** (`Tests/PXDesignTests/` or the nearest existing test target; if
   a new test target is needed, it is a `Package.swift` change, so follow the
   architecture rule): classify every device configuration in plan §1.3
   "Device mapping", plus edge values 559/560, 839/840, 1179/1180, height 499/500.
4. **Migrate the package-level readers** to `\.pxLayout`: `BlockListView`
   (`constrainsReadingWidth`), `FormulaView` (compact formula sizing),
   `RiemannVsFlatScene`, `SceneLegend`. Keep the visual result at today's
   iPhone portrait and iPad full width identical; only the decision input
   changes. Leave the three app-level readers (`RootView`, `BrowseTab`,
   `TopicScreen`) for P11-2. They are rebuilt there.
5. **Architecture guard:** add a test to `PXArchitectureTests` that scans
   `PhysicsPackages/Sources` and `App/` for `userInterfaceIdiom`,
   `UIDevice.current.model` and `horizontalSizeClass`, with an allowlist file
   list (`PXLayoutClass.swift`, plus `RootView.swift`, `BrowseTab.swift` and
   `TopicScreen.swift` until P11-2 removes them, with a `// P11-2` comment).
6. **Gallery probe** `physicsexplained://gallery/section/layout`: a live panel
   showing measured width × height, `PXWidthClass`, `isShort`, the system
   horizontal and vertical size classes, display scale, safe-area insets, and
   (iOS 27.1+, via a small `UIViewRepresentable` in `App/Gallery/`) the
   frames of any `reservedRegions(kind: .division)` and `.occlusion`. Plus a
   coloured band per class, so the user can see the class change while resizing.
7. **Record the iPhone Duo facts.** Boot an iPhone Duo (iOS 27.3), open the
   probe folded and unfolded, in portrait and landscape, and note the values. Find out
   how the simulator switches between the cover and inner display (Simulator
   menu, or `xcrun simctl` display or io commands; check `xcrun simctl help`).
   Write the switching method into `ios/AGENTS.md` under Verify. Write the
   measured values into plan §0.2 and §1.3. If a measured class contradicts the
   §1.3 table, update the table and tell the user. Do not move the thresholds
   unless a layout would clearly be wrong.
8. Update `docs/ios/03-design-system.md` §6 ("iPhone vs iPad") to point at the
   width-class model, replacing "differentiate by size class".

## Do NOT
- No device, idiom or model-name checks anywhere.
- No screen layout changes beyond the migration in task 4 (screens are P11-3/P11-4).
- No new package dependency edges without updating `01-architecture.md` and the test matrix.
- Do not touch `project.yml` or the web repo.

## Acceptance criteria
- `swift test` green in 5 consecutive runs (or the flake is documented with a
  reproducer and the documented workaround is green 5 times).
- Classification tests cover every row of the device mapping.
- The architecture guard fails if `horizontalSizeClass` is added to a
  non-allowlisted file (prove it once locally, then revert).
- The Gallery probe shows correct live values on iPhone 17 Pro, iPhone Duo
  (both displays) and iPad Pro 13-inch (M5) at full width and 1/2.
- iPhone and iPad reader look unchanged.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
for i in 1 2 3 4 5; do swift test --package-path PhysicsPackages || break; done
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone Duo' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://gallery/section/layout
```
Ask the user to check the layout probe on: iPhone 17 Pro (portrait, landscape),
iPhone Duo (folded and unfolded, both orientations), iPad Pro 13-inch (M5)
(full, 2/3, 1/2, 1/3, a Stage Manager window dragged small to large). Also
`physicsexplained://browse/topic/classical-mechanics/energy-and-work` on
iPhone and iPad to confirm the reader is unchanged.

Report: the crash triage result, the measured Duo values, the display-switch
method, and any table changes.
