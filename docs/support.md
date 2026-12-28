# Support

How a reader asks for help and how the request reaches the team. Physics stores what the reader sent and nothing else. The ticket's state (status, replies, notes, AI drafts) lives in Business OS (`/Volumes/RomanSSD/simnetiqcom`), which pulls new tickets, prepares a draft and sends the answer by email.

```
web /support form ─┐
iOS Contact support ┴─ POST /api/support ─► support_tickets
                                                 │
Business OS, every few minutes ── GET /api/internal/business-os/support?after= (bearer)
```

## Code map

| Part | Where |
|---|---|
| Table, write function, read function, retention | `supabase/migrations/0037_support.sql` |
| Validation (pure) and the `PX-000123` format | `lib/support/validate.ts` |
| Public endpoint | `app/api/support/route.ts` |
| Endpoint Business OS reads | `app/api/internal/business-os/support/route.ts` |
| Page: FAQ and form | `app/[locale]/support/page.tsx` |
| Form (client) | `components/support-desk/support-form.tsx` |
| Strings | `messages/en/support.json`, `messages/he/support.json` (read on the server only; the form gets its words as props) |
| Tests | `tests/support/` |

`components/support/` is something else: the "from our team" product cards.

Links to the page: the footer, the Billing and Account pages of the dashboard, the thank-you page when a payment did not confirm, the Help block of `/connect`, the contact block of `/about`, `llms.txt` and the sitemap. `/billing` and `/account` redirect into the dashboard, so the links are in `components/account/billing-tab.tsx` and `profile-tab.tsx`. A link may carry `?category=billing` (or any other category) to preselect it in the form.

## `POST /api/support`

JSON body, snake_case. The iOS app and Business OS are written against these names; do not rename them.

| Field | Rule |
|---|---|
| `category` | `billing`, `account`, `app_problem`, `content_error`, `ask_tutor` or `other` |
| `email` | Required without a session. With one, empty or missing means the account's email |
| `name` | Optional, at most 200 characters |
| `message` | 10 to 5000 characters after trimming |
| `locale` | Optional (`en`, `he`); a value that is not a locale is dropped |
| `source` | `web` or `ios` |
| `page_url`, `app_version`, `os_version`, `device` | Optional; cut to 500 and 80 characters, never a reason to reject |
| `client_request_id` | Optional uuid. A repeat with the same id returns the first ticket's number and creates nothing |
| `turnstile_token` | Required without a session |
| `website` | Honeypot. Filled in means a bot: the answer is a fake success (`PX-000000`) and nothing is stored |

Answers: `200 { ok: true, number: "PX-000123" }`, `400 BAD_REQUEST`, `403 CAPTCHA`, `429 RATE_LIMITED`, `500 DB_ERR`, each error as `{ ok: false, error }`. Database and provider messages are logged, never returned.

Order of checks: another site's `Origin` (400), JSON, honeypot, the caller (`getRequestClient`: bearer from iOS, cookies from the web), validation, the IP rate limit (5 an hour, key `support`), a lookup by `client_request_id`, Turnstile for callers with no session, then the insert through `support_ticket_submit`. The lookup comes before Turnstile because a Turnstile token can be spent only once, and a retry would otherwise fail.

A caller with a session skips Turnstile and gets `user_id` on the ticket. A bearer token that does not resolve to a user counts as no session.

## `GET /api/internal/business-os/support`

Guarded by `BOS_ACCOUNTS_TOKEN` like the other routes in that folder (`401` without it, `503` when the env var is unset).

- `?after=<ISO time>`: tickets created after this time, oldest first. The value goes to Postgres as sent, so microseconds are kept.
- `?limit=<n>`: 1 to 500, default 200.

```json
{
  "project": "physics",
  "generated_at": "2026-12-28T10:00:00.000Z",
  "tickets": [
    {
      "id": "uuid", "number": 123, "created_at": "2026-12-28T09:58:11.123456+00:00",
      "user_id": "uuid or null", "email": "…", "name": null,
      "category": "billing", "message": "…", "locale": "en", "source": "web",
      "page_url": "…", "app_version": null, "os_version": null, "device": null,
      "plan": "starter", "billing_provider": "revolut"
    }
  ],
  "count": 1,
  "next": null
}
```

`count` is the number of tickets in the table. `next` is the `created_at` of the last ticket when the page is full, otherwise `null`; pass it back as `after`. `plan` is null when the ticket has no account or the account has no billing row; `billing_provider` is also null on the free plan. The hashed IP and the user agent never leave the database.

## Retention and privacy

Tickets are deleted 24 months after they were sent: about one call in fifty to `support_ticket_submit` removes the old rows. The Privacy Policy states the period (`legal.privacy.data.rows.support` in both languages) and that the text goes to Anthropic for a draft a person reviews; `tests/support/page.test.ts` checks that the two agree. Deleting an account keeps its tickets and clears their `user_id`. Business OS holds its own copy of each ticket; its retention is set there.

## The FAQ

Twelve entries, listed in `QUESTIONS` in the page and written in the two message files. Each answer rests on a document; when the document changes, change the answer in both languages.

| Entry | Rests on |
|---|---|
| `plans`, `askLimits` | Terms › Paid plans; `lib/billing/plans.ts` (3 free questions) |
| `cancel` | Terms › Paid plans (renewal, Apple); the Billing page |
| `refunds` | Terms › Paid plans (refunds, Apple). It says no more than the Terms do |
| `restore`, `charged` | `ios/App/You/PlanView.swift`, `ios/App/Paywall/PurchaseThanksView.swift`; the thank-you page |
| `signIn` | Privacy › What we collect (account) |
| `deleteAccount` | Privacy › Deleting your account |
| `contentError` | Terms › Accuracy and availability |
| `requestTopic` | `common.requestTopic`; Privacy › missing pages and topic requests |
| `languages` | `app/sitemap.ts` (what is English only); `app.faq.items.same` in Hebrew |
| `connector` | `docs/connector.md`, the `/connect` page |

## Env

Nothing new. The endpoint uses `IP_PEPPER`, `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (without them the captcha is off, as for the contact form), `SUPABASE_SERVICE_ROLE_KEY`, and `BOS_ACCOUNTS_TOKEN` for the internal route.

## How to test

`pnpm test tests/support` covers validation, both routes and the strings. Against a running dev server whose database has migration 0037:

```bash
curl -s -X POST localhost:3000/api/support -H 'content-type: application/json' \
  -d '{"category":"other","email":"you@example.com","message":"A test ticket from curl.","source":"web"}'
curl -s -X POST localhost:3000/api/support -H 'content-type: application/json' -d '{"category":"nope"}'
curl -s -H "Authorization: Bearer $BOS_ACCOUNTS_TOKEN" 'localhost:3000/api/internal/business-os/support?limit=5'
```

The first answers with a ticket number (or `CAPTCHA` when Turnstile is configured locally), the second with `BAD_REQUEST`. Before the migration is applied both routes answer 500.
