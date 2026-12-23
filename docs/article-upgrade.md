# Upgrading an article

The checklist for bringing an existing topic page or dictionary term up to the
current standard. It points to the detailed rules instead of repeating them:

- figures: [`docs/figure-full-view.md`](figure-full-view.md) (checklist in §6)
  and `components/physics/_shared/README.md`
- dictionary articles: [`docs/dictionary-articles.md`](dictionary-articles.md) and `tests/content/term-articles.test.ts`

Finished examples: `/electromagnetism/coulombs-law` (topic page),
`/relativity/the-event-horizon` (topic page with a playground figure),
`/dictionary/ellipse` (dictionary term).

## Checklist

1. **Figures.** Every figure meets the full-view standard and has a guide in
   `lib/content/figure-guides.ts`, with its strings in `messages/en/scenes.json`
   and `messages/he/scenes.json`.
2. **Physics.** Check every old scene against the text and a source. Fix what
   is wrong; old scenes have turned the wrong way or hidden the effect they
   were about.
3. **Playground figures.** If a playground covers the subject
   (`PLAYGROUNDS` in `app/[locale]/play/_components/playground-meta.ts`) and
   has a better picture of something the article explains, add a figure that
   reuses the playground's maths (`components/playgrounds/<slug>/physics.ts`,
   `presets.ts`). Port the drawing to a scene instead of embedding the
   playground.
4. **Playground link.** Put `<PlaygroundLink slug="…" />` on the topic page
   (`page.tsx`, after the content). A term article has no playground field:
   link the playground in its text, `[[/play/<slug>|name]]`.
5. **Text.** Revise the English: plain sentences, no LEFT/RIGHT or colour
   names in captions (the figure mirrors in Hebrew), and a first caption
   sentence of 72 characters at most (it becomes the title).
6. **Hebrew.** Write `content.he.mdx` (or the `he` strings) by hand. No
   scripts and no services. An agent may write it, by hand and in the file, and
   the session that started the agent reviews it.
7. **Problems and equations.** Add them where the page has none and they fit
   (`lib/content/problems.ts`, `lib/content/equations.ts`).
   **Write formulas as TeX, never as Unicode text.** An `<EquationBlock>`
   holds `$$…$$`, not `<span className="font-mono">F = k · q₁ · q₂ / r²</span>`,
   and a formula in a sentence is `$…$`. Only TeX becomes a formula card that
   can be copied, on the site and in the app; a plain-text formula shows as
   text. Do not put formulas in a `<Callout variant="math">` with words
   around them: give each formula its own `<EquationBlock>` and put the words
   in the paragraph before or after it. `quantum/black-body-radiation`
   (EQ.01–EQ.06, 2026-12-20) is the example.
   **Markdown the site can store:** paragraphs, bold, italics, code, links,
   inline and display maths, lists, tables written as `<table>`, and block
   quotes (shown as plain paragraphs). A list item is one paragraph: no nested
   lists, no display maths inside, and numbered lists start at 1. Words under
   an `<EquationBlock>` go inside it, not in a `caption`. Symbols in braces such
   as `F^{μν}` must be maths, `$F^{\mu\nu}$`. Anything else makes
   `scripts/content/parse-mdx.ts` stop with the line number, so nothing is
   dropped silently.
8. **Best effort.** Do every item you can. If one is impossible or not worth
   it (no good figure, no source to check a fact against, a playground that
   has nothing to add), skip it, note it, and carry on. List what was skipped
   in the final report. Do not stop to ask.

## Done when

- `npx tsc --noEmit -p .` is clean and `npx vitest run` passes.
- The page returns 200 in English and Hebrew with every section in the HTML
  and no missing strings. Topic pages read their blocks from the database:
  preview unpublished MDX with `CONTENT_FROM_MDX=1 pnpm dev`, and publish with
  `pnpm content:publish` only when the owner asks.
- The report says plainly that labels have not been checked in a browser if
  they have not.
