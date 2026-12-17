# 14 — Ask tab design (December 2026)

The Ask tab used to open on a conversation list and push the chat over it. Since 2026-12-17 it is **always a chat**, like the ChatGPT and Claude apps: new chat and history live in buttons and side panels, and the layout changes with the width. The server is unchanged (`/api/ask/stream` takes text only), so there are no uploads, no model picker and no feedback buttons.

## Layout by width

`RootView.askSurface` forks on the horizontal size class (allowed for shell containers). Inside PXAsk, widths come from `\.pxLayout`, never the device.

| Width | History | Chat |
|---|---|---|
| compact (< 560, phone) | `AskDrawerContainer` at the trailing edge, push style: the chat card slides ~84 % to the leading side, scales to 0.94, rounds its corners and dims, with the history underneath | Full width, the tab bar hidden, a back button to the tab the reader came from (`15-shell-design.md`) |
| medium (560–839 at a compact size class: Duo unfolded, narrow iPad split) | Same drawer, overlay style: a 340 pt floating glass panel over the dimmed chat | Reading width, centred; empty-state cards in a grid |
| regular / wide (regular size class) | `NavigationSplitView` sidebar, `AskHistoryPanel(.sidebar)`, 260–380 pt | Detail column |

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
- `Chat/AskEmptyState.swift` — the orbit mark and one greeting line (time of day, the reader's first name) in the system serif, centred. `AskSuggestionChips` (same file) is a row of chips above the composer, shown only while the chat and the field are empty; a chip sends its question, and the first is about the topic read last.

## Deep links

- `physicsexplained://tab/ask` — the chat, drawer closed.
- `physicsexplained://ask/new` — a fresh chat with the keyboard up.
- `physicsexplained://ask/history` — the drawer open (at a regular width the sidebar is always there).
- `physicsexplained://gallery/section/chatStates` — chat states on fixtures.
