# Dictionary loop prompt — one term per run, web and iOS

Paste this prompt unchanged into a session started in `/Volumes/RomanSSD/physics`, and repeat
until [`dictionary-status.md`](dictionary-status.md) has no `todo` row. Each run does one term:
the web article and its native iOS figures. Two runs at the same time are safe. A run marks its
row before it starts and skips rows already taken.

```text
Bring the next dictionary term up to the article standard on the web and in the iOS app.

1. Read docs/dictionary-articles.md, docs/article-upgrade.md, and docs/dictionary-status.md
   down to "The table". These are the rules; follow them exactly.
2. In docs/dictionary-status.md take the first row whose Status is `todo`, by the protocol in
   "Taking rows". If the edit does not match, another run has the row: take the next one. If no
   row is free, say so and stop.
3. Read one finished article as the model: lib/content/term-articles/astrolabe.ts. Read the term's entry in
   lib/content/glossary.ts and its related topic page (content.en.mdx). Do not copy the topic
   page's text, and keep the two search titles different.
4. Web article. Write lib/content/term-articles/<slug>.ts and register it in index.ts:
   definition, sections, formula cards with topic links, a table of real numbers, a timeline
   of 4+ events, 3+ questions worded as people search, related terms, sources, and search
   title (60 characters at most) and description (155 at most), in English and Hebrew. Check
   every date, number and "first" against a source you opened and list it. If the row's Notes
   say the term is missing from glossary.ts, add its entry first.
5. Figures: at least 2, at least one with a graph. Start from the row's candidates. Reuse a
   scene only where it truly fits, and check its physics against the text and a source. Build
   a new scene where needed (components/physics/, maths in lib/physics/, tests in
   tests/physics/) to docs/figure-full-view.md and components/physics/_shared/README.md. Every
   figure gets a guide in lib/content/figure-guides.ts, a line in visualization-scenes.ts if
   another term's visualization uses it, and strings in messages/en/scenes.json and
   messages/he/scenes.json. Write all Hebrew by hand.
6. Pictures: use a `picture` block only for a file that exists. You may download a freely
   licensed photo by the rules under "Pictures wanted" in the status doc, and record it there.
   Every picture must decode on iOS: no SVG without a PNG beside it.
7. iOS. For each figure the article uses that has no Swift port, port it to the Circular
   Motion standard: docs/ios/16-figure-standard-plan.md sections 4 and 5, with
   ios/PhysicsPackages/Sources/PXScenes/Scenes/dictionary/AstrolabeScene.swift as the
   reference. Put it in Scenes/dictionary/ (or in its branch folder when the scene belongs to a
   topic page) and register it. Mirror the maths in PXMath, with golden fixtures generated
   from the TypeScript. For a kit call the reference does not show, grep
   PXScenes/Kit/ for its signature and open that part only. Read ios/AGENTS.md before the
   first Swift edit.
8. Gate: npx tsc --noEmit -p . ; pnpm test ;
   swift build --package-path ios/PhysicsPackages ; swift test --package-path ios/PhysicsPackages
   Fix everything you broke. A failure that is not yours: name it, do not fix it.
9. Fill every column of your row. Set Status `done` with Publish `ready`, or
   `blocked: <reason>`. Write anything you skipped in Notes (article-upgrade.md, item 8). If
   you add a figure to a scene another row lists as a candidate, update that row's candidate
   marks too: that edit only.
10. Stop with a short report:
    - the term and its figures (new, reused, ported)
    - the gate results, with any failures quoted
    - what to open on localhost: /en/dictionary/<slug> and /he/dictionary/<slug>
    - what to check on the phone after the owner publishes
    - pictures wanted
    - that guides need publishing
    - that labels and layout were not checked on a screen

No simulator, no screenshots, no headless browser, no subagents, no translation scripts or
services (pnpm content:translate included), no commit, no push, no publish, no writes to the
production database. Shared files (index.ts, glossary.ts, figure-guides.ts,
visualization-scenes.ts, messages/*/scenes.json, the SceneRegistry files, the status doc) get
small exact-match additions only. Never rewrite or reorder them, and never revert a change you
did not make: other sessions edit this folder at the same time.
When a session runs several agents, a web agent does steps 1–6 and its part of 8–10, and one iOS
agent at a time does step 7: two Swift writers break each other's build.
If a rule is unclear or two rules disagree, finish what does not depend on it, then ask the
owner, and fix the rule in these documents before the next run.
```

To make a run take a particular term instead of the next one, add one line at the end:
`Take the term <slug>.`

For the iOS-only row (`absolute-zero`), the same prompt works: steps 4–6 find the article
already done, and the run does step 7 onwards.

## Publishing a batch (the owner)

Runs never publish. When some rows are `done` with Publish `ready`:

1. Deploy the web build ([`deploy.md`](deploy.md)). New scenes, PNG and AVIF pictures and
   `glossary.ts` changes reach the site, and the phone, only through a deploy.
2. `pnpm content:publish-term-articles --only <slug>` for each `ready` row (the iPhone reads
   articles from the `term_articles` table).
3. `pnpm content:publish-guides` (the iPhone reads figure guides from the database).
4. Ship an iOS build with the new Swift scenes. Until then the phone shows a snapshot where
   one exists, or a placeholder.
5. Set those rows' Publish to `published`. After checking them on the phone, set Owner to
   `yes`.
