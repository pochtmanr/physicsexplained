# Scientific UI audit and shared rendering fixes

Date: 2026-12-27. Scope: the website and its MCP Apps widget. The supplied mission ends mid-sentence in section 6; this report covers the requirements actually supplied. No production changes, iOS work, browser screenshots or simulator runs were performed.

## Existing architecture

The project uses Next.js 15 App Router, React 19, TypeScript, Tailwind 4, CSS modules, next-intl, MDX and pnpm. The existing scientific design system lives in `app/globals.css`, `components/physics/_shared/scene-tokens.ts` and the shared scene controls/stage/panel components. It already provides the teal brand accent, light/dark palettes, logical layout properties, full-view sizing, guide links and playback controls. The existing logo and physics models are retained.

Maths has several paths: MDX/rehype-katex, content blocks and formula cards, equation pages and grids, problem text, teacher exports, tutor messages, and server-rendered MCP equation cards. KaTeX's default HTML + MathML output is retained, as are existing copy-TeX controls and equation numbers. No mathematical expressions were rewritten.

Most figures use Canvas 2D with DPR helpers. Other rendering paths use SVG, JSXGraph and Three.js/React Three Fiber. The tutor's plots use dynamically loaded JSXGraph and mathjs. MCP graphs use self-contained SVG and server-side sampling. Physics calculations already live under `lib/physics/` and have independent tests.

The read-only MCP server at `/api/mcp` uses stateless Streamable HTTP. Its widget is vanilla TypeScript with `@modelcontextprotocol/ext-apps`, bundled by esbuild into one content-hashed HTML resource. `show_equation`, `plot_function`, `show_timeline` and `show_figure` share that resource. Results retain Markdown in `content`, small model-readable `structuredContent`, and presentation data in `_meta["physics/view"]`. Live figures and playgrounds load the site's existing chrome-free embed routes inside a nested iframe. A blocked or unresponsive frame falls back to its caption and links.

## Static inventory

A source scan of non-test TSX modules under `components/physics/` and `components/playgrounds/` found 893 modules. The following counts overlap; modules include helpers and are **not** a count of distinct simulations or certified physical models.

| Source pattern | Modules |
| --- | ---: |
| Canvas elements | 711 |
| Inline SVG elements | 13 |
| JSXGraph references | 6 |
| Three.js / R3F imports | 5 |
| Shared `useSceneSize` | 549 |
| Shared `useScenePlayback` | 169 |
| Legacy `useSceneTick` | 19 |
| Direct `requestAnimationFrame` calls | 71 |

This inventory identifies shared coverage and remaining migration work. It does not establish that every individual diagram is visually correct or every model is physically validated.

## Root causes and fixes

| Finding | Change |
| --- | --- |
| Global mobile CSS reduced every KaTeX expression to `0.9em`. | Removed the blanket reduction. Display equations keep their notation size and scroll horizontally within their available width, with vertical breathing room. |
| Centred over-wide display maths could lose its leading symbols. | Display maths uses a max-content inner width, with a minimum of the available width: short formulas centre, long ones start at the reachable scroll origin. |
| Equation-card scroll areas were unreachable by keyboard. | Article equation cards and MCP formulas have focusable scroll regions and visible focus indicators. |
| The MCP copy control lived inside the formula scroller. | Copy sits in a separate reserved row; long formulas cannot scroll it out of reach or overlap it. Symbol tables and rearrangements also scroll locally. |
| A 640px-wide SVG was scaled down uniformly on phones. | The graph observes its actual container and redraws using that width. Font sizes remain in CSS pixels, ticks thin out on narrow plots, and gutters account for formatted tick lengths. Long axis titles wrap in HTML. Below 240px, the drawing scrolls locally. |
| Plot-frame and iframe styles shared the `.frame` class. | The live iframe now uses `.embed-frame`, preventing its opacity and size rules from affecting the SVG plot boundary. |
| Curves relied on colour alone and pointer-only inspection. | Theme-aware curve tokens retain distinct dash patterns. A native range input exposes sample inspection to touch and keyboard users, with named axes, an accessible value and an expandable exact data table. Native page scrolling remains available over the SVG. |
| Extreme ranges could overflow subtraction or collapse through six-digit rounding. | Shared DOM-free plot geometry normalizes coordinate arithmetic, bounds tick generation, handles constant/subnormal ranges, and lifts the pen at invalid points. Samples retain their precision; summaries still round for readability. |
| A sign change through an off-grid pole was reported as a zero. | The sampler refines sign changes before joining them. A detected discontinuity is represented by a pen break, preserving the actual sampled coordinates and excluding the false zero from the summary. |
| Parametric curves could bridge a region where x was undefined. | The sampler records explicit breaks before the next valid coordinate. Ordinary parametric plots retain equal physical scales at each container size. |
| Only linear MCP axes were available. | Optional `x_scale` and `y_scale` accept `linear` or `log`. Function plots sample positive logarithmic x domains in log space. Nonpositive log coordinates lift the pen, and ticks prefer powers of ten. The text fallback states the axis scales. |
| Host sizing and safe-area notifications were ignored. | The widget applies fixed/flexible dimensions and physical safe-area insets. Height-constrained views scroll locally; flexible views keep SDK automatic size reporting. |
| Host theme changes did not reach an already-loaded figure. | Theme-only messages update the child document without reloading or resetting the simulation. The child checks the sending window is its immediate parent; the widget sends only to the declared figure origin. |
| Replacing a widget left observers, timers and frame listeners alive. | Each view receives an abort signal. Replacement and MCP resource teardown release graph observers, iframe listeners, timeouts and frames. Renderer exceptions fall back to the tool's text. |
| Tutor plots never released their JSXGraph boards. | Boards are freed on parameter/theme changes, errors and unmount. The supported JSXGraph resize observer follows the container. Parametric plots preserve aspect ratio, wheel zoom is disabled to keep page scrolling available, and focusable plots provide keyboard pan/zoom and Reset. Malformed input and renderer failures show a fixed localized error. |
| Tutor plots evaluated unchecked expressions. | Scalar expressions use the existing safe-expression allow-list and reject non-real/non-finite values. English and Hebrew graph controls, loading and error messages are handwritten. |
| Scene loops only stopped on the next frame after becoming hidden/paused. | Shared animation loops cancel immediately on pause, leaving the viewport or tab hiding, then resume with zero initial dt. Legacy ticks now share the visibility-aware clock for tab hiding. |
| Canvas backing dimensions could truncate fractional DPR pixels. | DPR backing dimensions round explicitly and transforms use the actual backing size. Invalid or zero drawing sizes return no context. Shared scene sizing measures immediately and has a window-resize fallback without ResizeObserver. |

