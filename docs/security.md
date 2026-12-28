# Security

How requests are authenticated, who may reach what, and where secrets live. Findings and open items from the last audit are in [`audits/2026-12-16-security.md`](audits/2026-12-16-security.md).

## Who is calling

| Caller | Proves identity with | Resolved by |
|---|---|---|
| Browser | Supabase session cookie (`sb-…-auth-token`), set after Google, Apple or email-link sign-in | `getSsrClient()` or `getRequestClient(req)` in `lib/supabase-server.ts` |
| iOS app | `Authorization: Bearer <Supabase access token>` | `getRequestClient(req)` |
| Revolut | HMAC signature over the raw body and timestamp | `verifyWebhook` in `lib/billing/revolut.ts` |
| RevenueCat | Shared secret in the `Authorization` header | `app/api/billing/revenuecat/route.ts` |
| Business OS, accounts | Static bearer token `BOS_ACCOUNTS_TOKEN` | `app/api/internal/business-os/accounts/route.ts` |
| Business OS, finance | Per-key HMAC, timestamp, single-use nonce | `lib/business-os/export/hmac.ts` |

`middleware.ts` only checks that a cookie or bearer header is present, to redirect signed-out visitors early. It proves nothing. Every route validates the session itself with `auth.getUser()`.

## Sign in with Apple on the web

The iOS app signs in natively with its bundle id (`com.physicsexplained.app`). The website uses the redirect flow (`signInWithProvider("apple")` in `app/actions/auth.ts`), which needs two more things in Supabase → Authentication → Providers → Apple:

- **Client IDs**: the Services ID next to the bundle id, comma-separated (`com.physicsexplained.web,com.physicsexplained.app`). The Services ID must come first: Supabase uses the first entry for the website. Removing the bundle id breaks sign-in in the app.
- **Secret Key**: a token signed with the Sign in with Apple key (`.p8`). Apple caps its life at six months; when it expires, Apple sign-in on the website stops (the app is not affected) until a new one is pasted.

Make the token with `node scripts/apple-client-secret.mjs --team <Team ID> --key-id <Key ID> --services-id <Services ID> --p8 <path to AuthKey.p8>`. It prints the token and its expiry date. Keep the `.p8` outside the repository. In the Apple Developer account the Services ID lists `cpcgkkedcfbnlfpzutrc.supabase.co` as its domain and `https://cpcgkkedcfbnlfpzutrc.supabase.co/auth/v1/callback` as its return URL, and is grouped under the app's App ID, so a reader gets the same account in the app and on the website.

Check: `GET <SUPABASE_URL>/auth/v1/authorize?provider=apple&redirect_to=<site>/auth/callback` answers 302 to `appleid.apple.com` when the setup is complete, and 400 `missing OAuth secret` when the secret is absent.

Current secret expires: not set yet (web setup pending).

## Rules for route handlers

1. **Take the user id from the verified session**, never from the body, query or path.
2. **Service role is a last resort.** `getServiceClient()` bypasses row level security. Use the user-scoped client where a policy allows the operation. When the service role is needed, scope every query with the session's user id, and check ownership of any id the client supplied (`lib/ask/conversation-access.ts` is the pattern).
3. **State-changing requests from another origin are refused.** `getRequestClient` returns no user when a cookie-authenticated POST, PATCH, PUT or DELETE carries a foreign `Origin` (`lib/auth/same-origin.ts`). Routes that use `getSsrClient` directly call `isForeignOrigin(req)` themselves. Server actions get the same check from Next.js.
4. **Redirect targets** from `next` parameters go through `safeNextPath` (`lib/auth/safe-next.ts`).
5. **Errors.** Log the database or provider message; return a fixed code.
6. **Webhooks fail closed.** A missing secret is a 5xx, never "skip verification". Compare secrets in constant time.
7. **The tutor runs only the tools offered for the route** (`lib/ask/pipeline.ts`). Anything it fetches from the web goes through `fetchAllowlistedUrl`, which checks every redirect hop.

## Supabase clients

| Function | Key | Row level security | Use for |
|---|---|---|---|
| `createClient()` in `lib/supabase-browser.ts` | anon | applies | Client components (`supabase.auth.*`) |
| `getSsrClient()` | anon + session cookie | applies, as the user | Server components, actions, routes |
| `getRequestClient(req)` | anon + bearer or cookie | applies, as the user | API routes the iOS app also calls |
| `getServiceClient()`, `getServerSupabase()` | service role | **bypassed** | Server-only writes: billing, usage, attempts, forms |
| `supabase` in `lib/supabase.ts` | anon, no session | applies, as anonymous | Public reads at build time |

