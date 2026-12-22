# 12 — Release plan: 1.1 (adaptive), 1.2 (Train), 1.3 (guides)

Written 2026-12-15 by the P11-0 planning session. Input:
[`11-web-parity-audit.md`](11-web-parity-audit.md). The session names below (P11-1, P11-B1, …) are kept as labels; the per-session prompt files were removed from the repo in December 2026; they are in git history at commit `2d55a4f` under `docs/ios/prompts/`.

---

## 0. Decisions and facts

### 0.1 Decisions the user made (2026-12-15)

| Question | Decision |
|---|---|
| Content delivery for figure guides and dictionary term articles | **Publish to Supabase.** New tables and a publish script in the web repo; the app reads them cache-then-network like `content_entries`. |
| Release scope | **Three releases.** 1.1 adaptive layout, foldable, iPad, Account dashboard, saved items, collision rules, Ask busy state. 1.2 Train and equations. 1.3 figure full view with guides, playback standard, dictionary articles. |
| Multiple windows on iPad | **In 1.1.** |
| Deployment target | **Stay on iOS 26.0.** Fold-aware extras sit behind `if #available(iOS 27.1, *)`. |

### 0.2 Facts established in this session

- **Toolchain:** Xcode 27.3 (27C47), iOS 27.3 SDK and simulator runtime.
- **The app builds.** `xcodebuild … -destination 'generic/platform=iOS Simulator' build`
  succeeded. Only warnings, chiefly `Text + Text` deprecated in iOS 26
  (`BlockListView.swift:212`, `InlineRunView.swift:95`, `AskProseView.swift:132`,
  `SpacetimeDiagramScene.swift:58`, `GalleryView.swift:850`).
- **`swift test` is flaky.** Every assertion passes, but in two of three runs
  one test bundle's `swiftpm-testing-helper` exits with **signal 11**: PXAskTests
  the first time, PXMathTests the second. The run then exits 1, with
  "Some test targets reported failures". The audit's "all suites pass" holds
  only for some runs. P11-1 step 0 triages this.
- **`simctl` hangs** (timed out at 30 and 45 s): the CoreSimulator service is
  stuck. No simulator was booted, so the foldable's live size classes are
  **not measured yet** (P11-1 records them).
- **The foldable is the "iPhone Duo"** simulator device type
  (`com.apple.CoreSimulator.SimDeviceType.iPhone-Duo`, model `iPhone19,4`,
  minimum runtime 27.1, product family 1 = iPhone idiom). Two built-in
  displays at @3x:

  | Display | Pixels | Points (portrait) | Points (landscape) |
  |---|---|---|---|
  | `primary` (cover, folded) | 1398 × 2034 | 466 × 678 | 678 × 466 |
  | `primary-1` (inner, unfolded) | 2007 × 2853 | 669 × 951 | 951 × 669 |

  The profile also carries a `resizable` display
  (`com.apple.CoreSimulator.display.resizableScene`), so the simulator can
  probably resize the scene freely. `DeviceSupportsEnhancedMultitasking` is
  false: no Stage Manager on the Duo.
