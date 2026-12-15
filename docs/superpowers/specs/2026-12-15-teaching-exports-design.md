# Teaching exports: class mode, PDF handout, Copy for AI, public MCP

## Context

Articles (185 topics) and full dictionary articles (37) are stored as structured blocks, but a teacher has no way to take one into a classroom. This round adds four free, no-sign-in ways to use the same content:

1. **Class mode**: any article or term as full-screen slides in the browser, with the live figures still running.
2. **PDF handout**: a clean printable page, saved as PDF through the browser's print dialog.
3. **Copy for AI / Markdown**: download the article as Markdown, or copy it with a ready lesson prompt, or open it in Claude or ChatGPT.
4. **Public MCP server**: a read-only connector at `/api/mcp` so a teacher's own AI tool can search and read the site and build lessons from it.

Decided with the user: PowerPoint and Word files are out of this round (figures are live simulations a file cannot hold). Everything is free for everyone.

My calls, not discussed: physicist pages are left out of class mode and handouts (they are built from exhibits, not blocks; their Markdown and MCP access still work). Active locales are `en` and `he`; all new UI text is written in both, by hand.

## Approach

### 0. Design note
Save this design as `docs/superpowers/specs/2026-12-15-teaching-exports-design.md` (repo convention).

### 1. Shared loader and slide builder (`lib/present/`)
- `load.ts` (server): `loadExportable(path: string[], locale)` returns `{ kind, slug, pagePath, title, subtitle, blocks: Block[], url }` or `null`. Moves the `resolve()` logic out of `app/md/[...path]/route.ts` so the md route, class mode, handout and MCP share one path parser; keeps the `isPublished` gate (`lib/seo/published.ts`) and `getContentEntry` (`lib/content/fetch.ts`). Topics and dictionary only.
- `term-blocks.ts` (pure): `termArticleToBlocks(article, locale)` flattens a `TermArticle` into `Block[]`: `termBody()` parts (`lib/content/term-article-blocks.ts`), formulas as `equation` blocks with prose, the table as a `table` block, timeline as a `list`, questions as `heading` + `paragraph`. Term pictures become `figure` image blocks. Terms without a full article use their stored paragraphs.
- `slides.ts` (pure): `blocksToSlides(entry)` returns `Slide[]`:
  - title slide (title, subtitle, site name);
  - per `section`: a section slide, then content slides. Paragraphs are packed up to a character budget; each `equation`, `figure`, `callout`, `table` and long `list` gets its own slide, an equation taking the paragraph before it as lead-in;
  - term questions: question on one slide, answer on the next;
  - closing slide with the article address.
  Each slide is `{ kind, title, blocks }`, so it renders through the existing `ContentBlocks`.
- `outline.ts` (pure): slides as a compact Markdown outline (slide titles, key sentences, equations in TeX, figure links). Used by the MCP.

### 2. Class mode: `app/[locale]/present/[...path]/page.tsx`
- Server page: `loadExportable` then `blocksToSlides`; renders each slide with `ContentBlocks` (`components/content/content-blocks.tsx`) and hands the array of nodes to a client `SlideDeck`. Wrapped in `SceneMessages` like `(topics)/layout.tsx`. `revalidate = 86400`, no static params. Metadata: `noindex, follow`, canonical to the article.
- `components/present/slide-deck.tsx` (client): shows one slide at a time, so only the current figure is mounted. Next/previous on arrows, Space, PageDown/PageUp (classroom clickers), swipe, and on-screen buttons; arrows mirrored in Hebrew. `F` and a button for full screen (Fullscreen API). Esc or Close returns to the article. Slide number kept in the URL hash. Bottom bar: counter, progress, theme toggle (`lib/theme.ts`, projectors often need light), full screen, close.
- `components/present/deck.module.css`: one slide fills the viewport; type scaled up by redefining the text size variables inside the deck, the same way `.figure-popup-panel` does in `app/globals.css`.
- Add `present` and `handout` to `HIDDEN_SEGMENTS` in `components/layout/nav-gate.tsx` and `footer-gate.tsx`.

### 3. Handout: `app/[locale]/handout/[...path]/page.tsx`
A separate page, not print rules on the live article: live pages lazy-mount figures and default to dark, both unreliable on paper.
- Same loader; renders blocks in a plain white, single-column layout (`components/present/handout.module.css`, with `@page` margins and `break-inside: avoid` on equations, tables and callouts).
- Simulation figures print as a framed caption with the figure's address on the site; image figures print as pictures. This is the stated limit: no still image of a simulation exists.
- Header with title and site name, footer with source address. A small client `PrintButton` ("Print or save as PDF") calls `window.print()`; hidden on paper. `noindex`, canonical to the article.

