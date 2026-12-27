-- 0032_playground_ratings.sql
--
-- Star ratings of the playgrounds (/play), given by signed-in readers on the
-- web and in the iOS app through /api/playgrounds/ratings.
--
-- One row per account and playground: a second rating changes the first. The
-- slug is checked in the application against lib/content/playgrounds.ts, as
-- playgrounds are code, not rows; the database only checks its shape.
--
-- Averages are public, who gave which rating is not: readers see only their own
-- rows, and playground_rating_summary() returns no user ids.
--
-- The rows are deleted with the account (on delete cascade).
--
-- Safe to run more than once.

create table if not exists public.playground_ratings (
  user_id         uuid        not null references auth.users (id) on delete cascade,
  playground_slug text        not null check (playground_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(playground_slug) <= 80),
  stars           smallint    not null check (stars between 1 and 5),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  primary key (user_id, playground_slug)
);

comment on table public.playground_ratings is
  'Star ratings of playgrounds, one per account and playground. Read in public only as averages, through playground_rating_summary().';

-- Averages group by playground; the primary key starts with the user.
create index if not exists playground_ratings_slug_idx
  on public.playground_ratings (playground_slug) include (stars);

alter table public.playground_ratings enable row level security;

drop policy if exists "user reads own ratings"   on public.playground_ratings;
drop policy if exists "user inserts own ratings" on public.playground_ratings;
drop policy if exists "user updates own ratings" on public.playground_ratings;
drop policy if exists "user deletes own ratings" on public.playground_ratings;

create policy "user reads own ratings" on public.playground_ratings
  for select to authenticated using (user_id = (select auth.uid()));
create policy "user inserts own ratings" on public.playground_ratings
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "user updates own ratings" on public.playground_ratings
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "user deletes own ratings" on public.playground_ratings
  for delete to authenticated using (user_id = (select auth.uid()));

revoke all on public.playground_ratings from anon;
revoke all on public.playground_ratings from authenticated;
grant select, insert, update, delete on public.playground_ratings to authenticated;

-- Runs as the owner so that it can count every row, and returns only totals.
create or replace function public.playground_rating_summary()
returns table (playground_slug text, rating_count bigint, rating_average numeric)
language sql
stable
security definer
set search_path = ''
as $$
  select r.playground_slug, count(*), round(avg(r.stars), 2)
  from public.playground_ratings r
  group by r.playground_slug
$$;

revoke all on function public.playground_rating_summary() from public;
grant execute on function public.playground_rating_summary() to anon, authenticated, service_role;
