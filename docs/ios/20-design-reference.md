# 20 — Design reference (what the app is built from, and how to build the next screen)

**Read this before building any iOS screen, tab or card.** It is the catalogue of every token,
card, chip, header, formula, figure and page part the app ships today (20 December 2026), with
the settings each one takes, and the rules for putting them together. Every chapter has a live
counterpart in the Gallery, so you can see a part before you use it.

- **Values** (hex codes, exact type metrics, glass rules) live in `03-design-system.md`. This doc
  says *which* token or component to pick and *where* it is used; it does not repeat hex.
- **Code** is in the iOS repo (`ios/`). Tokens and shared components are in
  `PhysicsPackages/Sources/PXDesign/`; reader blocks, formulas and figures in `PXBlocks/`; screens
  in `App/`. Paths below are from `ios/`. Symbols are named, line numbers are not (they rot).
- **Gallery:** Profile → swatch button (top leading), debug builds only (`#if GALLERY`). Or a deep
  link: `physicsexplained://gallery/section/<name>`. "Start here" holds four sections:
  `reference`, `cards`, `chips`, `reader`.
- Playgrounds are out of scope here; each has its own doc (`19-spacecraft-playground.md`).
- Shell, tab bar and side panel: `15-shell-design.md`. Home: `13-home-design.md`. Ask:
  `14-ask-design.md`. Figures: `16-figure-standard-plan.md`, `05-scene-porting-playbook.md`.
  Blocks: `04-block-rendering-spec.md`.

| § | Chapter | Gallery |
|---|---|---|
| 1 | The standard in one paragraph | `section/reference` |
| 2 | Tokens | `section/colors` |
| 3 | Type | `section/typography`, `section/fonts` |
| 4 | Cards | `section/cards`, `section/home` |
| 5 | Chips and pills | `section/chips` |
| 6 | Headers, rows, states; 6a account screens | `section/reader`, `section/controls`, `section/chips` |
| 7 | Reader pages, part by part; 7a side panel; 7b two columns | `section/reference`, `section/panel` |
| 8 | Figures and graphs | `section/chrome`, `section/figures`, `section/plots` |
| 9 | Formulas | `section/formulas`, `section/reader` |
| 10 | Callouts | `section/callouts` |
| 11 | Navigation furniture | `section/reader`, `section/glass` |
| 12 | Links and their icons | — |
| 13 | Building a new tab or screen | — |
| 14 | Legacy, unused, known gaps | — |

---

## 1. The standard in one paragraph

A near-black page (`PXColors.bg`) with grey cards (`PXColors.card`, radius 20, continuous) and
no borders. Inside a card, a darker well (`cardWell`) holds a picture, a formula or an icon.
Sentence-case Inter for anything on a card (`groupTitle`, `cardTitle`, `cardDetail`, `cardLabel`);
uppercase only for article headings, eyebrows and meta. One accent, cyan, for links, numbers and
the primary action; the other colours carry meaning (amber intuition, magenta caution, the
difficulty and term colours). Liquid Glass is for system chrome and round controls, never
for content cards, with one exception: a card that is a photograph carries its words and controls on one
glass panel at its foot (§4, Photo cards). The three pages at this standard are **black-body radiation** (topic),
**astrolabe** (term) and **Galileo Galilei** (physicist). Open them from `section/reference`.

## 2. Tokens

All in `PXDesign`. Colours are dynamic (dark and light), from `PXColors.swift`.

| Group | Tokens | Use |
|---|---|---|
| Page | `bg`, `panelBg` | `bg` is the one page colour. `panelBg` is under the side panel. |
| Cards | `card`, `cardWell`; aliases `surface1`, `surface3` (= card), `surface2` (= cardWell); `surfaceBorder` (clear) | `card` for any card or grouped list; `cardWell` for a well inside a card. The surface* names come from the web and are aliases: write `card`/`cardWell` in new code. |
| Text | `fg0`–`fg3`, `fg4` | fg0 titles, fg1 body, fg2 secondary, fg3 meta and chevrons, fg4 hairlines and rails. |
| Accent | `accentCyan`, `accentCyanDim` (same value today), `accentFill`, `accentSoft` (7 %), `accentSoftStrong` (14 %), `onAccent` | Links, numbers, the current page dot. `accentFill` + `onAccent` for a solid button or the Branches card. Soft fills for tinted buttons and selected states. |
| Train | `trainFill` (indigo), `onTrain`, `trainLine` | The Train card only. |
| Other accents | `roseFill`, `accentMagenta`, `accentAmber`, `accentMint`, `accentIndigo` | Rose: Play. Magenta: caution, coming soon. Amber: intuition, years on Galileo's page. Mint: success. |
| Scene | `sceneRed`, `sceneBlue`, `scenePurple`, `sceneOrange`, `sceneGreen` | Inside figures (`SceneColors.current`), never as UI chrome. |
| Difficulty | `difficultyEasy`, `Medium`, `Hard`, `Challenge`, `Exam` | `DifficultyChip` only. |
| Dictionary terms | `termConcept`, `termPhenomenon`, `termInstrument`, `termUnit`, `onInk` | The term category (via `GlossaryCategoryStyle`). |
| Highlights | `highlightAmber/Mint/Sky/Rose/Violet` + `…Swatch` | Reader highlights only. |
| Effects | `cardShadow`, `gridWash`, `glow` | `cardShadow` for elevated cards; `gridWash` behind figures. |

