# P11-0 — Plan the next iOS release (adaptive layouts, foldable iPhone, iPad, web parity)

Executor: a planning session. Output: a written plan, not code. Paste
everything below the line into a fresh session started in
`/Volumes/RomanSSD/physics/ios`.

---

You are planning the next release of the Physics.explained iOS/iPadOS app.
The app (SwiftUI, iOS 26+, Swift 6, Liquid Glass) is live on the App Store as
version 1.0.1. Since it shipped, the website has moved on a lot. Your job is
to produce an implementation plan that another agent can execute session by
session. **Do not write app code in this session.**

## Read first, in this order

1. `/Volumes/RomanSSD/physics/ios/AGENTS.md` — working rules for this repo.
2. `/Volumes/RomanSSD/physics/docs/ios/11-web-parity-audit.md` — where the app
   stands, what the website shipped since July, the parity matrix, the
   content-delivery question, and a ranked brainstorm. This is your main input.
3. `/Volumes/RomanSSD/physics/docs/ios/01-architecture.md` and
   `03-design-system.md` — layering, dependencies, tokens, iPad conventions.
4. `/Volumes/RomanSSD/physics/docs/ios/prompts/P8-1-ipad-layouts.md` — the
   iPad work already done, so you build on it rather than redo it.
5. `/Volumes/RomanSSD/physics/AGENTS.md` — the web repo's rules (Business OS
   endpoints, analytics, deploy), because parity work touches the web repo and
   Supabase.
6. Then the code the plan will touch: `App/RootView.swift`, `App/Browse/`,
   `App/Reader/`, `App/Settings/`, `PhysicsPackages/Sources/PXBlocks/Views/BlockListView.swift`,
   `PXScenes/` (registry, ticker, fullscreen), `PXAsk/`, and on the web side
   `app/[locale]/(app)/dashboard/`, `lib/content/figure-guides.ts`,
   `docs/figure-full-view.md`, `lib/train/`, `lib/problems/`, `app/api/saved/`.

## Establish the facts before planning

- Run `swift test --package-path PhysicsPackages` and the `xcodebuild` slow
  loop from `AGENTS.md` once. Record whether the app builds with the installed
  Xcode. If `simctl` hangs, stop and ask the user to restart CoreSimulator.
- List devices with `xcrun simctl list devicetypes`. The user asked for
  "iPhone duo" support; this is most likely Apple's foldable iPhone. Identify
  the exact device type, its screen sizes and size classes folded and
  unfolded, and which APIs (if any) report posture or hinge. Check each API's
  minimum iOS version against the app's 26.0 floor. If no such device exists
  in the installed SDK or the name is ambiguous, ask the user before going on.
- Confirm the iPad facts in the audit (§1.4): one target, all orientations,
  `UIApplicationSupportsMultipleScenes: false`, per-screen
  `horizontalSizeClass` checks.

## Ask the user before you finalise

Use one round of questions, with a recommended option first, for:

1. **Content delivery** for problems, figure guides, dictionary articles and
   equations (audit §4): publish to Supabase, JSON endpoints, or bundled export.
   This changes the web repo and the database, so it needs their decision.
2. **Release scope:** which brainstorm items (audit §5) go in the next release
   and which in later ones. Propose a split; do not assume everything ships at
   once.
3. **Multiple windows on iPad:** in or out for the next release.
4. **Deployment target:** stay on iOS 26.0, or raise it if a needed API
   requires it.

## What the plan must contain

Write it to `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md`
(adjust the version if the user picks another), plus one prompt per execution
session in `/Volumes/RomanSSD/physics/docs/ios/prompts/P11-<n>-<slug>.md`,
following the format of the existing prompts (Read first, Task, Do NOT,
Acceptance criteria, Verify).

The plan must cover, at minimum:

1. **Adaptive layout foundation.** A single width-driven layout model used by
   every screen, replacing ad-hoc `horizontalSizeClass` forks. Define the
   width classes and what each main screen (Browse, Reader, figure full view,
   Ask, Play, Account/Dashboard, Paywall, Onboarding, Sign-in) looks like in
   each: iPhone portrait, iPhone landscape, foldable folded, foldable
   unfolded, iPad 1/3, 1/2, 2/3, full width, Stage Manager window sizes.
   Size classes and measured width only; no device or idiom checks.
2. **Foldable iPhone.** Posture changes keep state: reader scroll position,
   playing scene, Ask draft and in-flight stream, playground simulation,
   navigation stack and selection. How this is tested (simulator, and what
   needs a real device).
3. **iPad.** What P8-1 left undone, the figure full view with its guide panel
   beside the figure, pointer hover and keyboard (menus, ⌘F, ⌘K, arrow keys),
   and the multi-window decision.
4. **Web parity**, ordered by value and by what the backend can already
   serve: dashboard-style Account (profile card, stats, next up, saved,
   continue reading), saved items beyond topics, scene playback standard,
   collision rules port, Ask busy state, then Train and guides once content
   delivery exists. Mark each item Ready / Needs API / Native as the audit
   does.
5. **Backend work** in the web repo and Supabase, as separate sessions with
   their own acceptance criteria, sequenced before the iOS screens that
   depend on them. Respect the web repo's rules (stage by path, Business OS
   contracts, migrations numbered after `0021`).
6. **Session breakdown:** ordered sessions, each ending in a buildable,
   demonstrable state, each sized for one focused session, with dependencies
   called out.
7. **Verification per session:** fast loop, slow loop, and the exact screens
   and deep links the user should check on which simulators. The user does
   visual checks themselves; do not plan automated screenshot passes.
8. **Risks:** API availability on iOS 26.0, performance of scenes at large
   sizes and during resize, App Store review items, anything that needs a
   real device.
9. **Release mechanics:** version and build numbers in `project.yml`, App
   Store screenshots for the new sizes (including the foldable if Apple
   requires them), What's New copy.

## Rules

- No app code in this session. Reading code and running the build to check
  facts is fine.
- Follow `AGENTS.md`. Never `git add -A`; commit only if the user asks.
- Do not publish web pages or artifacts; report in the terminal.
- Be concrete: file paths, type names, endpoint names. Where you are unsure,
  say so and say how the executing agent should find out.

## Report back

A short terminal summary: the decisions the user made, the release scope, the
number of sessions per phase, the top three risks, and the paths of the plan
and prompt files.
