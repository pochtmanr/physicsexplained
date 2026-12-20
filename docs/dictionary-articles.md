# Dictionary articles — the standard

What a full dictionary term article contains and how it is checked. Read it
before writing or upgrading a term. The checklist that ties this to figures,
Hebrew and playground links is [`article-upgrade.md`](article-upgrade.md).

Finished examples: `lib/content/term-articles/epicycle.ts`,
`lib/content/term-articles/conservation-of-energy.ts`; live at
`/dictionary/epicycle` and `/dictionary/telescope`.

## Where it lives

One file per term in `lib/content/term-articles/<slug>.ts`, registered in
`lib/content/term-articles/index.ts`. Types are in
`lib/content/term-articles/types.ts`. Each file holds English and Hebrew and
runs to about 280 to 380 lines. `tests/content/term-articles.test.ts` states
what every article must satisfy.

Titles and one-line definitions come from the production database, not from
the article file. Do not rename a slug (for example `ohms-law-term`); its
address is public.

## What each article contains

1. **Definition**: a plain answer in the first two sentences, then the main figure.
2. **How it works**, and further sections where needed, with a second figure that is usually a graph.
3. **Formulas**: typeset cards, each with an explanation in words and a topic link.
4. **Table** of real numbers people look up (terminal speeds, escape speeds of planets, resistivities and so on).
5. **Timeline**: at least 4 events.
6. **Common questions**: at least 3, worded the way people search.
7. **Related terms** and **sources**.
8. **Search title** (60 characters at most) and **description** (155 at most), in both languages.

## Figures

- At least 2 figures per article, at least one with a graph, and every figure has a guide in `lib/content/figure-guides.ts`.
- Reuse a scene where it truly fits and give it a guide if it has none; build a new one where the term needs it. Scenes go in `components/physics/`, the maths in `lib/physics/`, its tests in `tests/physics/`.
- `visualization-scenes.ts` maps dictionary figures to their guides; add a line when a scene used by other terms gets one.
- Check the physics of any scene you reuse. Old scenes have turned the wrong way or hidden the effect they were about.
- Build rules: [`figure-full-view.md`](figure-full-view.md) and `components/physics/_shared/README.md`.

## Search

Most terms also have a topic page, listed as `relatedTopics` in
`lib/content/glossary.ts`. The two must not compete for the same search: the
dictionary page answers "what is X", the topic page teaches and derives it.
Link from the article to the topic page, do not copy its text, and keep the
search titles clearly different. Search titles are unique across the
dictionary and the related topic pages.

## Pictures

If a term has a picture, use the `picture` block. It renders as the shared
full-width card, placed right after the paragraph it illustrates. Never float
pictures beside the text.

## Facts

Check every date, number and "first" against a source you opened, and list
the sources in the article. Where sources disagree, say so in the text or
leave it out. Beware well-known stories that are not true. Do not copy facts
from old stored text without checking.

## Hebrew

Written by hand, directly in the files: natural Hebrew, not a word-for-word
copy. Use the term's Hebrew title from the live page and one word for one
idea throughout. Scene strings go in `messages/he/scenes.json`. No
translation scripts or services, `pnpm content:translate` included.

## Traps

- In article files, LaTeX backslashes are doubled (`\;`, `\\frac`).
- The first sentence of a figure caption becomes its title: 72 characters at most.
- Label overlap inside a figure does not show up in tests; it has to be seen in a browser.
- Formulas stay left-to-right in Hebrew; use logical properties (`ms-`, `pe-`) for layout.

## Done when

Terms are worked through, web and iOS together, by the table in [`dictionary-status.md`](dictionary-status.md) and the prompt in [`dictionary-loop-prompt.md`](dictionary-loop-prompt.md).

- `npx tsc --noEmit -p .` is clean and `pnpm test` passes.
- The page returns 200 in English and Hebrew with every section in the HTML, the right title and no missing strings. So does its `.md` version.
- The iOS app reads articles from the `term_articles` table, not from these files. After a new or changed article is live, run `pnpm content:publish-term-articles --only <slug>` (it writes to the production database, so only when asked).
