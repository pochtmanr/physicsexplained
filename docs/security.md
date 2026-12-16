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

- Row level security is enabled on every table. Users can read their own rows in the user tables and write only where a policy says so (conversations, saved items, favourites). Billing, usage, attempts and the Business OS tables are written by the server only.
- Public content tables are readable by anyone; that is intended.
- Functions meant for the server have EXECUTE revoked from `anon` and `authenticated`. `security definer` functions set `search_path = ''`.
- The public forms (contact, email sign-up, newsletter) are inserted by server actions with the service role after CAPTCHA and the rate limit; anonymous INSERT policies on those tables are a bug.

Check a claim against the live database before relying on it; migrations are applied by hand (see [`deploy.md`](deploy.md)).

## Abuse and cost controls

- **Per-IP rate limits** (`lib/rate-limit.ts`, table and function from migrations `0011` and `0016`) on the tutor, problems, OCR, MCP and the public forms. IP addresses are stored only as peppered hashes (`IP_PEPPER`). The limiter **allows the request if the database call fails**, so a missing table means no limit.
- **Tutor quota**: free accounts get 3 questions a month; paid plans get an allowance per cycle, metered by the real cost of each answer (`lib/billing/quota.ts`, `lib/ask/pricing.ts`). One stream per user at a time (`lib/ask/stream-lock.ts`; the lock is in-process, so pm2 must run a single instance).
- **Turnstile** on the contact and sign-up forms (`lib/turnstile.ts`).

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

Set in `next.config.mjs`. The Content-Security-Policy is currently report-only and allows inline scripts; enforcing it is open work.
