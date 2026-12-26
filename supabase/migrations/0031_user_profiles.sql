-- 0031_user_profiles.sql
--
-- The optional answers a reader gives in the welcome flow after their first
-- sign-in (app/[locale]/welcome) and edits later on the account page: who they
-- are, their level, what they study, which branches interest them, what they
-- want from the site, their country and how they found us.
--
-- welcomed_at is the only thing that decides whether the welcome flow is
-- shown: it is set when the reader finishes or skips the flow, so nobody sees
-- it twice. A reader with no row, or a row without it, sees the flow once.
--
-- The option lists are repeated in lib/profile/survey.ts; change both together.
-- Branch slugs are checked in the application (they change with the site), the
-- database only caps how many there are.
--
-- The row is deleted with the account (on delete cascade).
--
-- Safe to run more than once.

create table if not exists public.user_profiles (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  role        text check (role in ('school_student', 'university_student', 'teacher', 'researcher_engineer', 'self_learner', 'other')),
  level       text check (level in ('beginner', 'intermediate', 'advanced')),
  field       text check (char_length(field) <= 80),
  branches    text[] not null default '{}' check (cardinality(branches) <= 12),
  goals       text[] not null default '{}' check (goals <@ array['exam_prep', 'homework', 'teaching', 'curiosity']::text[]),
  exam        text check (char_length(exam) <= 60),
  country     text check (country ~ '^[A-Z]{2}$'),
  heard_from  text check (heard_from in ('search', 'assistant', 'person', 'social', 'app_store', 'other')),
  welcomed_at timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.user_profiles is
  'Optional profile answers from the welcome flow. One row per account; welcomed_at set means the flow was finished or skipped.';

alter table public.user_profiles enable row level security;

drop policy if exists "user reads own profile"   on public.user_profiles;
drop policy if exists "user inserts own profile" on public.user_profiles;
drop policy if exists "user updates own profile" on public.user_profiles;

create policy "user reads own profile" on public.user_profiles
  for select to authenticated using (user_id = (select auth.uid()));
create policy "user inserts own profile" on public.user_profiles
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "user updates own profile" on public.user_profiles
  for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- No delete policy: answers are cleared by an update, and the row goes with the account.
revoke all on public.user_profiles from anon;
revoke all on public.user_profiles from authenticated;
grant select, insert, update on public.user_profiles to authenticated;
