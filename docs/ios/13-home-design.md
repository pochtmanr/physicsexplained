# 13 — Home: design and build plan (2026-12-16)

## Context

The iOS app has four tabs (Browse, Ask, Play, Profile) and the split between them is confusing: Browse's root is three static cards, Play is a whole tab for one playground, and Continue reading, saved previews and the Ask promo were removed from Profile on 2026-12-16 with nowhere else to go. The website meanwhile has a rich home (live branch figures, Ask / Play / Train cards, popular topics, physicists, dictionary) and a signed-in dashboard.

This plan replaces the Browse root with a **Home** screen designed for iPhone and iPad from scratch, using the website only as the inventory of what exists. It is step 1 of the tab clean-up.

Decisions made by the user (2026-12-16):

| Question | Decision |
|---|---|
| Tabs | **Home, Ask, Profile.** Play leaves the tab bar. Home keeps the BrandMark icon. |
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

## The screen

### iPhone (compact, < 560 pt)

```
 Home                                   [search]
 GOOD EVENING, ROMAN
┌──────────────────────────────┐┌────
│ § 01                    ◔ 7/32││ § 02
│        · ·  live dot   ·      ││
│      ·  sculpture   ·  ·      ││   (next card
│        ·  (drag to spin)      ││    peeks in)
│ CLASSICAL MECHANICS           ││
│ How bodies move under forces  ││
│ [ Continue: Energy and work ▸]││
└──────────────────────────────┘└────
        ⚙  ⚡  ◎  🌡  ·  ·        (branch glyph pager)

┌ CONTINUE READING ─────────────────┐
│ [fig]  Energy and work            │
│        ▓▓▓▓▓▓░░░░  6 min left   ▸ │
└───────────────────────────────────┘
┌ TERM OF THE DAY ─┐ ┌ PHYSICISTS ───┐
│ ISOCHRONISM      │ │ (portrait)    │
│ tap to flip      │ │ Emmy Noether  │
└──────────────────┘ └── rail ▸ ─────┘
┌ PLAY ─────────────────────────────┐
│   live three-body simulation      │
│ [Figure-8] [Binary] [Solar]   ▸   │
└───────────────────────────────────┘
┌ ASK ──────────────────────────────┐
│ drifting typeset equations        │
│ ( Why is the sky blue?|        ↑ )│
│ [Explain energy and work] [Quiz me]│
│ ↩ Continue: "Kepler's third law"  │
└───────────────────────────────────┘
 SAVED                      See all ▸
 [card][card][card] ─▸
 POPULAR
 1 The simple pendulum  2 Newton's laws …
```

### iPad and unfolded Duo

One custom layout places the same section views by measured width (`\.pxLayout`), so sections keep their identity when a window is resized.

| Width class | Hero | Below |
|---|---|---|
| medium (560–839) | Deck, about 1.6 cards visible | Two columns: Resume + Ask, Term + Physicists; Play full width |
| regular (840–1179) | 2×2 mosaic of the four live branches at the leading 60 %; trailing column holds Resume and Ask | Three-column bento: Play spans two, Term, Physicists, Saved |
| wide (≥ 1180) | 2×2 mosaic plus a 340 pt trailing rail (Resume, Ask, Saved); coming-soon branches as a slim strip under the mosaic | Play (large, live), Term, Physicists, Popular in a 12-column bento, content capped at `PXLayoutWidths.dashboard` |
| short (height < 500) | Deck at reduced height, figure beside the text | as width |

The library tree sidebar inside the tab stays, with new rows: Home, Playgrounds, Saved.

## Sections in detail

**1. Branch deck (hero).**
- Figure: port the web's six dot sculptures (`components/sections/branch-figures/points.ts`, 403 lines of pure maths) the way the Magnetar was ported. Maths in `PXMath/BranchFigures/`, golden fixtures generated from the TypeScript original, drawn by a `Canvas` view in PXScenes at 30 fps.
- Touch: dragging on a figure rotates it and it springs back; pressing speeds it up (the web's hover rate, 2.6×); device tilt adds a few degrees of parallax; on iPad the pointer does the same. Reduce Motion shows the still pose (t = 1.6) and keeps drag.
- Card content: `§ NN`, title, two-line subtitle, a **segmented progress ring** (one arc per module, filled by topics read on this device), and one action pill: "Continue: <topic>" if the reader has history in the branch, else "Start: <first topic>".
- Deck: horizontal paging (`scrollTargetBehavior(.viewAligned)`), neighbours scaled and dimmed with `scrollTransition`, figure moving slightly against the text, a selection haptic on snap, a pager made of the branch glyphs in their accents (`BranchAppearance`).
- Coming-soon branches (Quantum, Modern Physics) sit at the end with their own figures, dimmed, magenta pill, not tappable.
- Tap zooms the card into `BranchView` (`matchedTransitionSource` + `.navigationTransition(.zoom)`).

**2. Resume card.** Last topic opened: figure thumbnail (server snapshot through `RemoteThumbnail`), branch and module eyebrow, title, progress bar, minutes left from `readingMinutes`. Tap resumes at the saved place with a zoom transition. Two earlier topics as compact rows under it; context menu removes one from history. With no history the slot shows **Start here**: three picks from the popular list.

**3. Knowledge.**
- *Term of the day*: a card that flips in 3D from the term and category to its `shortDefinition`; swipe for another term; "Open" pushes the entry. Picked by a deterministic daily index.
- *Physicists*: one featured portrait card per day (name, years, one line) leading a rail of portraits (`RemoteAvatar`), ending in "All N".
- Each has a header link to its full index.

**4. Play card.** A real N-body simulation runs inside the card (existing `PXMath` N-body and `PlaygroundRenderer`, fixed step, 30 fps). Preset chips switch it live. Tapping opens the full playground with that preset through a zoom transition. With more playgrounds the card becomes a rail; "All playgrounds" pushes the existing index.

**5. Ask card.** A composer-shaped field whose placeholder types and erases example questions; behind it, slowly drifting typeset equations (SwiftMath, low opacity). Tapping opens Ask with a new chat and the keyboard up. Chips seed the draft without sending (existing rule in `RootView.askAbout`), built from the last-read topic ("Explain …", "Quiz me on …") or from fixed examples. Signed in: a "Continue: <latest chat>" row, and a thin usage arc only once usage passes 70 %.

**6. Saved shelf.** Signed in with saved items: the latest six as a rail of the existing `SavedCard`, "See all" pushes `SavedView` on the Home stack. Hidden otherwise.

**7. Popular.** The web's twelve hand-picked topics, mirrored as a slug list (same pattern as `ComingSoonBranches.swift`), filtered against the live taxonomy, shown as a numbered two-column list.

**8. Slots.** `train` (next-up problem, solved ring, amber) placed after Ask, and `equations` (formula of the day, typeset) placed in Knowledge. Both exist as section cases that the feed never emits until a capability flag is on.

**Motion and performance rules.**
- First appearance per launch: sections rise in with a 40 ms stagger; later visits do not replay it.
- Progress rings animate from the value last shown to the current one when Home returns to the front.
- Only on-screen canvases tick (`pxSceneIsOffscreen`); everything pauses when the tab is not selected, the app is inactive, Low Power Mode is on, or `systemPrefersReducedResourceUsage` is set (iOS 27, behind `#available`).
- Figures read time from one shared clock, so a layout rebuild never makes them jump.
- VoiceOver: each card is one element with a label and a custom action per control; the deck is adjustable. Dynamic Type up to `PXControlMetrics.maxTypeSize`; the deck height grows with type size.

## Build plan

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
