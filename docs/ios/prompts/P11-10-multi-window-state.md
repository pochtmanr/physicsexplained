# P11-10 — Multiple windows, part 1: per-window state and restoration

Release 1.1, phase D. Prerequisites: P11-2 (`WindowState`) and P11-6 (Ask busy
state) merged. iOS repo work. Branch: `feat/p11-10-multi-window`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §3.4, §8 risks 2, 4, 7.
- `ios/AGENTS.md` rule 1 (`project.yml` is the only way the project changes).
- `ios/project.yml` (`UIApplicationSceneManifest`).
- `App/PhysicsExplainedApp.swift` (`AppServices` wiring), `App/Shell/WindowState.swift`,
  `App/RootView.swift`.
- `PhysicsPackages/Sources/PXAsk/AskViewModel.swift` (single-live-thread;
  `conversationId`, `draft`, stream task), `AskConversationsModel.swift`
  (`selectedID`), `01-architecture.md` §4 (state conventions).
- `App/Reader/ReaderSessionStore.swift`, `App/Play/PlaygroundSessionStore.swift` (P11-2).

## Task
1. `project.yml`: `UIApplicationSupportsMultipleScenes: true`; run
   `xcodegen generate --spec project.yml`. Do not hand-edit the project.
2. **Shared vs per window.** `AppServices` stays shared: auth, repositories,
   caches, purchases, favorites, saved items, `AskConversationsModel` list data,
   `ReaderSessionStore` (models are cached by topic, so sharing is fine), and
   `PlaygroundSessionStore` (keyed by id **and** window, so two windows do not
   drive the same simulation). Per window: `WindowState` and its own
   **`AskViewModel`**. Move `AskViewModel` off `AppServices`; route
   `askAboutTopic` and Sources handoffs through the window's state. Selection
   (`selectedID`) becomes per window.
3. `PhysicsExplainedApp`: `WindowGroup(for: WindowRoute.self) { $route in … }`,
   where `WindowRoute` is a small Codable/Hashable enum (`home`, `topic(id)`,
   `conversation(id)`, `playground(id)`). Each window builds its
   `WindowState` from the route.
4. **Restoration:** `@SceneStorage("window")` holds a Codable `WindowSnapshot`
   (tab, Browse route ids, topic id + scroll anchor block id, conversation id,
   playground id). Restore through the same taxonomy gate as deep links;
   unknown ids fall back to the tab root. Unit-test snapshot encode, decode and
   resolution with a fixture taxonomy.
5. **Two windows, one stream:** sending in window B while A streams shows the
   busy notice from P11-6 (the server refuses; nothing is charged). When A's
   stream ends, refresh the shared conversation list so B sees the new title.
6. **Deep links** go to the window that received them (`onOpenURL` is per scene).
7. **Scene disconnect:** a window closed mid-stream cancels its own stream
   task cleanly (the server still charges an interrupted stream; that is
   existing behaviour). No crash, no leaked tasks (check with the
   ConversationsAPI and AskClient tests, plus a manual close).
8. Turn on the "New Window" and "Close Window" commands from P11-9.
9. iPhone and iPhone Duo: still one window. Prove nothing changed with the resize drill.

## Do NOT
- No "Open in New Window" affordances or drag-to-open (P11-11).
- Do not change the server or the stream protocol.
- Do not store models or tokens in `@SceneStorage`; ids only.

## Acceptance criteria
- On iPad, ⌥⌘N opens a second window; each window keeps its own tab, path,
  reader position and chat.
- Killing and relaunching the app restores each window where it was.
- Window A streaming plus a send in window B gives the busy notice and keeps B's draft.
- Closing a window mid-stream causes no crash and no runaway task.
- iPhone behaviour is unchanged.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
xcodegen generate --spec project.yml
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPad Pro 13-inch (M5)' -skipMacroValidation build
```
Ask the user to: open two windows side by side, a topic in one and Ask in the
other; stream in one and send in the other; quit (swipe away) and relaunch;
close a window mid-stream. Then run the resize drill on iPhone 17 Pro to confirm no change.
