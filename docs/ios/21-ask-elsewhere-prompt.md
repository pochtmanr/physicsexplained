# 21 — Prompt: Ask ChatGPT, Ask Claude, Search Google (iOS and web)

Paste the block below into a fresh session in `/Volumes/RomanSSD/physics`. It was written on
2026-12-20 at the end of the session that built `20-design-reference.md`; the findings are from
a read of both codebases that day. Check that the named files still say what is quoted before
relying on it.

---

## Goal

Readers who want to go further on a page should be able to take it, in one tap, to ChatGPT,
Claude or a Google search. Every query **carries the page's physics.it.com link**: that is the
point for the business (AI assistants read and cite the page; brand searches lead back to the
site). Owner's choices (2026-12-20):

1. **iOS page actions menu** on topic, term and physicist pages: Ask ChatGPT, Ask Claude, Search
   Google.
2. **iOS text selection**: the same three for the selected passage, beside the existing "Ask AI".
3. **Web**: add Google to the existing menu and put the menu on physicist pages too.

Not asked for: a card at the foot of each article.

## What exists

**Web**
- `lib/export/links.ts`: `exportLinks(pathname, locale)` returns null for anything but topics and
  dictionary terms. `assistantLinks(locale, markdownUrl)` returns `claude`
  (`https://claude.ai/new?q=…`) and `chatgpt` (`https://chatgpt.com/?q=…`). No Google.
- `lib/export/prompts.ts`: the only prompt is for a **teacher building a 45-minute lesson**
  (`LESSON.en` / `LESSON.he`, `lessonPromptWithLink`, `lessonPromptWithText`). A reader-facing
  "help me understand this" prompt does not exist yet. Write it in English and Hebrew **by hand**
  (AGENTS.md translation rule).
- Markdown copies: `app/md/[...path]/route.ts` (rewrites in `next.config.mjs`) serves
  `/{branch}/{topic}.md`, `/dictionary/{slug}.md`, `/physicists/{slug}.md`; `/he/...` for Hebrew,
  except physicists, which are **English only** (`lib/present/markdown.ts` returns null for a
  translated physicist).
- Menu: `components/export/export-menu.tsx`, mounted in `components/layout/topic-header.tsx`
  (used by topics, terms, physicists, equations); it hides itself where `exportLinks` is null.
  Rows: Present, Handout, Markdown | Copy for AI, Open in Claude, Open in ChatGPT (Sparkles +
  ArrowUpRight, new tab, `noopener noreferrer`). Keys: `messages/{en,he}/common.json`
  `common.export` (`openClaude`, `openChatgpt`, …).
- Tests: `tests/export/links.test.ts` (expects `/physicists/isaac-newton` → null: change it on
  purpose), `tests/components/export/export-menu.test.tsx`.
- For physicist pages, Present and Handout may not exist: show only the rows that apply.

**iOS** (repo `ios/`, read `ios/AGENTS.md`)
- `App/Reader/ReaderActionsMenu.swift`: Share · Ask AI about this · Save · Highlights · Text size.
  It receives only `shareURL` and `shareSubject`; callers are `App/Browse/TopicActionsMenu.swift`
  (topics) and `App/Reader/EntryScreen.swift` (terms, physicists). In-app Ask seeds:
  `App/Reader/ReaderActions.swift`.
- Page URL: `PXModel/SavedKey+Reader.swift` `webURL(siteBase:)` (`siteBaseURL` =
  `https://physics.it.com`). Check whether it adds the locale prefix.
- Selection menu: `PXBlocks/Reader/ReaderTextView.swift` (Highlight, Ask AI, then the system
  items); link and inline-formula long-press menus are there too. Actions flow through
  `PXBlocks/Views/PXBlockActions.swift` (`askAbout`), filled in `App/Reader/LinkPreviews.swift`
  (`withReaderExtras`). PXBlocks must not reach the network (architecture test): pass a closure
  or a URL builder in, open with `openURL` in the app target.
- Design rules for the new rows: `20-design-reference.md` §11–§12 (menu order, glyphs; an
  outbound row may show an arrow, never pretend to be native).

## Plan to propose (confirm with the owner first)

1. **One URL builder per platform**, unit-tested: `askChatGPT(query)`, `askClaude(query)`,
  `searchGoogle(query)`. Web in `lib/export/links.ts`; iOS in PXModel next to `webURL`, with tests
  in `Tests/PXModelTests`. Keep URLs under the length the current test enforces (6000).
2. **Queries:** page → "Help me understand {title} from Physics.explained: {url}" (ChatGPT, Claude;
  en/he by hand); Google → "{title} physics.explained" or similar. Selection → the passage
  (trimmed to a sane length) + "from {title}" + the URL.
3. **iOS menu:** an "Ask elsewhere" group (or submenu) after "Ask AI about this", three rows; pass
  title, kind and URL from both callers.
4. **iOS selection:** add the three after "Ask AI" (or one "Ask elsewhere" submenu, to keep the
  edit menu short).
5. **Web:** a Google row in the export menu; `exportLinks` admits physicists (English `.md`); new
  message keys in en and he; update both test files.
6. **Analytics:** if GA events exist for the export menu, add the new rows the same way (consent
  rules in `AGENTS.md`).

## Questions to ask the owner before coding

- Exact query wording in English and Hebrew; does the page link go first or last?
- Google: search the title alone, title + "Physics.explained", or `site:physics.it.com`?
- One submenu ("Ask elsewhere") or three top-level rows, in the iOS menu and in the selection menu?
- Add the same to the equation long-press menu and to Ask answers (web `components/ask/further-reading.tsx`)?

## Checks

Web: `npx tsc --noEmit`, `pnpm test`. iOS: `swift build` / `swift test --package-path
PhysicsPackages`, then the app-target `xcodebuild` from `ios/AGENTS.md`. No simulator, no headless
browser: report what to tap on localhost and on the iPhone.