- **Fold APIs need iOS 27.1.** Correction, 2026-12-22: the iOS 27.3 SDK also has them in SwiftUI
  (`GeometryProxy.reservedRegions(kind: .division)`, `ArrangementView`); the reader's side panel uses
  the first. In UIKit:
  - `UIView.ReservedRegion` with kinds `.division` ("where an element should
    divide into two separate regions", i.e. the crease) and `.occlusion`;
    `UIView.reservedRegions(kind:options:)`.
  - `UIArrangementViewController` with `UISplitArrangement` /
    `UIOverlayArrangement` and placements `.primary` / `.secondary`.
  - `UIHinge` / `UIHingeInteraction` (status `closed | partiallyOpen |
    fullyOpen`, angle). The header says: **"Don't use hinge updates for
    layout"**. Use arrangements or reserved regions.
  - Also new and relevant: `UITraitCollection.systemPrefersReducedResourceUsage`
    (iOS 27.0), a hint to throttle scenes.
- **iPad facts in audit §1.4 are confirmed** in `project.yml`:
  `TARGETED_DEVICE_FAMILY "1,2"`, `UIApplicationSupportsMultipleScenes: false`,
  all four iPad orientations, and portrait plus both landscapes on iPhone.
  `horizontalSizeClass` is read in `App/RootView.swift:53`,
  `App/Browse/BrowseTab.swift:15`, `App/Browse/TopicScreen.swift:27`,
  `PXBlocks/Views/BlockListView.swift:20`, `PXBlocks/Formula/FormulaView.swift:37`,
  `PXScenes/Scenes/relativity/RiemannVsFlatScene.swift:30` and `SceneLegend.swift:54`.
  `userInterfaceIdiom` is used nowhere.
- **Correction to audit §2.3 and §4: problems and equations are already in
  Supabase.** Migration `0010_problems_and_equations.sql` created `problems`,
  `problem_topic_links`, `problem_strings`, `equations` and `equation_strings`,
  all anon-readable. `scripts/content/publish-problems.ts`
  (`pnpm content:publish-problems`) fills them, and the web reads problem
  wording from `problem_strings` (`lib/problems/strings.ts`). How complete the
  live tables are was **not** checked: the Supabase connector was unauthorized
  in this session. Train is therefore close to Ready, with two caveats:
  (a) `steps_json` holds `canonicalExpr` and the correct choice, so the answers
  are world-readable today; (b) the row counts must be verified (P12-B1).
- **Still web-only:** figure guides (`lib/content/figure-guides.ts`, 127
  entries, wording in `messages/<locale>/scenes.json`) and term articles
  (`lib/content/term-articles/`, 38). Handled in P13-B1.
- **Ask busy state:** `app/api/ask/stream/route.ts:151` answers `429
  {error:"RATE_LIMITED", reason:"An answer is already in progress. …"}` with
  no `retry-after`. The app decodes this as `.rateLimited(reason:retryAfter:)`
  (`PXModel/AskAPIError.swift:16`). Telling it apart from a real rate limit
  would mean matching on the English `reason`, so P11-B1 adds an additive
  `code: "STREAM_IN_PROGRESS"` field.
- **Profile appearance:** avatars are `public/images/profile/avatars/<id>.webp`
  and covers come from `COVERS` in `lib/profile/appearance.ts`. Both are stored
  in `user_metadata` under `profile_avatar` / `profile_cover`. They are served
  from `https://physics.it.com/images/profile/...`, so no backend work is needed.

### 0.3 Why state is lost today on fold/unfold or resize

This is the core of the foldable work, so here it is precisely:

1. `BrowseTab.body` is `if sizeClass == .regular { NavigationSplitView { … } detail: { stack } } else { stack }`.
   When the size class flips, `stack` moves to a different position in the
   view tree. SwiftUI treats it as a new view: `path` survives (it lives on
   `BrowseTab`), but every pushed screen's `@State` is recreated.
   `TopicScreen.model` reloads and `scrollPosition` resets to the top.
2. `RootView.askSurface` has the same fork (`NavigationSplitView` vs
   `NavigationStack(path: $askPath)`). The draft and the stream survive
   because `AskViewModel` lives on `AppServices`, but the pushed transcript and
   the list scroll do not.
3. `TopicScreen` builds the article differently at regular width (an HStack
   with the aside rail, `TopicScreen.swift:128`). Every figure's scene `@State`
   is rebuilt, so a running simulation restarts.
4. `PlaygroundView` owns `@State private var model: PlaygroundModel`
   (`PlaygroundView.swift:27`). Any rebuild of its parent restarts the
   simulation.
5. `SceneCardFrame` presents `FullscreenFigure` by calling the same `content`
   builder again in a `.fullScreenCover` (`SceneCardFrame.swift:79`). The
   expanded scene is a new instance and starts from its initial state.
   The web's full view keeps the scene's state (`docs/figure-full-view.md` §1).

The rule that fixes all five: **never branch around a stateful subtree. Branch
only on sibling chrome, and keep long-lived state in models owned above the
branch.**

---

## 0.4 Progress (2026-12-16, branch `feat/you-dashboard` in the iOS repo)

Done, uncommitted, awaiting the user's visual checks:

- **P11-1 (slice):** `PXDesign/PXLayoutClass.swift` (`PXWidthClass`, `PXLayoutContext`, `.pxAdaptiveRoot()`, `.pxReadableContent()`), threshold tests (`Tests/PXDesignTests`), the source scan in `Tests/PXArchitectureTests/AdaptiveLayoutRulesTests.swift` (no idiom checks; `horizontalSizeClass` only in an allowlist whose package entries are named debt), Gallery `layout` probe. Live measurements of the Duo and iPad are still to be recorded in §1.3.
- **P11-2 (shell state, partial):** `App/Shell/WindowState.swift` owns the tab and the Browse, Ask and Profile navigation. Browse is a `NavigationSplitView` at every width. Ask is a plain stack at a compact width (list at the root, transcript pushed, so there is always a back button) and a split view at a regular width; the conversation lives on `AskViewModel`, so a fold or split resize keeps it and loses only the scroll position. Not done: `TopicScreen`'s own regular-width layout fork (§0.3 item 3), `SceneCardFrame` full view (item 5), the playground store (item 4), multi-window.
- **Shell:** three tabs at every width: Home, Ask, Profile (a tab bar, or three sidebar rows). Home replaced Browse's hub and absorbed Play (`13-home-design.md`, built 2026-12-16, uncommitted): playgrounds open as a cover over Home, their index is `browse/playgrounds`. Sidebar header shows the profile and plan usage; iPad sidebar customization is persisted.
- **P11-7 Profile (was the dashboard):** the web-style dashboard of cards was replaced by one native grouped list, `App/You/ProfileView.swift`: cover and avatar header (the editor writes name, picture and cover to the same `user_metadata` as the web), Saved, Account, Plan and Ask usage, About, Legal. Saved, Account (facts, Delete account, Sign out) and Plan (`PlanView.swift`, no orders list, R7 kept) push from it. Dropped on purpose: stat tiles, the Ask promo card, Continue reading, recent chats and training progress on this screen.
- **P11-8 Saved list:** `App/You/SavedView.swift` over `/api/saved`, one list at every width, kind filter in a toolbar menu, search, swipe or menu to remove. Saving non-topic items from their screens is **not** done yet.

## 1. Adaptive layout foundation

### 1.1 The model

A new file `PhysicsPackages/Sources/PXDesign/PXLayoutClass.swift`. It goes in
PXDesign so that PXBlocks, PXScenes, PXAsk and the app can all read it without a
new package edge:

```swift
public enum PXWidthClass: Int, Comparable, Sendable { case compact, medium, regular, wide }

public struct PXLayoutContext: Equatable, Sendable {
    public var width: CGFloat          // measured container width, points
    public var height: CGFloat
    public var widthClass: PXWidthClass
    public var isShort: Bool           // height < 500: phone landscape
    public var systemHorizontalSizeClass: UserInterfaceSizeClass?  // for system containers only
}

extension EnvironmentValues { @Entry public var pxLayout: PXLayoutContext = .fallback }

public struct PXAdaptiveRoot<Content: View>: View  // measures with onGeometryChange, injects \.pxLayout
public extension View { func pxAdaptiveRoot() -> some View }
```

Thresholds are measured widths in points. They are constants with doc
comments, never inlined:

| Class | Width | What lands here |
|---|---|---|
| `compact` | < 560 | iPhone portrait (375–440), **Duo folded portrait (466)**, iPad Slide Over, iPad 1/3 split, smallest Stage Manager windows |
| `medium` | 560 – 839 | **Duo unfolded portrait (669)**, Duo folded landscape (678, short), iPad 1/2 split (≈ 595–683), iPad mini portrait (744), mid Stage Manager windows |
| `regular` | 840 – 1179 | iPad portrait full width (820–1032), iPad 2/3 split, **Duo unfolded landscape (951)**, iPhone landscape (874–956, short) |
| `wide` | ≥ 1180 | iPad landscape full width (1180–1376), large Stage Manager windows, external display |

`isShort` (height < 500) marks phone landscape and the Duo folded in
landscape. Screens that need vertical room read it alongside the width class.

### 1.2 Rules

1. **Content layout reads `\.pxLayout` only.** No screen or package view reads
   `horizontalSizeClass` for its own layout. The one exception is system
   containers. `TabView(.sidebarAdaptable)` and `NavigationSplitView`
   collapse by the system size class, and we let them. So the shell follows
   the system and content follows measured width. The two can disagree:
   iPhone landscape is a compact size class but `regular` width. Content
   must look right in that case too.
2. **Measure the container, not the screen.** `PXAdaptiveRoot` is applied at
   the root and again inside each split view's detail column, so a reader in
   the detail column of a 1/2-split iPad gets the width it actually has.
3. **No device or idiom checks.** `PXArchitectureTests` gains a source scan
   that fails on `userInterfaceIdiom`, `UIDevice.current.model` and
   `horizontalSizeClass` outside an allowlist (`PXAdaptiveRoot`, the shell
   containers).
4. **No branching around stateful subtrees** (§0.3). A layout change may add or
   remove a sibling (a rail, a sidebar), resize or reorder by `Layout`, but it
   must not move the reader column, a scene, the playground or a navigation
   stack to a different structural position. When a stateful view truly must
   move, its state lives in a model owned above it.
5. **Animate class changes gently.** Wrap class-driven changes in
   `.animation(.smooth, value: layout.widthClass)`. Do not animate per point of
   width during a live resize (performance, §8).

### 1.3 Every main screen in every class

"System" means the shell's own behaviour (tab bar vs sidebar) under the system
size class. We do not control it.

| Screen | compact | medium | regular | wide | short (any width) |
|---|---|---|---|---|---|
| **Shell** | Tab bar | Tab bar or sidebar (system) | Sidebar (system) | Sidebar | Tab bar (system) |
| **Browse hub** | One column of cards | 2-column card grid | 2-column grid beside the system sidebar (library rows are sidebar tabs since 2026-12-20) | 3-column grid, max content 1100 | as width |
| **Branch / topic list** | List | 2-column grid of topic cards | 2-column grid | 3-column grid | as width |
| **Reader** | One column, asides inline at the end, figures full width | Centred column at `PXMeasure.readingWidth` (680), asides inline, figures up to 760 | Reading column + docked side panel from 760 pt (since 2026-12-22, replaces the aside rail; `20-design-reference.md` §7a) | Same | Figures capped at 80 % of viewport height |
| **Figure full view** (1.1: controls only; 1.3 adds the guide) | Figure on top, controls below, scroll | Figure on top, controls below | Figure leading ~60 %, controls (later guide) trailing panel | Same, panel ≥ 360 | Figure leading, controls trailing |
| **Ask** | Full-screen chat, history in the side panel | Full-screen chat where a size class is compact, else chat + trailing inspector | Chat + history in a trailing inspector (since 2026-12-20) | Same; sources two-up; composer capped at 760 | Full-screen chat; composer stays visible |
| **Play** | Full-bleed canvas, bottom glass cluster | Full-bleed, cluster bottom-trailing | Same + orbital info panel trailing | Same | Cluster moves to a trailing column |
| **Profile** | Grouped list: cover header, saved, account, plan, about, legal | Same | Same (system list margins) | Same | as width |
| **Paywall** | Full sheet: hero, included table, one plan, purchase bar pinned at the bottom | Form sheet (`.presentationSizing(.form)`), same single column, content max 680 | same | same | Same single column, scroll |
| **Onboarding** | Paged, full screen (no Skip since 2026-12-22) | Full screen where a size class is compact, else a centred form-sized card over the dimmed app (since 2026-12-20) | Centred card (`.presentationSizing(.form)`), laid out for the card's own width: picture on top, copy below | same | Full screen; illustration trailing, copy leading; copy scrolls if it cannot fit |
| **Sign-in** | Full sheet | Form sheet, max 480 | same | same | Scrolls; buttons never clipped |

Device mapping, for the verification matrix (§7):

| Configuration | Expected class |
|---|---|
| iPhone 17e / 17 Pro portrait | compact |
| iPhone 17 Pro Max landscape | regular, short |
| iPhone Duo folded, portrait / landscape | compact / medium, short |
| iPhone Duo unfolded, portrait / landscape | medium / regular |
| iPad mini (A20 Pro) portrait / landscape | medium / regular |
| iPad Pro 13-inch (M5) 1/3, 1/2, 2/3, full landscape | compact, medium, regular, wide |
| iPad Stage Manager window, dragged from smallest to largest | crosses all four, state kept |

The P11-1 Gallery probe will show the measured values. If any differs, update
this table rather than the thresholds, unless a layout looks wrong.

---

## 2. Foldable iPhone (iPhone Duo)

### 2.1 What must survive fold and unfold

| State | Owner after 1.1 | How it survives |
|---|---|---|
| Navigation stack and selection (all tabs) | `WindowState` (P11-2, per window from P11-10) | Paths live above the shell branch; the shell has one structural identity |
| Reader article and scroll position | `ReaderSessionStore` on `AppServices`, keyed by topic id | `TopicModel` cached per topic; scroll anchored to a block id with `ScrollPosition(id:)`, not an offset (offsets change with width) |
| Playing inline scene | Scene view keeps its identity (rule 4); `SceneCardFrame` stays in place | No subtree branching in `TopicScreen` |
| Expanded figure | `SceneHost` state box shared by the card and the full view (P11-3) | The full view shows the same state, not a new instance |
| Ask draft and in-flight stream | `AskViewModel` (already on services; per window from P11-10) | Unchanged; the transcript route survives via `WindowState.askPath` |
| Playground simulation | `PlaygroundSessionStore` (P11-2), keyed by `PlaygroundID` | `PlaygroundView` takes the model as an input instead of owning it |
| Sheets (sign-in, paywall, entry sheet) | Presentation state above the branch | Must stay presented across the change |

### 2.2 Fold-aware extras (iOS 27.1+, P11-5)

- `PXFoldRegionReader` in the app target (UIKit bridge; the app can import
  UIKit, packages stay pure SwiftUI): a `UIViewRepresentable` whose view
  reads `reservedRegions(kind: .division)` in `layoutSubviews` and
  `traitCollectionDidChange`. It publishes `PXFoldRegion?` (a frame in the
  root view's coordinate space) into `\.pxFold`, which is defined in PXDesign
  as a plain value. On iOS 26.x it always publishes `nil`.
- Uses, only when a `.division` region is active:
  - **Figure full view and Play:** canvas on one side of the crease,
    controls on the other; never a slider across it.
  - **Reader:** the side panel's edge sits on the crease (2026-12-22, in
    `PXReaderPanelRule`, through SwiftUI, with no `PXFoldRegionReader`). The
    text column itself does not move.
  - **Ask:** the composer must not sit on the crease. Pad if it would.
- Do not use `UIHingeInteraction` for layout (the header forbids it). No
  hinge-angle features in 1.1.
- `UIArrangementViewController` is not adopted: SwiftUI's split views already
  arrange columns, and wrapping the shell in UIKit would undo the SwiftUI
  shell. Revisit if the reserved-region approach looks wrong on device.

### 2.3 Testing

- **Simulator:** the iPhone Duo device type on the iOS 27.3 runtime. P11-1
  must find out how to switch displays: a Simulator menu item (likely
  *Device ▸ Fold / Unfold*), or `xcrun simctl` display commands. It records the
  answer in `ios/AGENTS.md` under Verify. The user does the visual checks.
- **What needs a real device:** whether the inner screen reports a
  `.division` region when half-open and when flat; posture transition timing
  (does the scene get a size change mid-animation?); 120 Hz vs 60 Hz (the
  simulator profile says 60); thermal behaviour of scenes on the large inner
  screen; one-handed reach on the cover screen. Keep these in a "device
  checks" list in the P11-12 release notes. If no device is available, ship
  on simulator evidence plus the width-only fallback, which holds whatever
  the device reports.

---

## 3. iPad

### 3.1 What P8-1 left undone

- One shared width model. P8-1 forked per screen on the size class.
- State across Split View and Stage Manager resizes (same root cause as §0.3).
- Hub and branch grids: P8-1 kept the phone list layout in the detail column.
- Arrow keys in Browse lists were specified but only list focus works; reader
  prev/next has no keys.
- A hardware-keyboard command menu: only ⌘N and ⌘↩ exist.
- Pointer: hover effects on cards and figure controls; pointer-driven scrubbing.
- Screenshot audit across 1/3, 1/2, 2/3: never redone after P9/P10 changed screens.

### 3.2 Figure full view on iPad

In 1.1 (P11-3), the full view becomes a real two-pane layout at `regular`/`wide`:
the figure leading with its live state preserved, the controls trailing in a
panel. In 1.3 the guide panel joins the controls, mirroring the web: prose
before and after, readouts, controls, formulas, try steps, links. Pointer
hover over a readout highlights the matching guide item and the reverse; on
touch, a tap does the same. The web's hover contract is in
`docs/figure-full-view.md` §4.

### 3.3 Keyboard, pointer, menus (P11-9)

- `.commands` with `CommandMenu`s: **File** (New Chat ⌘N, New Window ⌥⌘N,
  Close Window ⌘W), **Go** (Browse ⌘1, Ask ⌘2, Play ⌘3, Account ⌘4, Back ⌘[,
  Quick Open ⌘K), **Edit ▸ Find** ⌘F (focus the current screen's search
  field), **Reader** (Previous Topic ⌥⌘←, Next Topic ⌥⌘→, Text Size ⌘+/⌘−,
  Save ⌘S), **Figure** (Expand ⌘↩ when a figure has focus, Replay ⌘R, Play/Pause Space).
- ⌘K quick open: a palette over the current window, backed by
  `PXModel/TaxonomySearch.run(tree:query:)` (topics, branches) plus the
  glossary and physicist indexes already in `BrowseModel`.
- Arrow keys: Browse lists and grids move focus (`.focusable()` +
  `.onKeyPress`); Return opens.
- Pointer: `.hoverEffect(.highlight)` on cards; `.pointerStyle` on canvas
  drag targets; the playground already handles indirect pointer input
  (P8-1), so re-verify it.

### 3.4 Multiple windows (in 1.1: P11-10, P11-11)

- `UIApplicationSupportsMultipleScenes: true` in `project.yml` (the
  `info.properties` block), then `xcodegen generate`.
- `PhysicsExplainedApp`: one shared `AppServices` (auth, repositories,
  caches, purchases, `AskConversationsModel`). A `WindowGroup(for: WindowRoute.self)`
  creates per-window state.
- **`WindowState`** (new, `@MainActor @Observable`, App target): selected tab,
  Browse path, Ask path, opened playground, its own **`AskViewModel`**.
  `AskViewModel` is single-live-thread today and sits on `AppServices`. It
  moves to `WindowState`, so two windows can show two chats. The server
  allows one stream per user, which is why the busy state (P11-6) must land first.
- **Restoration:** `@SceneStorage` holds a small Codable `WindowSnapshot`
  (tab, routes as stable ids, topic id + scroll anchor block id, conversation
  id, playground id). Not the models themselves.
- **Opening windows:** "Open in New Window" in the topic actions menu, the
  conversation list context menu, the figure card menu (opens the figure's
  topic scrolled to it) and the playground index. Use `openWindow(value:)`.
  Topics and conversations become draggable to the screen edge
  (`.draggable` with a `Transferable` `WindowRoute`).
- Deep links (`physicsexplained://…`) go to the frontmost window.
- On iPhone and the Duo there is still only one window. Nothing here may change iPhone behaviour.

---

## 4. Web parity, ordered

| # | Item | Release | Status | Session |
|---|---|---|---|---|
| 1 | Ask busy state (`STREAM_IN_PROGRESS`) | 1.1 | Ready after a one-line additive field | P11-B1 → P11-6 |
| 2 | Orbital playground collision rules (`lib/physics/collisions.ts`) | 1.1 | Native | P11-6 |
| 3 | Account dashboard: profile card (avatar, cover, plan, member since), stats (saved, problems solved, Ask), continue reading (local), saved preview, Ask card with usage and latest conversations | 1.1 | Ready (`user_metadata`, `/api/saved`, `/api/train/progress`, conversations API, local recents) | P11-7 |
| 4 | Saved items beyond topics: save figures, terms, physicists from their screens; Saved list | 1.1 | Ready (`/api/saved`, kinds `dictionary`, `figure`, `equation`, `physicist`, `problem`) | P11-8 |
| 5 | Figure full view keeps state, two-pane at regular width | 1.1 | Native | P11-3 |
| 6 | Train catalogue, problem player (numeric, choice, formula, reveal, self-rating), next up on the dashboard | 1.2 | Ready for content (Supabase 0010 tables) once P12-B1 verifies and hides answers; check and progress endpoints Ready | P12-B1 → P12-x |
| 7 | Photo OCR of handwritten work | 1.2 | Ready (`/api/problems/ocr`) | P12-x |
| 8 | Equations screens | 1.2 | Ready (`equations`, `equation_strings`) | P12-x |
| 9 | Scene playback standard (play once, replay, loop, reduced motion, nothing offscreen) | 1.3 | Native | P13-x |
| 10 | Figure guides beside the figure | 1.3 | Needs API → P13-B1 (Supabase) | P13-B1 → P13-x |
| 11 | Dictionary term articles | 1.3 | Needs API → P13-B1 (Supabase) | P13-B1 → P13-x |
| 12 | Re-ports of converted figure families (kinematics, conservation, Coulomb, field) | 1.3+ | Native | P13-x |
| — | Spacecraft globe, black hole, Hebrew/RTL, widgets, Handoff, Pencil | later | — | not planned here |

Saved items in 1.1 that point at content the app cannot show yet (`problem`,
`equation`) are listed with their title and open the web page in Safari. That
is allowed: R7 bans only payment links out. They become native in 1.2.

---

## 5. Backend work (web repo and Supabase)

Each backend session follows the web repo's `AGENTS.md`: stage by path (other
sessions share the working tree), never `git add -A`, never build beside a
running dev server, keep the Business OS routes' response shapes
(`app/api/internal/business-os/*`, `app/api/business-os/v1/*`) unchanged, and
number new migrations after `0021`, taking the next free number when the
session runs.

| Session | Release | Content | Blocks |
|---|---|---|---|
| **P11-B1** | 1.1 | Additive `code: "STREAM_IN_PROGRESS"` on the one-stream 429; a vitest for it; record the live row counts of `problems`, `problem_strings`, `equations`, `equation_strings`, `saved_items` (read-only); confirm profile image URLs serve publicly; update `docs/ios/02-api-contracts.md` | P11-6, P11-7, P11-8 |
| **P12-B1** | 1.2 | Make the problem tables complete and safe for a native client: publish every registry problem and string (47 today), make sure choice text and `answer.kind` reach Supabase, and stop serving answers to anon. Add migration `00xx_problems_public.sql`: a `problems_public` view without `canonicalExpr` or `answer.correct`, the anon grant moved to it, and server code switched to the service client. Document the Train contract in `02-api-contracts.md` | All 1.2 iOS sessions |
| **P13-B1** | 1.3 | Migration `00xx_figure_guides_and_terms.sql`: `figure_guides` (scene id → structure JSON) and `figure_guide_strings` (scene, locale → wording JSON), anon-readable; term articles published as `content_entries` with a new `kind = 'term'` (check the `kind` constraint) or their own table if the block shape does not fit. A `scripts/content/publish-guides.ts` (+ `pnpm content:publish-guides`) and term publishing in `publish.ts`. Contract in `02-api-contracts.md` | All 1.3 guide and dictionary sessions |

Prompts for P12-B1 and P13-B1 are written now. They do not depend on the iOS
layout work and can run any time before their releases.

---

## 6. Session breakdown

Each session ends buildable (fast + slow loop green) and demonstrable on a
simulator. Branch per session: `feat/p11-<n>-<slug>` off `main`. The user merges.

### Release 1.1 (13 sessions)

| Phase | Session | Prompt | Depends on |
|---|---|---|---|
| A Foundation | P11-1 Layout foundation, Gallery probe, Duo facts, test-crash triage | `P11-1-layout-foundation.md` | — |
| | P11-2 State survives resize and fold | `P11-2-state-survives-resize.md` | P11-1 |
| B Screens | P11-3 Browse, reader and figure full view layouts | `P11-3-browse-reader-figure-layouts.md` | P11-2 |
| | P11-4 Ask, Play, Account shell, Paywall, Onboarding, Sign-in layouts | `P11-4-ask-play-flows-layouts.md` | P11-2 |
| | P11-5 Fold-aware extras (iOS 27.1) and the Duo test protocol | `P11-5-foldable-fold-aware.md` | P11-3, P11-4 |
| C Parity | P11-B1 Web: Ask busy code, content and image checks | `P11-B1-web-ask-busy-and-checks.md` | — (any time) |
| | P11-6 Ask busy state + collision rules port | `P11-6-ask-busy-and-collisions.md` | P11-B1 |
| | P11-7 Account dashboard | `P11-7-account-dashboard.md` | P11-4, P11-B1 |
| | P11-8 Saved items | `P11-8-saved-items.md` | P11-7 |
| D iPad | P11-9 Keyboard, pointer, menus, quick open | `P11-9-ipad-keyboard-pointer-menus.md` | P11-3, P11-4 |
| | P11-10 Multiple windows: per-window state and restoration | `P11-10-multi-window-state.md` | P11-2, P11-6 |
| | P11-11 Multiple windows: open in new window, drag to open | `P11-11-multi-window-open.md` | P11-10, P11-9 |
| E Release | P11-12 QA matrix, version, screenshots, What's New, submission | `P11-12-release-1-1.md` | all of 1.1 |

P11-3 and P11-4 can run in parallel (different files). P11-B1 can run now.
P11-6 and P11-9 are independent of each other.

### Release 1.2 (Train): P12-B1 + about 5 iOS sessions

P12-B1 problems delivery (prompt written). Then: P12-1 problem models and
`ProblemRepository` (GRDB cache, `TrainAPI` for check, progress, OCR; the list cache
landed 2026-12-21 as `PXAPI/ProblemListCache.swift`, read by `PracticeStore`); P12-2
Train catalogue + dashboard Next up; P12-3 problem player (numeric and
choice steps, reveal, self-rating, hints, walkthrough); P12-4 native formula
input (math keyboard, SwiftMath preview); P12-5 camera OCR, equations
screens, release 1.2. **Write their prompts in a short P12-0 session after
1.1 ships**: they build on `PXLayoutContext`, `WindowState` and the saved
items API, whose final shape 1.1 decides.

### Release 1.3 (Guides): P13-B1 + about 5 iOS sessions

P13-B1 guides and terms backend (prompt written). Then: P13-1 scene playback
standard in PXScenes (`ScenePlayback`: play once on appear, hold last frame,
replay, loop, reduced motion); P13-2 guide models + repository; P13-3 guide
panel in the full view with hover/tap linking; P13-4 dictionary article
screens; P13-5 first figure-family re-ports + release 1.3. Prompts come from a
P13-0 session after 1.2.

---

## 7. Verification

Every session runs:

```bash
cd /Volumes/RomanSSD/physics/ios
swift build --package-path PhysicsPackages
swift test  --package-path PhysicsPackages          # see P11-1 for the signal-11 flake
xcodebuild -project PhysicsExplained.xcodeproj -scheme PhysicsExplained \
  -destination 'platform=iOS Simulator,name=iPhone 17 Pro' -skipMacroValidation build
```

If `simctl` hangs, stop and ask the user to restart CoreSimulator
(`killall -9 com.apple.CoreSimulator.CoreSimulatorService`). If no simulator
can boot, `-destination 'generic/platform=iOS Simulator'` still proves the
build.

**Simulators for 1.1** (create the missing ones with `xcrun simctl create`):
iPhone 17e, iPhone 17 Pro, iPhone 17 Pro Max, **iPhone Duo**, iPad mini
(A20 Pro), iPad Pro 13-inch (M5). The user does the visual checks. Each
prompt ends with the screens and deep links to check, not with an automated
screenshot pass.

Deep links that exist today: `physicsexplained://tab/<browse|ask|play|account>`,
`…://browse/branch/<slug>`, `…://browse/topic/<branch>/<slug>`,
`…://play/<slug>`, `…://gallery/scene/<id>`, `…://gallery/section/<name>`.
New in 1.1: `…://gallery/section/layout` (P11-1),
`…://tab/profile` showing Profile (P11-7), `…://profile/saved` (P11-8).

**The resize drill** (used by P11-2 onward). On each device: open
`physicsexplained://browse/topic/classical-mechanics/energy-and-work`, scroll to
the third figure, start it, then fold/unfold (Duo), rotate (phones), or step
through 1/3 → 1/2 → 2/3 → full and drag a Stage Manager window (iPad). Pass:
same article, same scroll anchor, figure still running, sheet still open,
Ask draft still there.

---

## 8. Risks

| # | Risk | Mitigation |
|---|---|---|
| 1 | **Fold behaviour unverified on hardware.** Reserved regions, posture timing and the Duo's size classes are known only from SDK headers and the simulator profile | Width-only layout is the baseline and works without fold APIs. Fold extras are additive and behind `#available(iOS 27.1, *)`. Keep the device-checks list (§2.3) |
| 2 | **Multiple windows multiply Ask state.** Two windows mean two `AskViewModel`s, but the server allows one stream per user | Busy state (P11-6) lands before P11-10. Sending in window B while A streams shows "An answer is already in progress" without spending a question. Conversations list shared and refreshed on stream end |
| 3 | **Scene performance at large sizes and during live resize.** Canvas cost grows with area; Stage Manager drags resize every frame | Scenes draw in a fixed logical space scaled by `SceneGeometry`. During a live resize (P11-2 detects consecutive size changes within 150 ms) the ticker pauses or drops to 30 Hz. Honour `systemPrefersReducedResourceUsage` (iOS 27.0, behind `#available`). Measure with `PXSceneFrameMeter` on iPad Pro 13" full width |
| 4 | **State restoration bugs** (stale ids after content changes) | `WindowSnapshot` stores ids; resolving goes through the same taxonomy gate as deep links, and unknown ids drop to the tab root |
| 5 | **API availability.** Every fold API is 27.1; the floor is 26.0 | Availability checks; a CI-style test that the app compiles with `IPHONEOS_DEPLOYMENT_TARGET=26.0` (the default build already does) |
| 6 | **Flaky test crash** (signal 11 in the testing helper) | P11-1 step 0: rerun with `--no-parallel`, find the crashing test, fix it or file it with a reproducer. Do not leave red-on-and-off runs, or later sessions cannot trust the fast loop |
| 7 | **App Review.** Multi-window apps must restore cleanly and not crash on scene disconnect; screenshots for new device sizes may be required; the Duo may have its own screenshot class | P11-12 checks App Store Connect's current screenshot specs. Review notes say multi-window is iPad-only |
| 8 | **Answers readable by anon** in `problems.steps_json` today (web issue) | P12-B1 fixes it before 1.2 ships. 1.1 does not read those tables beyond titles |
| 9 | **Shared web working tree** | Backend prompts stage by path and do not build beside a dev server |
| 10 | **Scope creep in 1.1** (13 sessions) | Multi-window is the first thing to cut to 1.1.1 if the release slips. P11-10/11 are last before release on purpose |

---

## 9. Release mechanics (1.1)

- `project.yml`: `MARKETING_VERSION: "1.1.0"`, `CURRENT_PROJECT_VERSION: "3"`
  (1.0.1 is build 2). Bump only in P11-12. Regenerate with `xcodegen`.
- `UIApplicationSupportsMultipleScenes: true` (P11-10).
- **Screenshots:** the existing 6.9" iPhone and 13" iPad sets, re-shot for the new
  dashboard and the iPad two-pane figure view. Check App Store Connect for a
  foldable screenshot class: the Duo's native resolutions are 1398×2034
  (cover) and 2007×2853 (inner). Store assets live in `docs/ios/store/`.
- **What's New (draft, for the user to edit):**

  > Physics.explained now fits every screen. On iPad, open topics and chats in
  > their own windows and use the keyboard to get around (⌘K to jump anywhere).
  > On foldable iPhone, fold and unfold without losing your place. Your Account
  > is now a dashboard with your saved items and where you left off. You can
  > also save figures, terms and physicists. Plus: the orbital playground uses
  > the website's new collision rules, and Ask tells you when an answer is
  > already running on another device.

- Review notes: multi-window is iPad-only; no external payment links (R7);
  test account unchanged from 1.0.1 (`09-go-live.md`).
