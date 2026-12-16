# P11-8 — Saved items beyond topics

Release 1.1, phase C. Prerequisites: P11-7 merged. iOS repo work.
Branch: `feat/p11-8-saved-items`.

## Read first
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §4 row 4 and the
  note under the table (problem and equation items open the web in 1.1).
- Web: `lib/saved/keys.ts` (keys `kind:id`; kinds `dictionary`, `figure`,
  `equation`, `physicist`, `problem`), `lib/saved/`, `app/api/saved/route.ts`
  (GET, POST and DELETE with bearer; body `{ key }`), migration `0020_saved_items.sql`,
  the web Saved page `app/[locale]/(app)/dashboard/saved/`.
- iOS: `PXAPI/TopicFavorites.swift` and `App/Reader/TopicFavoritesModel.swift`
  (the optimistic pattern to copy), `PXAPI/WebAPIClient.swift`,
  `PXDesign/Components/SceneCardFrame.swift` (figure card chrome),
  `App/Reader/EntrySheet.swift` and `EntryScreen.swift` (terms and physicists),
  the dashboard saved preview from P11-7.

## Task
1. **`SavedItemsAPI`** (PXAPI) for `/api/saved`: list, save, remove. A `SavedKey`
   value type in PXModel that mirrors `lib/saved/keys.ts` exactly (parse and
   format, with tests against the web's examples). Stubbed-HTTP tests like
   `ConversationsAPI`'s.
2. **`SavedItemsModel`** (App, on `AppServices`): optimistic toggle with rollback
   and an error message, the same as `TopicFavoritesModel`. Merges topics
   (`topic_favorites`) and `saved_items` into one list for display.
3. **Save affordances:**
   - Figure card: a save action in the card's menu (or a long-press menu);
     key `figure:<scene id>` exactly as the web builds it (check how
     `components/content/figure-*` derive the id).
   - Term and physicist sheets and screens: a save button in the toolbar.
   - Signed out: tapping save asks to sign in (reuse `SignInSheet`).
4. **Saved screen** `physicsexplained://account/saved`: grouped by kind,
   newest first. Topics, terms and physicists open natively; figures open
   their topic scrolled to the figure; problems and equations open the web page in
   Safari (`SFSafariViewController`), labelled "Opens on the web". Swipe or
   context menu to remove. A grid at `regular`+.
5. The dashboard saved preview and the Saved stat count all kinds.

## Do NOT
- Do not change `topic_favorites` behaviour or migrate it into `saved_items`.
- No native problem or equation screens (1.2).
- Do not edit the web repo; if the API is missing something, stop and report.

## Acceptance criteria
- Saving a figure, a term and a physicist in the app shows them on
  physics.it.com/dashboard/saved, and the reverse.
- An offline save rolls back with a visible message.
- Key format tests match `lib/saved/keys.ts`.
- The Saved screen works at every width class and survives the resize drill.

## Verify
```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages && swift test --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro' -skipMacroValidation build
xcrun simctl openurl booted physicsexplained://browse/topic/classical-mechanics/energy-and-work
xcrun simctl openurl booted physicsexplained://account/saved
```
Ask the user to save one of each kind in the app, check the web Saved page,
remove one on the web, and pull to refresh in the app. Devices: iPhone 17 Pro, iPad Pro 13-inch (M5).
