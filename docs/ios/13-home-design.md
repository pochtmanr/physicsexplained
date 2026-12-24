# 13 — Home: design and build plan (2026-12-16)

## Context

The iOS app has four tabs (Browse, Ask, Play, Profile) and the split between them is confusing: Browse's root is three static cards, Play is a whole tab for one playground, and Continue reading, saved previews and the Ask promo were removed from Profile on 2026-12-16 with nowhere else to go. The website meanwhile has a rich home (live branch figures, Ask / Play / Train cards, popular topics, physicists, dictionary) and a signed-in dashboard.

This plan replaces the Browse root with a **Home** screen designed for iPhone and iPad from scratch, using the website only as the inventory of what exists. It is step 1 of the tab clean-up.

Decisions made by the user (2026-12-16):

| Question | Decision |
|---|---|
| Tabs | **Home, Ask, Profile.** Play leaves the tab bar. Home keeps the BrandMark icon. *Changed 2026-12-17 (`15-shell-design.md`): Home and Ask, with Search detached; Profile is a sheet from the avatar in Home's top corner; Home's own search field moved to the Search tab.* |
| Top of Home | **Living branch cards**: each branch runs its own live figure. |
| Train and Equations | **Slots designed now, shown later** (when their native screens exist, release 1.2). |
| Continue reading | **A card inside Home.** No WidgetKit extension in this round. |
| Saved | Stays in Profile **and** gets a shelf on Home. |

Anti-goal: a web dashboard transplanted into the app (stat tiles, link lists). That was built and removed once already.

Approaches considered for the hero: (a) living branch cards, chosen; (b) one pannable knowledge map of all topics, rejected as hard to read on a small iPhone; (c) a dense bento "instrument panel", rejected as too close to the removed dashboard.

## What goes on Home, and what does not

| Web has | Home treatment |
|---|---|
| Branches with dot-sculpture figures | Hero deck (section 1) |
| Continue reading (per device) | Resume card (2) |
| Dictionary, Physicists | Term of the day flip card, physicist rail (3) |
| Playgrounds | Live preview card (4) |
| Ask promo, recent chats | Ask card (5) |
| Saved preview | Saved shelf (6) |
| Popular topics | "Start here" for new readers, "Popular" lower down for returning ones (7) |
| Train, Equations | Slots, hidden until native (8) |
| Search dialog | Home search covers topics, terms, physicists, playgrounds |
| Account, plan, usage, legal, about | Stay in Profile only |
| FAQ, philosophy, support, iOS band, Teach/MCP | Not in the app |

## Redesign of 2026-12-17: compact, web palette, widgets first

The first build (living branch deck, flip card, featured physicist, live playground stage, Ask card with drifting equations) was too tall and too busy. The user's decisions:

| Question | Decision |
|---|---|
| Branches | **Icon-only rows**: the website's drawn branch icon, the name, one **Start / Continue** button at the trailing end. No live figure, no `0/35` counter, no ring. |
| Top of Home | Two **1:1 widgets**: Continue reading and Term of the day. |
| Below | Ask, Playground, Physicists, Saved, Popular topics, all compact. |
| Palette | The website's layered surfaces (`--color-surface-1/2/3`), on Home only for now. One accent as on the web: cyan for live branches, magenta for coming soon. |
| Wording | Sentence case, no uppercase eyebrows with glyphs, no greeting line. |

The sections above this heading that describe the deck, the flip card and the equation drift are history. `KnowledgeSection` (flip card, featured physicist) and the full-width `ResumeCard` still exist because the Search tab's landing uses them.

## The screen

### iPhone, folded Duo, iPad 1/3 split (compact, < 560 pt)

