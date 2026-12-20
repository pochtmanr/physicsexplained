# Physicists upgrade prompt — web and iOS, run with agents

Paste the block below into a new Claude Code session started in `/Volumes/RomanSSD/physics`.
It does two things: a one-time feature pass (the iOS actions menu and full physicist pages in
the app), then the content upgrade of every physicist, in parallel agents, one physicist per
agent. It can be pasted again later. It resumes from `docs/physicists-status.md`.

```text
Upgrade the physicist pages on the web and in the iOS app (ios/, its own repo), and replace the
lone Highlights button on iOS entry screens with a three-dot actions menu. I want you to run
subagents for this. Do the work, not a plan, and report at the end.

READ FIRST
- AGENTS.md, ios/AGENTS.md, docs/article-upgrade.md, docs/dictionary-articles.md (the article
  standard for dictionary terms; physicists follow the same bar), docs/figure-full-view.md,
  docs/ios/README.md and docs/ios/11-web-parity-audit.md (§2.6 Physicists).
- The physicist page: app/[locale]/physicists/[slug]/page.tsx, components/physicists/*,
  lib/content/physicist-exhibits.ts (types) and physicist-exhibits.data.ts (12 finished
  exhibits: galileo-galilei, isaac-newton, johannes-kepler, christiaan-huygens,
  nicolaus-copernicus, tycho-brahe, nikola-tesla, albert-einstein, leonhard-euler,
  james-prescott-joule, james-watt, leon-foucault; these are the models),
  physicist-figures.ts/.json, physicist-portraits.ts/.json, physicist-works.ts,
  physicist-terms.ts. The biography, contributions and majorWorks are rows in Supabase
  content_entries (kind 'physicist', locales en and he), not files.
- iOS: ios/App/Reader/EntryScreen.swift, EntrySheet.swift, TermSections.swift,
  HighlightsSheet.swift, ios/App/Browse/TopicActionsMenu.swift (the menu to copy),
  PhysicsPackages/Sources/PXBlocks/Reader/ReaderTextView.swift (the selection edit menu).

RULES THAT ALWAYS HOLD
- English and Hebrew are written by hand, by you or your agents, directly in the files and rows.
  No translation scripts, APIs or `pnpm content:translate`.
- Every date, number, quotation and "first" is checked against a source that was actually
  opened, and the source is listed. If a fact cannot be confirmed, leave it out.
- No simulators, no screenshots, no headless browser passes. Gates: `npx tsc --noEmit`,
  `pnpm test` (web); `swift build` and `swift test --package-path PhysicsPackages` and the
  xcodebuild compile in ios/AGENTS.md (iOS).
- Shared working tree: other sessions edit at the same time. Stage by path, never `git add -A`,
  never revert work you did not do. Work on main. Do not commit, push, deploy or write to the
  production database unless I say so in this conversation. Database edits for physicist rows
  are written as SQL files under .claude/physicist-rows/<slug>.sql for me to approve, unless I
  allow direct writes.
- Images: Wikimedia Commons or other free sources only, with author, licence and source URL
  (see the credit rules in tests/content/physicist-media.test.ts). Convert to AVIF.
  The Commons API rate-limits: about one request a second.

PHASE 1 — features (you do this yourself before starting the agents; it is shared code)

A. iOS three-dot actions menu on entry screens.
   EntryScreen (physicists and dictionary terms) shows only a Highlights button in the top bar.
   Replace it with an `ellipsis.circle` menu built like TopicActionsMenu, holding: Share (the
   physics.it.com URL of the entry), Ask AI about this (opens Ask with the entry as context,
   like topics do), Save to favorites / Saved (the `saved` API, kind `physicist` or `term`,
   with the sign-in sheet when signed out), Highlights (count, opens HighlightsSheet), and the
   Text size submenu. Factor out a shared ReaderActionsMenu so TopicScreen and EntryScreen use
   the same component rather than two copies, and do the same for EntrySheet if it has a bar.
   Keep the text-selection edit menu (Highlight, Ask, Copy, Look Up, Share) as it is. Add tests
   where the logic is testable (share URL building, saved key). Update
   docs/ios/03-design-system.md and 11-web-parity-audit.md.

B. Full physicist pages in iOS.
   The app shows physicists as text entries. The web also has the portrait with credit,
   exhibits (figures beside the biography and formulas, formula cards with topic links, a
   table, external links, dictionary terms), a works timeline and related topics. Give the app
   the same: add a read path for the repo data (a published JSON like the figure guides use,
   `pnpm content:publish-*` pattern, or a GET /api/physicists/<slug> route following the rules
   in AGENTS.md), then native SwiftUI sections in the app for portrait, biography, works
   timeline, formulas (SwiftMath), figures with credits, table, terms and links. iPad adapts by
   width. Record the API in docs/ios/02-api-contracts.md.

C. Write docs/physicist-articles.md: the standard for one finished physicist, taken from the
   12 models, and docs/physicists-status.md: one row per physicist in content_entries (198),
   with columns slug, name, portrait (yes / low-res / none), exhibits (yes/no), Hebrew checked,
   iOS checked, status (todo / taken <date> / done / skipped <reason>), notes. Mark the 12
   models done if they meet the standard. Use the same "taking rows" protocol as
   docs/dictionary-status.md, so parallel agents never take the same row.

Run the gates, then report Phase 1 briefly and go on.

PHASE 2 — content, with agents

Order the todo rows: physicists with the most topic links and dictionary terms first
(PHYSICISTS[].relatedTopics, physicist-terms.ts), so the best-known pages are done first.
Start subagents in batches of 4, one physicist per agent. Each agent gets this brief:

  "Bring <slug> up to docs/physicist-articles.md on the web and in the app. Take your row in
   docs/physicists-status.md first; if it is taken, stop. Read the standard and one model
   (galileo-galilei, or leon-foucault for an experimenter). Then:
   1. History: rewrite the biography as real history (early life, training, the work and how
      it was received, its later influence) in 5–8 paragraphs, plus contributions and
      majorWorks with years. English and Hebrew, by hand. Write them as SQL in
      .claude/physicist-rows/<slug>.sql (update content_entries for en and he); do not run it.
   2. Exhibits in physicist-exhibits.data.ts: 2+ figures (instrument, manuscript, title page or
      a diagram, all with credits), formula cards linked to topic pages where they exist, a
      table of real numbers where the work has them, 3+ links to museums, archives or the
      original publication, and the dictionary terms for their work.
   3. Portrait: if the status row says none or low-res, find a better free portrait on Commons
      (check that it is really this person) and add it as in physicist-portraits.json.
   4. Check every fact against a source you opened; list the sources in the row's notes.
   5. Run `npx vitest run tests/content/physicist-media.test.ts` and `npx tsc --noEmit`.
   6. Mark the row done (or skipped with the reason) and report in 5 lines: what was added,
      sources, anything left out and why."

Agents only edit their own physicist's entries in physicist-exhibits.data.ts,
physicist-portraits.json and the status row, so parallel work does not collide. After each
batch, you: run the full gates, fix any conflict, and start the next batch. Keep going until no
todo row is left or I stop you. Every 3 batches, give me a two-line progress note.

AT THE END
Report: features built (files), physicists done / skipped (with reasons), the SQL files waiting
for approval, what to check on localhost (a few /physicists/<slug> pages in en and he) and on
the iPhone (an entry's ⋯ menu, a physicist page), and anything blocked. Do not commit, apply
SQL or deploy until I ask.
```
