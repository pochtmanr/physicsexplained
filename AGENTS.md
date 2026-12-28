# Physics.explained

Next.js 15 App Router site (physics.it.com) with an iOS app in `ios/`. `README.md` has the stack, setup and every script. Package manager is pnpm.

## Check your work

- `npx tsc --noEmit` and `pnpm test` must pass. Test files live under `tests/**`, mirroring `lib/` and `app/`.
- There is no ESLint config; `pnpm lint` prompts interactively and does not run.
- Do not run `pnpm build` in this folder while a `next dev` is running here; it corrupts `.next`. Typecheck and tests are the local gate.
- **Keep it fast, and no simulators.** Do not boot an iOS simulator, launch the app in one or take screenshots, and do not run headless browser passes to check how something looks. The owner checks the website on localhost and the app on their own iPhone. Finish the code, run the checks above (for iOS, the ones in `ios/AGENTS.md`), and say what to look at and where.

## Where things are

| You want to change | Look in | Read first |
|---|---|---|
| A topic page | `app/[locale]/(topics)/<branch>/<topic>/` (`content.en.mdx`, `content.he.mdx`, `page.tsx`) | `docs/article-upgrade.md` |
| A dictionary term article | `lib/content/term-articles/<slug>.ts` | `docs/dictionary-articles.md` |
| A figure (scene) | `components/physics/`, maths in `lib/physics/`, guides in `lib/content/figure-guides.ts` | `docs/figure-full-view.md`, `components/physics/_shared/README.md` |
| A playground | `components/playgrounds/<slug>/`, `app/[locale]/play/` | `docs/figure-full-view.md` |
| What a playground's page says, its order, articles and picture | `lib/content/playgrounds.ts`, `lib/content/playground-pages/<slug>.ts` (then `pnpm playgrounds:export` for iOS) | `/play/<slug>` is the description page, `/play/<slug>/run` the simulation |
| Colours, type, cards, arrows | `app/globals.css`, `components/ui/` | `docs/brand-kit.md` |
| UI strings | `messages/en/*.json`, `messages/he/*.json` | Translation rule below |
| Search titles and descriptions | `lib/content/topic-seo/<branch>.ts` (every live topic needs an entry; a test checks), `lib/content/term-seo.ts`, patterns in `lib/seo/title.ts` | Limits in `lib/content/topic-seo/types.ts` |
| The connector for Claude and ChatGPT (MCP) | `lib/mcp/`, `app/api/mcp/`, `mcp-widgets/` (run `pnpm mcp:build-widgets` after a widget change) | `docs/connector.md` |
| The blog (pages, publish checks, the endpoint Business OS writes through) | `lib/blog/`, `app/[locale]/blog/`, `components/blog/`, `lib/business-os/blog/`, `app/api/business-os/blog/` | `docs/blog.md` |
| The AI tutor | `lib/ask/`, `app/api/ask/` | `docs/architecture.md` |
| Problems and Train | `lib/problems/`, `lib/train/`, `app/api/problems/` | `docs/architecture.md` |
| Sign-in, sessions | `lib/auth/`, `lib/supabase-server.ts`, `middleware.ts`, `app/auth/callback/` | `docs/security.md` |
| Billing, plans, quota | `lib/billing/`, `app/api/billing/`, `supabase/functions/billing-renew/` | `docs/security.md`, `docs/ios/10-revenuecat-setup.md` |
| The support page, its form and the ticket endpoints | `app/[locale]/support/`, `components/support-desk/`, `lib/support/`, `app/api/support/`, `app/api/internal/business-os/support/` | `docs/support.md` |
| Database schema | `supabase/migrations/` (next number in sequence, never edit an applied file) | `docs/architecture.md` |
| The iOS app | `ios/` (own repository, own `AGENTS.md`) | `docs/ios/README.md` |
| An iOS screen, tab, card or chip | `ios/App/`, `ios/PhysicsPackages/Sources/PXDesign/` | `docs/ios/20-design-reference.md`, then the Gallery (`physicsexplained://gallery/section/reference`) |

## Rules

- **Server-only code.** `getServiceClient()` bypasses row level security. Never import it into anything that reaches a client bundle, and always scope its queries to a user id taken from the verified session, never from the request.
- **Callers in API routes** are resolved with `getRequestClient(req)` (bearer from iOS, cookies from the web). Return 401 on a null user.
- **Error text.** Log database and provider errors on the server; return fixed codes (`DB_ERR`, `BAD_REQUEST`) to the client.
- **Translation.** English and Hebrew are written by hand, directly in the files. No translation scripts, services or `pnpm content:translate`. Layout uses logical properties (`ms-`, `pe-`) so Hebrew mirrors correctly; formulas stay left-to-right.
- **Shared working tree.** Other sessions may be editing this folder. Run `git status` before a commit, stage by path (no `git add -A`), and do not revert changes you did not make.
- **One branch, one folder.** Work on `main` in `/Volumes/RomanSSD/physics` (and `ios/`). Never create a branch, a git worktree or a second checkout, and never let a subagent do so (no `isolation: "worktree"`), even for parallel work: give each agent its own files instead. An iOS copy costs 3–5 GB, and work left in one never reaches the owner.
- **Do not commit or push, deploy, or write to the production database unless asked.**

## Business picture

This product reports to Business OS, the company's internal dashboard (code in `/Volumes/RomanSSD/simnetiqcom`). Before changing analytics, sign-in, billing or the accounts endpoint, read `/Volumes/RomanSSD/simnetiqcom/docs/products/physics.md`: it lists where every figure comes from, the env vars on both sides and the code map.

- Google Analytics loads only after cookie consent (`components/cookie-consent.tsx`, `lib/consent.ts`). The legal pages describe this; keep them in step with any tracking change, in every locale.
- `app/api/internal/business-os/accounts` serves account counts and the account list to Business OS behind `BOS_ACCOUNTS_TOKEN`. Its SQL is in `supabase/migrations/0018_business_os_accounts.sql`. Changing the response shape breaks the Business OS sync.
- `app/api/business-os/v1/*` is the signed finance export Business OS pulls (web sales, refunds, paid-plan counts). Code in `lib/business-os/export/`, SQL in `supabase/migrations/0019_business_os_export.sql`. Its responses must stay valid against the contract in `/Volumes/RomanSSD/simnetiqcom/contracts/business-os/v1`; `tests/business-os/export.test.ts` checks every route against a copy of those schemas.

## Deploy

Manual, on the Azure VM `core-apps` (pm2 `physics-web`, port 3200): build the new commit in a `-next` directory, then swap. `NEXT_PUBLIC_*` values are read at build time. Steps and traps: `docs/deploy.md`.

## Upgrading articles

To bring a topic page or dictionary term up to the current standard (figures, guides, Hebrew, playground link), follow `docs/article-upgrade.md`. It is best effort: skip what is impossible and list it in the report.
