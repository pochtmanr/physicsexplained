# P11-11 — Multiple windows, part 2: open in new window, drag to open

Release 1.1, phase D. Prerequisites: P11-10 and P11-9 merged. iOS repo work.
Branch: `feat/p11-11-open-window`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §3.4 ("Opening windows").
- `App/PhysicsExplainedApp.swift` (`WindowRoute`, `WindowGroup(for:)`),
  `App/Shell/WindowState.swift`, `App/Browse/TopicActionsMenu.swift`,
  `PXAsk/ConversationListView.swift` (row context menu), the figure card menu
  (`SceneCardFrame` / P11-8 save action), `App/Play/PlaygroundListView.swift`,
  `App/Browse/BrowseSidebar.swift`, the Browse cards.

## Task
1. **"Open in New Window"** via `@Environment(\.openWindow)` with a `WindowRoute`:
   - the topic actions menu and the topic card context menu → `.topic(id)`;
   - the conversation row context menu → `.conversation(id)`;
   - the figure card menu → `.topic(id)` scrolled to that figure (extend
     `WindowRoute.topic` with an optional figure/block anchor);
   - the playground index → `.playground(id)`.
   Show these only when the system supports multiple windows
   (`@Environment(\.supportsMultipleWindows)`), so iPhone never sees them.
2. **Drag to open:** make topic cards, sidebar rows and conversation rows
   `.draggable` with a `Transferable` `WindowRoute` (Codable representation +
   a registered `UTType` in `project.yml` under `UTExportedTypeDeclarations`,
   then regenerate). Dropping at the screen edge opens a window
   (`WindowGroup(for:)` handles the activation). Also accept drops of the
   route on the Browse detail and Ask detail (open in place).
3. **Window titles:** `.navigationTitle` per window reflects the topic or chat,
   so the App Switcher and Stage Manager show meaningful names.
4. A conversation opened in a new window while it is streaming in another
   shows the transcript read-only until the stream finishes (no double
   stream), then becomes normal. The server would refuse a second stream
   anyway; this avoids the error.

## Do NOT
- No new deep-link grammar beyond what `WindowRoute` needs internally.
- No iPhone UI changes.
- Do not change server behaviour.

## Acceptance criteria
- Each "Open in New Window" entry opens the right content in a new window on iPad.
- Dragging a topic card to the screen edge opens it in a new window.
- Window titles are correct in Stage Manager and the App Switcher.
- None of these affordances appear on iPhone or iPhone Duo.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
xcodegen generate --spec project.yml
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPad Pro 13-inch (M5)' -skipMacroValidation build
```
Ask the user to try each "Open in New Window" entry, drag a topic card and a
chat row to the right edge, and check titles with Stage Manager on; then
confirm on iPhone 17 Pro that no new menu items appear.
