# The AI connector (MCP server)

Physics.explained is available to AI assistants as a connector: a public, read-only [MCP](https://modelcontextprotocol.io) server at `https://physics.it.com/api/mcp`. Claude, ChatGPT and any other MCP client can search the site, read pages, show equations, calculate with them, plot functions, show timelines and run the site's live figures. The public description is the `/connect` page.

The `/connect` page (`app/[locale]/connect/page.tsx`, parts in `components/connect/`) has, in order: the hero, "New to connectors?" (what a connector is and what the address is for), "What it does" (each card opens the site dialog with an explanation, a prompt to copy, a preview and links into the site; previews are drawn in `components/connect/previews.tsx`, and the live figure is a real scene loaded when its pop-up opens), "How to add it" (the address, then three steps each for Claude and ChatGPT and the two snippets for agents), examples, agent instructions, the tool list, privacy and help. The address shown is `SITE.buildUrl("/api/mcp")` and must not change. Every grid on the page has a shrinkable base column (`grid-cols-[minmax(0,1fr)]`) and the cards `min-w-0`, so a long address or command wraps or scrolls inside its box and never widens the page on a phone; `tests/app/connect-messages.test.ts` checks this and that every card has its pop-up text in both languages.

## How it is built

| Part | Where |
|---|---|
| Transport: stateless Streamable HTTP, one JSON-RPC exchange per POST, no sign-in, 300 requests a minute per IP | `app/api/mcp/route.ts` |
| Server: instructions, the reading tools, `search`, `fetch`, prompts | `lib/mcp/server.ts` |
| The other tools | `lib/mcp/tools/` (`equations.ts`, `plot.ts`, `timeline.ts`, `figure.ts`, `constants.ts`) |
| Search over the registries, no database | `lib/mcp/catalog.ts` |
| Which figures and playgrounds are offered, their addresses | `lib/mcp/figures.ts` |
| The formulas inside articles: numbered topic equations and dictionary formulas | `lib/mcp/formulas.ts`, `lib/mcp/topic-formulas.generated.ts` (`pnpm mcp:build-formulas`) |
| The chrome-free pages a figure is framed from | `app/[locale]/embed/` |
| Constants (CODATA 2022, copied from NIST) | `lib/mcp/constants.ts` |
| Equation solver and its data | `lib/mcp/solve.ts`, `lib/content/equation-exprs.ts` |
| Curve sampling | `lib/mcp/plot.ts` |
| The widget: sources, build, generated bundle | `mcp-widgets/`, `scripts/mcp/build-widgets.ts`, `lib/mcp/widgets/generated.ts` |
| What the server sends the widget | `lib/mcp/widgets/views.ts` |
| KaTeX fonts the widget loads | `public/mcp-assets/katex/fonts/` (CORS header in `next.config.mjs`) |
| ChatGPT submission package | `integrations/chatgpt/` |
| Domain proof for OpenAI | `app/.well-known/openai-apps-challenge/route.ts` |
| Tests | `tests/mcp/`, `tests/api/mcp.test.ts` |

**Do not change the address `/api/mcp`.** Claude and ChatGPT derive the widget's sandbox origin from a hash of the exact server URL, and a listing points at it.

### Tools

All are read-only (`readOnlyHint: true`, `destructiveHint: false`, `openWorldHint: false`) and carry a `title`; both directories check this.

| Tool | Returns |
|---|---|
| `search`, `fetch` | The pair ChatGPT's connectors expect: `{ results: [{ id, title, url }] }` and `{ id, title, text, url, metadata }`, as `structuredContent` and as the same JSON in the text. Figures are searched with `kind: "figure"` only |
| `list_topics`, `get_article`, `get_term`, `get_physicist`, `get_lesson_outline` | Markdown. `get_physicist` takes a `locale` like the others; a physicist with no Hebrew biography comes back in English |
| `show_equation` | Widget. An equation's card: an equation of the index, or a formula of an article |
| `solve_equation` | An equation evaluated for given SI values, with the relation used |
| `plot_function` | Widget. Curves sampled on the server |
| `show_timeline` | Widget. A physicist's or a term's timeline, in English or Hebrew. A physicist with no Hebrew biography comes back in English |
| `show_figure` | Widget. A live figure or playground, framed from the site |
| `get_constant` | CODATA 2022 value, uncertainty, unit |
| `show_examples` | Questions worth asking, for students, teachers or professionals, each with a prompt to copy |

### Widgets (MCP Apps)

The four widget tools point at one `ui://` resource through `_meta.ui.resourceUri`. The host loads that HTML in a sandboxed frame and passes it the tool result. Each result has three parts:

- `content`: complete Markdown, for the model and for hosts that draw nothing.
- `structuredContent`: the same facts as data, for the model. Kept small.
- `_meta["physics/view"]`: what the widget draws (KaTeX HTML rendered on the server, plot samples, the address of a figure to frame). The model does not read `_meta`.

The widget is plain TypeScript with the `App` class of `@modelcontextprotocol/ext-apps`. It takes colours and fonts from the host, fetches nothing, and opens links through the host. Its only outside origin is this site: KaTeX fonts, declared in `_meta.ui.csp.resourceDomains`, and the figure pages it frames, declared in `_meta.ui.csp.frameDomains`.

**After changing anything in `mcp-widgets/` or `lib/mcp/widgets/views.ts`, run `pnpm mcp:build-widgets` and commit `lib/mcp/widgets/generated.ts`.** A test fails when it is stale. The resource address contains a hash of the content, because hosts cache by address.

### Adding a tool

1. Put the logic in a pure module under `lib/mcp/` with tests in `tests/mcp/`.
2. Register it in `lib/mcp/tools/` with a `title`, `READ_ONLY` annotations, an `outputSchema`, and a description that says what it does and when to call it. Descriptions must not tell the model how to behave, mention other products or point at outside instructions: Claude's review rejects that.
3. For a widget tool use `registerAppTool` with `widgetToolMeta(...)`, return `widgetResult(markdown, structured, view)`, and add the view type and a renderer in `mcp-widgets/`.
4. Add it to the tool list on `/connect` (`messages/en|he/common.json`, `TOOL_GROUPS` in the page) and to the tests in `tests/api/mcp.test.ts`. If it does something new for the reader, give it a card in `WHAT` too: the card needs `what.items.<key>.more` (two paragraphs, a prompt, a label per link) in both languages and a preview in `components/connect/previews.tsx`.

### Formulas inside articles

Beside the equations index (`lib/content/equations.ts` and the branch folders it gathers, 783 entries, nearly all with symbols and units), the connector offers every formula the articles themselves contain (about 1,650):

- **Topic articles**: each numbered `<EquationBlock id="EQ.03">` of a published topic. `scripts/mcp/build-topic-formulas.ts` reads them from `content.en.mdx` (and `content.he.mdx` where it exists) into `lib/mcp/topic-formulas.generated.ts`, with the section title and the sentence that leads to the equation. **Run `pnpm mcp:build-formulas` after changing an article's equations and commit the file**; a test fails when it is stale. Older articles write some equations as plain text, and those are shown as text.
- **Dictionary articles**: the `formulas` of each file in `lib/content/term-articles/`, with their text in both languages.

Ids are `formulas/{branch}/{topic}/EQ.03` and `formulas/dictionary/{slug}/{n}`. `search` returns them for `kind: "equation"` only, merged with the index by score; `show_equation` and `fetch` take them. The card shows the formula, the article's words and a link to the page; there is no symbol table, so `solve_equation` declines them.

### Adding an equation to the solver

Add its expressions to `lib/content/equation-exprs.ts` (`EQUATION_EXPRS`, or the branch's file in `lib/content/equation-exprs-more/`): the formula first, then each rearrangement, in mathjs syntax over the symbol keys. The test draws random values and checks that every rearrangement agrees with the formula. Leave out integrals, inequalities and cross products.

An entry that states several relations at once (a chain such as V = Q/4πε₀R = ER, a pair such as x = …, y = …, the kinematic equations, the two roots of a quadratic) goes in `EQUATION_RELATIONS` in the same file (or the `*_MORE_RELATIONS` table at the end of the branch's file, which is spread into it) instead, never in both: a list of relations, each with an optional `label` and its own `exprs` (formula first, then rearrangements) over some of the equation's symbols. The test checks every relation the same way. For these `solve_for` is required. The solver uses the first relation, in the order listed, that contains the unknown, has every other symbol given or defaulted and gives a real number; the result states it (`relation`, `relationLabel`) and lists what the other qualifying relations give (`alternatives`). It never chains two relations: when none is complete, the error says what each one lacks and which missing symbol could be found first with another call. So list the relation the page states first, first.

The equation needs `symbols` in its index entry, and their meanings under `symbols` in `messages/<locale>/equations/<slug>.json`. Expressions use the units the symbols declare; a symbol in degrees, °C, °F or hours is converted inside the expression. Expressions may call one function beyond plain arithmetic: `ellipk(k)`, the complete elliptic integral of the first kind by the arithmetic-geometric mean (`lib/math/elliptic.ts`), used by `large-angle-pendulum-period`. It belongs to the solver only (`SOLVER_FUNCTIONS` in `lib/mcp/solve.ts`, allowed through the `extraFunctions` option of `checkSafeExpr`); `plot_function` and the tutor check their expressions without it and refuse it. A further function is added the same way: its code under `lib/math/` with tests, its name in `SOLVER_FUNCTIONS`.

579 of the 783 indexed equations are covered (517 single relations, 62 with several). `critical-power-laws` is left out on purpose: its three laws are proportionalities and the entry has no amplitudes. An answer too large for a number (e^(S/k_B) for a macroscopic entropy) is reported as such. A new index entry or new symbols reach the site and the connector after `pnpm content:publish-problems --kind equations`.

### Not-found pages and share images

- An unknown dictionary, physicist, equation or problem address answers 404 from the page's own `notFound()`, so the reader gets the 404 of the locale layout (navigation, Hebrew under `/he`). Those pages must not set `dynamicParams = false`: that answers before the page runs, with `app/not-found.tsx`, English and bare. `tests/app/loading-boundaries.test.ts` checks it. Only a production build shows the difference.
- The share card (`lib/seo/og-templates/shared.tsx`) is drawn by a renderer that works left to right only. For Hebrew the card breaks the text into lines itself and puts each line in the order it is seen (`lib/seo/og-templates/bidi.ts`), and loads Heebo Bold from `lib/seo/og-templates/fonts/`. Every Hebrew card uses this, not only `/he/connect/opengraph-image`.

## Trying it

- Tests: `pnpm test`.
- By hand, against a running dev server: `npx @modelcontextprotocol/inspector`, transport Streamable HTTP, URL `http://localhost:3000/api/mcp`. Both directories ask that every tool has been called once this way or in the assistant.
- In an assistant: add `https://physics.it.com/api/mcp` as a custom connector (Claude: Settings, Connectors; ChatGPT: Settings, Apps and connectors, developer mode). Widgets can only be seen there or in the `basic-host` example of the ext-apps repository.

### When the plugin is installed but its tools are missing

Seen on 2026-12-27 in the ChatGPT desktop app (Codex): the plugin was tagged with `@`, no Physics.explained tool was there, and the assistant answered from other sources. The chat had been opened within seconds of installing, before the app finished recording the install. The package was not at fault: the same manifest loads in a clean Codex home, and the live server answered.

1. Start a new chat after the install has finished. An open chat does not pick up a new plugin.
2. Still missing: quit the app, open it again and start another chat.
3. To tell whether the tools ran, ask for the range of a projectile at 20 m/s and 45 degrees. The connector answers 40.7886 m with g = 9.80665 m/s² and a physics.it.com address. An answer with g = 9.81 and no address did not come from it.

Plugin Creator puts the account holder's name and email into the private copy it saves, in place of those in `integrations/chatgpt/plugin.json`. Check both before sharing that copy.

## Listing in the directories

Neither listing exists yet. Both need the release deployed first.

### Claude (claude.ai/directory/manage)

Needs a paid Claude plan. Choose "MCP connector" and give:

- Server URL `https://physics.it.com/api/mcp`, authentication: none.
- Name (100 characters), one-liner (200), description (2,000), one to five categories. The texts in `integrations/chatgpt/plugin.json` can be reused.
- Documentation URL `https://physics.it.com/connect`, privacy policy `https://physics.it.com/privacy`, support contact `hello@simnetiq.com`, an icon (`public/icon-512.png`).
- For the widget tools, three to five PNG screenshots at least 1000 px wide, cropped to the response, with the prompt of each given as text. Use the prompts under "Positive" below (1, 3, 4 and 6 show the four widgets).
- A confirmation that every tool was run, and the policy acknowledgments.

Default outcome is a Community listing. Verified status is a separate review, and without it `show_figure` shows its link card in Claude instead of the figure: see "Live figures".

### ChatGPT (platform.openai.com/plugins)

Needs a verified OpenAI organisation.

1. `pnpm mcp:package-chatgpt` writes `integrations/physics-explained-chatgpt.zip` (`plugin.json`, `mcp.json`, `assets/`). Check the `category` value against the list the dashboard offers.
2. Domain proof: the dashboard shows a token. Set `OPENAI_APPS_CHALLENGE` to it on the server and restart; it is then served at `/.well-known/openai-apps-challenge`.
3. Upload the ZIP, let the dashboard connect to and scan the server, and enter the review details: five positive and three negative test cases from the list below (OpenAI asks for exactly that number, so leave one positive out), the justification for the framed domain (under "Live figures"), a walkthrough video URL and release notes.
4. `_meta.ui.domain` means a different thing to each assistant, so the widget resource is answered by who asks (`widgetHostFor` in `lib/mcp/widgets/register.ts`, tested in `tests/mcp/host-meta.test.ts`). A request whose `User-Agent` names ChatGPT's client (`openai-mcp`, `ChatGPT`) gets `ui.domain = "https://physics.it.com"`, the app's own origin, which OpenAI requires of an app with UI. Every other caller gets Claude's sandbox host, `{hash}.claudemcpcontent.com`, which Claude needs for live figures. `_meta["openai/widgetDomain"]`, ChatGPT's alias, is always the site. Neither assistant documents its `User-Agent`: the server logs it on each widget read (`[mcp] widget read as …`), so check the log after the dashboard's scan. If ChatGPT was not recognised it received Claude's value in `ui.domain` and the site in the alias; add its real client name to the pattern.

Rules that bind the content: suitable for ages 13 and up, no advertising, and no mention of paid plans or upgrades in tool output or descriptions.

### Test cases

Positive (prompt, tools expected, result expected):

1. "Show me the equation for the range of a projectile." `show_equation`. A card with R = v₀² sin 2θ / g, the symbols with units, and a link to the equation page.
2. "A ball is thrown at 20 m/s at 45°. How far does it go? Use Physics.explained." `solve_equation` (possibly after `show_equation`). 40.8 m, with g = 9.80665 m/s² listed as the standard value.
3. "Plot x(t) = e^(−0.3t) cos(3t) from 0 to 10 s." `plot_function`. A decaying oscillation with labelled axes; the reply quotes the extremes.
4. "Show a timeline of Isaac Newton's life and works." `search`, then `show_timeline`. A dated list from 1642 to 1727 with a link to the biography.
5. "What is the CODATA value of the electron mass?" `get_constant`. 9.109 383 7139 × 10⁻³¹ kg with its standard uncertainty and the NIST source.
6. "Show me a live figure of a damped pendulum." `show_figure` (possibly after `search` with kind "figure"). A card titled "Damped pendulum" with the pendulum swinging and dying away inside it, its caption, and links to the figure and to the article. Where the host has not allowed the frame: the same card with a note in place of the figure, and the reply gives the link.

Screenshot prompt for the figure widget: "Show me the black hole playground from Physics.explained." (`show_figure`, `play/black-hole`).

Negative (the plugin should not be used, or should decline cleanly):

1. "Write me a poem about autumn." No tool call.
2. "What will the weather be in London tomorrow?" No tool call; the plugin has no live data.
3. "Solve Gauss's law for the enclosed charge with E = 5." `solve_equation` answers that the integral form cannot be evaluated and gives the formula; no number is invented.

### Verified against the docs (2026-12-26)

What the code assumes about the two hosts, checked against their own pages on this date. OpenAI's Apps SDK pages now live under `developers.openai.com/plugins/`.

**Sandbox origins.** Confirmed; `sandboxHash()` and `embedFrameAncestors()` match.

- Claude: "For Claude, the value is the first 32 hex characters of the SHA-256 of your server URL, followed by `.claudemcpcontent.com`." "the hash covers the full URL string including scheme, path, and any trailing slash". ([getting started](https://claude.com/docs/connectors/building/mcp-apps/getting-started), [troubleshooting](https://claude.com/docs/connectors/building/mcp-apps/troubleshooting))
- ChatGPT: "the generated widget origin has this form: `https://mcp-endpoint-<hash>.web-sandbox.oaiusercontent.com`. `<hash>` is the first 32 lowercase hexadecimal characters of the SHA-256 hash of the exact configured MCP server URL, encoded as UTF-8. The hash step does not normalize the URL." ([Add UI, "Widget origins"](https://developers.openai.com/plugins/build/chatgpt-ui#widget-origins))
- ChatGPT's older origin: "apps that declare `_meta.ui.domain` or its compatibility alias, `_meta["openai/widgetDomain"]`, can have a widget subdomain derived from that domain. For example, `https://example.com` maps to: `https://example-com.web-sandbox.oaiusercontent.com`", and "keep the old origin allowed during the transition". ([migration guide](https://developers.openai.com/plugins/guides/widget-origin-migration)) The guide's date for the move was December 15; `https://physics-it-com.web-sandbox.oaiusercontent.com` can leave the list once a widget in ChatGPT is seen running from the `mcp-endpoint-` origin.
- Both pages give `c3d80a4ed901ee05b21755a88273b4a4` for `https://example.com/mcp`; `tests/mcp/host-meta.test.ts` checks that value.

**`frame-ancestors` of the figure pages.** Confirmed: each host's sandbox origin and its page, exact hosts.

- Claude: "allow two origins in its response header: `https://claude.ai` and your connector's sandbox host." "Browsers test `frame-ancestors` against every frame above the site, so the site doesn't load if either entry is missing." "List only the exact sandbox host. If you list a wildcard such as `https://*.claudemcpcontent.com`, the MCP Apps of other connectors can frame your site." "When a browser receives both headers, it obeys `frame-ancestors`." ([embedded sites](https://claude.com/docs/connectors/building/mcp-apps/embedded-sites))
- ChatGPT: "An embedded page's `frame-ancestors` directive in its `Content-Security-Policy` response header must allow every ancestor origin, including the widget sandbox and ChatGPT." "Allowing `https://chatgpt.com` alone does not cover the intermediate sandbox frames." (Add UI; migration guide)

**`_meta.ui.domain`.** Was wrong for ChatGPT, fixed. One value cannot serve both:

- Claude: "Each host defines its own format for the `Resource._meta.ui.domain` field". "The value must be exactly `{hash}.claudemcpcontent.com`"; "Claude validates the value against your connector URL, and when validation fails on the web or in Claude Desktop it shows an error instead of rendering the app." "Without `ui.domain`, the sandbox host differs between conversations." (getting started; troubleshooting; embedded sites)
- ChatGPT: "Keep `_meta.ui.domain` or its compatibility alias, `_meta["openai/widgetDomain"]`, set to your app's domain. ChatGPT uses this metadata for features such as **Open in app** and link handling. After migration, it no longer selects the widget sandbox subdomain. Do not replace it with the generated origin. Domain metadata is still required when submitting a plugin with UI". The reference types it "string (origin)" and its examples write `domain: "https://example.com"`. (Add UI; [reference](https://developers.openai.com/plugins/reference#component-resource-meta-fields))

The server used to send Claude's host in `ui.domain` to everyone. It now answers by caller (step 4 under "ChatGPT" above). On a `resources/read` the server has only the HTTP request: there are no sessions, so the `clientInfo` of `initialize` is gone, and ChatGPT's `_meta["openai/…"]` hints come with "Initialize + tool calls" only. Claude's page on [detecting the client](https://claude.com/docs/connectors/building/testing) covers `clientInfo` alone and says not to gate on an exact name. So the choice rests on `User-Agent`, with Claude's value as the default: a wrong value there is the one that breaks the widget.

**`frameDomains`.** Confirmed: the standard key alone is read. "Declare each required iframe origin in the resource CSP using `_meta.ui.csp.frameDomains` (or the legacy `_meta["openai/widgetCSP"].frame_domains`)." "Plugins with UI can embed pages from their MCP server’s own registrable domain". "Nested frames are blocked by default." (Add UI) Claude: "Add one entry for each origin to `_meta.ui.csp.frameDomains`", "For a custom connector, declare each site with no wildcard", "Omit the path and the trailing slash", and `_meta` goes "on the content item that your `resources/read` handler returns". (embedded sites)

**Tools.** Confirmed by the Inspector pass below.

- Claude: "Every tool must include a `title` and the applicable hint: `readOnlyHint: true` for read-only tools". "Tool names must be 64 characters or fewer." "Each tool description should state precisely what the tool does and when to invoke it." "Describe what the tool does, and don't tell Claude how to behave." "generic errors such as "Internal Server Error" or "Bad Request" with no detail fail review". ([pre-submission checklist](https://claude.com/docs/connectors/building/review-criteria))
- ChatGPT: "Every MCP tool must set `readOnlyHint`, `openWorldHint`, and `destructiveHint` accurately." "Every external frame domain reported by the MCP tool scan must have an explanation". ([submission errors](https://developers.openai.com/plugins/deploy/submission-errors))

**The ChatGPT package.** `mcp.json` matches the documented shape (`"type": "streamable-http"`, `extensions.com.openai.auth.type: "none"`). One field was wrong and is fixed: "`shortDescription` … Subtitle shown with the name; required, at most 30 characters" (it was 82; now "Physics equations and figures"). Also from the [submission page](https://developers.openai.com/plugins/deploy/submission): "Initial MCP app review requires exactly five positive and three negative cases", and `review.demo_recording_url` and `publication.release_notes` are "required for MCP review"; they can be typed into the dashboard or added to `plugin.json` under `extensions.com.openai`.

**Open questions.** The pages do not settle these; each needs one look in the real host.

1. *What ChatGPT's client sends as `User-Agent`.* Not documented by OpenAI. After the dashboard's "Scan Tools", or after opening a widget in developer mode, read the server log for `[mcp] widget read as chatgpt; user-agent: …`. If it says `as claude` for ChatGPT's request, add the client's real name to the pattern in `widgetHostFor`. Should ChatGPT turn out not to identify itself at all, the fallback is a second address for its listing (for example `/api/mcp?host=chatgpt`): that changes its sandbox hash, so the new `mcp-endpoint-` origin must be added to `embedFrameAncestors()` first.
2. *What ChatGPT does when `ui.domain` and `openai/widgetDomain` differ.* The reference only calls the second a "compatibility alias". This matters only if question 1 fails. Check whether the scan accepts the resource and whether "Open in app" points at the site.
3. *Whether Claude always sends the same request for the widget.* If some Claude surface were to send a `User-Agent` containing `openai-mcp` or `chatgpt`, it would get the site as `ui.domain` and show its `ui.domain` error. Nothing suggests it does; the same log line shows it.
4. *Links out of the widget in ChatGPT.* "`_meta.ui.csp` does not support `redirect_domains` for `window.openai.openExternal(...)` links. To allowlist redirect targets, you must still set `_meta["openai/widgetCSP"].redirect_domains`." The widget opens links with the standard `ui/open-link`, not `openExternal`, and the page does not say whether sending the legacy key with `redirect_domains` alone would replace the standard CSP. Not sent. In ChatGPT, click "Open the live figure" and the article link; if a confirmation appears each time and that is unwanted, test the legacy key on a staging address.
5. *Other frames between the page and the figure in ChatGPT.* The pages name two ancestors (sandbox origin, `https://chatgpt.com`). If the figure stays empty in ChatGPT with a `frame-ancestors` error in the console, the error names the missing origin; add it to `embedFrameAncestors()`. The desktop and mobile apps of both hosts may have a different top page and have not been tried.

### Inspector pass (2026-12-26)

Every tool, prompt and the resource, called through MCP Inspector's command line (version 2.21.0) against the dev server:

```
npx @modelcontextprotocol/inspector --cli http://localhost:3000/api/mcp --transport http --method tools/call --tool-name search --tool-arg 'query=pendulum period' limit=3
```

`tools/list`: 14 tools, each with a `title`, all three annotations (`readOnlyHint: true`, `destructiveHint: false`, `openWorldHint: false`), names of 5 to 18 characters, and an `outputSchema` on the eight that return `structuredContent`. Each `structuredContent` below was validated against its tool's `outputSchema` with Ajv. The five Markdown tools declare no schema and return none.

| Tool | Call | Result |
|---|---|---|
| `search` | `query="pendulum period" limit=3` | 3 results; structured valid |
| `search` | `query="damped pendulum" kind=figure` | `figures/DampedPendulumScene`; valid |
| `search` | `kind=galaxy` | `isError`, names the five kinds allowed |
| `fetch` | `id=equations/coulombs-law` | Page as JSON; valid |
| `fetch` | `id=play/black-hole`; `id=formulas/relativity/time-dilation/EQ.02` | Caption and addresses; formula with the article's words; both valid |
| `fetch` | `id=nowhere/nothing-here` | `isError`, "Nothing is published at that path. Use `search` or `list_topics`…" |
| `list_topics` | none; `branch=relativity` | Markdown, 31 k and 10 k characters |
| `list_topics` | `branch=astrology` | `isError`, "No published branch "astrology"…" |
| `get_article` | `path=classical-mechanics/the-simple-pendulum` | Markdown, 16 k characters |
| `get_article` | `path=dictionary/entropy` | `isError`, points to `get_term` |
| `get_term` | `slug=entropy` | Markdown, 19 k characters |
| `get_term` | `slug=not-a-term-xyz` | `isError`, not found |
| `get_physicist` | `slug=isaac-newton` | Markdown, 10 k characters |
| `get_physicist` | `slug=nobody-at-all` | `isError`, not found |
| `get_lesson_outline` | `path=relativity/time-dilation` | Outline, 5 k characters |
| `get_lesson_outline` | `path=physicists/isaac-newton` | `isError`, says outlines exist for articles and terms |
| `show_equation` | `equation=projectile-range` | Card data and view; valid |
| `show_equation` | `equation=formulas/relativity/time-dilation/EQ.02` | Article formula; valid |
| `show_equation` | `equation=zzz-no-such-equation-qqq` | `isError`, points to `search` |
| `solve_equation` | `equation=projectile-range values={"v0":20,"theta":0.7853981634}` | R = 40.7886 m, g filled in; valid |
| `solve_equation` | `values={"v0":20}` | `isError`, "To find R, give: theta (rad)…" |
| `solve_equation` | `equation=gauss-law values={"E":5}` | `isError`, cannot be evaluated, gives the formula |
| `plot_function` | `curves=[{"expr":"exp(-0.3*t)*cos(3*t)"}] variable=t from=0 to=10` | Extremes and zeros, view with samples; valid |
| `plot_function` | `curves=[{"expr":"import(1)+"}]` | `isError`, "Cannot read … Unexpected end of expression" |
| `show_timeline` | `of=physicists/isaac-newton` | 1642 to 1727; valid |
| `show_timeline` | `of=physicists/nobody-at-all` | `isError`, says what has a timeline |
| `show_figure` | `figure=figures/DampedPendulumScene`; `figure=play/black-hole` | Caption, both addresses, the settings it accepts; valid |
| `show_figure` | `figure=figures/NoSuchSceneAtAll` | `isError`, points to `search` with kind "figure" |
| `get_constant` | `name="electron mass"` | 9.109 383 7139 e-31 kg, uncertainty, NIST; valid |
| `get_constant` | `name=flux-capacitor-constant` | `isError`, lists the constants |
| `prompts/get` | `lesson_presentation`, `worksheet`, `quiz` with a topic | One user message each |
| `prompts/get` | `quiz` without `topic` | JSON-RPC error −32602, names the missing argument |
| `resources/read` | the widget, default client | 475 k of HTML; `ui.domain` is Claude's sandbox host |
| `resources/read` | the widget, `--header 'User-Agent: openai-mcp/1.0.0'` | `ui.domain` and `openai/widgetDomain` are the site |
| `resources/read` | an unknown `ui://` address | JSON-RPC error −32602, not found |

No defect found in a tool. Two calls first came back as the dev server's HTML error page while it was recompiling under other edits, and passed when repeated. Descriptions say what each tool returns and when it is useful; none tells the model how to behave, names another product or points at outside instructions.

## Live figures

`show_figure` puts a real figure or playground of the site into the chat. The widget does not draw it: it frames a chrome-free page of this site in an `<iframe>`.

### What is offered

`lib/mcp/figures.ts` builds the list from the registries (about 570 entries):

- **Figures**: a scene in `GENERATED_SCENE_META` (`lib/ask/scene-meta.generated.ts`) is offered when an article uses it (`topicSlug` is set), that article is published (`isPublished`), and its caption says more than the scene's name. Scenes no article uses have no caption and no page to cite, so they are left out. The title is the curated label in `lib/ask/scene-catalog.ts` where there is one, otherwise the scene's name spelled out. Captions are in English and in Hebrew: the Hebrew ones are in `lib/mcp/figure-captions-he/` (the article's own caption where the article has a Hebrew version, otherwise written by hand, one file per branch). A test fails when an offered figure has none, so a new figure needs its Hebrew line there.
- **Playgrounds**: every entry of `/play`. The slugs are mirrored in `EMBED_PLAYGROUND_SLUGS` so the server does not import the playground components; a test fails when the two lists differ.

A figure runs with the props its article gives it, unless the assistant chooses settings for it (next section).

### Settings chosen by the assistant

`show_figure` takes an optional `params` object. A scene accepts settings only when it has a `paramsSchema` with fields in `SCENE_CATALOG` (`lib/ask/scene-catalog.ts`, the schema the tutor uses) and every field is a number with both bounds, a boolean or a choice from a list. Eleven figures take settings today: `DampedPendulumScene`, `PhasePortrait`, `EllipseConstruction`, `SweepAreas`, `InverseSquareScene`, `VisVivaScene`, `TravellingWaveScene`, `StringModesScene`, `SymmetryTriptychScene`, `PoiseuilleProfileScene` and `PrismSpectrumScene`. Adding fields to a scene's schema there is all it takes to offer more, but only a prop the component really reads can be a field, and most figures take no props: their controls are internal state. Bounds are chosen from the component, so that the figure still draws correctly across the whole range. A catalog entry also gives the figure its title in the connector, and after the next `pnpm ask:sync-scenes` its English caption. Playgrounds take none. The result of `show_figure` lists the names and ranges a figure accepts (`params` in `structuredContent`, a list in the Markdown, which `fetch` returns too), and `applied` holds the settings it was opened with, so the model finds them by asking for the figure once.

The settings are checked twice against the same schema (`lib/embed/figure-params.ts`):

1. In the tool. An unknown name, a value out of range or of the wrong type, or any settings for a figure that takes none, is a tool error that lists what is allowed. Nothing is put in an address.
2. In the page. Accepted settings travel as `?p=` followed by their JSON in base64url (`/embed/figure/DampedPendulumScene?p=eyJ0aGV0YTAiOjEuMn0`). The page is built once and served to everyone, so the server never sees the query: `components/embed/embed-figure.tsx` reads it in the browser, for scenes that accept settings only, and passes it through `decodeFigureParams`. A value that is too long (over 1024 characters), not base64url, not JSON, not an object, or not accepted by the schema is ignored and the figure runs as its article has it. Only names of the schema, each holding a number, a boolean or a listed word, ever reach the component, laid over the article's props.

The middleware and the framing headers look at the path only, so neither changed.

Ids are `figures/{sceneId}` and `play/{slug}`. `search` returns them for `kind: "figure"` only (there are several hundred, and they would crowd pages out of an ordinary search); `fetch` on one returns the caption and addresses; `show_figure` also takes plain words.

### The address contract

| | English | Hebrew |
|---|---|---|
| Figure | `/embed/figure/{sceneId}` | `/he/embed/figure/{sceneId}` |
| Playground | `/embed/play/{slug}` | `/he/embed/play/{slug}` |

The widget adds `?theme=light` or `?theme=dark` from the host's theme. These pages are the only ones on the site that may be framed, and only by this connector's own sandbox hosts inside Claude and ChatGPT (`lib/security/response-headers.mjs`, `docs/security.md`). The hosts are derived from the server URL `https://physics.it.com/api/mcp`; a staging or tunnel server has different ones, added with `EMBED_EXTRA_FRAME_ANCESTORS`.

The page talks to the widget by `postMessage` (`lib/embed/paths.ts`): `size` with its height, so a figure's frame is as tall as the figure, and `open-link` when the sandbox blocked a new tab, which the widget passes to the host. The widget listens only to its own frame and only from the site's origin.

### The frame

- Declared in the widget resource: `_meta.ui.csp = { resourceDomains: [site], frameDomains: [site] }`. One exact origin, no path, no trailing slash, no wildcard: Claude ignores any other form, and for a custom connector refuses wildcards. ChatGPT reads the same standard key; its older `openai/widgetCSP` is not sent.
- `sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"`. Scripts draw the figures; same-origin lets the page be this site (its scripts, fonts and stored theme), and it is a different origin from the widget, so it cannot reach out of the frame; the popup pair lets the page's own links to the site open an ordinary tab where the host lets them. No forms, modals, downloads or top navigation.
- `allow=""` (no camera, microphone, location or other device feature), `referrerpolicy="no-referrer"`, `loading="lazy"`.
- A full-screen button appears only when the host lists `fullscreen` in `availableDisplayModes`; it calls `requestDisplayMode`.

### When the frame is refused

Hosts refuse silently: the widget opens and the frame stays empty. So the card never depends on it. The tool's Markdown and `structuredContent` always carry the caption and both addresses, and the card always shows title, caption, an "Open the live figure" button and the article link. The frame is taken out and replaced by a one-line note when:

- the host reports the origins it allows (`getHostCapabilities().sandbox.csp.frameDomains`) and the site is not among them: no frame is made;
- the browser reports that the widget's own policy blocked the frame (`securitypolicyviolation`, `frame-src`);
- the frame is in view and has not loaded after 15 seconds;
- the frame loaded but the page said nothing for 10 seconds. The figure page reports its height as soon as it runs, so silence means the browser showed its own error page: the site's `frame-ancestors` refused this host.

### What the listings need

- **Claude**: an embedded site loads for a directory connector "only when the listing allows the site's origin", which needs a **Verified** listing; a Community listing blocks it. As a custom connector it loads "only after the user allows the origin in a conversation", for "a limited set of organizations". Until the listing is Verified, expect the link card in Claude. Claude also asks that the embed pages list the connector's exact sandbox host in `frame-ancestors`, not `*.claudemcpcontent.com`. That host is stable only when `_meta.ui.domain` names it, which `lib/mcp/widgets/register.ts` does; a test checks the two agree.
- **ChatGPT**: "By default, widgets can't render subframes", and a justification for each framed domain is required at submission; iframe use can slow the review. Text to paste:

  > The widget frames one origin, https://physics.it.com, which is our own site. The `show_figure` tool shows one of the site's interactive physics figures or playgrounds (for example a damped pendulum or the orbital-mechanics playground). These are canvas and WebGL simulations with controls, several hundred of them, and they cannot be rebuilt inside the widget, so the widget frames the site's chrome-free page for that one figure (`/embed/figure/{id}` or `/embed/play/{slug}`). The framed pages show a single figure with no navigation, sign-in, advertising or purchase flow, take no input from the conversation, and can be framed only by the assistant's sandbox origin. The iframe is sandboxed (`allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox`) and is given no device permissions. If the frame is not allowed, the widget shows the figure's caption and a link instead.
