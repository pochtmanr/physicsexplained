# 14 — Ask tab design (December 2026)

The Ask tab used to open on a conversation list and push the chat over it. Since 2026-12-17 it is **always a chat**, like the ChatGPT and Claude apps: new chat and history live in buttons and side panels, and the layout changes with the width. The server is unchanged (`/api/ask/stream` takes text only), so there are no uploads, no model picker and no feedback buttons.

## Layout by width

`RootView.askSurface` forks on the horizontal size class (allowed for shell containers). Inside PXAsk, widths come from `\.pxLayout`, never the device.

| Width | History | Chat |
|---|---|---|
| compact (< 560, phone) | `AskDrawerContainer` at the trailing edge, push style: the chat card slides ~84 % to the leading side, scales to 0.94, rounds its corners and dims, with the history underneath | Full width, the tab bar hidden, a back button to the tab the reader came from (`15-shell-design.md`) |
| medium (560–839 at a compact size class: Duo unfolded, narrow iPad split) | Same drawer, overlay style: a 340 pt floating glass panel over the dimmed chat | Reading width, centred; empty-state cards in a grid |
| regular / wide (both size classes regular) | Trailing `.inspector`, `AskHistoryPanel(.sidebar)`, 260–380 pt, toggled by the Chats button (⌘\\); stays open when a chat is picked (since 2026-12-20, `15-shell-design.md`) | Fills the tab's area beside the app sidebar |

The chat's top bar has Back at the leading end and the history button at the trailing end; there is no New chat button in it (New chat is in the history panel and the title menu). The drawer opens from that button (⌘\\), a swipe from the trailing 28 pt, or `physicsexplained://ask/history`: it comes in from the side its button is on, and the leading edge is left to Back. It closes on a drag back, a tap on the dimmed chat, Escape, or picking a chat. At a compact size class there is no tab bar under the chat at all. The x offsets assume left to right; check them again when Hebrew ships.

## Pieces (`PhysicsPackages/Sources/PXAsk/`)