## Database

- Row level security is enabled on every table. Users can read their own rows in the user tables and write only where a policy says so (conversations, saved items, favourites, and their own `user_profiles` row: the optional profile answers, written through the cookie client, or the bearer client of `/api/profile` for the iOS app, so the policy enforces the owner; no delete policy, the row goes with the account). Billing, usage, attempts and the Business OS tables are written by the server only.
- `playground_ratings` (0032, 0033): readers see and change only their own rows, and only for playgrounds that exist: the database holds the list, as a reader can write past the API. Averages are public through `playground_rating_summary()`, a `security definer` function that returns slug, count and average and no user ids. The API hides an average below five ratings.
- Public content tables are readable by anyone; that is intended.
- Functions meant for the server have EXECUTE revoked from `anon` and `authenticated`. `security definer` functions set `search_path = ''`.
- The public forms (contact, email sign-up, newsletter) are inserted by server actions with the service role after CAPTCHA and the rate limit; anonymous INSERT policies on those tables are a bug.

Check a claim against the live database before relying on it; migrations are applied by hand (see [`deploy.md`](deploy.md)).

## Abuse and cost controls

- **Per-IP rate limits** (`lib/rate-limit.ts`, table and function from migrations `0011` and `0016`) on the tutor, problems, OCR, MCP and the public forms. IP addresses are stored only as peppered hashes (`IP_PEPPER`). The limiter **allows the request if the database call fails**, so a missing table means no limit.
- **Tutor quota**: free accounts get 3 questions a month; paid plans get an allowance per cycle, metered by the real cost of each answer (`lib/billing/quota.ts`, `lib/ask/pricing.ts`). One stream per user at a time (`lib/ask/stream-lock.ts`; the lock is in-process, so pm2 must run a single instance).
- **Turnstile** on the contact and sign-up forms (`lib/turnstile.ts`).
- **The MCP server** (`app/api/mcp`, see `connector.md`) is public and read-only. It reads no cookies and uses no user id. Expressions a model sends to `plot_function` pass the scalar-arithmetic allow-list in `lib/math/safe-expr.ts` before mathjs evaluates them, are capped at 200 characters and are sampled at a fixed 401 points. `solve_equation` evaluates only expressions stored in the repo. The widget is one self-contained HTML document; its declared CSP allows this site's origin for fonts and nothing else.

## Payments

- Prices come from the server (`lib/billing/plans.ts`, mirrored in `billing_plans`); the client sends only the plan name.
- A plan is granted only by a verified provider event or by polling Revolut for the caller's own order.
- `user_billing.provider` decides who owns the row. Apple events never downgrade a web-billed row; checkout refuses a live Apple plan.
- The usage meter resets only when a new period is paid for.
- A paid plan past its period is unmetered for at most 48 hours while a renewal lands (`RENEWAL_GRACE_MS`).
- No card data reaches this app. Revolut returns a saved payment-method token, kept in `user_billing.revolut_token`.

## Account deletion

`lib/account/delete-account.ts` is the only implementation (web action and iOS endpoint). It deletes the auth user first; every user table cascades from it. What remains afterwards:

- `deleted_account_usage`: a peppered hash of the email with that month's free-question count, for at most a month, so deleting and re-registering does not refill the free tier.
- `bos_finance_records`: the sales ledger, with a hashed subscriber reference.
- `billing_rc_events`: the RevenueCat event log, which holds the user id.
- Contact messages and newsletter sign-ups, which are keyed by email.
- The customer record at Revolut and the subscriber at RevenueCat. An App Store subscription keeps billing until the user cancels it in iOS Settings.

## Secrets

All in environment variables, described in `.env.example`. Server-only secrets must never start with `NEXT_PUBLIC_`. On the server they are in `/opt/src/physics-web/.env.production`; `.env.local` and `.mcp.json` are ignored by git. Rotate a secret if it has been pasted into a chat, log or ticket.

## Response headers

Built in `lib/security/response-headers.mjs` and returned by `headers()` in `next.config.mjs`. The Content-Security-Policy is currently report-only and allows inline scripts; enforcing it is open work.

