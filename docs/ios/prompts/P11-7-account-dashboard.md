# P11-7 — Account becomes a dashboard

Release 1.1, phase C. Prerequisites: P11-4 (the `AccountLayout` container) and
P11-B1 (image URLs, content counts) merged. iOS repo work.
Branch: `feat/p11-7-dashboard`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §1.3 (Account row), §4 row 3.
- `/Volumes/RomanSSD/physics/docs/ios/11-web-parity-audit.md` §2.1 (what the web dashboard shows).
- Web sources to mirror: `app/[locale]/(app)/dashboard/page.tsx`,
  `components/dashboard/` (profile card, stat cards, continue reading, saved
  preview, Ask card), `lib/profile/appearance.ts` (avatar and cover ids,
  `user_metadata` keys `profile_avatar` / `profile_cover`), `lib/nav/recent*`
  (how "continue reading" is kept on the web: per device).
- `app/api/train/progress/route.ts` (`{ solved: string[] }`, bearer),
  `app/api/saved/route.ts` (GET list), the conversations API the app already uses.
- iOS: `App/Settings/SettingsView.swift`, `App/Auth/AccountSection.swift`,
  `App/Settings/SignOutSection.swift`, `DeleteAccountSection.swift`,
  `PXAPI/AuthService.swift`, `PXAPI/AccountAPI.swift`, `PXAsk/PXUsageMeter.swift`,
  `PXAPI/WebAPIClient.swift`.
- Prompt P10-3 (the profile parity already done) so nothing it fixed regresses.

## Task
1. **Profile card:** greeting with first name, avatar (provider picture or the
   chosen scientist avatar), cover background (from `COVERS`, loaded remotely
   via Nuke from the URLs P11-B1 recorded), plan label and plan note (renewal
   or usage), provider, member since.
2. **Profile editor:** a sheet to pick avatar and cover. Write `profile_avatar`
   / `profile_cover` into `user_metadata` via supabase-swift `auth.update(user:)`
   (`AuthService` gains `updateAppearance(avatar:cover:)`). The web and app read
   the same keys, so a change on one shows on the other.
3. **Stat tiles:** Saved (count from `/api/saved` + topic favorites), Problems
   solved (`/api/train/progress` → `solved.count`; the tile links to the web
   Train page in 1.1, natively in 1.2), Ask (conversation count). Each loads
   independently with its own placeholder; a failure shows "—", not an error wall.
4. **Continue reading:** a local recents list (last 5 topics with their scroll
   anchor from `ReaderSessionStore`), persisted in the GRDB cache or
   `UserDefaults`. Per device, like the web. Tapping resumes at the anchor.
5. **Saved preview:** the latest four saved items (topics now; other kinds
   arrive in P11-8; build the row view so it takes any kind).
6. **Ask card:** usage meter, the latest four conversations, a "New chat" button
   that switches to Ask.
7. **Layout:** fill `AccountLayout`: one column at `compact`/`medium`; two
   columns at `regular`/`wide` (profile, stats, account rows leading; continue
   reading, saved, Ask trailing). Account rows (plan, manage, restore, legal,
   delete, sign out last) stay as P10-3/P10-5 left them.
8. Signed out: the dashboard shows a sign-in card and continue reading only.

## Do NOT
- No Train screens; no next-up problems (1.2).
- No change to purchase, restore or deletion logic.
- No external payment links (R7). "Managed on the web" stays text only.
- Do not add analytics.

## Acceptance criteria
- Signed in with Google (picture) and with email (initials), the card matches
  the web dashboard's content for the same account.
- Changing the cover in the app shows on physics.it.com/dashboard after reload, and the reverse.
- Each tile handles loading, empty and failure without blocking the others.
- Two columns at `regular`+, one below; the resize drill keeps the scroll position.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPad Pro 13-inch (M5)' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://tab/account
```
Ask the user to check the dashboard signed out, signed in (free and paid if
possible), and after editing the profile, on iPhone 17 Pro, iPhone Duo
unfolded and iPad Pro 13-inch (M5) full and 1/2, in light and dark.