```
 Home                                  (avatar)
┌──────────────┐ ┌──────────────┐
│ Continue      │ │ Term of the  │
│ reading       │ │ day          │
│ Energy and    │ │ Isochronism  │
│ work          │ │ Concept      │
│ ▓▓▓▓░░ 6 min  │ │ A period …   │
└──────────────┘ └──────────────┘
 Branches                       See all ›
┌────────────────────────────────────────┐
│ [icon] Classical Mechanics   (Continue)│
│ [icon] Electromagnetism        (Start) │
│ [icon] Relativity              (Start) │
│ [icon] Thermodynamics          (Start) │
│ [icon] Quantum Mechanics         SOON  │
│ [icon] Modern Physics            SOON  │
└────────────────────────────────────────┘
 ( ✦ Ask a physics question            ↑ )
 Playgrounds                    See all ›
 [well] Orbital Mechanics         (Open)
 Physicists                     See all ›
 (o) (o) (o) (o) (o) →
 Saved   [tile][tile][tile] →
 Popular topics  01 … 12
```

Rows carry the branch name only: the one-line description does not fit beside the button on a phone without being cut. Tiles (wider classes) have it in full.

A **Soon** row or tile opens the branch's page (since 2026-12-18): the magenta dot figure, a "Coming soon" badge, a short note and the Introduction. A branch page (`App/Browse/BranchView.swift`, `BranchHero.swift`) opens with the branch's live dot figure as the page's header (`BranchFigureBand`: a band from edge to edge that runs up under the navigation bar to the top of the screen, no card and no fill: the page colour with the website's grid wash behind the drawing, fading out before the edges; the Introduction sheet heads with the same band; hold to speed it up, hold and drag to turn it), then the name, the counts and an **Introduction** button; the button opens a sheet with the figure and the three-paragraph introduction (`BranchIntroSheet.swift`). The texts are bundled in `App/Browse/BranchIntro.swift`, copied by hand from `messages/en/home.json` (`branches.items.<slug>.intro`); keep the two in step.

### Wider windows

One `Layout` (`App/Home/HomeLayout.swift`) places the same section views by `\.pxLayout` width class.

| Width class | Arrangement |
|---|---|
| medium (unfolded Duo portrait, iPad mini, 1/2 split, iPad with the sidebar open) | Row 1: the two squares (each at most 200 pt) with Ask and Playground stacked beside them. Then branches as a 2-column grid of tiles, Physicists, Saved, Popular. |
| regular (iPad portrait, unfolded Duo landscape) | Leading 3/5: branch tiles, 2 columns. Trailing 2/5: the squares, Ask, Playground. Below: Physicists and Saved side by side, Popular. |
| wide (iPad landscape) | Leading: branch tiles in 3 columns, Physicists. Fixed 360 pt trailing rail: squares, Ask, Playground, Saved. Below: Popular. |

At accessibility type sizes the two widgets stack and take the height they need.

## Sections in detail

1. **Continue reading** (`ResumeWidget`). Label, topic, branch, progress bar, "6 min left". Tap resumes at the saved place. Context menu removes the topic from history. With no history the widget reads "Start here" and offers the first popular topic.
2. **Term of the day** (`TermWidget`). Label, term, category, definition cut to the room left. The whole widget opens the entry. `DailyPick` chooses the term.
3. **Branches** (`BranchList`). Rows in one `surface1` container, or tiles on `surface3`. The row opens the branch; the button opens the next topic (`BranchNext`): "Continue" (solid accent) once the reader has started the branch, "Start" (soft accent) before, a mint checkmark when everything is read. VoiceOver names the topic the button leads to. Coming-soon branches are dimmed, magenta, not tappable. A **live branch with nothing readable yet** (every topic announced as coming soon, as Quantum Mechanics was at launch) carries the magenta "Soon" badge where the button would be and the line "48 topics coming soon"; it still opens its page.
4. **Ask** (`AskCard`). One field, "Ask a physics question", opens a new chat with the keyboard up. Signed in with a chat: one line under it to continue the latest.
5. **Playground** (`PlayCard`). One row card: the real simulation in a 72 pt well, title, blurb, "Open".
6. **Physicists** (`PhysicistStrip`). A row of portraits that starts on a different person each day.
7. **Saved** (`SavedShelf`) and **Popular topics** (`PopularList`). Unchanged in content.
8. **Slots.** `train` and `equations` exist as section cases that `HomeFeed` never emits until a capability flag is on.