## Host compatibility sources

Checked official documentation before implementing host behavior:

- [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview)
- [MCP host context fields](https://apps.extensions.modelcontextprotocol.io/api/interfaces/app.McpUiHostContext.html)
- [MCP App lifecycle and teardown](https://apps.extensions.modelcontextprotocol.io/api/classes/app.App.html)
- [OpenAI: Add UI to your MCP server](https://developers.openai.com/plugins/build/chatgpt-ui)
- [Claude: Get started with MCP Apps](https://claude.com/docs/connectors/building/mcp-apps/getting-started)
- [Claude: Embed a website in an MCP App](https://claude.com/docs/connectors/building/mcp-apps/embedded-sites)

The implementation keeps the shared MCP Apps bridge and capability detection. It does not assume that a host permits nested frames or fullscreen. Claude documents restrictions for Community listings and limited availability for custom connectors; code cannot grant those capabilities. The existing caption/link fallback remains necessary. The MCP endpoint, domain metadata, framing allow-lists and tool read-only annotations are unchanged.

## Verification and owner review

Regression coverage exercises narrow resize notifications, equal parametric scales, linear/log geometry, extreme numeric ranges, discontinuities, explicit domain gaps, keyboard sample inspection, exact data tables, MathML retention, host fixed/flexible sizing, frame fallback and cleanup, JSXGraph lifecycle/error handling, and animation cancellation/resume. The generated widget is rebuilt and checked against its sources.

Results:

- `npx tsc --noEmit`: passed after the final code changes.
- Focused rendering, plot, MCP API, generated-bundle and scene-kit checks: 8 files, 114 tests passed.
- `pnpm test`: 713 files passed, 7 failed; 11,038 tests passed, 12 failed. The remaining failures concern content already present in the shared working tree when this task began: missing Thermoscope/HeatOrWork guide strings and captions (4), incomplete `thermal-conduction` / `dulong-petit-law` articles and their SEO (5), unused physicist media (1), stale generated topic formulas (1), and Hebrew article completeness (1). These files were not repaired or reverted as part of this rendering change. Two later tutor-plot edge cases passed in the final focused run.
- `git diff --check`: passed.
- No browser, simulator, production build, commit, push or deployment was run.

Use the existing dev server for visual review; no production Next build is needed. Look at:

1. `/classical-mechanics/motion-in-a-straight-line`: numbered equations and graphs, inline and full view.
2. `/he/classical-mechanics/motion-in-a-straight-line`: RTL prose with LTR formulas and keyboard-accessible long equations.
3. An equation detail page containing a fraction, integral or matrix: leading symbols and full-height notation must remain visible as the formula scrolls.
4. The tutor: request `sqrt(x)` over `[-1,1]`, a parametric circle and a malformed expression. Check resize, light/dark changes, focus/arrow keys, +/− and Reset.
5. A connected MCP host: `plot_function` with `1/(x-0.1234)` over `[-1,1]`, and `x` over `[1,100000000]` with `x_scale: "log"`. Check phone-width tick labels, sample controls and data tables.
6. `show_equation` and `show_figure`: long maths, host theme changes, short fixed-height containers, fullscreen when offered, and a host that denies the nested frame.

Review at approximately 320px, 390px, tablet and desktop widths, in both themes. Real ChatGPT/Claude sandbox behavior and visual layout are not certified by jsdom tests.

## Remaining limits

The shared fixes apply to their consumers; this change does not convert every legacy scene to `useScenePlayback`, nor does it rework every custom WebGL/Canvas loop, add every missing guide, or certify every model's physical correctness. In particular, 71 modules still contain direct animation-frame calls, and legacy ticks without an element ref cannot infer viewport visibility. A per-scene migration should follow `docs/figure-full-view.md` and the shared README, with the owner checking the result on localhost.

Graphs are sampled approximations. The sign-change check catches common poles and jumps; it is not symbolic discontinuity analysis and cannot guarantee detection of arbitrarily narrow or even-order singularities between samples. No CSS rule can repair a formula that was already plain text in article content. Those content corrections require article-specific review.

The full-suite content failures above must be resolved by their owning sessions before the entire repository can be considered green.
