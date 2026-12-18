# 18 — The loop prompt

Run this prompt unchanged, from `/Volumes/RomanSSD/physics`, until
[`17-figure-status.md`](17-figure-status.md) has no `todo` row. Each run does one topic. Two runs
at the same time are safe: a run marks its rows before it starts and skips rows already taken.

```text
Convert the next topic's figures in the iOS app to the Circular Motion standard.

1. Read docs/ios/16-figure-standard-plan.md sections 4 and 5 only, and the top of
   docs/ios/17-figure-status.md down to "Part 1". These are the rules; follow them exactly.
2. In docs/ios/17-figure-status.md take the first topic whose rows are all `todo` and mark
   them `in progress <tag>` by the protocol in that file. If an edit does not match, another
   run has the row: undo your marks on that topic and take the next one. If no topic is free,
   say so and stop.
3. Read one reference scene (NewtonsCannonScene.swift, or CentripetalForceScene.swift when a
   figure has several drawings) and, for the scenes of your topic only: the web scene, its
   lib/physics imports, its entry in lib/content/figure-guides.ts, its strings in
   messages/en/scenes.json, and the Swift scene. Nothing else, except: for a kit call the
   reference does not show, grep ios/PhysicsPackages/Sources/PXScenes/Kit/ for its signature
   and open that part only. The reference scene and section 5 are the standard; the longer
   documents rule 9 names are opened only when those two do not settle a question.
   If the web kit has something the scene uses and the Swift kit lacks, add it to the Swift
   kit as rule 17 says (additive, with a test) and name it in the report.
4. If a row says the web scene is outdated, do section 4.6 first (web scene to the standard,
   guide entry, English and Hebrew strings by hand). Then port as in section 4.5.
5. Build after each scene. At the end run the gate in section 4.1, every command that applies.
6. Tick the checklist in section 5 for each row. Set the row to `done` with its columns
   filled, or to `blocked: <reason>`. Put any row you did not finish back to `todo`.
7. Stop with the report of section 4.7: rows done, gate results, what to open on the phone,
   whether guides need publishing, and that nothing was checked on a screen.

No simulator, no screenshots, no browser, no subagents, no commit, no push, no publish.
Do not touch files outside your topic except the shared ones section 4.4 names.
If a rule is unclear or two rules disagree, finish what does not depend on it, then ask the
owner and fix the rule in these documents before the next run.
```

To have a run take a particular topic instead of the next one, add one line at the end:
`Take the topic <branch>/<slug>.`