- `Shell/AskDrawerContainer.swift` — the drawer, both styles, velocity snapping, Reduce Motion falls back to a fade.
- `Shell/AskGlass.swift` — Liquid Glass helpers with the macOS fallback (the package builds for macOS so `swift test` runs without a simulator).
- `Shell/AskOrbitMark.swift` — the animated orbit mark (Canvas + TimelineView) and the shimmer modifier.
- `History/AskHistoryPanel.swift` — New chat (⌘N), search (⌘K, titles only, case and accent blind), sections Starred / Today / Yesterday / Previous 7 days / Previous 30 days / month, swipe and context-menu star, rename, delete; usage meter and Plan in the footer, Sign in when signed out. Grouping is `History/AskHistoryGrouping.swift`. The server returns the latest 20 chats, so search covers those.
- `AskConversationView.swift` — title menu (rename, star, delete, new chat), Back and history buttons, transcript with jump-to-latest, skeleton while a chat loads, a light haptic when an answer finishes.
- `AskMessageView.swift` + `Chat/AskMessageActions.swift` — the question is a rounded bubble at the trailing edge (context menu: Copy, Edit as new question, Share); answers stay full-width prose with Copy, Share and, on the last one, Ask again. "Edit as new question" puts the text back in the composer: the server has no edit.
- `AskComposer.swift` — one glass card (radius 28) in the Claude app's layout: the question on top (1–8 lines), and under it, at the trailing end, the microphone and a round ink Send / Stop button that is always there, dimmed while the field is empty. Nothing at the leading end: no uploads, one model. ⌘↩ sends.
- `Composer/AskDictation.swift` — dictation with `SFSpeechRecognizer` + `AVAudioEngine`, on the device where supported. Heard text is appended to what was typed. Permission strings are in `project.yml`.
- `Chat/AskEmptyState.swift` — the orbit mark and one greeting line (time of day, the reader's first name) in the system serif, centred. `AskSuggestionChips` (same file) is a row of chips above the composer, shown while the chat is empty; a chip puts its question in the field (since 2026-12-24), and the first is about the topic read last.

## Deep links

- `physicsexplained://tab/ask` — the chat, drawer closed.
- `physicsexplained://ask/new` — a fresh chat with the keyboard up.
- `physicsexplained://ask/history` — the drawer open (at a regular width, the inspector).
- `physicsexplained://gallery/section/chatStates` — chat states on fixtures.

## Changed 2026-12-17: the drawer is an overlay, and the leading edge goes back

Supersedes the push style in the table above.

- `AskDrawerContainer` is now a thin wrapper over `PXDesign`'s `PXSidePanel`, the container Home's menu uses: the history slides over a dimmed chat from the trailing edge at every compact width (up to 380 pt). The chat is never framed, masked, scaled or offset.
- Why: the push drawer cleared its drag outside the closing animation, so every closing swipe ended in a jump of the shrunk chat card; and its drag was plain state, so a gesture the system cancelled left the whole chat, Back button included, with hit testing off.
- A swipe in from the leading 16 pt leaves Ask (`onBack`, `WindowState.leaveAsk()`), the same as the Back button. The chat is a tab's page, so the system back swipe has nothing to pop. The chat does not follow the finger; the transition is the tab switch.

## Changed 2026-12-18: the history is a layer under the chat

- The history is again a push, built on the fixed gesture code: `PXSidePanel` now lays the panel **under** the screen at the trailing edge. Opening it slides the chat to the leading side as a card (36 pt corners, a light dimmer, a hairline down its edge; no shadow), and the history shows on `PXColors.panelBg` in the space it leaves. The chat is only offset: never framed, masked or scaled (the round corners are caps in the panel colour drawn over it, because masking the whole tab view made the slide freeze).
- One panel for the window: `RootView` wraps the whole `TabView` in it and shows the history in Ask and Home's menu on Home (`15-shell-design.md`). `AskDrawerContainer` is gone.
- The drag is still a `GestureState` reset inside the snap's animation, and the drawn open state (`shown`) changes in the same animation, so a closing swipe does not jump and a cancelled drag resets itself.
- Opening the panel dismisses the keyboard. With Reduce Motion nothing slides: the panel fades in over the dimmed chat.
- Later the same day the chat card got a shadow in place of the bare hairline, and the hitch on open and close was removed. Details in `15-shell-design.md` (the last entry under the navigation panel).

## Changed 2026-12-20: the panel's foot

The history panel (drawer and inspector) has no New chat button at the top any more. Its foot is one row of round glass icon buttons, no text: a gear at the leading end opens Plan and usage inside Profile (`ProfileRoute.plan`), and New chat (⌘N) sits at the trailing end. Signed out, Sign in stays above the row and the gear is hidden. The usage meter is no longer in the panel; it is on the Plan screen. The Gallery's sheet keeps New chat in its toolbar.

Signed out (2026-12-22) the panel holds only "Your chats live here": no search, New chat or Sign in. The sign-in buttons are on the Ask screen itself.

## Changed 2026-12-24: one loading state, tidier answers, chips that fill the field

- **Loading.** From Send to the first words there is one state, in the place the answer will take: the mark breathes beside one shimmering line, over three grey lines (`PXSkeletonParagraph` with `pxSkeleton`, as in the Dictionary). The line says what is happening (`AskLoadingStatus.swift`: Thinking, Looking for a figure, Drawing the plot, …) and reads "Writing the answer" once every tool has ended. When the words arrive it becomes the "Physics.Ask" line and the grey lines cross-fade to prose. The three dots and the open tool tree with spinners are gone; the tools stay as a closed "3 steps" line over the answer. A tool that runs in the middle of an answer shows the status line under it. VoiceOver hears only that line.
- **Text.** `lib/ask/prompts.ts` has a "Text and formulas" section: words first, `$…$` for symbols and short expressions, `$$…$$` for the main relation and each step, no markdown. `AskProse.swift` (`parseProse`) also reads `\(…\)`, `\[…\]`, `**bold**`, `#` headings and list lines, for when the model slips; a lone `*` and `_` stay as typed. While an answer streams, an unfinished formula or figure fence is held back. The web has the same rules in `lib/ask/prose.ts`; both run `tests/ask/fixtures/ask-prose.json` (copied to `Tests/PXAskTests/Fixtures/`), so change them together.
- **Chips.** A chip puts its question in the field, in place of what is there, with the cursor after it. It does not send. The chips stay while the chat is empty, so another one can replace the first.
- Look at them: `physicsexplained://gallery/section/chatStates`, the first three states.
