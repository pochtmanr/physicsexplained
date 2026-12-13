-- 0021_problem_attempt_kinds.sql
--
-- A step can now be answered as a number, a formula or one of four options,
-- and a learner who asks to be shown a step can say whether they had it.
-- All three columns are nullable: rows written before this migration, and by
-- an app build that predates it, stay valid.

alter table public.problem_attempts
  add column if not exists answer_kind text
    check (answer_kind in ('numeric', 'formula', 'choice')),
  add column if not exists outcome text
    check (outcome in ('correct', 'wrong', 'revealed')),
  add column if not exists self_rating text
    check (self_rating in ('yes', 'partly', 'no'));

comment on column public.problem_attempts.answer_kind is 'How the step collected its answer.';
comment on column public.problem_attempts.outcome is 'correct | wrong | revealed. `correct` stays the source for solved status; a revealed step never counts.';
comment on column public.problem_attempts.self_rating is 'After a reveal: did the learner have it (yes | partly | no).';
