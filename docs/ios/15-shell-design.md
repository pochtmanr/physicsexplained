# 15 — App shell: split tab bar, Search, full-screen Ask (2026-12-17)

## What changed

The three equal tabs (Home, Ask, Profile) became the split bar Apple's own iOS 26 apps use.

| Part | Now |
|---|---|
| Leading group | **Home** and **Ask** (Train was here 2026-12-19 to 12-20; it is a card on Home now) |
| Trailing, detached | **Search** (`Tab(value: .search, role: .search)`), a shortcut rather than a place: one tap turns the bar into the search field with the keyboard up (`.tabViewSearchActivation(.searchTabSelection)`). ⌘F does the same |
| Ask on a phone | A full-screen chat: the tab bar hidden, Back at the top leading corner, the history drawer button at the top trailing corner |
| Profile | Not a tab. The avatar in Home's top corner opens it as a sheet |
| Home | Lost its search field; search is the Search tab |

Decisions by the user: Home + Ask on the left, Search on the right; Profile as a sheet.
Train joined the leading group on 2026-12-19 and left it on 2026-12-20: the owner judged it
not a priority tab and moved it to a gold card on Home (`13-home-design.md`, "Changed 2026-12-20").

## Train

`App/Train/`. `TrainView` is `BrowseRoute.train` on Home's stack, pushed from the Train
card on Home (which it zooms out of), the Train row of the navigation menu and the iPad
sidebar, `tab/train` and `browse/train`. A topic opened from a problem is the same screen
as anywhere else. It lists every problem in `lib/content/problems.ts` in the
web's `/train` order: a progress header (solved of total), "Next up", difficulty chips,
then branch → module → topic from the taxonomy, with a magenta "Coming soon" row for a
topic that is announced but not published, or published without problems.

A problem is `BrowseRoute.problem(id:)` → `ProblemScreen`, which plays it natively from
`GET /api/problems/<id>` (answer-free; `lib/problems/client-payload.ts`) and checks each
step with `POST /api/problems/<id>/check`, with the bearer when signed in and without a
token when not. Steps open in order: options show the `why` line after a wrong pick;
numbers and formulas get a field with symbol keys, units, Check, Hint and Show me (then
"Did you have it?"). Finishing opens the walkthrough. Prev and Next swap the problem in
place. Settled steps are kept on the device (`TrainProgressStore`, defaults key
`px.train.progress.v1`), and a problem counts as solved when its final step was answered
here or `GET /api/train/progress` says so. If the route cannot serve a problem, or it does
not decode, `ProblemUnavailableView` says "Coming soon to the app" with "Open on the web".

Problems open the same screen from a topic's Exercises section (`TopicScreen.openProblem`),
a saved problem (`SavedCard`), an in-article link `/<branch>/<topic>/problems/<id>`
(`WebPathRoute.problem`) and the deep link `browse/problem/<id>`.

The default Liquid Glass bar is kept (03 §4). Nothing here draws a custom bar.

## Ask without the bar

The `TabView` is bound straight to `WindowState.selectedTab` and every tab is a real page. Do not give it a derived selection or draw a tab's content as an overlay: the first version did both (the bar never reported Ask, and the chat slid in over it), and each tap made the system switch to Ask's page and be forced back, so Home was visibly re-shown under the moving chat.

- **Compact.** Ask's page is `askFullScreen` (`AskDrawerContainer` with the chat's `NavigationStack`) with `.toolbarVisibility(.hidden, for: .tabBar)`. Back (`WindowState.leaveAsk()`) selects `lastContentTab`, the tab the reader was on before. The transition is the system's tab switch.
- **Regular.** Ask is a sidebar row: `askSplit`, the history beside the chat, as in `14-ask-design.md`.

## Search

Files: `App/Search/` (screens), `PXModel/SearchIndex.swift` (ranking and recent searches, tested in `PXModelTests/SearchIndexTests.swift`).

**Nothing typed** (`SearchLanding`): recent queries as chips, recently opened results and Continue reading, or one line saying what the field finds. Nothing else: the ways into the library are on Home.

**A query** (`SearchResultsView`): scope chips with counts, a Top hit card, an **Ask "…"** card, then results grouped by kind. With no results, the Ask card is the next step. The Ask card seeds the composer and never sends: an answer costs a question from the reader's plan.

**Ranking** (`SearchIndex`), over topics, dictionary terms, physicists and playgrounds together:

1. Every word of the query must match somewhere in the candidate.
2. Where it matches: the title or an alias, then the detail line, then the context (branch, module, category).
3. How it matches: the whole title, the start of the title, the start of a word, inside a word.
4. A word of five or more letters may be one slip (insert, delete, substitute, swap) from a title word. Fuzzy matches rank under exact ones and are never the Top hit.
5. Ties keep library order. Each kind is capped at 24.

Search is local: the taxonomy and both indexes are cached, so it works offline. It matches names and summaries, not essay text; there is no server search endpoint.

Results push onto the Search tab's own stack (`WindowState.searchPath`) through `BrowseDestination`, the same destination switch Home's stack uses. A playground opens over Home (`WindowState.open`), where the cover lives.

## Profile

`ProfileTab` (the name is from when it was a tab) is presented by `RootView` as a `.page` sheet from `WindowState.isProfilePresented`. `showProfile(_:)` opens it at its root or on Saved, Account or Plan. At a regular width the sidebar's header chip opens the same sheet. Opening a saved item closes the sheet and goes to Home.

## Deep links

| Link | Lands on |
|---|---|
| `tab/home`, `tab/ask`, `tab/search` | The tab (Ask: the chat, drawer closed) |
| `tab/train` (and `tab/problems`), `browse/train` | The practice catalogue, pushed on Home |
| `browse/problem/<id>` | One practice problem, over Home |
| `search?q=<text>` | Search with the field filled |
| `tab/profile`, `profile/<saved\|account\|plan>`, older `tab/you`, `you/...` | The Profile sheet |
| `ask/new`, `ask/history` | As before |

## To check on a device

- Bar: Home + Ask grouped, Search detached; tapping between Home and Ask shows no flicker and no Home sliding in underneath.
- Ask: no bar; Back (top leading) returns to Home, and to Search when opened from there; history by the top trailing button and by a swipe from the trailing edge.
- Search button: the bar becomes the field with the keyboard up at once.
- Search: `search?q=entr`, `noether`, `pendlum` (a typo), a miss; the Ask card.
- iPad and unfolded Duo: sidebar rows Home, Ask, Search; resize across compact and regular while in Ask.

## Changed 2026-12-17: navigation panel, Profile as a page

Supersedes "Profile as a sheet" above for a phone.