Order and presence are decided by `PXModel/HomeFeed.swift` (tested): resume, term, branches, ask, play, physicists, equations, train, saved, popular.

Furniture shared by the sections lives at the bottom of `HomeLayout.swift`: `HomeHeader`, `HomeMore`, `HomeCard`, `HomeActionLabel`, `HomeEyebrow`. Tokens: `docs/ios/03-design-system.md` (layered surfaces).

## Build plan (first build, 2026-12-16; kept for history)


All paths under `/Volumes/RomanSSD/physics/ios` unless noted. The iOS tree has uncommitted work from other sessions on `feat/you-dashboard`: build on it, revert nothing, commit only when asked.

**H0. Write the spec down.** Save this design as `docs/ios/13-home-design.md` (web repo); add it to `docs/ios/README.md`; note the new tab set in `docs/ios/03-design-system.md` §6 and `12-release-plan-1.1.md` §0.4.

**H1. Shell.**
- `PXModel/ShellRouting.swift`: `ShellTab` becomes `home, ask, profile`; `pathComponent` accepts `home` and `browse` for Home and maps `play` to Home; update `PXModelTests`.
- `App/RootView.swift`: three `Tab`s; remove the Play tab; `tab/play` and `play/<slug>` select Home and open the index or the playground.
- `App/Browse/BrowseRoute.swift`: add `.playgrounds` and `.saved`; `BrowseDeepLink` gains them.
- `App/Browse/BrowseTab.swift`: root becomes `HomeView`; owns the playground `fullScreenCover` moved out of `App/Play/PlayTab.swift` (keep its close button and the cover-not-push reasoning); `PlaygroundListView` becomes the `.playgrounds` destination.
- `App/Browse/BrowseSidebar.swift`: rows for Home, Playgrounds, Saved.
- `App/Home/HomeView.swift`: first version with the existing static cards, so the app builds and runs after this step.
- Update deep links in `ios/AGENTS.md`.

**H2. Reading progress.**
- Restore `ReadingHistory` from git (`git show HEAD:App/You/ReadingHistory.swift`) as `App/Home/ReadingProgressStore.swift`, extended to keep per topic: last opened, furthest fraction, scroll anchor, read flag (≥ 90 %). Pure merge and "is read" rules go in `PXModel/ReadingProgress.swift` with tests. Cleared by `AppServices.purgeLocalData`.
- `App/Browse/TopicScreen.swift`: record on open and on scroll (`onScrollGeometryChange`, throttled); restore the anchor when opened from Resume. If `BlockListView` cannot anchor by block id cheaply, fall back to the fraction.
- Resume card and Start here; `App/Home/PopularTopics.swift`.

**H3. Living branch deck.**
- `PXMath/BranchFigures/BranchFigure.swift` (points, pose, dot), fixtures and generator alongside the Magnetar ones in `Tests/PXMathTests/Fixtures`.
- `PXScenes/BranchFigures/BranchFigureView.swift` (Canvas, shared clock, drag rotation, rate boost), modelled on `App/Onboarding/OnboardingMagnetar.swift`.
- `PXDesign`: `\.pxTilt` environment value (plain struct) and `PXSegmentedRing`. The CoreMotion reader lives in the app target (`App/Home/TiltSource.swift`); device motion needs no permission string.
- `App/Home/BranchDeck.swift`, `BranchLivingCard.swift`; zoom transition into `BranchView`.

**H4. Play and Ask cards.**
- `PXScenes/Playground/PlaygroundPreview.swift` reusing `PlaygroundRenderer` and `NBodyPresets`; `PlaygroundView` accepts an initial preset.
- `App/Home/PlayCard.swift`, `AskCard.swift`, `EquationDrift.swift` (uses `PXBlocks` `FormulaView`); chips reuse `AskSeed`; opening uses `WindowState.showChat()`.

