# P11-9 — iPad keyboard, pointer, menus and quick open

Release 1.1, phase D. Prerequisites: P11-3 and P11-4 merged. iOS repo work.
Branch: `feat/p11-9-keyboard-pointer`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §3.1, §3.3.
- `docs/ios/prompts/P8-1-ipad-layouts.md` task 6 (the existing ⌘N, ⌘↩).
- `App/PhysicsExplainedApp.swift` (where `.commands` will go), `App/RootView.swift`
  / `App/Shell/WindowState.swift` (tab switching, paths), `App/Browse/`
  (lists, sidebar, search fields), `App/Reader/ReaderTextSize.swift`,
  `App/Reader/ReaderActions.swift`, `App/Browse/TopicActionsMenu.swift`,
  `PhysicsPackages/Sources/PXModel/TaxonomySearch.swift`
  (`TaxonomySearch.run(tree:query:)`), `App/Browse/BrowseModel.swift`
  (glossary and physicist indexes).
- `PXDesign/Components/SceneCardFrame.swift` and the full view (Expand, Replay
  targets), `PXScenes/Playground/PlaygroundView.swift`.

## Task
1. **Command menus** (`.commands` on the `WindowGroup`): the full set in plan
   §3.3. "New Window ⌥⌘N" and "Close Window ⌘W" are added disabled behind a flag
   until P11-10 turns them on. Commands act on the focused window via
   `@FocusedValue` (publish `WindowState` and the current reader/figure with
   `.focusedSceneValue`).
2. **⌘K quick open:** a palette sheet over the window with a search field
   focused on appear, results from `TaxonomySearch` plus glossary and physicist
   names, ↑/↓ to move and Return to open (through the same routing as deep
   links). On iPhone it is reachable from the Browse toolbar (no shortcut needed).
3. **⌘F:** focuses the current screen's search field (Browse indexes, the
   conversation list). Where a screen has none, the command is disabled.
4. **Arrow keys:** focusable cards in the Browse grids and lists, with
   `.onKeyPress` for ↑↓←→ and Return; reader ⌥⌘← / ⌥⌘→ for previous/next
   topic (the footer already knows them); text size ⌘+ / ⌘−; Save ⌘S (topic favorite).
5. **Figures:** Space plays/pauses and ⌘R replays the focused figure (where the
   scene exposes it; otherwise disabled); ⌘↩ expands. Esc closes the full view.
6. **Pointer:** `.hoverEffect` on cards, sidebar rows and figure affordances;
   a visible focus ring for keyboard focus (P8-1 required one; recheck). Playground
   pointer dragging and scroll-to-zoom keep working.
7. A Gallery section listing every shortcut (`gallery/section/shortcuts`),
   which also serves as the user's check sheet.

## Do NOT
- No multiple-window behaviour (P11-10/11).
- No new search backend; quick open uses the local taxonomy only.
- Do not rebind system shortcuts (⌘H, ⌘Tab, ⌘Space).

## Acceptance criteria
- Holding ⌘ on iPad shows the menus with every command from plan §3.3.
- ⌘K opens the palette from any tab, and Return opens a topic in the reader.
- Arrow keys move through Browse grids; the focus ring is visible.
- No shortcut fires while a text field is being edited where it would conflict (⌘← in a field).

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPad Pro 13-inch (M5)' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://gallery/section/shortcuts
```
Ask the user to use the iPad simulator with the hardware keyboard connected
(I/O ▸ Keyboard ▸ Connect Hardware Keyboard): hold ⌘, try ⌘K, ⌘1–4, arrows in
Browse, ⌥⌘→ in the reader, Space on a figure, and hover with the pointer.