Every page refuses to be framed (`X-Frame-Options: DENY`, and `frame-ancestors 'none'` in the report-only policy), with one exception, below.

## Embeds

`/embed/figure/<sceneId>` and `/embed/play/<slug>` (and the same under `/he`) show one figure or one playground with no site chrome. They exist so the connector's widget can show the real figure inside a chat in Claude or ChatGPT (`docs/connector.md`). Code: `app/[locale]/embed/`, `components/embed/`, `lib/embed/`.

**Who may frame them.** Only these two path shapes send an enforced `Content-Security-Policy: frame-ancestors …` and no `X-Frame-Options`. A browser tests `frame-ancestors` against every frame above the page, so the list holds, for each assistant, the widget's sandbox origin and the assistant's own page:

| Origin | What it is |
|---|---|
| `https://1b5a92c4bb4f4bee3b92bcc05c78536c.claudemcpcontent.com` | Claude's sandbox host for this connector: the first 32 hex characters of the SHA-256 of `https://physics.it.com/api/mcp` |
| `https://claude.ai` | The Claude page |
| `https://mcp-endpoint-1b5a92c4bb4f4bee3b92bcc05c78536c.web-sandbox.oaiusercontent.com` | ChatGPT's sandbox origin, from the same hash |
| `https://physics-it-com.web-sandbox.oaiusercontent.com` | ChatGPT's older sandbox origin, named after the widget domain; kept while OpenAI moves apps to the one above |
| `https://chatgpt.com` | The ChatGPT page |

The sandbox entries are exact hosts on purpose. `https://*.claudemcpcontent.com` or `https://*.web-sandbox.oaiusercontent.com` would let any other connector's widget frame these pages; Claude's documentation warns against the wildcard. The price is that the hosts follow from the connector's address: if `/api/mcp` ever moves, change `MCP_SERVER_URL` in `lib/security/response-headers.mjs`. For Claude the host is only fixed when the widget resource sets `ui.domain` to that host; without it Claude uses a different host in every conversation and the figure will not load. ChatGPT reads the same key as the app's own site, so the server answers it by caller (`widgetHostFor` in `lib/mcp/widgets/register.ts`); the choice changes only that label, never who may frame a page. The list was checked against both assistants' documentation on 2026-12-26 (`docs/connector.md`, "Verified against the docs"); the older ChatGPT origin can be removed once its widgets are seen running from the `mcp-endpoint-` origin.

To test from a server at another address (a tunnel, staging), add its sandbox origins with `EMBED_EXTRA_FRAME_ANCESTORS` (space separated `https` origins; read when the server starts or the site is built). Anything that is not an `https` origin is dropped.

**Rules for these pages.**

- Nothing account-related: no session read, no Supabase client, no form, no sign-in link, no Save or Share. They are static pages that are the same for everyone.
- No cookie banner and no Google Analytics: `OutsideEmbed` in the locale layout leaves `CookieConsent` out, and analytics loads only from there.
- They must work with cookies and storage blocked or partitioned, as they are in a cross-site frame. Every `localStorage` read in their path is inside `try`/`catch`. `?theme=light|dark` sets the theme for the frame and is not stored.
- No link may load in the frame, because every other page refuses to be framed. `EmbedFrame` stops each click on a link, tries a new tab, and where the sandbox blocks that (Claude) posts `{ source: "physics-embed", type: "open-link", url }` to the widget. It also posts `{ source: "physics-embed", type: "size", height }` so the widget can size the frame. Both go to any origin: they hold a height and a public address.
- They read no message from the page around them. Do not add a `message` listener without checking `event.origin` against the list above.
- `noindex`, canonical to the article or the playground page, and not in the sitemap. An id that does not exist is answered with a 404 by `middleware.ts` (`lib/embed/known.ts`).

**What a page that frames one can do.** Show the figure, cover it or draw over it, and lead a visitor to click or drag inside it. Those clicks reach only the figure's own controls and the link to the article. It cannot read the frame's contents, reach the visitor's Physics.explained session (the frame has none and uses none), or act on an account. A site that is not on the list cannot frame the page at all.

`tests/security/response-headers.test.ts` checks which paths get which headers; `tests/app/embed-pages.test.tsx` and `tests/embed/middleware.test.ts` check the pages.
