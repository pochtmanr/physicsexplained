# Task: 20 full dictionary articles, and new equation and callout cards

Work in `/Volumes/RomanSSD/physics`. Two jobs, in this order:

1. **Redesign the coloured cards inside articles** (`EQ.02`, `MATH`, `INTUITION` and the other callouts). It is small, and the new articles sit beside it.
2. **Upgrade 20 dictionary terms to full articles**, in English and Hebrew, at the same depth as the 8 already done.

I have already chosen the terms and the approach below, so start without asking me to approve a plan. Ask only if something blocks you.

## Read first

- `AGENTS.md`, `docs/brand-kit.md` (the rules; for colours and sizes, `app/globals.css` is newer than the tables in the kit)
- `lib/content/term-articles/types.ts`, then two finished articles in full: `epicycle.ts` and `conservation-of-energy.ts`
- `tests/content/term-articles.test.ts` (what every article must satisfy)
- `components/physics/_shared/README.md` and `docs/figure-full-view.md` (how figures are built)
- Live example of the result: https://physics.it.com/dictionary/epicycle and https://physics.it.com/dictionary/telescope

## Job 1: equation and callout cards

**Where:** `components/math/equation-block.tsx` (about 830 uses) and `components/layout/callout.tsx` (about 250 uses: intuition, math, warning, info, note). Both are rendered by `components/content/content-blocks.tsx`. Change the components, not the articles, so every page updates at once.

**What is wrong now**
- Each kind has its own tinted gradient, tinted border and tinted pill, so a long article looks like a row of unrelated coloured boxes.
- The labels are tiny 10px capitals in a pill with a dot. There are no icons.
- The labels are hard-coded in English, so Hebrew pages say MATH and INTUITION.
- They do not match the picture cards, formula cards, tables and figures around them.

**What I want: one family of cards**
- Same surface, border, radius, padding and vertical spacing as the other article cards. Start from `components/sections/surface.module.css` (`.card`, `.well`), `components/content/formula-card.tsx` and `components/content/picture-card.tsx`.
- Neutral background. Colour appears only in the icon and, if it helps, the label. No gradients, no glow, no coloured stripe down the side.
- A clear header row: a line icon from `lucide-react` (1.5 stroke, as elsewhere in the app) and a readable label in normal sentence case. Suggested icons: Lightbulb for intuition, Sigma for math, TriangleAlert for caution, Info for info, NotebookPen for note. Pick better ones if they read better.
- Intuition should feel like a friendly aside. Math should feel like a worked step. Caution should be noticed first. They must be told apart by icon and label, not by colour alone.
- **Equation card:** the formula is the main thing: centred, with generous space. The number (`EQ.02`) is quiet, and sits at the end of the row as in a textbook. Article text refers to these numbers, so keep them visible and unchanged in meaning. An equation without a number must not leave an empty gap.
- Long formulas scroll sideways inside the card on a phone. Formulas stay left-to-right in Hebrew.
- Cards are as wide as the text. `--article-measure` sets the width (see `components/layout/article-layout.tsx`); do not add a new `max-width`.
- Body text in a card uses the normal reading size. Check lists, tables and formulas inside callouts, and two cards in a row.
- Both themes, text contrast of at least 4.5:1, right-to-left mirroring with logical properties (`ms-`, `pe-`, `inline-start`).
- Labels go in `messages/en/common.json` and `messages/he/common.json`. Write the Hebrew by hand. Check how the components are rendered before choosing between `useTranslations` and `getTranslations`.

Add every variant to `app/[locale]/sandbox/page.tsx`, including an equation with and without a number, a long formula, and a callout holding a list and a formula. Then give me these links and carry on with Job 2; I will look while you work:
- the sandbox page
- one topic page with many cards, in English and in Hebrew

Add the card rules to `docs/brand-kit.md` in a few lines. The iOS app draws its own cards; leave it alone.

## Job 2: the 20 articles

### The terms

Chosen for wide search interest, for a clear "what is it" question, and because the site already has figures to build on. This is a judgement; there was no search volume data. If you find real data, tell me before swapping a term.

| Group | Terms (slugs) | Scenes that exist already (`*` = has a guide) |
|---|---|---|
| A. Energy and momentum | `kinetic-energy`, `potential-energy`, `momentum`, `torque` | EnergyBowlScene*, GravPotentialScene, CollisionScene*, TorqueLeverScene |
| B. Motion and forces | `centripetal-force`, `coriolis-force`, `projectile-motion`, `terminal-velocity` | CentripetalForceScene*, VelocityTriangleScene*, CoriolisTurntableScene*, CoriolisGlobeScene*, ProjectileScene*, MonkeyHunterScene*, TerminalVelocityScene*, DragRegimesScene* |
| C. Waves and light | `doppler-effect`, `resonance`, `redshift`, `double-slit-diffraction` | DopplerScene, ResonanceCurveScene, RedshiftScene, RedshiftBlueshiftScene, DoubleSlitBuildupScene, SingleSlitScene |
| D. Heat and fluids | `entropy`, `second-law-of-thermodynamics`, `absolute-zero`, `buoyancy` | EntropyScaleScene, EntropyMixingScene, CoinMultiplicityScene, ClausiusVsKelvinScene, PerpetualMotionScene, BuoyancyScene |
| E. Electricity and space | `ohms-law-term`, `faraday-cage`, `escape-velocity`, `dark-matter` | ResistorLadderScene, FaradayCageScene, ConductorChargeDistributionScene, NewtonsCannonScene*, VisVivaScene, RotationCurveBuilderScene |

