# P11-4 — Ask, Play, Account shell, Paywall, Onboarding, Sign-in in every width class

Release 1.1, phase B, session 4 of 13. Prerequisites: P11-2 merged. Can run in
parallel with P11-3. iOS repo work. Branch: `feat/p11-4-ask-play-flows`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §1.3 (rows Ask,
  Play, Account, Paywall, Onboarding, Sign-in), §1.2.
- `/Volumes/RomanSSD/physics/docs/ios/03-design-system.md` §4 (glass), §5.
- `PhysicsPackages/Sources/PXAsk/AskConversationView.swift`, `AskComposer.swift`,
  `AskSourcesView.swift`, `AskMessageView.swift` (reads a size class today; check),
  `PXUsageMeter.swift`, `ConversationListView.swift`.
- `App/RootView.swift` (`askSurface` after P11-2), `App/Play/`,
  `PXScenes/Playground/PlaygroundView.swift`.
- `App/Settings/SettingsView.swift`, `App/Auth/AccountSection.swift` (layout only;
  the dashboard content is P11-7).
- `App/Paywall/PaywallView.swift`, `App/Onboarding/OnboardingView.swift`,
  `App/Auth/SignInSheet.swift`, `SignInContent.swift`, `SignInBackdrop.swift`.

## Task
1. **Ask:** transcript column capped at 720 (`medium`) or 760 (`wide`) and
   centred; sources two-up from `regular` (replace any size-class read with
   `\.pxLayout`); composer width capped and always visible when `isShort`;
   progress tree collapsed by default when `isShort`. The conversation list
   keeps its split-view placement from P11-2.
2. **Play:** full-bleed canvas at every class. The glass cluster sits at the
   bottom at `compact`, bottom-trailing from `medium`, and in a trailing column
   when `isShort`. At `regular`+ add the trailing orbital info panel slot (an
   empty-state stub is fine; content parity with the web's side panel is later),
   behind a feature flag in `PXFoundation` so it can ship dark. Verify trackpad
   and pointer gestures again.
3. **Account shell:** put the current Settings list into a container that can
   become two columns at `regular`+ (`AccountLayout` with leading and trailing
   slots), so P11-7 only fills it. Max content width 1100 at `wide`.
4. **Paywall:** a form sheet from `medium` up (`.presentationSizing(.form)`),
   content max 560; plans side by side at `regular`+ and when `isShort`; full
   sheet with plans stacked at `compact`. Legal links unchanged (R7).
5. **Onboarding:** text max 560 from `medium`; illustration and text side by
   side at `regular`+ and when `isShort`. The pendulum and orbit illustrations
   scale with the space instead of fixed frames.
6. **Sign-in:** a form sheet max 480 from `medium`; scrolls when `isShort`, and
   the provider buttons are never clipped.
7. Remove the remaining size-class reads in these files and shrink the P11-1
   allowlist to `PXLayoutClass.swift` only.

## Do NOT
- No dashboard content (P11-7), no busy state (P11-6).
- No changes to purchase logic, auth flows or analytics.
- No idiom checks.

## Acceptance criteria
- Each §1.3 cell for these screens matches on the device mapping devices.
- The paywall and sign-in present correctly over every class and survive a
  fold or resize while open.
- Onboarding is usable on iPhone 17 Pro Max landscape and iPhone Duo folded landscape.
- The architecture guard allowlist contains only `PXLayoutClass.swift`.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone Duo' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://tab/ask
xcrun simctl openurl booted physicsexplained://tab/play
xcrun simctl openurl booted physicsexplained://tab/account
xcrun simctl openurl booted physicsexplained://gallery/section/chatStates
```
Ask the user to check Ask (list and a transcript with sources), Play, Account,
the paywall (from Account ▸ Upgrade), sign-in (signed out, Ask tab) and
onboarding (reset it from the Gallery, or delete and reinstall). Devices:
iPhone 17e, iPhone 17 Pro Max landscape, iPhone Duo folded and unfolded, iPad
mini, iPad Pro 13-inch (M5) at 1/3 and full.
