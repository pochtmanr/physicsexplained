# P11-12 — Release 1.1: QA matrix, version, screenshots, What's New

Release 1.1, phase E, last session. Prerequisites: every P11 session merged to
`main`, and P11-B1 deployed. iOS repo work plus `docs/ios/store/`.
Branch: `release/1.1`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §7, §8, §9.
- `/Volumes/RomanSSD/physics/docs/ios/09-go-live.md` (the 1.0 submission
  checklist; reuse it), `P8-4-store-prep.md`, `P10-4-store-config-and-review.md`.
- `docs/ios/13-foldable-test-protocol.md` (P11-5).
- `ios/project.yml` (`MARKETING_VERSION`, `CURRENT_PROJECT_VERSION`).
- `docs/ios/store/` (existing screenshots and metadata).

## Task
1. **QA matrix.** Write `docs/ios/store/1.1-qa-matrix.md`: rows are screens
   (Browse hub, branch, reader, figure full view, Ask list, transcript, Play,
   dashboard, Saved, paywall, sign-in, onboarding, quick open, two windows) and
   columns are configurations (iPhone 17e, 17 Pro portrait and landscape,
   17 Pro Max landscape, Duo folded and unfolded, iPad mini, iPad Pro 13"
   1/3, 1/2, 2/3, full, Stage Manager), each with light and dark. The user
   fills it in. Prepare every simulator and give the user the deep-link list
   per row.
2. **Regression checks:** the resize drill on every device, the Ask busy check
   on two simulators, purchase and restore with the StoreKit config, account
   deletion on a throwaway account, signed-out paths.
3. **Version:** `MARKETING_VERSION: "1.1.0"`, `CURRENT_PROJECT_VERSION: "3"`
   (or the next build number App Store Connect accepts; ask the user if
   TestFlight already has build 3), then `xcodegen generate --spec project.yml`.
4. **Screenshots:** check App Store Connect's current required sizes (ask the
   user to read them from App Store Connect if you cannot), including whether a
   foldable class exists. The Duo's native pixel sizes are 1398×2034 (cover)
   and 2007×2853 (inner). Prepare a shot list: dashboard, iPad two-pane figure,
   two windows, Ask, playground. The user takes the screenshots
   (`xcrun simctl io booted screenshot <path>` is fine to show them how).
5. **What's New:** start from plan §9's draft, check every claim against what
   shipped, and keep it under 4000 characters (the App Store limit; aim for ~500).
6. **Review notes:** multi-window is iPad-only; no external payment links
   (R7); demo account as in `09-go-live.md`; mention the foldable support.
7. **Device checks:** copy the real-device checklist from the foldable
   protocol into the release notes as known-unverified items, unless a device was available.
8. Archive: `xcodebuild -scheme PhysicsExplained -configuration Release archive …`
   only if the user asks; uploading and submitting are the user's actions.

## Do NOT
- Do not upload, submit, or change App Store Connect without the user asking.
- No feature work. Bugs found go to a fix branch the user approves.
- Do not commit `App/PhysicsConfig.plist`.

## Acceptance criteria
- The QA matrix exists and the user has signed off every row (or listed accepted issues).
- `project.yml` is at 1.1.0 with the agreed build number; the project regenerates cleanly.
- What's New and review notes are in `docs/ios/store/`.
- A Release build succeeds.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
xcodegen generate --spec project.yml
swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -configuration Release -destination 'generic/platform=iOS' -skipMacroValidation build
```
Report: the matrix status, the build number, the screenshot sizes required,
and any accepted known issues.