### 4. Export menu on article headers
- `components/export/export-menu.tsx` (client): a labelled "Present" chip next to `SaveButton` in `components/layout/topic-header.tsx`, opening a menu built on the pattern in `components/layout/figure-more-menu.tsx` (same row style, keyboard handling, `ICON_CHIP` classes):
  - Present to class → `/present/{path}`
  - Print or save as PDF → `/handout/{path}`
  - Download Markdown → `/{path}.md?lang={locale}` with `download`
  - Copy for AI → fetches the Markdown, prepends the lesson prompt, writes to the clipboard, shows "Copied" (notice pattern from `components/saved/use-share.ts`)
  - Open in Claude / Open in ChatGPT → `claude.ai/new?q=` and `chatgpt.com/?q=` with a prompt that names the `.md` address
- The menu works out the page from the path like `SaveButton` does (`lib/saved/keys.ts`) and shows only on topic and dictionary pages.
- `lib/export/prompts.ts`: the lesson prompt text, `en` and `he`.
- Markdown in the reader's language: `app/md/[...path]/route.ts` accepts `?lang=`; `termArticleMarkdown` (`lib/content/term-article-markdown.ts`) takes a locale in place of the fixed `"en"`. Default stays English.
- New strings under `common.export` in `messages/en/common.json` and `messages/he/common.json`.

### 5. Public MCP server: `app/api/mcp/route.ts`
- Read-only, no sign-in, stateless Streamable HTTP. Add `@modelcontextprotocol/sdk` (not installed today); before coding, read the installed version's docs for its web-standard stateless transport and use it. If that version has none, handle the three JSON-RPC methods needed (`initialize`, `tools/list`, `tools/call`, plus `prompts/*`) directly in the route.
- Logic in `lib/mcp/tools.ts`, pure and testable, the route only wires it:
  - `search(query, kind?, locale?)` over the registries (`lib/content/branches.ts`, `glossary.ts`, `physicists.ts`) with the matcher in `lib/search/match.ts`
  - `list_topics(branch?)`
  - `get_article(path, locale?)`, `get_term(slug, locale?)`, `get_physicist(slug)` → Markdown via `entryToMarkdown` (`lib/content/markdown.ts`)
  - `get_lesson_outline(path, locale?)` → `outline.ts`, with the class mode address and figure links
- Prompts: `lesson_presentation(topic, level, minutes)`, `worksheet(topic)`, `quiz(topic)`.
- `enforceIpRateLimit` (`lib/rate-limit.ts`), `routeKey: "mcp"`, 60 per minute. CORS headers and `OPTIONS` for browser clients. Middleware already passes `/api/` through and `/api/mcp` is not in `PROTECTED`.
- No change to the Business OS endpoints, analytics, sign-in or billing.

### 6. Teachers page and discovery
- `app/[locale]/teach/page.tsx`: short page on class mode, handouts, Copy for AI, and the connector address with setup steps for Claude and ChatGPT. Text in `messages/{en,he}`; link in the footer (`components/layout/footer.tsx`); entry in `app/sitemap.ts`.
- `lib/seo/llms.ts`: one line naming the MCP address and `?lang=`.
- Privacy page: check whether rate limiting by hashed IP is already described; if the MCP needs a mention, add it in both locales.

### Not in this round (ideas kept)
PowerPoint/Word files; printable worksheets with answer keys from Train problems; dictionary flashcards (CSV/Anki); QR codes on figure slides; embeddable figures for school sites (needs a `frame-ancestors` change); lesson packs per module.

## Order of work
1. `lib/present/` loader, term flattening, slide builder, outline, with tests first.
2. Class mode route and deck.
3. Handout route.
4. Markdown `?lang=`, export menu, strings in both locales.
5. MCP route and tools.
6. Teachers page, footer link, sitemap, llms.txt.
Commit per step on a feature branch (currently on `main`); no deploy without being asked.

## Verification
- `pnpm test`: new `tests/present/slides.test.ts` (packing, one figure per slide, question/answer pairs), `tests/present/term-blocks.test.ts`, `tests/content/markdown.test.ts` (`?lang`), `tests/api/mcp.test.ts` (tool list, each tool on a fixture, unknown slug, rate-limit refusal), `tests/seo/llms.test.ts`, `tests/seo/sitemap.test.ts`.
- `pnpm lint` and `pnpm build`.
- `pnpm dev`, then by request:
  - `curl /present/classical-mechanics/the-simple-pendulum` and `/he/present/dictionary/entropy` return 200 with `noindex`; an unpublished slug returns 404.
  - `curl /handout/...` returns 200; `curl "/dictionary/entropy.md?lang=he"` returns Hebrew.
  - `curl -X POST /api/mcp` with `initialize`, `tools/list`, and `tools/call` for `get_lesson_outline`.
- Look and feel (deck on a projector-sized window, Hebrew direction, print preview) is checked by the user on localhost, per their standing preference.