**H5. Knowledge, Saved, Popular, search.**
- `PXModel/DailyPick.swift` (deterministic index by date and salt, tested).
- `App/Home/TermFlipCard.swift`, `PhysicistRail.swift`, `SavedShelf.swift` (reuses `App/You/SavedCard.swift`, `YouModel`).
- Search: extend `PXModel/TaxonomySearch` results with glossary, physicist and playground matches from the lists `BrowseModel` already loads; sectioned results in `HomeView`.

**H6. Layout, motion, slots, gallery.**
- `PXModel/HomeFeed.swift`: pure function from inputs (signed in, has history, counts, capability flags) to an ordered `[HomeSection]`, tested, including the hidden `train` and `equations` cases.
- `App/Home/HomeLayout.swift`: one `Layout` for the four width classes and short height; no branching around section views (release plan §1.2 rule 4; `AdaptiveLayoutRulesTests` must stay green).
- Entrance stagger, ring animation, pause rules, VoiceOver and Dynamic Type pass.
- DEBUG Gallery section `home` with fixture states (new reader, returning reader, signed out, offline, largest type): `physicsexplained://gallery/section/home`.

## Verification

After every step:

```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages
swift test  --package-path PhysicsPackages
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro' -skipMacroValidation build
```

New tests: `ShellTab` path spellings, `ReadingProgress` rules, `DailyPick`, `HomeFeed` ordering, branch-figure goldens against the TypeScript output, extended `TaxonomySearch`. If `simctl` hangs, stop and ask for a CoreSimulator restart.

The user checks visually. Screens to open after each step:

- `physicsexplained://tab/home`, `…://tab/play` (must land on the playground index inside Home), `…://play/orbital-mechanics`
- `…://browse/topic/classical-mechanics/energy-and-work`, scroll halfway, go back: the Resume card and the mechanics ring must reflect it; tap Resume: same place.
- `…://gallery/section/home` for the fixture states.
- iPhone 17 Pro portrait and landscape, iPhone Duo folded and unfolded, iPad mini, iPad Pro 13" at 1/3, 1/2, 2/3 and full: the resize drill from release plan §7, starting on Home with a figure being dragged.
- Reduce Motion on, Low Power Mode on, largest Dynamic Type, VoiceOver over the deck.

## Changed 2026-12-17: Home follows the web dashboard

Supersedes the section order and the branch rows above.

- **Order:** Continue reading and Term of the day (the two square widgets, each with an accent glyph in its eyebrow), Saved, Library and Dictionary (two cards, `LibraryCards`), Playground (one card with a photograph behind its name, `PlayCard`), Physicists, Recent chats at the foot. `HomeFeed.sections` is the source of truth; `HomeLayout.rows(for:)` arranges it per width class.
- **Gone from Home:** the branch rows, the Ask card (Ask is a tab) and the Popular list. `BranchList`, `AskCard` and `PopularList` are used by the Gallery only.
- **Recent chats** (`RecentChats`): the three latest conversations and New chat, signed in with at least one chat.
- **Top corner:** the reader (`ProfileToolbarItem`, trailing). With a picture, the picture fills the button with no glass behind it; without, the stock glass button with a person. On a phone it opens the navigation panel; beside the iPad sidebar it opens Profile. Avatars carry no ring anywhere. See `15-shell-design.md`.
- **Cards:** the standard iOS card (`PXColors.card`, no hairline, no shadow). `surface1/2/3` are aliases of the card colours and `surfaceBorder` is clear. Accent is for buttons and icons, not card titles or borders.

## Changed 2026-12-17 (later): play card, Physics.Ask, library screens

