# Upgrading an article

The checklist for bringing an existing topic page or dictionary term up to the
current standard. It points to the detailed rules instead of repeating them:

- figures: [`docs/figure-full-view.md`](figure-full-view.md) (checklist in §6)
  and `components/physics/_shared/README.md`
- dictionary articles: [`docs/prompts/2026-12-14-dictionary-articles/PROMPT.md`](prompts/2026-12-14-dictionary-articles/PROMPT.md)
  ("What each article contains", "Done when") and `tests/content/term-articles.test.ts`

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
   (`page.tsx`, after the content) or `playground: "…"` in a term article.
5. **Text.** Revise the English: plain sentences, no LEFT/RIGHT or colour
   names in captions (the figure mirrors in Hebrew), and a first caption
   sentence of 72 characters at most (it becomes the title).
6. **Hebrew.** Write `content.he.mdx` (or the `he` strings) by hand. No
   scripts, no services, no agents.
7. **Problems and equations.** Add them where the page has none and they fit
   (`lib/content/problems.ts`, `lib/content/equations.ts`).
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
