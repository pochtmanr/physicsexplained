# P11-B1 — Web: Ask busy code, content and image checks

Release 1.1, phase C, backend session. Prerequisites: none (can run any time
before P11-6). **Web repo work** in `/Volumes/RomanSSD/physics`.
Branch: `feat/ios-p11-b1-ask-busy`.

## Read first
- `/Volumes/RomanSSD/physics/AGENTS.md`: Business OS routes, analytics, deploy.
- Memory rule for this repo: other sessions edit the working tree at the same
  time. Stage by path, never `git add -A`, and do not run `next build` beside a
  running dev server.
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §0.2 (Ask busy
  state, profile appearance), §5.
- `app/api/ask/stream/route.ts` (the one-stream slot, ~line 149).
- `ios/PhysicsPackages/Sources/PXModel/AskAPIError.swift` (how the app decodes 429).
- `docs/ios/02-api-contracts.md` (the Ask error table).
- `supabase/migrations/0010_problems_and_equations.sql`, `0020_saved_items.sql`,
  `scripts/content/publish-problems.ts`.
- `lib/profile/appearance.ts`, `public/images/profile/`.

## Task
1. **Busy code:** in the 429 returned when the per-user stream slot is taken,
   add `code: "STREAM_IN_PROGRESS"` beside the existing `error: "RATE_LIMITED"`
   and `reason`. The change is additive: the web client and the shipped iOS 1.0.1
   keep working because they read `error`. Leave every other 429 unchanged.
   Add a vitest that the busy response carries the code and that a normal rate
   limit does not.
2. **Contract:** document the field in `docs/ios/02-api-contracts.md` (Ask
   errors) and note that `retry-after` is absent for this case.
3. **Content check (read-only):** with the service client or the Supabase MCP,
   record row counts for `problems`, `problem_strings` (per locale),
   `problem_topic_links`, `equations`, `equation_strings` and `saved_items`
   (count only). Compare with the registries (`PROBLEMS.length` in
   `lib/content/problems.ts`, `EQUATIONS` in `lib/content/equations.ts`).
   **Do not publish or write anything**; publishing is P12-B1. Write the counts
   and the gap into plan §0.2 under a dated note.
4. **Image check:** confirm that `https://physics.it.com/images/profile/avatars/<id>.webp`
   and the cover images listed in `COVERS` return 200 without auth (curl
   `-I`, no cookies). List the exact URL pattern for covers in plan §0.2 so
   P11-7 can load them.
5. Run `pnpm test` (the touched route's tests and `tests/business-os/export.test.ts`).

## Do NOT
- Do not change the shapes of `app/api/internal/business-os/*` or `app/api/business-os/v1/*`.
- No migrations in this session.
- Do not deploy. Deploying is manual on `core-apps` (AGENTS.md); tell the user the
  change is ready to deploy.
- Do not change analytics, consent or legal pages.

## Acceptance criteria
- The busy 429 carries `code: "STREAM_IN_PROGRESS"`, with a test.
- The contract doc is updated.
- Row counts and image URLs are recorded in plan §0.2.
- `pnpm test` green; only the intended files staged.

## Verify
```bash
cd /Volumes/RomanSSD/physics
pnpm test -- app/api/ask tests/business-os
git status --short    # stage by path only
```
Tell the user: the change needs a deploy to `core-apps` before P11-6 can be
checked against production, and give the row counts.
