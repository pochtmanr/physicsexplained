# P11-2 — State survives resize, rotation and fold

Release 1.1, phase A, session 2 of 13. Prerequisites: P11-1 merged
(`PXLayoutContext`, `\.pxLayout`, Gallery layout probe). iOS repo work.
Branch: `feat/p11-2-state-survives-resize`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §0.3 (why state
  is lost today; read all five causes), §1.2 rule 4, §2.1, §7 (resize drill).
- `App/RootView.swift` (the `askSurface` fork, `askPath`, deep-link router).
- `App/Browse/BrowseTab.swift` (the `NavigationSplitView` vs `stack` fork).
- `App/Browse/TopicScreen.swift`, `App/Reader/TopicModel.swift`.
- `App/Play/PlayTab.swift`, `PhysicsPackages/Sources/PXScenes/Playground/PlaygroundView.swift`
  (`@State private var model: PlaygroundModel`, line 27), `PlaygroundModel.swift`.
- `App/PhysicsExplainedApp.swift` (`AppServices`).
- `PhysicsPackages/Sources/PXDesign/Components/SceneCardFrame.swift` (understand it; changed in P11-3).

## Task
1. **`WindowState`** (`App/Shell/WindowState.swift`, `@MainActor @Observable`):
   `selectedTab`, `browsePath: [BrowseRoute]`, `askPath`, `openedPlayground: PlaygroundID?`,
   plus the pending deep-link requests now on `RootView`. One instance per
   window. For now that means one, created in `PhysicsExplainedApp` and passed
   down (P11-10 makes it per window). Move the `@State` navigation from
   `RootView`, `BrowseTab` and `PlayTab` into it.
2. **One structural identity per shell.** Rebuild `BrowseTab` and `askSurface` so
   the same `NavigationSplitView` exists at every width. Let it collapse itself
   at compact width (`preferredCompactColumn`, `columnVisibility`), with the
   `NavigationStack(path:)` always in the detail column. Before building it out,
   spike it in the Gallery: confirm that a collapsed split view keeps the detail
   stack's pushed screens and their `@State` across a size-class flip, on iPhone
   Duo fold/unfold and iPad 1/2 ↔ full. If it does not, the fallback is a custom
   container that always renders the stack in the same position and adds the
   sidebar as a sibling. Record which approach was used and why in a header
   comment.
3. **`ReaderSessionStore`** (`App/Reader/ReaderSessionStore.swift`, on `AppServices`):
   caches `TopicModel` per topic id (LRU, ~8 entries) and the scroll anchor per
   topic as a **block id**, not an offset. `TopicScreen` gets its model from the
   store and uses `ScrollPosition(id:)` against block ids (`BlockListView` must
   expose stable ids per block; check it does). Re-anchor after a width change.
4. **Reader without subtree branching.** In `TopicScreen` the article column (and
   so every figure) keeps one structural position. The aside rail is a sibling
   added or removed by a `Layout` or a conditional sibling, never by wrapping
   the column in a different container. Read `\.pxLayout` instead of
   `horizontalSizeClass`, and remove `TopicScreen` from the P11-1 allowlist.
5. **`PlaygroundSessionStore`** (`App/Play/`, on `AppServices`): owns one
   `PlaygroundModel` per `PlaygroundID`. Change `PlaygroundView` to take the
   model as an input (`init(model:)`) instead of creating it. Keep a convenience
   init for the Gallery and onboarding. The simulation keeps running across
   rotation, fold and Split View changes.
6. **Live-resize throttle.** In `SceneTicker`, if the container size changes
   again within 150 ms (read from a `\.pxIsLiveResizing` environment value that
   `PXAdaptiveRoot` sets), drop to `minimumInterval: 1/30`. Resume after
   250 ms without changes. Measure with `PXSceneFrameMeter` before and after
   on iPad Pro 13" while dragging a Stage Manager window.
7. **Sheets survive.** Sign-in, paywall, entry sheets and the figure full-screen
   cover stay presented across a class change. Move their flags above the
   branch if a test shows one is dropped.
8. Remove `RootView` and `BrowseTab` from the P11-1 allowlist. Only system
   containers may still read the size class, and they should not need to.

## Do NOT
- No visual redesign of any screen (P11-3/P11-4).
- No multiple-window work (P11-10): one `WindowState`, created once.
- Do not persist navigation to disk yet (P11-10 adds `@SceneStorage`).
- Do not change the deep-link grammar.

## Acceptance criteria
- The resize drill (plan §7) passes on iPhone Duo (fold/unfold), iPhone 17 Pro
  (rotate) and iPad Pro 13-inch (M5) (1/3 → 1/2 → 2/3 → full, and Stage Manager
  drag): same article, same block at the top (± one block), the figure still
  running, any open sheet still open.
- Ask: start a long answer, fold or resize during the stream. The stream
  continues and the draft and transcript route remain.
- Play: the orbital simulation does not restart on fold, rotation or resize.
- Unit tests for `ReaderSessionStore` (LRU, anchor round-trip) and
  `WindowState` deep-link reduction (move the `handle(_:)` routing logic into a
  testable function).
- No `horizontalSizeClass` left in app code outside the allowlist.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone Duo' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://browse/topic/classical-mechanics/energy-and-work
xcrun simctl openurl booted physicsexplained://play/orbital-mechanics   # check the slug in PlaygroundID
```
Ask the user to run the resize drill on iPhone Duo, iPhone 17 Pro and iPad Pro
13-inch (M5), plus an Ask stream during a fold, and the playground during a rotation.