| Enum | Values | Rule |
|---|---|---|
| `PXSpacing` | xxs 4, xs 8, sm 12, md 16, lg 24, xl 32, xxl 48, section 64 | Use the steps, not raw numbers. Card padding md; between cards on a page lg; between article sections xxl. |
| `PXRadius` | control 6, tile 10, surfaceTile 14, card 20, tray 20, affordance 22, shell 28 | Cards 20 (always `.continuous`); wells and icon tiles 10; portraits 14. |
| `PXStroke` | hairline 1, rail 2 | Dividers hairline in fg4; timeline and banner rails 2. |
| `PXControlMetrics` | minTouch 44, rowSpacing 12, stackSpacing 8, maxTypeSize `.accessibility2` | Every tap target ≥ 44 pt. |
| `PXMeasure` | readingWidth 680, asideRailWidth 280, figureMaxWidth 960, composerMaxWidth 720, controlClusterMaxWidth 640 | Text columns never wider than 680. |
| `PXMotion` | fast 0.18, base 0.32, slow 0.60, press 0.12, release spring | Respect Reduce Motion (`PXCardButtonStyle` does). |
| `PXWidthClass` | compact, medium (≥ 560), regular (≥ 840), wide (≥ 1180) | Read `\.pxLayout` (`PXLayoutContext`); never the device. `pxReadableContent(maxWidth:)` centres a column. |

## 3. Type

`PXTextStyle` in `PXTypography.swift`; apply with `.pxStyle(_:color:)`. Modifiers: `.strong`,
`.monospaced`, `.accented`. Fonts are bundled (Inter, JetBrains Mono, Archivo Narrow); the
Gallery's Build row turns red if any falls back to SF.

| Family | Styles | Where |
|---|---|---|
| Article headings (UPPER except h1) | `h1` 34, `h2` 28, `h2Display` 44, `h3` 24, `h4` 20; `sectionTitle` / `sectionNumber` 26 | Topic title is `h1`; term and physicist names `h2`; "§ 01 Title" uses the section pair (number in cyan, tabular). |
| Body | `body` 18, `bodyLarge` 22, `bodySmall` 16, `guideText` 14 | Article text `body`; subtitles and captions `bodySmall`; figure guides `guideText`. |
| Cards and groups (sentence case) | `groupTitle` 20, `figureTitle` 22, `cardTitle` 16, `cardDetail` 14 (fg2), `cardLabel` 13 (fg3, tabular) | Everything on a card. A list's title is `groupTitle`; a row's title `cardTitle`, its line `cardDetail`, its kind or count `cardLabel`. Search results are a step smaller: `resultTitle` 15, `resultDetail` 13 (fg2). |
| Labels (UPPER) | `eyebrow` 12 (cyanDim), `meta` 11, `figCaption` 12 | Eyebrows over titles; meta lines; old figure captions. |
| Scenes | `sceneControl`, `sceneReadout`, `hudSmall` 11, `hudLarge` 13 | Inside figures only; HUD sizes do not scale. |
| Prices and gauges | `price` 28 (Inter SemiBold, tabular) | The paywall price; the big number of the usage gauge. |
| Display (Archivo Narrow) | `displayTitle` 32, `displayBody` 19, `displayBodySmall` 17, `displayItalic` 22 | Onboarding and playground titles only. Not on the paywall, sign-in or Profile: those use Inter (`h1`, `bodySmall`). |
| Tables, code, buttons | `tableHeader` 11.7, `tableCell` 14.4, `code` 16.2, `button` 14 (UPPER), `authButton` 17 | Tables and the sign-in buttons. |

## 4. Cards

**Building block:** `PXCardSurface(borderColor:background:radius:elevated:content:)`. It defaults to
`PXColors.card`, radius 20; it clips and sets the content shape; `elevated: true` adds the
14 pt `cardShadow`. Home wraps it as `HomeCard` (internal, `App/Home/HomeLayout.swift`). A
tappable card uses `.buttonStyle(.pxCard)` (scale 0.98, opacity 0.88; no scale under Reduce
Motion). For a fill without clipping (Ask bubbles, panels) use `.pxCardBackground(radius:)`.

**Inside a card:** `PXIconTile(_ symbol, accent:, fill:)` (36 pt, grows to 56 with Dynamic Type,
radius 10, accent at 12 %), then `cardTitle` / `cardDetail` / `cardLabel`, then a trailing chevron
or a `HomeActionLabel`.

