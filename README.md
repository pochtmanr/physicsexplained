# Physics.explained

A visual-first physics site, live at [physics.it.com](https://physics.it.com). Every topic is built around interactive figures, with a dictionary, physicist profiles, practice problems, playgrounds and an AI tutor that cites the site's own pages. An iOS and iPadOS app reads the same content.

## What is in it

| Area | What it is | Where |
|---|---|---|
| Topics | 183 pages in four branches: classical mechanics (35), electromagnetism (66), relativity (61), thermodynamics (21). Quantum and modern physics are planned | `app/[locale]/(topics)/` |
| Dictionary | About 570 terms; 36 have full articles with figures, tables and sources | `app/[locale]/dictionary/`, `lib/content/term-articles/` |
| Physicists | About 190 profiles | `app/[locale]/physicists/` |
| Figures | About 500 interactive scenes | `components/physics/` |
| Playgrounds | Orbital mechanics, spacecraft globe, black hole, quantum light lab, matter wave lab, motion lab, electric field lab, relativity lab, gas lab | `app/[locale]/play/`, `components/playgrounds/` |
| Ask | AI tutor with streaming answers, plots and scene embeds | `app/[locale]/(app)/ask/`, `lib/ask/` |
| Train | Step-by-step problems with answer checking and photo upload | `app/[locale]/train/`, `lib/problems/` |
| Teaching exports | Handouts and presentation mode for teachers | `app/[locale]/teach/`, `handout/`, `present/` |
| Accounts and billing | Google and Apple sign-in, free tier, one paid plan shown as Pro (plan id `starter`; the former `pro` id is kept for existing subscribers) (Revolut on the web, Apple through RevenueCat in the app) | `lib/billing/`, `app/api/billing/` |
| AI connector (MCP) | Read-only tools for Claude, ChatGPT and other assistants: search and read pages, show and evaluate equations, constants, graphs, timelines, live figures | `app/api/mcp/`, `lib/mcp/`, `mcp-widgets/`, `docs/connector.md` |
| Blog | Physics news and explainers at `/blog`, written in Business OS: posts, categories, tags, authors, RSS, news sitemap | `app/[locale]/blog/`, `lib/blog/`, `components/blog/`, `docs/blog.md` |
| iOS app | Separate repository checked out at `ios/` and ignored here | `docs/ios/` |

Languages: English and Hebrew (right-to-left). Hebrew covers part of the content; the rest falls back to English.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind v4 · MDX · KaTeX · Motion · JSXGraph · three.js · next-intl · Supabase (Postgres, Auth, Storage) · Anthropic and OpenAI SDKs · Vitest

## Getting started

Requires Node (version in `.node-version`) and pnpm.

```bash
pnpm install
cp .env.example .env.local   # then fill in the values; each one is described in the file
pnpm dev                     # http://localhost:3000
```

The site reads content from Supabase. To preview unpublished MDX without publishing, run `CONTENT_FROM_MDX=1 pnpm dev`.

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Development server |
| `pnpm build`, `pnpm start` | Production build and server |
| `pnpm test`, `pnpm test:watch` | Vitest (tests live under `tests/`) |
| `npx tsc --noEmit` | Typecheck. There is no ESLint config, so `pnpm lint` does not run |
| `pnpm content:publish` | Publish topic MDX to Supabase (`--only <branch>/<topic>` for one) |
| `pnpm content:publish-problems` | Publish practice problems |
| `pnpm content:publish-guides` | Publish the figure guides the iOS app reads |
| `pnpm content:publish-seeds` | Publish seed JSON from `content/seeds/` |
| `pnpm content:publish-taxonomy` | Publish the branch, module and topic tree the iOS app reads |
| `pnpm content:backfill-sameas` | Fill `sameAs` links for physicists |
| `pnpm ask:sync-scenes` | Rebuild the scene catalog the tutor searches |
| `pnpm ask:eval` | Run the tutor evaluation set |
| `pnpm mcp:build-widgets` | Rebuild the connector's widget into `lib/mcp/widgets/generated.ts` (after any change in `mcp-widgets/`) |
| `pnpm blog:draft <post.json>` | Send a post file to the blog as a draft (never publishes); see `docs/blog.md` |
| `pnpm mcp:package-chatgpt` | Zip `integrations/chatgpt/` for the ChatGPT directory submission |
| `pnpm seo:check`, `pnpm seo:codemod`, `pnpm seo:indexnow` | Title uniqueness check, metadata codemod, IndexNow ping |

The publish scripts read `.env`; with only `.env.local` present, prefix them with `DOTENV_CONFIG_PATH=.env.local`.

## Project structure

```
app/
  [locale]/            pages (topics, dictionary, physicists, play, train, ask, account, legal)
  api/                 route handlers (ask, billing, problems, saved, account, mcp, business-os)
  actions/             server actions (account, auth, contact, newsletter)
  auth/callback/       OAuth code exchange
components/            UI; physics/ holds the figures, playgrounds/ the playgrounds
lib/                   server and shared logic (ask, billing, content, auth, physics, mcp, business-os)
messages/              UI strings per locale
content/seeds/         seed content published to Supabase
scripts/               content, tutor, SEO and QA scripts
supabase/migrations/   database schema, in order
supabase/functions/    edge functions (billing-renew)
tests/                 Vitest suites, mirroring lib/ and app/
design/                original artwork (not served)
docs/                  documentation, start at docs/README.md
ios/                   the iOS app's own repository (ignored by this one)
```

## Documentation

Start at [`docs/README.md`](docs/README.md). The short list:

- [`AGENTS.md`](AGENTS.md): rules and map for anyone, human or AI agent, changing the code
- [`docs/architecture.md`](docs/architecture.md): how the pieces fit
- [`docs/security.md`](docs/security.md): authentication, endpoints, secrets
- [`docs/deploy.md`](docs/deploy.md): how a release reaches the server

## Deploy

Self-hosted on an Azure VM: `next build` and `next start` under pm2 behind nginx. Deploys are manual; see [`docs/deploy.md`](docs/deploy.md). Pages are built from the database, so publishing content also needs a rebuild.