If one turns out not to work, use a reserve: `lagrange-points`, `gravitational-lensing`, `snells-law`, `gyroscope`, `static-friction`, `specific-heat-capacity`. Say which and why. Do not rename slugs such as `ohms-law-term`; their addresses are already public.

### What each article contains

One file per term in `lib/content/term-articles/<slug>.ts`, registered in `index.ts`. Match the finished 8 in length and depth (about 280 to 380 lines each, with both languages):

1. **Definition**: a plain answer in the first two sentences, then the main figure.
2. **How it works**, and further sections where needed, with a second figure that is usually a **graph**.
3. **Formulas**: typeset cards, each with an explanation in words and a topic link.
4. **Table** of real numbers people look up (terminal speeds, escape speeds of planets, resistivities and so on).
5. **Timeline**: at least 4 events.
6. **Common questions**: at least 3, worded the way people search.
7. **Related terms** and **sources**.
8. **Search title** (60 characters at most) and **description** (155 at most), in both languages.

**Figures.** Every article has at least 2 figures, at least one of them with a graph, and every figure has a guide. Reuse a scene where it truly fits, and give it a guide if it has none. Build a new one where the term needs it. Ideas worth building:
- Kinetic energy: energy and stopping distance against speed, to show the square.
- Doppler effect: moving source with the pitch heard, plotted against time as it passes.
- Escape velocity: launch speed slider with height against time, for several planets.
- Terminal velocity: speed against time for a skydiver, belly-down and head-down.
- Buoyancy: density slider with the fraction under water.
- Entropy: gas spreading through a box with the count of arrangements.
- Absolute zero: pressure against temperature for several gases, all pointing to −273.15 °C.
- Dark matter: rotation curve with and without the halo.
- Centripetal force: force against speed and radius, with a car on a bend.

Check the physics of any scene you reuse. Two old ones were wrong last time (one turned the wrong way, one hid the effect it was about).

**Search.** Most of these terms also have a topic page, listed as `relatedTopics` in `lib/content/glossary.ts`. The two must not compete for the same search. The dictionary page answers "what is X"; the topic page teaches and derives it. Link from the article to the topic page, do not copy its text, and make the search titles clearly different.

**Pictures.** Do not search for or add photos; that work is paused. If a term has a picture already, use the `picture` block. It renders as the shared full-width card, placed right after the paragraph it illustrates. Never float pictures beside the text.

**Facts.** Check every date, number and "first" against a source you opened, and list the sources in the article. Where sources disagree, say so in the text or leave it out. Beware well-known stories that are not true. Do not copy facts from the old stored text without checking.

### How to run it

Use agents, about four at a time, one per group. Each agent:
- builds the scenes in `components/physics/`, the maths in `lib/physics/` and its tests in `tests/physics/`
- writes the English content and its sources
- **must not** edit shared files or write Hebrew. It hands over one JSON file per term, with `registry` (`[{name, path}]`), `guides` (entries for `figure-guides.ts`, by scene name) and `scenes` (English strings for `messages/en/scenes.json`, by namespace)

Give the agents these docs to read rather than retyping them. Finish and check one group before starting the next, so there is something to look at early.

You then join each term, from the repo root:

```
python3 -I docs/prompts/2026-12-14-dictionary-articles/merge-handoff.py <handoff.json>
```

It adds only what is missing, so a guide or a string that already exists has to be edited by hand. Review each article and scene yourself before registering it. `visualization-scenes.ts` maps dictionary figures to their guides; add a line there when a scene used by other terms gets one.

### Hebrew

**You write all the Hebrew yourself, directly in the files with Edit or Write.** No translation scripts, no outside services or language models, no in-repo translation commands (`pnpm content:translate` included), and no agents. This is a standing rule with no exceptions.

Write natural Hebrew, not a word-for-word copy. Use the term's Hebrew title from the live page, and one word for one idea throughout. Scene strings go in `messages/he/scenes.json`.

## Limits

- No commit, push, deploy or production database write unless I ask.
- Titles and one-line definitions come from the production database. If one is wrong, list it with a suggested replacement in both languages. Do not change it.
- No web presentations or published pages. Report in the terminal.
- I check the look myself on localhost:3000. Do not run screenshot passes, and do not stop or restart dev servers you did not start.
- Other sessions may share this folder. Do not undo changes you did not make.

## Traps from last time

- In article files, LaTeX backslashes are doubled (`\\;`, `\\frac`).
- The first sentence of a figure caption becomes its title: 72 characters at most.
- After many edits the dev server can return 500 for a while or restart itself. Wait and try again before looking for a bug.
- There is no ESLint config, so linting will not run.
- Label overlap inside a figure does not show up in tests. Say plainly that it has not been seen in a browser.

## Done when

- `npx tsc --noEmit -p .` is clean and the full `npx vitest run` passes.
- All 20 pages return 200 in English and Hebrew, with all sections in the HTML, the right title and no missing strings. So do the `.md` versions, one untouched term, one physicist page and two topic pages.
- Search titles are unique across the dictionary and the related topic pages.

Final report, short, in the terminal: links to all 20 pages with one thing to try in each, the sandbox link for the new cards, definitions in the database that need correcting, facts you could not settle, and anything you skipped.