| Card | File | Shows | Settings | Scope |
|---|---|---|---|---|
| BranchesCard | `App/Home/BranchesCard.swift` | brand mark, "Branches", counts, white arrow disc; animated spacetime grid behind (`SpacetimeSheetView`) | `counts: Counts?` (nil = loading), `zoom`, `open` | Home band. On `accentFill`, text `onAccent`, min height 120. |
| TrainCard | `App/Home/TrainCard.swift` | "Train", "12 of 55 solved", progress ring, graph paper laid out from the launch point | `progress: Progress?`, `zoom`, `open` | Home square, `trainFill`. |
| PlayCard | `App/Home/PlayCard.swift` | black hole photo, gamepad tile, "Playgrounds", "8 playgrounds" | `zoom`, `tile: true`, `open` | Home square. Always `tile: true`. |
| AskSquare | `App/Home/AskCard.swift` | sparkles tile, "Physics.Ask", animated network | `ask` | Home square; the model for a call-to-action card. |
| LibraryCards | `App/Home/LibraryList.swift` | Dictionary square + AskSquare | `ask` | Home. Squares capped at 200 pt. |
| ResumeWidget | `App/Home/ResumeWidget.swift` | "Continue reading" / "Start here", topic, progress, minutes left | `tree, reading, firstTopic, zoom, openTopic` | Home square. |
| TermWidget | `App/Home/KnowledgeWidgets.swift` | "Term of the day", definition in a well | `terms` | Home square. |
| PhysicistStrip | `App/Home/KnowledgeWidgets.swift` | header + row of 56 pt avatars | `physicists, bleed` | Home. |
| SavedShelf | `App/Home/SavedShelf.swift` | header + 156 pt tiles: icon tile, title, kind, ↗ when it opens the web | `cards: [SavedCard], total, open` | Home. |
| BranchFigureCard | `App/Browse/BranchFigureCard.swift` | branch mark, title, summary; live figure in a 140 pt well with grid wash | `item: BranchList.Item` | Library (branches list). |
| ResumeCard | `App/Home/ResumeCard.swift` | branch thumbnail, breadcrumb, title, progress, segmented rings | `tree, reading, zoom, openTopic` | Search landing. |
| RelatedCard | `App/Reader/RelatedCard.swift` | No card: rows on the page, on the article text's own edges (2026-12-25). "Related" header, 26 pt picture tile, label, kind, chevron; with 5 or more links, 3 rows (one of each kind first) then "Show N more" | `links, imageFor, onSelect` | Topic and entry foot, every width. |
| PhysicistFigureCard | `App/Reader/PhysicistSections.swift` | image, title, caption, credit, cyan "In the dictionary" line | exhibit | Physicist page. |
| TermHeaderCard | `App/Reader/TermSections.swift` | category `PXChip`, `PXCopyButton` ("Term: definition"), name `h2`, definition `bodySmall`; both selectable, with Highlight and Ask AI (anchors `head:0`, `head:1`) | `title, category, definition, isLoading` | Head of a term page (2026-12-23). |
| PlaygroundSmallCard | `App/Play/PlaygroundSmallCard.swift` | 84 pt picture, name, `Playground3DMark`, `cardLine`, branch, `PlaygroundRatingMark` | `descriptor, average` | Playground index list. The caller lays `PlaygroundPlayButton` over its trailing edge. |
| SearchResultRow | `App/Search/SearchResultRow.swift` | picture (36 pt, 44 for the top hit) with only the name beside it, chevron; facts and description under them from the card's inset. A person's years and country stay beside the portrait | `target, detail, size: .row / .lead` | Every result, and what was opened lately. `SearchDivider` between rows. |
| TermPictureCard | `App/Reader/EntryScreen.swift` | picture aspect-fit on a well, title, text, cyan "works" line | picture | Term page. |

**Photo cards** (2026-12-24): Profile, signed in and out, and the playground index. The photo fills the card
and shows clear at the top; everything else sits on one `pxGlassPanel` at the foot, inset sm: text leading,
the one icon trailing. White type and dark glass over a photo (`.environment(\.colorScheme, .dark)`). A
button on the panel is a flat disc (`ink` at 18 %, or solid white with a coloured glyph), never glass on
glass. Give the card a minimum height, not a fixed one, and turn hit testing off on the photo. Home's
PlayCard tile keeps its own layout, to match Train beside it.

| Card | File | Panel holds | Text limits |
|---|---|---|---|
| ProfileCard | `App/You/Components/ProfileCard.swift` | avatar 56 / 72 with a 22 pt pencil disc on its lower trailing edge (one button; no pencil in the editor), name, sign-in line; at most 420 pt wide from medium | name 2 lines, cut in the middle; line 1 |
| ProfileSignedOutCard | `App/You/Components/ProfileSignedOutCard.swift` | mark, name, sentence, sign-in buttons | grows |
| PlaygroundPictureCard | `App/Play/PlaygroundPictureCard.swift` | `Playground3DMark` at the top; title, `cardLine`, branch and rating; room for `PlaygroundPlayButton` (white disc, rose `play.fill`) | title 1 line, `cardLine` 3 lines, 40 characters at most (tested) |

