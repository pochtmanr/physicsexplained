-- 0033_playground_ratings_known_slugs.sql
--
-- A signed-in reader can write to playground_ratings directly, past the check
-- in /api/playgrounds/ratings, so the database itself accepts only playgrounds
-- that exist. 0032 checked no more than the shape of the slug.
--
-- The list mirrors PLAYGROUND_LIST in lib/content/playgrounds.ts; a test keeps
-- the two in step (tests/content/playground-slugs-migration.test.ts). A new
-- playground needs a new migration that replaces this constraint, applied
-- before the playground goes live.
--
-- Changes no rows. Fails, and changes nothing, if a row has another slug.
-- Safe to run more than once.

alter table public.playground_ratings
  drop constraint if exists playground_ratings_known_slug,
  add constraint playground_ratings_known_slug check (playground_slug in (
    'spacecraft',
    'black-hole',
    'orbital-mechanics',
    'quantum-light-lab',
    'matter-wave-lab',
    'motion-lab',
    'electric-field-lab',
    'relativity-lab'
  ));
