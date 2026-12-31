-- 0039_playground_ratings_phase_lab.sql
--
-- Adds the Phase Lab to the playgrounds that can be rated. Replaces the
-- constraint of 0035; 0033 explains why the list is here. The list mirrors
-- PLAYGROUND_LIST in lib/content/playgrounds.ts
-- (tests/content/playground-slugs-migration.test.ts compares them).
--
-- Apply before the Phase Lab goes live. Changes no rows. Safe to run more than once.

alter table public.playground_ratings
  drop constraint if exists playground_ratings_known_slug,
  add constraint playground_ratings_known_slug check (playground_slug in (
    'spacecraft',
    'black-hole',
    'wormhole',
    'orbital-mechanics',
    'quantum-light-lab',
    'matter-wave-lab',
    'motion-lab',
    'electric-field-lab',
    'relativity-lab',
    'gas-lab',
    'phase-lab'
  ));
