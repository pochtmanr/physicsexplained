# P13-B1 — Web: publish figure guides and dictionary term articles to Supabase

Release 1.3, backend session. Prerequisites: none on the iOS side (run any
time before 1.3 development). **Web repo and Supabase work** in
`/Volumes/RomanSSD/physics`. Branch: `feat/ios-p13-b1-guides-terms`.

## Read first
- `/Volumes/RomanSSD/physics/AGENTS.md`, and the shared-working-tree rule:
  stage by path, never `git add -A`, no build beside a running dev server.
- `/Volumes/RomanSSD/physics/docs/ios/12-release-plan-1.1.md` §0.1 (decision:
  Supabase), §5.
- `lib/content/figure-guides.ts` (`FigureGuide`: namespace, prose before/after,
  readouts, controls, formulas, trySteps, links; keyed by scene component
  name), `messages/<locale>/scenes.json` (`<namespace>.guide.items`,
  `.formulas`, `.try`), `components/content/figure-guide*.tsx` (how prose
  paragraphs are taken from the article), `docs/figure-full-view.md` §4.
- `lib/content/term-articles/` (38 articles, en and he) and the dictionary
  page that renders them; check whether their content is `Block[]`
  (`lib/content/blocks.ts`) or its own shape.
- `supabase/migrations/0002_content.sql` (`content_entries.kind` check:
  `topic`, `physicist`, `glossary`), `scripts/content/publish.ts`, `parse-mdx.ts`.
- `ios/PhysicsPackages/Sources/PXModel/ContentEntry.swift`, `Block.swift`
  (what the app can already decode).

## Task
1. **Migration `00xx_figure_guides_and_terms.sql`** (next free number after the
   last one when the session runs):
   - `figure_guides (scene_id text primary key, namespace text, structure jsonb, updated_at)`
     with `structure` = the `FigureGuide` minus `namespace`;
   - `figure_guide_strings (scene_id, locale, strings jsonb, content_hash, updated_at,
     primary key (scene_id, locale))` with `strings` = the `guide` object from
     `scenes.json` for that namespace and locale;
   - anon and authenticated `select` policies like 0010's;
   - term articles: if they are `Block[]`-shaped, extend the
     `content_entries.kind` check with `'term'` (drop and re-add the constraint)
     and publish them there; otherwise create `term_articles (slug, locale,
     blocks jsonb, meta jsonb, …)`. Decide from the actual data shape and record
     why in the migration header.
   - Note the prose: guides quote "N paragraphs before and after" the figure
     from the article. The app has the article's blocks, so do **not**
     duplicate prose; the structure's `prose` counts are enough. Confirm the app
     can find the figure's position in `blocks` (scene id on the figure block).
2. **Publish scripts:** `scripts/content/publish-guides.ts` with
   `pnpm content:publish-guides` (`--only <scene>`, `--locale`, `--dry`),
   hashing like `publish.ts` so unchanged rows are skipped; term publishing in
   `publish.ts` (new `kind`) or a sibling script. Ask the user before writing to
   production; dry run first.
3. **Contract:** add "Figure guides" and "Dictionary articles" sections to
   `docs/ios/02-api-contracts.md`: table shapes, an example row for one guide
   (`InclinedPlaneScene`) in `en`, how to join guide → figure block, and term
   article shape and links.
4. **Tests:** vitest that every `FIGURE_GUIDES` entry maps to a row and every
   locale's `guide` strings have the keys the structure names (items,
   formulas, try 1…n), so a missing translation fails CI instead of the app.
5. Keep the website reading from its TypeScript and JSON as today. This is a
   publish target for native clients, not a migration of the web's source.

## Do NOT
- Do not change Business OS route shapes.
- Do not move the web's guide or term source of truth into the database.
- Do not run publishing or migrations on production without the user's go-ahead.
- No translation work in this session. If a locale is missing guide strings, list them.

## Acceptance criteria
- 127 (or the current count of) guides × locales with strings are in Supabase
  after the approved publish; 38 term articles in en and he.
- Anon can read both; the contract documents them with an example.
- The completeness test fails on a missing key (prove once, revert).
- `pnpm test` green; only intended files staged.

## Verify
```bash
cd /Volumes/RomanSSD/physics
pnpm test
pnpm content:publish-guides --dry
```
Report the row counts, the term-article storage decision, and any locales
missing guide strings.
