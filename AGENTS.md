# Physics.explained

Next.js 15 App Router site (physics.it.com) with an iOS app in `ios/`. See `README.md` for the stack and scripts. Package manager is pnpm; tests run with `pnpm test`.

## Business picture

This product reports to Business OS, the company's internal dashboard (code in `/Volumes/RomanSSD/simnetiqcom`). Before changing analytics, sign-in, billing or the accounts endpoint, read `/Volumes/RomanSSD/simnetiqcom/docs/products/physics.md`: it lists where every figure comes from, the env vars on both sides and the code map.

- Google Analytics loads only after cookie consent (`components/cookie-consent.tsx`, `lib/consent.ts`). The legal pages describe this; keep them in step with any tracking change, in every locale.
- `app/api/internal/business-os/accounts` serves account counts and the account list to Business OS behind `BOS_ACCOUNTS_TOKEN`. Its SQL is in `supabase/migrations/0018_business_os_accounts.sql`. Changing the response shape breaks the Business OS sync.
- `app/api/business-os/v1/*` is the signed finance export Business OS pulls (web sales, refunds, paid-plan counts). Code in `lib/business-os/export/`, SQL in `supabase/migrations/0019_business_os_export.sql`. Its responses must stay valid against the contract in `/Volumes/RomanSSD/simnetiqcom/contracts/business-os/v1`; `tests/business-os/export.test.ts` checks every route against a copy of those schemas.

## Deploy

Manual, on the Azure VM `core-apps` (pm2 `physics-web`, port 3200): build the new commit in a `-next` directory, then swap. `NEXT_PUBLIC_*` values are read at build time.

## Upgrading articles

To bring a topic page or dictionary term up to the current standard (figures, guides, Hebrew, playground link), follow `docs/article-upgrade.md`. It is best effort: skip what is impossible and list it in the report.
