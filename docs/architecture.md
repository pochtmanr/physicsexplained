# Architecture

How the site is put together. For rules and "where do I change X", see [`../AGENTS.md`](../AGENTS.md). For authentication and secrets, see [`security.md`](security.md).

## The big picture

```
Browser ─┐                              ┌─ Anthropic / OpenAI (tutor, OCR)
iOS app ─┼─► nginx ─► Next.js (pm2) ─┬──┼─ Revolut Merchant (web payments)
         │           port 3200       │  └─ n8n webhook (receipt emails)
RevenueCat, Revolut, Business OS ────┘
                                     └─► Supabase (hosted): Postgres, Auth, Storage
```

One Next.js app serves pages, API routes and server actions. Supabase holds everything that persists: published content, accounts, billing, tutor conversations, problems and images. The iOS app talks to the same API routes with a bearer token and reads public content tables directly.

## Pages (`app/[locale]/`)

Locales are `en` and `he` (`i18n/config.ts`); next-intl handles routing through `middleware.ts`. `messages/ru/` is a leftover from an earlier Russian locale and is not loaded.

| Route | What it is |
|---|---|
| `page.tsx`, `about`, `library`, `branches`, `[branch]` | Landing, about, the knowledge index, branch pages |
| `(topics)/<branch>/<topic>` | Topic pages. Each folder has `page.tsx`, `content.en.mdx` and optionally `content.he.mdx` |
| `dictionary`, `physicists`, `equations` | Reference sections, rendered from Supabase rows |
| `play`, `play/[slug]` | Playgrounds |
| `train` | Practice problems |
| `(app)/ask`, `(app)/dashboard`, `account`, `billing` | Signed-in area: tutor, dashboard, profile, plan and thank-you page |
| `teach`, `handout`, `present` | Teaching exports |
| `sign-in`, `privacy`, `terms`, `cookies` | Sign-in and legal pages |
| `welcome` | The welcome flow, shown once after the first sign-in: what the account gives, then optional profile questions. `app/auth/callback` and the `(app)` layout send a reader there while `user_profiles.welcomed_at` is empty (`lib/profile/survey-store.ts`); finishing or skipping sets it. The answers are edited on `dashboard/account` (About you). Option lists and the validator: `lib/profile/survey.ts`. The iOS app reads and writes the same row, with the same rules and the same flag, through `GET` and `PUT /api/profile` (bearer, the caller's own client) |
| `sandbox` | Component showcase used while designing |

Outside the locale tree: `app/auth/callback` (OAuth code exchange), `app/md/[...path]` (Markdown version of any page; branches, lists, playgrounds and `/connect` come from `lib/seo/hub-markdown.ts`), `app/llms.txt` (short index for AI assistants, built in `lib/seo/llms.ts`), `sitemap.ts`, `robots.ts`.

## API routes (`app/api/`)

| Route | Caller | Purpose |
|---|---|---|
| `ask/stream` | user | Tutor answer as a server-sent event stream; checks quota, meters cost |
| `ask/conversations`, `ask/conversations/[id]` | user | List, rename, star, delete conversations |
| `ask/glossary-batch` | public | Term cards for hover previews |
| `problems/[id]/check` | user | Check a problem step and diagnose a wrong answer |
| `problems/ocr` | user | Read a photographed problem and match it to the catalogue |
| `train/progress` | user | Solved-problem progress |
| `saved` | user | Saved items (topics, terms, figures, equations, physicists, problems) |
| `account/delete` | user | Permanent account deletion |
| `billing/checkout`, `billing/cancel`, `billing/orders/[id]` | user | Start a Revolut order, cancel a plan, poll an order |
| `billing/webhook` | Revolut | Signed payment events |
| `billing/revenuecat` | RevenueCat | App Store subscription events |
| `mcp` | public | Model Context Protocol server over published content: reading, equations, constants, plots, timelines, live figures. See `connector.md` |
| `internal/business-os/accounts` | Business OS | Account counts and list (static token) |
| `business-os/v1/[...path]` | Business OS | Signed finance export |

Server actions in `app/actions/` cover sign-in, sign-out, contact form, email sign-ups, newsletter and the web account actions.

## Library (`lib/`)

| Module | Holds |
|---|---|
| `content/` | Content types (`blocks.ts`), fetching from Supabase (`fetch.ts`), the glossary, physicists, term articles, figure guides |
| `physics/` | Numerical solvers and physics maths used by figures and playgrounds |
| `ask/` | Tutor: classifier and router, prompts, provider adapters (`provider.ts`), tools (`toolset.ts`, `tool-schemas.ts`), streaming, per-user stream lock, cost and pricing |
| `problems/`, `train/` | Problem definitions, answer normalising and verifying, diagnosis, OCR, progress |
| `billing/` | Plans, quota check, Revolut client and webhook handling, RevenueCat reducer, receipts |
| `auth/` | Session helpers, safe redirect paths, the same-origin check |
| `account/` | Account deletion |
| `saved/`, `profile/`, `search/`, `nav/`, `seo/`, `export/`, `present/` | Feature logic for those areas |
| `mcp/` | The MCP server: catalogue, prompts, tools (`tools/`), equation solver, constants, plot sampling and the built widget (`widgets/`). Widget sources are in `mcp-widgets/` |
| `business-os/export/` | Signed finance export: HMAC, nonces, cursors, response shapes |
| `supabase-server.ts`, `supabase-browser.ts`, `supabase.ts`, `supabase/server.ts` | Supabase clients. See `security.md` for which to use |
| `rate-limit.ts`, `turnstile.ts`, `consent.ts` | Per-IP rate limits, CAPTCHA verification, cookie consent |

## Content pipeline

1. Topic text is written as MDX next to its page: `app/[locale]/(topics)/<branch>/<topic>/content.<locale>.mdx`.
2. `pnpm content:publish` parses the MDX into typed blocks (`lib/content/blocks.ts`) and upserts them into `content_entries`.
3. Pages read `content_entries` at build time and render blocks with `components/content/content-blocks.tsx`. Because pages are prerendered, **published content appears only after a rebuild and deploy**.
4. Figures are React components in `components/physics/`, referenced from blocks by name through `lib/content/simulation-registry.ts`.

Not everything comes from MDX. Dictionary and physicist rows live only in the database; full term articles are TypeScript files in `lib/content/term-articles/`. Problems are defined in `lib/problems/<branch>/` and published with `pnpm content:publish-problems`. The iOS taxonomy is published with `pnpm content:publish-taxonomy`. Figure guides are published for the iOS app with `pnpm content:publish-guides`; the web reads them from its own bundle. `pnpm ask:sync-scenes` regenerates the scene catalogue the tutor searches.

For local work on unpublished text, `CONTENT_FROM_MDX=1 pnpm dev` reads the MDX files directly.

## The tutor (Ask)

`app/api/ask/stream/route.ts` authenticates the user, checks the billing quota (`lib/billing/quota.ts`) and takes the per-user stream lock. `lib/ask/pipeline.ts` then classifies the question, picks the tools offered for that kind of question, and loops between the model and the tools for a few hops. Citation candidates are retrieved up front and placed in the prompt (`candidate-refs.ts`). Tokens are charged to `user_billing` when the stream ends; free accounts are counted per question.

## Billing

Two providers write the same row per user in `user_billing`:

- **Web: Revolut Merchant.** `checkout` creates an order at a server-side price; the signed webhook (or the thank-you page's poll) completes it and activates the plan. Renewals are meant to be charged by the edge function `supabase/functions/billing-renew` using the saved card token.
- **iOS: Apple through RevenueCat.** The webhook at `billing/revenuecat` maps subscription events to the row (`lib/billing/revenuecat.ts`).

`provider` on the row says who owns it. Web orders are recorded in `billing_orders` and copied by a trigger into the append-only ledger `bos_finance_records`, which the Business OS export reads.

## Database (`supabase/migrations/`)

| Files | Subject |
|---|---|
| `0001`, `0002` | Contact and sign-up forms; published content (`content_entries`, embeddings) |
| `0003`, `0006` | Tutor conversations, messages, daily usage, starring |
| `0004`, `0005`, `0007`–`0009`, `0015` | Billing: `user_billing`, orders, plans, provider column, RevenueCat event log |
| `0010`, `0021` | Problems, equations, attempts, diagnoses |
| `0011`, `0016` | Per-IP rate limit and security hardening |
| `0012`, `0013` | Scene catalogue; taxonomy tables for the iOS app |
| `0014`, `0020` | Topic favourites; saved items |
| `0017` | Free-usage carry-over for deleted accounts |
| `0018`, `0019` | Business OS accounts functions and finance export |
| `0022` | December 2026 audit changes |
| `0031` | `user_profiles`: the optional welcome-flow answers and `welcomed_at` |
| `0032` | `playground_ratings` and `playground_rating_summary()`: star ratings of the playgrounds (applied 2026-12-27) |
| `0033` | `playground_ratings` accepts only the playgrounds that exist. A new playground needs a new migration that replaces the list (applied 2026-12-27) |

Add a new numbered file for every schema change and never edit one that has been applied. Row level security is on for every table; the browser and the iOS app use the public anon key and see only what policies allow, while server code that must write uses the service role.

**The live database does not track these files.** Its migration history stops at `0010`; later ones were applied by hand, and as of the December 2026 audit `0011` and `0016` had not been applied at all. Before relying on a migration, check the live schema. See [`audits/2026-12-16-security.md`](audits/2026-12-16-security.md).

## External services

| Service | Used for | Configured by |
|---|---|---|
| Supabase | Database, auth (Google, Apple, email link), image storage | `NEXT_PUBLIC_SUPABASE_*`, `SUPABASE_SERVICE_ROLE_KEY` |
| Anthropic, OpenAI | Tutor answers, problem diagnosis, OCR | `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `ASK_ENABLED` |
| Revolut Merchant | Web payments | `REVOLUT_*` |
| RevenueCat | App Store subscriptions | `REVENUECAT_*` |
| Cloudflare Turnstile | CAPTCHA on public forms | `*TURNSTILE*` |
| n8n webhook | Receipt emails | `N8N_*`, `EMAIL_FROM` |
| Google Analytics | Usage analytics, only after consent | `NEXT_PUBLIC_GA_MEASUREMENT_ID` |
| Business OS | Company dashboard that pulls accounts and finance | `BOS_*` |

Every variable is described in `.env.example`.
