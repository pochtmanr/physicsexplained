# P11-5 — Fold-aware extras (iOS 27.1) and the iPhone Duo test protocol

Release 1.1, phase B, session 5 of 13. Prerequisites: P11-3 and P11-4 merged.
iOS repo work. Branch: `feat/p11-5-fold-aware`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §0.2 (Duo facts,
  fold APIs), §2.2, §2.3, §8 risks 1 and 5.
- The SDK headers, read directly:
  `$(xcrun --sdk iphoneos --show-sdk-path)/System/Library/Frameworks/UIKit.framework/Headers/UIViewReservedRegion.h`,
  `UIView.h` (search `reservedRegionsOfKind`), `UIHinge.h` (the "Don't use
  hinge updates for layout" note), `UIArrangementViewController.h`. The Swift
  spelling is in `UIKit.swiftmodule/arm64e-apple-ios.swiftinterface` (search
  `ReservedRegion`). Check there for how region changes are observed (trait
  change, `layoutSubviews`, a notification or a registration API). Do not guess.
- `App/Gallery/` layout probe (P11-1), which already reads reserved regions.
- `PXDesign/PXLayoutClass.swift`, the figure full view (`FigureSidePanel`,
  P11-3), `PlaygroundView`, `AskComposer`.

## Task
1. **`PXFoldRegion`** value type and `\.pxFold: PXFoldRegion?` environment in
   PXDesign (no UIKit import there; it is plain geometry: frame, axis).
2. **`PXFoldRegionReader`** in the app target (`App/Shell/FoldRegionReader.swift`):
   a `UIViewRepresentable` installed once under `PXAdaptiveRoot`. On iOS 27.1+
   it reads `reservedRegions(kind: .division)` (active only), converts them to
   the SwiftUI root's coordinate space, and publishes the first active one.
   It re-reads on whatever change signal the header documents, and on every
   layout pass otherwise. On iOS < 27.1 it publishes `nil`. Wrap every use in
   `if #available(iOS 27.1, *)`.
3. **Consumers**, only while a region is active:
   - Figure full view: put the canvas and `FigureSidePanel` on opposite sides
     of the crease (split at the region instead of at 60 %).
   - Play: the glass cluster never straddles the crease; with a horizontal
     crease, canvas above and cluster below.
   - Ask: pad the composer so it never sits on the crease.
   - Reader: **no change** (plan §2.2).
4. **Gallery fold simulator:** a DEBUG toggle in the layout probe that injects
   a fake `PXFoldRegion` (vertical or horizontal, centred, 24 pt), so the
   consumers can be checked on any simulator and on iPad.
5. **Test protocol:** write `docs/ios/13-foldable-test-protocol.md` with the
   simulator steps (how to fold and unfold, from P11-1's AGENTS.md note), the
   resize drill on the Duo, the fake-crease checks, and a **real-device
   checklist**: whether `.division` regions are reported when half-open and
   when flat, transition timing, 120 Hz, thermal behaviour with two running
   figures on the inner display, and cover-screen reach.
6. Unit-test the coordinate conversion and the split computation (pure functions).

## Do NOT
- No `UIHingeInteraction` for layout; no hinge-angle features.
- Do not adopt `UIArrangementViewController` for the shell.
- Do not raise the deployment target (user decision: stay on 26.0).
- No idiom or model checks to detect the Duo. Only the presence of a region.

## Acceptance criteria
- The app builds and runs on iOS 26.x simulators (pick any installed 26 runtime;
  if none is installed, prove it with a build at `IPHONEOS_DEPLOYMENT_TARGET=26.0`,
  the default) and on the iPhone Duo.
- With the fake crease, the full view, Play and the Ask composer avoid it.
- With no region, layouts are exactly P11-3/P11-4.
- The protocol document exists and lists what remains unverifiable on the simulator.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone Duo' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://gallery/section/layout
```
Ask the user to: on the iPhone Duo, toggle the fake crease (vertical, then
horizontal) and check an expanded figure, Play, and the Ask composer; then
unfold and fold with each open. Report whether the simulator ever reported a
real `.division` region.