- **Playground card** (`PlayCard`): features the Spacecraft playground, same photograph, with a frosted chip at the top ("8 spacecraft" and a drawn satellite; the count comes from `SpacecraftID`). The card itself is `App/Play/PlaygroundPictureCard.swift`, shared with the playground index. Since 2026-12-24 the index cards have no chips: "Beta" and "8 spacecraft" are gone.
- **Chats section** (`RecentChats`): titled "Physics.Ask", with New chat as a filled accent chip (white text, `HomeActionLabel(.filled, symbol: "plus")`). The card opens with a "Recent chats" label over the three rows.
- **Library screens** wear Home's language: `HomeCard`, sentence-case `HomeHeader`s, `.cardTitle` / `.cardDetail` / `.cardLabel`, no grid wash, mono eyebrows or outlined badges. Each page starts with a large `LibraryTitle` that scrolls away (`App/Browse/LibraryFurniture.swift`); the bar is empty.
  - **The Library** (`BranchListView`): one `BranchFigureCard` per branch (2026-12-19; one column on a phone, two from medium, three wide), the web's `branch-card.tsx`: icon, name, three lines of subtitle, "12 of 35 read" and the Start / Continue chip on the leading side, the branch's live dot figure in a 140 pt well on the trailing side with a white arrow disc in its corner. A figure runs only while its card is on screen (`onScrollVisibilityChange`). Then "More to explore": Dictionary, Physicists, Playgrounds.
  - **A branch** (`BranchView`): icon, name, subtitle, "5 modules · 35 topics · 8 read"; each module is a card of topic rows with a checkmark when read and a thin bar when under way. **Announced map (2026-12-19):** the card lists the module's whole map in order (`TaxonomyTree.Module.entries`). A coming-soon topic is a muted row (figure eyebrow, title, subtitle in `fg2`/`fg3`, a magenta "Coming soon" badge, no chevron): not a link, read by VoiceOver as static text ending "coming soon". A module whose topics are all coming soon still appears; a module with no topic rows at all shows "Topics in preparation". The counts read "12 modules · 5 topics · 43 coming soon". Every reading surface (pager, next/previous, search, Start, sidebar) uses `Module.topics`, which holds readable (`live`) topics only, so nothing can open a topic without content.
  - **Physicists** (`PhysicistGrid`): portrait cards, 2 / 3 / 4 / 5 columns by width class. **Dictionary** (`TermList`): cards of rows grouped by first letter. Era and category chips and the search field are unchanged (`EntryIndexView`).
  - **Playgrounds** (`PlaygroundListView`): picture cards, two columns from medium up.

## Changed 2026-12-19: the branches card, a steady top row

