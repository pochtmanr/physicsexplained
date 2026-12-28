# Deploy

The site runs on the Azure VM `core-apps` (resource group `doppler-core`): `next start` under pm2 as `physics-web` on port 3200, behind nginx. Deploys are manual. The database is a hosted Supabase project and is not part of a deploy.

## When a deploy is needed

- Any code change.
- **Any published content.** Topic, dictionary and physicist pages are all built ahead of time (`generateStaticParams`; the live pages answer `x-nextjs-cache: HIT`, checked 2026-12-28). Publish first, then build and swap: until the swap the site keeps showing the old text, and a build fails if the database still holds a page that uses a figure the new code removed. The iOS app reads the database, so it shows new text at once.
- Any change to a `NEXT_PUBLIC_*` value: those are read at build time.

## Steps

Access is through `az vm run-command invoke -g doppler-core -n core-apps --command-id RunShellScript --scripts @file` (SSH is limited to one IP). It runs as root with `sh`, returns about 4 KB of output, and allows one run per VM at a time.

1. Push the commit to GitHub `main`.
2. On `core-apps`, as `azureuser`, download `codeload.github.com/pochtmanr/physicsexplained/tar.gz/<full sha>` to a file **named with the SHA** and unpack it into `/opt/src/physics-web-next`. The tarball can 404 for about 30 seconds after a push; retry.
3. Check that a file from the new commit is really there before building.
4. Copy the settings: `cp -p /opt/src/physics-web/.env.production /opt/src/physics-web-next/`.
5. Install and build in the background (about 2.5 minutes): `npx -y pnpm@11.1.3 install --frozen-lockfile`, then `npm run build`. Logs go to `/opt/src/physics-install.log` and `/opt/src/physics-build.log`.
6. If `/opt/src/physics-web-prev` exists, move it aside; the swap refuses otherwise.
7. Swap: `su azureuser -c '/opt/src/swap/swap-physics.sh next'`. It must run as `azureuser`, because root's pm2 has no `physics-web`.
8. Check: `physics-web` is online, port 3200 answers 200, and `/`, `/library`, `/he/library`, `/dictionary`, `/physicists` return 200.
9. Clean up (below).

Rollback: `su azureuser -c '/opt/src/swap/swap-physics.sh back'`.

## Clean up after every deploy

Keep only `/opt/src/physics-web` (live) and `/opt/src/physics-web-prev` (rollback). Delete `physics-web-old-*` and `physics-web-prev-*` folders, the downloaded tarball and one-off scripts. Keep `physics-env-backups`, `physics-install.log` and `physics-build.log`. Confirm first that pm2's `physics-web` runs from `/opt/src/physics-web`. Each build is about 2 GB, and old ones have filled the disk before.

## Traps

- **Do not pass `-H` to `next start`.** With an explicit host Next.js proxies its own next-intl rewrites and returns 500. The app is started as `npm run start -- -p 3200`.
- **Stale archive.** `/tmp/physics.tgz` on the VM is an old file `azureuser` cannot overwrite; a build once silently used it. Always download to a name containing the SHA.
- **Checking an AI key.** Listing models succeeds even with no credit. Send a one-token `/v1/messages` request. Compare keys by hash prefix; never print them.

## Publishing content

```bash
DOTENV_CONFIG_PATH=.env.local pnpm content:publish --only <branch>/<topic>
```

The scripts load `.env` by default, which does not exist here, hence the prefix. `content:publish-problems` has no dry run: it writes even with `--dry-run`. A full `content:publish-term-articles` can hit the database's statement timeout; publish changed articles one at a time with `--only <slug>`. Dictionary and physicist rows have no source file in the repo: edit the rows in the database. Then deploy.

## Database changes

Migrations are applied to the hosted Supabase project by hand and are not tracked there past `0010`. After applying a file, confirm the objects exist (table, policy, function) with a query. Never apply a migration as a side effect of another task.

## The renewal job

`supabase/functions/billing-renew` (two files: `index.ts` and `renew.ts`) is meant to run daily: it moves expired canceled and Business OS plans to free, resets free-tier months, marks unrenewed plans past due, and charges web renewals. As of 16 December 2026 it is **not deployed** and no schedule exists.

**Do not schedule it before the Revolut charge is corrected.** The charge as written posts `payment_method: {type: "token"}` to `POST /api/orders`, which Revolut's API does not define; see finding P2 in [`audits/2026-12-16-security.md`](audits/2026-12-16-security.md) for what the call has to become.

What a deploy needs, in this order:

1. **The web app first.** The build on `core-apps` must include `adoptRenewalOrder` (`lib/billing/db-port.ts`): the function records a renewal under its `renew:<user>:<date>` reference, and the payment webhook finds it by that reference when the order id never arrived.
2. **Function secrets** on the Supabase project (`supabase secrets set --project-ref <ref> NAME=value`):
   - `BILLING_RENEW_SECRET`: a new long random value. Nothing else knows it yet.
   - `REVOLUT_API_KEY`: the Merchant API secret key, the same one the web app uses.
   - `REVOLUT_ENV`: `production`.
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided by Supabase; do not set them.
3. **Deploy:** `supabase functions deploy billing-renew --no-verify-jwt --project-ref <ref>`. JWT verification is off on purpose: the shared secret is the only gate.
4. **A caller, once a day at 03:00 UTC**, that sends `POST <project url>/functions/v1/billing-renew` with the header `x-cron-secret: <BILLING_RENEW_SECRET>`. Two ways:
   - a crontab line for `azureuser` on `core-apps`, with the secret in a file only that user can read (no database change); or
   - `pg_cron` with `pg_net` in the Supabase project, with the secret in Vault (neither extension is installed today).
5. **Check the first run:** the response is counts only (`processed`, `charged`, `skipped`, `failed`); details are in the function log. Confirm in `billing_orders` that each charged renewal has a real Revolut order id, not a `renew:` reference, once its webhook has arrived.

Running the function twice on one day is safe: a row is claimed by its due date, and a period can be recorded only once.
