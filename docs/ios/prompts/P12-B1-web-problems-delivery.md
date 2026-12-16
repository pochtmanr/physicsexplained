# P12-B1 — Web: problems and equations ready for a native client

Release 1.2, backend session. Prerequisites: none (independent of the 1.1 iOS
work; run any time before 1.2 development). **Web repo and Supabase work** in
`/Volumes/RomanSSD/physics`. Branch: `feat/ios-p12-b1-problems`.

## Read first
- `/Volumes/RomanSSD/physics/AGENTS.md`, and the shared-working-tree rule:
  stage by path, never `git add -A`, no build beside a running dev server.
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §0.2 (the audit
  correction: problems are already in Supabase), §5, §8 risk 8; the row
  counts P11-B1 recorded in §0.2.
- `supabase/migrations/0010_problems_and_equations.sql` (tables and anon RLS),
  `0021_problem_attempt_kinds.sql`.
- `scripts/content/publish-problems.ts` (`pnpm content:publish-problems`).
- `lib/content/types.ts` (`Problem`, `ProblemStep`, `StepAnswer`: `canonicalExpr`
  and `answer.correct` are answers), `lib/content/problems.ts`, `lib/content/equations.ts`.
- `lib/problems/strings.ts`, `lib/problems/equation-strings.ts`, `lib/problems/verify.ts`,
  `app/api/problems/[id]/check/route.ts`, `app/api/problems/ocr/route.ts`,
  `app/api/train/progress/route.ts`, `lib/train/`.
- Every web reader of the `problems` table (`rg 'from\("problems"\)|problems_public' lib app`).

## Task
1. **Completeness.** Publish so that every registry problem and equation, in
   every locale that has strings (`en`, `he`, `ru` as present), is in Supabase.
   Make sure `steps_json` carries `answer.kind` and `finalAnswerStepId` is
   stored (it is missing from the upsert today; add a column in the migration
   below if needed), and that `problem_strings.steps_json` carries choice text
   and `why`. Running the publish script writes to the production database:
   **ask the user before running it**, show the dry-run scope first, and run
   with `--locale en` once before all locales.
2. **Stop serving answers to anon.** New migration `00xx_problems_public.sql`
   (next free number after `0021` when the session runs):
   - a `problems_public` view exposing id, topic, difficulty, equation slugs,
     inputs, `final_answer_step_id`, and per step `id`, `varName`, `units`,
     `inputDomain` keys and ranges, `answer.kind`, **without** `canonicalExpr`,
     `toleranceRel` or `answer.correct`;
   - grant `select` on the view to `anon` and `authenticated`; revoke anon
     `select` on `problems` (drop the "anyone reads problems" policy and add a
     service-role-only path);
   - switch every web reader that used the anon or user client on `problems`
     to the service client (server-only), so the website keeps working.
   Run `get_advisors` (Supabase MCP) after applying, if available.
3. **Contract.** Add a "Train" section to `docs/ios/02-api-contracts.md`: the
   `problems_public` and `problem_strings` shapes for the app, `equations` and
   `equation_strings`, `POST /api/problems/[id]/check` (request and response,
   per answer kind, the `outcome` and `self_rating` fields from 0021),
   `GET /api/train/progress`, `POST /api/problems/ocr` (bearer, limits,
   image size), and the errors. Verify that each route accepts `Authorization:
   Bearer` via `getRequestClient`; fix any that do not.
4. **Tests:** vitest for the check route with a bearer token (stubbed), the
   publish mapping (registry → rows, including `finalAnswerStepId`), and a test
   that `problems_public` has no answer fields (column list snapshot).
   `pnpm test` green, including `tests/business-os/export.test.ts`.

## Do NOT
- Do not change Business OS route shapes (`app/api/internal/business-os/*`, `app/api/business-os/v1/*`).
- Do not run the publish script or apply the migration to production without
  the user's explicit go-ahead in this session.
- Do not change answer checking semantics; the server stays the only checker.
- Do not deploy; tell the user it is ready.

## Acceptance criteria
- Row counts in Supabase equal the registries (per locale where strings exist).
- An anon request to `problems` returns nothing; to `problems_public` returns
  rows without `canonicalExpr` or `correct`.
- physics.it.com/train and a problem page work unchanged locally (the user checks).
- The Train contract is documented; tests green; only intended files staged.

## Verify
```bash
cd /Volumes/RomanSSD/physics
pnpm test
pnpm content:publish-problems --locale en   # only after the user says yes
```
Ask the user to check `/en/train` and two problem pages (one formula, one
choice) on the local dev server, and report the final row counts.