- **Home is a plain `NavigationStack`** (`BrowseTab`), not a `NavigationSplitView`: collapsed, the split view kept its sidebar ("Library") as a hidden screen under Home, which the Home tab popped to and Home's Back button led to.
- **Navigation panel** (`HomeMenu` in `SidePanelContainer`, `WindowState.isMenuOpen`): opened by the reader's avatar at Home's top trailing corner or a swipe in from the trailing edge. Groups: Browse (Home, The Library, Dictionary, Physicists, Playgrounds) at the top; at the foot, Saved, Profile and Subscription above the reader's card, which shows the name and the plan, not usage. The panel is an overlay; the stack under it is not transformed. The tab bar hides while it is open, and it closes on any tab change, deep link or playground.
- **Profile** is a page over Home on a phone, reached from the panel, with the same avatar in its corner. Tapping the Home tab again closes it. With both size classes regular the library sidebar sits beside Home and Profile is still a sheet from the sidebar's header.
- **Ask opens by a tap only** (tab bar, Home card). The trailing-edge swipe is the panel on Home and the history drawer inside Ask; the leading edge is always the system back swipe.
- **Ask is full screen** wherever either size class is compact, so a large phone on its side does not get the split view.
- **Scroll edges:** every scroll view fades into the system soft blur at the top and bottom (`scrollEdgeEffectStyle(.soft)`, set once on the `TabView` in `RootView`). Home has no collapsing large title: "Home" is the first line of the page and scrolls away; the bar holds the avatar alone.
- **One side panel** (later the same day): `SidePanelContainer` moved to `PXDesign/Components/PXSidePanel.swift` and Ask's history uses it too (`14-ask-design.md`). In Ask a swipe in from the leading edge is Back.
- **The panel is a layer under the screen** (2026-12-18): `PXSidePanel` is drawn once, by `RootView`, around the whole `TabView`. Opening it slides the screen, tab bar included, to the leading side as a rounded card, with the panel on `PXColors.panelBg` underneath (`HomeMenu` on Home, the chat history in Ask). Home no longer hides the tab bar while the menu is open: the bar travels with the card. The opening strip at the trailing edge leaves the bottom 96 pt alone (the search button, the composer's send button). The numbers of the push are `PXSidePanelGeometry`. Beside the iPad sidebar and in Ask's split view the panel is off and nothing is transformed.
- **The card casts a shadow, and a toggle no longer rebuilds the tabs** (2026-12-18, later): the moved screen is the main layer. Its round corners, its shadow on the panel and a hairline are one static canvas over its trailing edge (`PXCardTrailingEdge`), drawn once and moved with the card; the tab view itself is never masked or given `.shadow`. The full-window ground layer under the card is gone: the panel's own background is the only thing beneath. `PXSidePanel` must not read its `isOpen` binding in `init`: the init runs inside `RootView.body`, so that read made `RootView` observe `isMenuOpen` and `isAskHistoryOpen` and rebuild the whole tab view on the frame each slide began, which was the hitch on open and close. The panel's rows are disabled only during a drag that began on the panel.

## Changed 2026-12-20: one sidebar on iPad

Supersedes "the library sidebar sits beside Home" and Ask's split view above.

On iPad the shell had three leading surfaces at once: the system sidebar of the tab view (Home, Ask, Search), our own `BrowseSidebar` beside Home (Home again, the index screens, the whole branch → module → topic tree) and Ask's `NavigationSplitView` history column. Now there is one, the system's, as in Apple's Music and Podcasts.

| Where | Navigation | Library screens | Ask | Profile |
|---|---|---|---|---|
| iPhone portrait and landscape, Duo folded, iPad Slide Over and narrow splits | Tab bar: Home, Ask · Search | Navigation panel (`HomeMenu`), pushed on Home | Full screen, history in the side panel | Page over Home |
| iPad full width and wide splits, Duo unfolded if the system offers a sidebar | System sidebar, shown at launch (`.defaultAdaptableTabBarPlacement(.sidebar)`); the iPadOS top tab bar when the reader hides it | Sidebar rows, each a tab with its own stack | Chat fills the area, history in a trailing `.inspector` (Chats button, ⌘\\) | Sheet, from the chip in the sidebar's bottom bar |

- **Sidebar:** Home, Ask, Search; a **Library** section (The Library, Dictionary, Physicists, Playgrounds, Train, Highlights, Saved when signed in). No branches: the owner judged them not needed there (2026-12-20); they are on The Library page. The section is built only when `WindowState.hasSidebar` is true: on an iPhone `.tabPlacement(.sidebarOnly)` alone did not keep its rows out of the tab bar. A tab bar only ever shows Home, Ask and Search. `ShellTab.library(_:)` (PXModel `ShellRouting.swift`); the stacks are `WindowState.sectionPaths`, rooted at `ShellTab.rootRoute` and drawn by `BrowseDestination`, the switch Home and Search use.
- **Home** is its stack alone at every width (`BrowseTab`); `BrowseSidebar` is gone. Deep links and in-article links push on Home. **Changed 2026-12-21:** beside a sidebar, a library screen pushed straight onto Home's root (the Train, Library and Play cards, the Dictionary card, "See all physicists", `tab/train`, `tab/play`) selects its sidebar row instead (`WindowState.browsePath` `didSet`, `showSection`), so there is one copy and the sidebar shows where the reader is. Saved is left out (it needs an account). iPhone is unchanged.
- **Which layout:** `WindowState.hasSidebar`, written by `SidebarAvailabilityProbe` from inside each tab: `isTabViewSidebarAvailable` on iOS 27 (right for the Duo whichever way the system treats it), both size classes regular on iOS 26. The menu panel, Home's avatar button, Profile-as-page and Ask's full-screen chat (`askIsFullScreen`, from 2026-12-21) all follow it. `WindowState.init` seeds it from the scene's size classes so an iPad does not draw one frame of the phone layout at launch.
- **Losing the sidebar** (a split narrowed, a fold) while on a sidebar row moves to Home with the row's root and its stack pushed, so the place is kept.
- **Ask** is one structure at every width (`RootView.askPage`): the stack, an inspector bound to `isAskHistoryOpen` where Ask is not full screen, the tab bar hidden where it is. The chat is not rebuilt on a fold or resize. The flag resets when Ask changes between full screen and not.
- **Playgrounds** are presented by `RootView` over whichever tab is in front; a link out of one pushes on that tab's stack (`WindowState.pushOnCurrentStack`).
- Not done: fold-crease layout outside the reader's side panel (below), pinning library rows into the iPad top bar, multiple windows.

## Changed 2026-12-20: the introduction as a card on iPad

- **One presentation** (`App/Onboarding/OnboardingGate.swift`): a `.sheet` with `.presentationSizing(.form)`, `.interactiveDismissDisabled()` and `.presentationCompactAdaptation(horizontal: .fullScreenCover, vertical: .fullScreenCover)`. Where both size classes are regular (iPad full screen and wide splits, an unfolded Duo that reports regular/regular) the intro is a centred card over the dimmed app; wherever either is compact (iPhone either way up, the Duo folded, a narrow split) the system shows the same sheet full screen. Resizing a Stage Manager window or a split switches between the two live.
- **The card in view** lives in the gate (`page`, passed to `OnboardingView` as a binding), so changing shape keeps the reader's place. A new intro version starts again at the first card.
- **Completion** is still written only by the finish callback; the presentation is derived from `completedVersion` and nothing writes back through it.
- **Inside**, `OnboardingView` lays out for the space it is given (the card's or the screen's), never which presentation it is in. A form card is taller than wide, so it takes the tall layout: picture on top, copy below. Sign-in on the last card opens from inside the card.
- **Added:** Skip (glass capsule, top trailing, every card but the last; it finishes the intro like "Start reading"); copy that scrolls rather than clips at accessibility text sizes or on a phone on its side; VoiceOver hints on the buttons, the page indicator as one adjustable "Introduction page, n of 3".
- **To check on a device:** reinstall the app (Profile no longer has a "Repeat introduction" row, 2026-12-23). iPad portrait and landscape (card), drag a Stage Manager window narrow and back (card to full screen, same card), iPhone portrait and landscape, the largest accessibility text size.


## Changed 2026-12-22

- **No Edit button on the iPad sidebar.** `tabViewCustomization` and the customization ids are gone: every row was locked, so the system's Edit had nothing to edit.
- **Signed-out sidebar foot:** `SidebarProfileChip` is a soft accent card (icon tile, "Sign in", one line, chevron). It opens Profile. The phone's navigation panel shows the same card.
- **Introduction:** no Skip on any card. The network picture is on card 1, the pillars on card 3.

## Changed 2026-12-22: the reader's side panel, and dark introductions

- **Side panel:** each stack (Home, Search, every Library section) has a `ReaderPanelModel` in `WindowState.readerPanel(for:)`, drawn by `readerPanelHost` outside its `NavigationStack`: a trailing inspector from 760 pt of width, a sheet below. Rules, parts and hosts: `20-design-reference.md` §7a. It is content beside a page, not navigation: the shell's sidebar stays the only sidebar.
- **Folding or resizing** changes the presentation, not the model, so an open term stays open.
- **Introductions are always dark** (the first-launch intro and "Introduction to the branch"), like the paywall and sign-in; see `20-design-reference.md` §6, Sheets.
- **To check on a device:** a topic on iPad with and without the sidebar, a window dragged narrow and back with a term open, the Duo opened and folded with a term open, both introductions with the device in light mode.

## Changed 2026-12-22, later: figures out of the panel, sign-in after the introduction

- **Figures** open in their own sheet at every width again; the side panel holds links, highlights and contents. It opens unasked only where the article keeps its full column (712 pt).
- **Entry:** `OnboardingGate` shows the introduction, then `WelcomeSignIn` in the same presentation: Apple, Google, "Continue without an account". The rule is `EntryStep`. It is answered once (`signInOfferSeen`), by skipping or by any session; a new intro version offers it again when signed out. Reading, figures, playgrounds and Train need no account; Ask, saving and explanations still ask when used.
- **To check on a device:** reinstall (introduction, offer, skip, relaunch); update over a signed-out install (offer once); a signed-in install (never).

## Changed 2026-12-24: the launch cover

- iOS's launch screen is a still picture and cannot show live text. `LaunchGate` (`App/Shell/LaunchCover.swift`), around `RootView` inside `OnboardingGate`, starts as the same picture (`LaunchBackground`, `LaunchMark`, 96 pt, centred in the whole screen) and follows what Home loads. Change the launch screen and this together.
- **Rule** (`PXModel/LaunchProgress.swift`): it leaves once the topics and the dictionary have both answered, errors included, and after 4 s whatever happened. Only after 0.4 s does the mark turn, over "Loading topics" / "Loading the dictionary" and a bar. A fast launch shows no words.
- The app is live underneath, so links and the session work as before; a link lifts the cover at once. Home's entrance waits for it (`\.launchCoverIsUp`).
- Service start-up still runs before the first frame: moved after it, `RootView` would mount late and miss the link that opened the app.
- **To check on a device:** a cold launch, one in airplane mode, one after a reinstall (the introduction opens over the cover), one from a `physicsexplained://` link.
