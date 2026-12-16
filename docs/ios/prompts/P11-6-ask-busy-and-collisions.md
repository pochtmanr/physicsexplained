# P11-6 — Ask busy state and the new collision rules

Release 1.1, phase C. Prerequisites: P11-B1 merged (deployed for the live
check). iOS repo work. Branch: `feat/p11-6-busy-collisions`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §0.2 (Ask busy
  state), §4 rows 1–2, §8 risk 2.
- `docs/ios/02-api-contracts.md` (the busy 429 with `code: "STREAM_IN_PROGRESS"`, from P11-B1).
- `PhysicsPackages/Sources/PXModel/AskAPIError.swift`, `PXAsk/AskWall.swift`,
  `AskWallView.swift`, `AskViewModel.swift` (error → UI state mapping),
  `01-architecture.md` §5 (UI states).
- Web: `lib/physics/collisions.ts` (new rules), `lib/physics/n-body.ts`.
- iOS: `PhysicsPackages/Sources/PXMath/ClassicalMechanics/NBody.swift`,
  `Tests/PXMathTests/Fixtures/legacy-collisions.ts`, `gen-nbody-goldens.ts`,
  `nbody-goldens.json`; AGENTS.md rule 5 (ports stay faithful).

## Task
### A. Ask busy state
1. `AskAPIError`: add `.streamInProgress` decoded from `code ==
   "STREAM_IN_PROGRESS"`. As a fallback for servers not yet deployed, a 429 with
   no `retry-after` whose reason starts with "An answer is already in progress"
   also maps to it. Decode tests for both, plus the plain rate limit staying `.rateLimited`.
2. A new UI state `busyElsewhere` in the view model's mapping. Show it as an
   inline notice above the composer, not the "Slow down" wall: "An answer is
   already in progress on another device or window. It will finish there; try
   again when it's done." Offer **Try again**. **Keep the draft.** Nothing is
   charged, because the server refused before streaming.
3. A `chatStates` Gallery fixture for the new state.

### B. Collision rules
4. Port `lib/physics/collisions.ts` to Swift (`PXMath/ClassicalMechanics/Collisions.swift`
   or inside `NBody.swift`, matching the web's file split) with merge and
   bounce exactly as the web does.
5. Point the golden generator at the live `collisions.ts` again, regenerate
   `nbody-goldens.json`, and keep the frozen legacy goldens as a separate,
   clearly named fixture if any test still needs them. Otherwise delete
   `legacy-collisions.ts` and say so.
6. The playground uses the new rules. Check presets that relied on old
   merging (`NBodyPresets.swift`) still behave sensibly.

## Do NOT
- No change to how quota or rate-limit walls look.
- Do not alter the scene registry or other PXMath goldens.
- Do not edit the web repo.

## Acceptance criteria
- Decode tests pass for the busy 429 (with and without `code`).
- Sending from a second device or simulator while one streams shows the busy
  notice, the draft is kept, and Try again works after the first finishes.
- Regenerated goldens match the web's `collisions.ts`; `swift test` green.
- The orbital playground merges and bounces like physics.it.com/play for the same preset.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://gallery/section/chatStates
xcrun simctl openurl booted physicsexplained://play/orbital-mechanics
```
Ask the user to: (1) check the busy notice in the Gallery; (2) with the same
account on two simulators (iPhone 17 Pro and iPad), start a long answer on one
and send on the other; (3) compare a collision preset against the website side by side.
