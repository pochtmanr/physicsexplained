--------------------------------------------------------------------------------
-- 0027_figure_guides
--   Guides for figures (what the full view shows beside a scene), published so
--   that clients without the web bundle can read them: the iOS app first.
--   Source of truth stays in the web repo: structure in
--   lib/content/figure-guides.ts, wording in messages/<locale>/scenes.json
--   under <scene>.guide. Rows are written by `pnpm content:publish-guides`.
--   1. figure_guides: one row per scene, structure only (no wording).
--   2. figure_guide_strings: one row per scene and locale, wording only.
--   Both public-read, written by the service role only (pattern of 0010).
--------------------------------------------------------------------------------

-- 1. figure_guides --------------------------------------------------------------
create table if not exists public.figure_guides (
  scene_id   text        primary key check (char_length(scene_id) between 1 and 120),
  structure  jsonb       not null,
  updated_at timestamptz not null default now()
);

alter table public.figure_guides enable row level security;
drop policy if exists "anyone reads figure_guides" on public.figure_guides;
create policy "anyone reads figure_guides" on public.figure_guides
  for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.figure_guides from anon, authenticated;

-- 2. figure_guide_strings -------------------------------------------------------
create table if not exists public.figure_guide_strings (
  scene_id   text        not null references public.figure_guides(scene_id) on delete cascade,
  locale     text        not null check (char_length(locale) between 2 and 10),
  strings    jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (scene_id, locale)
);

alter table public.figure_guide_strings enable row level security;
drop policy if exists "anyone reads figure_guide_strings" on public.figure_guide_strings;
create policy "anyone reads figure_guide_strings" on public.figure_guide_strings
  for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.figure_guide_strings from anon, authenticated;