- **Order:** the branches card, Continue reading and Term of the day (the two squares), Saved, Dictionary and Physicists (two cards), Playground, Physicists, Recent chats. `HomeFeed.sections` is still the source of truth.
- **Branches card** (`App/Home/BranchesCard.swift`, section `.branches`): full width at every width class, first on the page, about 120 pt tall. The one card on the accent fill (`PXColors.accentFill`) with white type (`onAccent`, all at full strength: anything dimmer fails 4.5:1 on the dark theme's fill). An `atom` icon and "Branches", one line, the live counts ("4 branches · 120 topics"; "Every branch and topic" until the taxonomy loads, same height) and an arrow in the accent on a white 30 pt disc. Behind the trailing side, drawn once in a `Canvas` with no timeline: italic serif formulas and line figures (an orbit, a wave, a pendulum, field lines) in white at 11–18 %, masked away from the text and left out at accessibility type sizes. The whole card opens the Library, which zooms out of it.
- **The Library card is gone** from the pair: the pair is Dictionary and Physicists (`LibraryCards`).
- **The squares arrive together.** `HomeFeedInput.widgetsReady` holds both until the taxonomy and the dictionary have each left `.loading` (loaded, empty or failed). Before this, Continue reading appeared alone at the pair's width and was squeezed when the term turned up. Nothing is drawn in the gap. With no dictionary at all, Continue reading stands alone at the pair's width, once.
- **Loading:** Home's four loads start together; `BrowseModel.consume` publishes a cached value as soon as it arrives, without waiting for the refresh behind it; pull to refresh retries an index that never arrived.
- **Layout:** in `wide`, the 360 pt rail keeps its width and its trailing place while the leading column is still empty. At the narrow end of `medium` (content under 700 pt) the squares and the card pair each take their own row. The squares stack from `xxLarge` type.
- **Small fixes from the QA pass:** secondary labels on cards use `fg2`; layout animations stop under Reduce Motion; the widgets and cards are one VoiceOver button each; a saved tile with nowhere to go is dimmed and says so; the stale banner lines up with the page and no longer says "Offline" for every failed refresh.
- **Not done:** VoiceOver's order across columns on an iPad (to check on a device first); room held for Saved and Chats before sign-in resolves.

The pager at the foot of an article changed the same day: `03-design-system.md` §6.

## Changed 2026-12-20: Train on Home, square rows

The owner's decisions: Train leaves the tab bar (not a priority tab) and becomes a card on Home with gold accents and a drawn pattern; Branches stays full width; Continue reading and Term of the day are squares exactly the size of the Dictionary and Physicists cards, which grew to squares; Train and the playground sit under them as a square and a wide card.

```
[          Branches (cyan, full)          ]
[Continue 1:1]      [Term 1:1]
[Dictionary 1:1]    [Physicists 1:1]
[Train 1:1 blue] [  Spacecraft (wide)    ]
 Saved · Physicists strip · Chats
```

- **Order** (`HomeFeed.sections`): branches, resume, term, library, train, play, saved, physicists, equations (slot), chats. `trainAvailable` is on from `HomeView`. Saved moved below the Train row so the two rows of squares stay together.
- **Squares:** each `min(200, (column − 8) / 2)` on a side (about 176 pt on a 393 pt phone). `LibraryCards` matches with `aspectRatio(1)` and the same gap and cap; from `xxLarge` type the cards take the height their text needs, as the widgets stack.
- **Train pair** (`HomeLayout.Line.pair`): the square is `min(200, (column − 8) × 0.38)`, about 134 pt on a phone; the wide card takes the rest. A card alone in its pair takes the pair's width at the same height. From `medium` the square rows sit side by side; in `wide` the pair is in the 360 pt rail.
- **Train card** (`App/Home/TrainCard.swift`, section `.train`): a single indigo fill, `PXColors.trainFill` (`#3D4BC0`, the palette's second accent, about 7:1 under white), the same in both themes, with white type (`onTrain`). (Until 2026-12-20 it was a gold fill.) `pencil.and.ruler` and "Train", the line "12 of 55 solved" ("55 exercises" with nothing solved, "Exercises" until the list loads), a progress ring on a faint track (`trainLine`), and the white arrow disc with a blue arrow. The counts are Train's starter set only (`PXModel/TrainSelection.swift`: the first five classical-mechanics topics, circular motion, all of quantum). Behind it, drawn once in a `Canvas`: squared paper, a ground line with ticks, a thrown ball's dashed parabola with the ball at its top and the launch angle, masked away from the title and left out at accessibility sizes. Counts come from `PracticeStore` and `TrainProgressStore`, loaded with Home; only ids still in the catalogue count. The card pushes `.train`, which zooms out of it.
- **Playground** (`PlayCard(tile: true)`, `PlaygroundPictureCard(fills: true)`): no header or blurb, the pair's height. One chip on top, "▶ Play" on `PXColors.roseFill` (the magenta accent deepened for white type, 5.7:1); the satellite glyph sits beside the name at the foot. The index's "8 spacecraft" chip is left off here: over the name "Spacecraft" it said the same word twice and not where the card leads. The playground index keeps its chips and lives in the menu and the sidebar.
- **Navigation:** Train is a row in the navigation menu and the iPad sidebar, after Playgrounds.
- **One height (later the same day):** the branches card and Physics.Ask are bands (`HomeLayout.Line.band`): full width at the squares' height. Every square, band and pair uses `HomeLayout.squareSide(content:)`, half the widgets' column, at most 200 pt (about 176 pt on a phone). Train is that square too; the playground takes the rest of its row. From `medium` the page is two even columns throughout, so every square is one size.
- **Physics.Ask** (`RecentChats`): one card. The sparkles, "Physics.Ask" and the New chat chip at the top, up to six recent chats under them; those that do not fit run on under a fade at the foot. From `xxLarge` type it takes its natural height and nothing fades.
- **Playground card:** the Play chip carries the web's game controller (`gamecontroller.fill`), and a white disc with a rose arrow sits at the trailing end of the name, as on the branches and Train cards.
- **Term of the day:** the definition sits on a soft panel (the text colour at 5 %, rounded), apart from the name and category.


## Changed 2026-12-20: Ask square, no chats band

- **Recent chats removed.** The Physics.Ask band at the foot (`RecentChats`) is gone, with `HomeSection.chats` and `HomeFeedInput.chatCount`. Conversations live in Ask's history panel.
- **Ask square replaces the Physicists square.** The row under the widgets is now Dictionary + `AskSquare` (`App/Home/AskCard.swift`), same size. Icon tile, title and a line, as on the Dictionary; no input field. Behind it, drawn like the Train card's squared paper (faint, clear under the title, full toward the trailing foot), a fully connected neural network of five layers (3-5-5-4-2). A forward pass glows through it layer by layer: about half the hidden neurons light softly, different ones each pass, and the weights between lit neurons brighten with them. The whole card opens a new chat with the keyboard up. Reduce Motion, a background scene or the card scrolled off screen stops it; with Reduce Motion the flow is at rest.
- **Physicists** are only the portrait row (`PhysicistStrip`). Names are one fixed size (`cardLabel`, one line, cut with an ellipsis, no shrink-to-fit).
- **Order** (`HomeFeed.sections`): branches, resume, term, library (Dictionary + Ask), train, play, saved, physicists, equations (slot).
- **Train and Playground titles** follow the Dictionary and Ask squares: the icon in a white `PXIconTile` (new `fill:` parameter), the glyph in the card's blue or rose, the title (`cardTitle`) under it.
- **Branches card** carries the brand mark (`BrandMark` asset) in place of the system atom.
- **Playground card** says how many scenes there are ("12 scenes") on its own line above the arrow, as Train has its count, instead of naming two: names no longer fit once the title sat under its icon.


## Changed 2026-12-22: a grid of tiles on a wide Home

With the iPad sidebar closed, the squares (at most 200 pt) stood in columns of about 538 pt and left a gap beside each pair. From 700 pt of content width Home is now four equal columns that always fill the row:

```
[ Branches (2 columns)  ] [ Continue ] [ Term  ]
[ Dictionary ] [ Ask    ] [ Train    ] [ Play  ]
  Saved, full width
  Physicists, full width
```

- `HomeLayout.Line.tiles([Tile(section:span:)])`: every tile `tileHeight(content:)` tall (72 % of a column, 180 to 220 pt), 12 pt gaps both ways. A tile that is not on screen gives its room to the others.
- `LibraryCards` (Dictionary + Ask) is one section spanning two columns; `LibraryPair` fills a given height and draws squares without one.
- Home's cap is `PXLayoutWidths.home` (1240). A failed topics read shows above the cards.
- Under 700 pt, and from `xxLarge` type, the arrangement is unchanged.


## Changed 2026-12-24: space behind the Branches card, Train's paper lined up

- **Branches card:** the drawn formulas and figures are gone. Behind the text is space as a grid in perspective, sinking under a star at the trailing side, with a planet on a slowly turning ellipse, its trail, and faint ripples running outward. The first time it is shown in a launch the sheet is flat and the star settles into it. Geometry: `PXMath/Relativity/SpacetimeSheet.swift` (tested); drawing: `PXScenes/SpacetimeSheet/SpacetimeSheetView.swift`, a 30 fps `Canvas`. It pauses off screen and in the background, and is a still picture under Reduce Motion, in Low Power Mode and on a hot device. A mask leaves only a trace of the grid under the text. The precession and ripples are exaggerated: it is a picture, not a simulation.
- **Train card:** the squared paper is laid out from the point the ball is thrown from, so (0, 0), the ground, the ticks and the ball at the top of its flight all sit on the paper's lines, and the angle arc follows the real launch slope. The progress ring is drawn inside its frame, level with the text's edge, and has no arc at zero solved.