**Playground index** (2026-12-27, `App/Play/PlaygroundListView.swift`), the same as the web's `/play`: three large
cards that swipe sideways (Spacecraft, Black Hole, Orbital Mechanics), then the others as `PlaygroundSmallCard`s, two
columns from regular. A card opens `PlaygroundDetailSheet` (summary, stars, Try this, How it works, articles, terms, a
Launch bar); its Play button opens the playground. Only 3D is marked, a cube with "3D"; 2D has no mark (owner's decision).
A Sort menu (`PlaygroundSort`, remembered): Featured, Top rated (once something has an average), Newest, Name, 3D first,
Branch. Any order but Featured lists all of them, the three included. The words come from the web: `PlaygroundNotes`
reads `playgrounds.json`, written by `pnpm playgrounds:export`. No grid behind the page.
Featured, columns and the branch chips (from 12 playgrounds) are `PlaygroundIndex`'s, tested in
`PXScenesTests`. A new playground must state its `dimension`, `branchSlug` and picture (`PlaygroundPicture`) or the build fails.

**Home layout** (`HomeLayout`): from 700 pt of content, tiles on four columns that always fill the row
(`Line.tiles`, 180–220 pt tall, gap 12, page cap `PXLayoutWidths.home` 1240). Narrower, brickwork; a square is half a column, at most 200 pt
(`widgetCap`), gap 12 (`widgetGap`), sections 24 apart. Order: Branches band → Resume + Term →
Library → Train + Play → Saved → Physicists (`HomeLayout.rows(for:)`, `PXModel/HomeFeed.swift`).

**A new card:** `PXCardSurface` (or `HomeCard` on Home) → padding `PXSpacing.md` → `PXIconTile`
+ title/detail/label → one trailing affordance (chevron for a push, `HomeActionLabel` for one
named action, white disc only on a coloured card). Wrap in a `Button` with `.pxCard`. Give it a
loading state (nil input) and add it to `section/cards`.

## 5. Chips and pills

| Need | Use | Settings |
|---|---|---|
| Status or meta on a card or row (level, minutes, figure number, century, category) | `PXChip` (`PXChip.swift`) | `PXChip(_ text, systemImage:, meterLevel: 1–3, color:, size: .small / .regular)`. Small 26 pt, regular 32 pt. Fill is the colour at 14 % (fg0 at 6 % with no colour). Monospaced digits. |
| The reader's plan | `PXPlanChip(_ tier: .free / .pro / .legacy, size:, onPicture:)` | Free is neutral; Pro is cyan with `checkmark.seal.fill`. `onPicture` puts it on glass with white type (profile covers). Map billing with `UserBilling.chipTier` (PXAsk). Used on the Profile list's Plan row, Plan screen, Home menu, sidebar chip, paywall comparison and Ask wall. |
| A problem's level | `DifficultyChip(difficulty:)` (`App/Browse/TopicScreen.swift`) | PXChip small. Easy/medium/hard: 1–3 bar meter; challenge `flame.fill`; exam `graduationcap.fill`. Colour from `difficulty*`. The name is always written. |
| A problem's level in a list | `DifficultyIcon(difficulty:)` (same file) | The chip's meter or glyph alone in a 28 pt round tile, so every title starts at the same place; the name is its accessibility label. Topic exercise rows, Train rows, Next up. Row titles are one line. |
| A filter row over a list (one choice, optional counts) | `PXPillChipBar(items:selection:)` / `PXPillChip` | 34 pt; selected solid accent with `onInk`, else accent 10 %. nil id = "All". Pass `gutter` where the screen's margin is not md. Dictionary index, Train, Search, playgrounds (from 12). Recent searches are single `PXPillChip`s. |
| Legacy uppercase filter | `PXFilterChip` | Used by no screen since 2026-12-25; use `PXPillChipBar`. |
| The one action inside a card | `HomeActionLabel` (`App/Home/HomeLayout.swift`) | `.filled` (accentFill/onAccent) or `.tinted` (accentSoftStrong/cyan); min 64×32, 44 tap area, optional symbol. Start, Continue, Introduction. |
| A highlight colour | `HighlightColourChip` | swatch fill, count, check. |
| Legacy uppercase tag | `PXBadge` | New surfaces use PXChip. |

The ad-hoc capsules (formula keys in
`App/Train/ProblemStepCard.swift`, the Given pill in `ProblemScreen.swift`) predate PXChip; fold them in when you touch those screens.

## 6. Headers, rows, states

- **Section header on a card:** `PXSectionHeader(_ title, detail:, systemImage:, accent:, accessory:)`:
  a 26 pt tinted tile and a `cardLabel` title in the accent. Used by callouts, equations,
  Related, Exercises, guides. The title of the list under it is `groupTitle`.
- **Article section:** `PXSectionHeading` ("§ 01 Title" as one text, number cyan): 48 pt below the
  previous section.
- **Page title in the library:** `LibraryTitle(title, detail:)` + `.libraryNavigationTitle(_)`
  (`App/Browse/LibraryFurniture.swift`).
- **Home group:** `HomeHeader` (groupTitle + trailing), `HomeMore` ("See all", 44 pt),
  `HomeEyebrow`.
- **Rows:** `HomeListRow` (glyph, title, chevron, min 48) and `HomeListDivider` (inset past the
  glyph). Rows inside a card: padding sm horizontally, ≥ 44 tall, hairline fg4 dividers inset from
  the leading edge, the group on `card` with radius 20. **Lists at the foot of an article** (`RelatedCard`,
  `TopicPracticeSection`, a term's Related terms) have no card and no side padding: headers, icons,
  dividers and chevrons sit on the text's edges, in the same `PXMeasure.readingWidth` column.
- **Progress:** `LibraryProgressBar(value:)` (3 pt capsule), `PXSegmentedRing`, the Train ring.
- **Ask usage:** `PXUsageMeter(billing:style:)` (PXAsk). `.full` (Plan screen): "1 of 3 questions" or
  "34 % of this month's allowance" in `price`, an 8 pt capsule bar (cyan, magenta from 90 %), "2 left ·
  resets in 12 days" in `cardLabel`. `.compact` (profile plan card, Ask wall): the number in `cardTitle`,
  a 6 pt bar.
- **Icon tile sizes:** `PXIconTile(_, size: .regular)` 36 pt (to 56) on cards and rows; `.large` 56 pt (to
  72, radius 14) as the one mark at the head of a screen (sign-in).
- **Open photo:** `PXFadingHero(image:height:fadeStart:grid:) { overlay }`. `.open(fraction: 0.42, min:
  280, max: 460)` at the top of a scrolling page (paywall), from the visible height via
  `containerRelativeFrame`; `.fill` as a backdrop (sign-in). Clear above `fadeStart`, reaches `bg` at the
  bottom edge.
- **States:** `BrowseStateViews.swift`: loading, failed with retry, `StaleBanner`.
  `LocaleFallbackBanner` (amber 12 % + 2 pt rail) when a page falls back to English.
- **Loading skeletons** (2026-12-21): a skeleton is **the real view fed placeholder data**, then
  `.pxSkeleton()` (PXDesign `PXSkeleton.swift`: `.redacted(.placeholder)` + the shared `pxShimmer()`,
  taps off, VoiceOver "Loading"). Never draw a separate copy: the real view gives the same padding,
  fonts, radii and grid columns, so nothing moves when the data lands. Placeholder data lives in
  `App/Components/SkeletonPlaceholders.swift` (taxonomy, index entries) or beside the screen (Train's
  `placeholderCatalog`). Non-text slots use `PXSkeletonBlock(width:height:cornerRadius:)` at the real
  slot's size; prose uses `PXSkeletonParagraph(lines:font:)`. Show a skeleton only when nothing is
  cached; a header the route already knows (a topic's title, an exercise's level) stays real.
  `BrandSpinner` remains for screens with no layout to stand in for. Gallery `section/loading` swaps
  each skeleton with its loaded view in place.
  A figure opening its full view shows the Dictionary's loading rows at the drawing's height
  (`PXFigureSkeleton(height:)`, no drawn curve): in the card while the sheet is up and in the sheet until
  the figure is built (`SceneCardFrame`, about 0.45 s).
- **Loading with steps** (2026-12-24): `PXStatusLine` (what is being waited for, shimmering; also the chat's
  status) and `PXLoadingBar(progress:next:)` (3 pt; creeps toward the next real step and stops short of it), both in
  `PXLoadingProgress.swift`. Used by `PlaygroundLoadingView` (Spacecraft, Black Hole: mark, name, status, bar)
  and `LaunchCover` (`15-shell-design.md`). The Canvas playgrounds show `PXFigureSkeleton` for 0.45 s while
  their cover opens. Gallery `section/loading` steps through them.
- **Sheets:** `.pxSheetChrome(.adaptive / .full)`, `PXSheetCloseButton` (the round X),
  `PXSheetHeader(eyebrow:title:subtitle:eyebrowColor:art:)` with `PXSheetArt` (200 pt),
  `PXSheetTabs` for an entry sheet's tabs.
- **Always dark** (2026-12-22): the introductions (`OnboardingGate`, `BranchIntroSheet`), like the paywall
  and sign-in. `.environment(\.colorScheme, .dark)` outermost on the presented view, after
  `presentationBackground`; never `.preferredColorScheme`, which darkens the screen behind.

## 6a. Account screens (sign-in, Profile, Plan, paywall)

- **Sign-in** (`App/Auth/`): `SignInContext` (`.ask`, `.save(kind)`, `.explain`, `.welcome`,
  `.sessionExpired`, `.profile`) supplies eyebrow, title, reason, symbol and benefits; every caller passes
  one. `SignInBackdrop` = `PXFadingHero(.fill)` over the orbit photo. `SignInContent`: large icon tile (none for Ask or the welcome offer: `symbol` is nil),
  eyebrow `cardLabel` cyan, title `h1`, reason `bodySmall`, three benefit rows, Apple
  then Google buttons, footnote. Column ≤ 440 pt; bottom-anchored on compact, centred from medium; tile
  and benefits drop on short layouts and huge type.
- **Sign-in after the introduction** (`App/Onboarding/WelcomeSignIn.swift`, 2026-12-22): the same content with
  `onSkip`, a full-width "Continue without an account" under the buttons and no X. Shown once, by
  `EntryStep` (PXModel): after the introduction, or on the first launch of an update over a signed-out install.
- **Questions after sign-in** (`App/Onboarding/AboutYouFlow.swift`, 2.1): the third state of `OnboardingGate`'s cover, after the
  offer; shown once per account, by `EntryStep.aboutYou`, when the server says the questions were never finished or skipped
  (`user_profiles.welcomed_at`, shared with the website). Two screens: step line `cardLabel` cyan with two 3 pt bars and
  "Skip for now" always at the top trailing corner; title `h1`, one sentence `bodySmall`; questions from
  `App/You/Components/SurveyFields.swift` (label `cardTitle`, hint `cardDetail`, choices as wrapping `PXPillChip`s, level as
  three rows in one card with a check circle, text in the "Name" field's well); Back `.glass` and Continue / Finish
  `.glassProminent` in `accentFill` at the foot. Column ≤ 520 pt. Strings in English and Hebrew in
  `PXModel/ProfileSurveyStrings.swift` under the website's keys; `surveyDirection` mirrors the screen for Hebrew.
  Gallery `section/aboutYou` shows it and the card below on fixtures, in both languages.
- **About you** (`App/You/AboutYouSection.swift`): a card on Account, after You; no screen or Profile row of its own. A sentence,
  rows (label `cardLabel`, answer `cardTitle`, "Not answered" in fg3), Edit (bordered capsule; "Answer the questions" for an account
  with no answers) and "Clear my answers" (red text, confirmation at the button). Edit opens `AboutYouEditorSheet`: every question,
  Cancel / Save in the bar. Loading is the card on placeholder answers with `.pxSkeleton()`; a failed read is one quiet line with "Try again".
- **Profile** (`App/You/`): `ProfileCard` (one glass panel on the cover: picture with its pencil, name in Inter, "Signed in with Google"; no plan
  chip, no email), then plain list rows Saved, Account and Plan (`PXPlanChip` `.small` as the value), About, Legal,
  then Sign out last (`SignOutSection`; its confirmation opens at the button).
- **Account** (`AccountView.swift`): cards You, About you, Sign-in, Support, Delete account, Sign out. Each field is an
  icon tile, label and value, with no line under them; User ID has a Copy button. Support starts with a "Contact support" row
  (`SupportRow`: tile, title, one `cardLabel` line, chevron) that pushes the form.
- **Contact support** (`App/You/SupportView.swift`, 2026-12-28): one sentence (`cardDetail`), then three fields under `groupTitle`
  labels: the category as a menu in a card, the email and the message in the "Name" field's well; a `cardLabel` line naming the
  technical details sent; Send `.glassProminent` in `accentFill` ("Try again" after a failure, the reason above it in red). Sent: one
  card with a mint check tile, the request number and "Write another message" (bordered capsule). No new parts. Strings in English
  and Hebrew in `PXModel/SupportStrings.swift`; the screen mirrors for Hebrew. Signed out there is no form: a plain Profile row opens
  the website's page in the browser, as the Legal rows do.
- **Edit profile** (`ProfileEditorSheet`): bar title, the live `ProfileCard` first, no picture header.
- **Profile, continued.** Signed out: `ProfileSignedOutCard`, the default cover is the card, and one glass panel over it reads
  down the centre: the mark and "Physics.exp" on one line at one size (`figureTitle`), one sentence (`bodySmall`), the buttons, "Free, with 3 Ask
  questions a month." (`cardLabel`). No benefit rows. From medium width the panel is 360 pt
  wide at the trailing side, in thumb reach, and the mark and name sit on the photo beside it.
- **Plan** (`PlanView`): header card (chip `.regular`, name `figureTitle`, status; paid plans only),
  usage card (`.full`), "What Pro adds" + "Upgrade" (`.glassProminent`, cyan tint) for free readers, Manage subscription for App Store plans, Restore.
  Two columns from medium. No prices: they appear only on the paywall, from StoreKit.
- **Paywall** (`App/Paywall/PaywallView.swift`): open `PaywallHero` photo with the title over its foot
  (`h1`, "Physics.exp Pro"); "What you get with Pro" (`groupTitle`) compact Free | Pro `Grid`: feature
  name in `cardTitle`, short values ("3/mo", "More", checkmark) in 56 pt scaled columns; plan card with the price in `price`; pinned footer (CTA in
  `authButton`, renewal terms and Restore · Terms · Privacy in `cardLabel`). Cards ≤ 560 pt from medium.
  List only features the binary has (`PaywallFeatureFlags`).
- **After a purchase** (`App/Paywall/PurchaseThanksView.swift`): takes the paywall's place in the same
  sheet. Mark settles with one ring, `PXPlanChip`, `h1` title, what Pro adds, one button. States:
  confirming, thank you / welcome back, waiting for approval, and a quiet line while the server
  catches up. The bought plan is held on the device meanwhile (`PXModel/PurchasedPlan.swift`,
  `AskViewModel.notePurchase`). Gallery `section/purchase` shows each without a purchase.
- **Upgrade elsewhere:** Home menu "Plan" row (chip + "Get Pro"), sidebar profile chip, Ask "out of
  questions" wall (compact usage, Free vs Pro rows, "Upgrade"), Train `ExplainUpsellCard`.

## 7. Reader pages, part by part

### Topic: black-body radiation (`App/Browse/TopicScreen.swift`)
`physicsexplained://browse/topic/quantum/black-body-radiation`

1. Toolbar: empty title; `TopicActionsMenu` (→ `ReaderActionsMenu`, §11).
2. Banners if any: `StaleBanner`, `LocaleFallbackBanner`.
3. Header: `TopicPathRow` (branch eyebrow › module in cyan, both open the branch), title `h1`,
   subtitle `bodySmall` fg2, `PXChip("N min read", clock, cyan, .small)`.
4. Practice on this topic, after Related at the foot (2026-12-22; the website has it above the article): `TopicPracticeSection`: `PXSectionHeader("Exercises")`, `groupTitle`,
   rows of `DifficultyIcon` + title + chevron on the page, no card; opens `ProblemScreen`.
5. Body: `BlockListView`: § sections, paragraphs (`ReaderTextView`, takes highlights), figures
   (§8), equations (§9), callouts (§10), lists, tables.
6. Foot, at every width: `RelatedCard`, the exercises (4), then `TopicPager` (§11).
7. The side panel (§7a) for a tapped term or physicist and for Highlights; figures open their own sheet (§8); `SignInSheet`.

### Term: astrolabe (`App/Reader/EntryScreen.swift` → `TermArticleView`)
`physicsexplained://browse/term/astrolabe`

`TermHeaderCard`: category chip, copy button, name `h2` and definition on one grey card, all selectable. A hero picture only when the article
places none of its own. Then numbered sections (`PXSectionHeading`, 48 pt apart):

| § | Section | Drawn by |
|---|---|---|
| 01 | Definition + Fig 1 | `BlockListView`, `FigureView` |
| 02 | How to tell the time with it + picture | `TermPictureCard` |
| 03 | How a sphere becomes a disc + Fig 2 | as above |
| 04 | Where it stops working | `BlockListView` |
| 05 | In formulas | `TermFormulasSection`: `PXFormulaCard(.reference)` + "More in {topic}" |
| 06 | The parts | `TermTableSection` → `TableBlockView` |
| 07 | Timeline | `EntryTimeline`: cyan dot, 2 pt fg4 rail, year `figureTitle` cyan, title, text |
| 08 | Common questions | `TermQuestionsSection`: question `h4`, answer blocks |
| 09 | Related terms | rows with 44 pt thumbnail + chevron |
| 10 | Read elsewhere | rows with publisher + **Safari** glyph (leaves the app) |

Then `RelatedCard` and `TermPager` (A–Z, Previous/Next only). The panel form (`EntryPanelView`) has
`PXSheetHeader`, tabs Definition / Formulas / Table / Timeline / Q&A and a "Read the full article"
capsule.

### Physicist: Galileo Galilei (`App/Reader/PhysicistSections.swift`)
`physicsexplained://browse/physicist/galileo-galilei` (data: `GET /api/physicists/<slug>`)

Portrait (`PhysicistPortraitView`, own ratio clamped 0.75–1.5, max 360 tall, radius 14) +
`PhysicistCreditLine` · eyebrow · name `h2` · subtitle. Sections: 01 Biography + figures grid
(`PhysicistFigureCard`, 1 column, 2 at regular width) · 02 The work in formulas
(`PXFormulaCard(.reference)`) · 03 table · 04 Contributions (one card, `ContributionRow`, years in
cyan) · 05 Ideas and instruments (term rows) · 06 Major works (`EntryTimeline`) · 07 Read
elsewhere (Safari). Then `RelatedCard`. No pager. If the route fails, the stored blocks show under
a `PhysicistPortraitFrame`. Sheet: About / Timeline / Related.

### 7a. The reader's side panel (`App/Reader/ReaderPanelHost.swift`)

One model, two presentations. `ReaderPanelModel` (one per navigation stack, held by `WindowState`)
says what is open; `readerPanelHost(_:services:path:)`, attached **outside** the `NavigationStack`,
draws it as a trailing `.inspector` where there is room and as a sheet where there is not. A fold
or a resize moves an open item from one to the other.

- **When it docks** (`PXReaderPanelRule`, measured on page and panel together): width ≥ 760 pt and
  not short. Panel 36 % of the width, 320–420 pt. Open before a tap only when the page keeps 712 pt
  (reading column and margins), so it never narrows the text or its figures unasked.
  On a half-open iPhone Duo (iOS 27.1+) its edge sits on the fold.
- **At rest** (`ReaderContentsPanel`): On this page, Highlights, Related, Exercises. A screen gives
  these with `.readerPanelPage(_:)`.
- **Links only, no figures** (owner's decision, 2026-12-22): at 320–420 pt a graph is too small to read.
- **Opening things:** from the page, `panel.show(_:)` replaces; inside the panel, `push` adds with
  Back. Topics and exercises are always pages of their own.
- **`ReaderPanelButton`** (`sidebar.trailing`, ⌘\) shows and hides it and is the only thing that
  writes the reader's preference. It draws nothing where the panel cannot dock.
- **Never read a closure from the environment in `ReaderPanelHost`** (`askAboutText`, `openURL`): it redraws on
  every environment update, rebuilds the panel's stack, and loops. `ReaderPanelHandlers` carries them.
- Hosts: Home, Search and each Library section. Give a new reader-like stack the same modifier.

### 7b. Two columns from `.regular`

Search results (Top hit with Ask under it, Topics | the rest; 4 rows a kind, then "Show all N" picks its chip), the Search landing (Recent | Continue reading),
`ProblemScreen` (statement and equations | steps) and `BranchView` (modules split by
`BalancedColumns`). Never branch around the stateful column: add or remove its neighbour.

## 8. Figures and graphs

- **Resolution** (`PXBlocks/Figures/FigureView.swift`): native scene → snapshot image ("Static
  figure" chip) → "FIGURE PENDING" placeholder.
- **Card** (`SceneCardFrame`): grey tray (`card`, radius 20), page-coloured stage inset 6 pt
  (`PXFigureTray.inset`), footer `PXChip("Fig 1a", .small)` + short title `cardTitle` (2 lines) +
  32 pt expand circle on `cardWell`. Tap the stage or footer for full view. 24 pt above and below.
- **Numbering** (`PXFigureName`, port of the web's `splitCaption`): `FIG.01a — text` → number "1a"
  (zeros stripped, 1–2 letter suffix kept), title = first sentence up to 72 characters (else cut
  at the first pause, 16–72), detail = the rest. Chip reads "Fig 1a". The block's own caption wins
  over the scene catalog's `fig_label`. Term articles number FIG.1, FIG.2… in order.
- **Full view:** bar title "Fig 1a", figure → `figureTitle` → detail `body` → guide.
  Guide stacked below regular width, a 360–440 pt trailing panel at regular and up.
  Everywhere, the reader and its side panel included, the card opens its own sheet: full height on a
  phone, `.page` size on an iPad or an open Duo. Never in the side panel (§7a).
- **Guides** (`FigureGuidePanel`): From the article · What the numbers mean · What you can change ·
  The relation at work · Try this · What this model leaves out · Go deeper (Dictionary, Physicists,
  Equations, Practice).
- **Visibility:** 5 % visible keeps a scene animating; 35 % counts as seen and starts autoplay.
- **Graphs inside scenes** (model: `PXScenes/Scenes/quantum/PlanckSpectrumScene.swift`):
  `SceneStack` + `SceneSlider`; grid `tokens.grid` 1 pt; axes `gridHeavy` 1 pt; curves 2 pt
  (3 pt when the guide points at that curve); the main curve cyan, a comparison orange, a limit
  purple dashed 6/4; markers amber dashed with a dot; label plates on `bg1`.
- **Plots in Ask** (`PXAsk/PlotView.swift`): aspect 0.56, 240–440 tall, insets 12/46/30/14; grid
  and axes 1 pt; ticks `hudSmall` fg2; curves cycle cyan → magenta → amber, 2 pt, round caps;
  caption "Plot — y = … · x ∈ [a, b]"; failure `PlotUnavailableView`. Always the dark scene tokens.

## 9. Formulas

- **Equation block** (`PXBlocks/Formula/EquationBlockView.swift`): `PXCardSurface`, 12 pt padding;
  a `cardWell` (radius 10) holds the formula, centred if it fits, scrolling sideways if not;
  `PXCopyFormulaButton` in the well; caption `bodySmall` leading, "EQ.01" `cardLabel` trailing.
- **PXFormulaCard** (`PXFormulaCopy.swift`): `PXFormulaCard(tex:id:caption:style:footer:)`, style
  `.article` (older raised frame), `.reference` (term and physicist pages), `.practice` (Train),
  `.chat` (Ask).
- **Typesetting** (`TeXRenderer`): SwiftMath, colour fg0, cached by tex/size/mode/colour; base
  size = body 18, display math ×0.9 on compact width, scales with Dynamic Type; `BlockListView`
  prefetches.
- **Copy:** the button (`PXCopyButton`, shared with the term card: 30 pt circle, 44 pt target) copies TeX, flips to a check for 1.5 s with a
  haptic; long press offers Copy TeX / Copy as Text / Copy as Image.

## 10. Callouts

`CalloutContainer(_ variant)`: elevated `PXCardSurface` with a `PXSectionHeader`.

| Variant | Label | Icon | Colour |
|---|---|---|---|
| intuition | Intuition | lightbulb.fill | amber |
| math | Math | function | cyan |
| warning | Caution | exclamationmark.triangle.fill | magenta |
| info | Info | info.circle.fill | cyanDim |
| note | Note | note.text | fg3 |

## 11. Navigation furniture

- **TopicPager** (`App/Browse/TopicPager.swift`): "Next: title" caption (`cardLabel` fg2); Previous
  glass circle, up to five numbered 36 pt circles for the module's topics (`PXPageSlots.window`;
  current one cyan on `accentSoftStrong`), Next circle filled. Previous/Next walk the whole branch;
  at a branch end the arrow turns `arrow.up.backward`. Slot 44 (40 tight), max width 420.
  `TopicPagerStep(symbol:emphasis: .primary/.secondary/.off)` is the round button.
- **TermPager:** the same steps, A–Z, no numbers.
- **ReaderActionsMenu** (`App/Reader/ReaderActionsMenu.swift`, plain `ellipsis`): Share · Ask AI about this · Save · Highlights (N) · Text size (submenu). Topics reach it
  through `TopicActionsMenu`, terms and physicists through `EntryScreen`. Ask seeds live in
  `App/Reader/ReaderActions.swift`. Inside the text (`PXBlocks/Reader/ReaderTextView.swift`):
  selection menu (Highlight, Ask AI), link long press (preview, Open, Copy, Ask about), inline
  formula long press (Copy TeX, Ask about). Part 2 adds Ask ChatGPT / Claude / Google here
  (`21-ask-elsewhere-prompt.md`).
- **Side panel and tabs:** `PXSidePanel` and the split tab bar, see `15-shell-design.md`.
- **Glass:** `pxGlassCapsule()`, `pxGlassCapsule(tint:interactive:)`, `pxGlassCircle()`,
  `pxGlassPanel(cornerRadius:)` on controls and chrome only.

## 12. Links and their icons

| Glyph | Means | Example |
|---|---|---|
| `chevron.forward` (fg3, footnote semibold) | pushes a screen in the app | Related rows, practice rows, term rows |
| `safari` | **leaves the app** for a browser | Read elsewhere, guide Equations rows (no native equation screen) |
| `arrow.up.forward` | a saved item or guide link that opens physics.it.com or another app screen out of place | Saved tiles with a web destination |
| none | the whole card is the button | Home cards (arrow disc on coloured cards) |

Never put a Safari glyph on something that opens natively. Practice rows (topic page and figure
guide) open the native player and use the chevron. Still on the web by design: ProblemScreen's
"Open on the web" menu item, problems the app cannot play, equations, legal pages, plan
management for web purchases.

## 13. Building a new tab or screen

1. **Place it in the shell** per `15-shell-design.md`: a tab, a pushed `BrowseRoute`, a sheet, or
   a side-panel row. Home is a plain `NavigationStack`; never add a second sidebar.
2. **Lay out by width,** never device: read `\.pxLayout`, cap text at `PXMeasure.readingWidth`,
   use `pxReadableContent`, add a second column from `.regular` (§7b); links out of a reader page go to the side panel (§7a).
3. **Title:** `LibraryTitle` for a library-style page; for a reader-style page, eyebrow + `h1`/`h2`
   + subtitle as in §7.
4. **Content from parts already here:** groups as `HomeHeader` + card; rows as `HomeListRow` or the
   in-card row pattern (§6); status as `PXChip`; one action as `HomeActionLabel`; filters as
   `PXPillChipBar`; people as the avatar from `PhysicistStrip` and portrait rules from §7; formulas
   as `PXFormulaCard`; anything new built on `PXCardSurface` + `PXIconTile`.
5. **States:** loading (nil input, drawn as a skeleton of the real view, §6), failed with retry, stale
   banner, empty state with one action. A read that can end with nothing must not leave a spinner.
6. **Text:** sentence case on cards, uppercase only where §3 says; leading/trailing, never
   left/right (Hebrew comes); every icon has a written label or an accessibility label; 44 pt
   targets; Dynamic Type up to `accessibility2`.
7. **Glass only on chrome and round controls.** Content sits on `card`.
8. **Gallery:** add a section (a `GallerySection` case, title, subtitle citing this doc, a file in
   `App/Gallery/`), on fixtures, covering every state. Add its deep link to this doc.
9. **Update this doc** in the same change: a row in §4 or §5, and §7 if it is a new page type.

## 14. Legacy, unused, known gaps

- **Unused in the app** (Gallery-only or dead; remove when convenient): `HomeSeeAll`,
  `BranchFigureWell`, `PXChipBar`, `pxGlassRect`, `BranchList` rows and plain-tile modes,
  `PopularList`, `PlayCard(tile: false)`.
- **Legacy:** `PXBadge` (use `PXChip`), `PXFormulaCard(.article)` raised frame, the surface*
  colour names (aliases of `card`/`cardWell`).
- **Gaps against the web:** the topic eyebrow (`FIG.01 · THE BIRTH OF QUANTUM`) is not shown on iOS
  (the path row replaces it); the physicist eyebrow with lifespan and nationality
  (`§ PHYSICIST · 1564–1642 · ITALIAN`) depends on `meta.eyebrow`; no native equation screen.
- **`PXMeasure.asideRailWidth`** is unused since the side panel replaced the aside rail (§7a).
- **Ad-hoc capsules** listed in §5.
