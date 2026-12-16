-- 0026_daily_problem_quota.sql
--
-- Audit finding P3 (docs/audits/2026-12-16-security.md): the "per day" problem
-- counters on user_billing were incremented and never reset, so a free user
-- got one photo upload ever. This gives the counters a day.
--
-- problem_usage_day is the UTC day both counters belong to. The increment
-- functions start both again from zero when that day is not today. The reads
-- (app/api/problems/ocr/deps.ts, app/api/problems/[id]/check/deps.ts) treat a
-- counter whose day is not today as zero, through lib/problems/daily-quota.ts.
--
-- Rows that exist today keep their counts and get a NULL day, which reads as
-- "not today": every lifetime count stops blocking at once, with no backfill.
--
-- Apply this BEFORE deploying the code that selects problem_usage_day: a read
-- of a missing column fails, and a failed read is treated as a free plan.
--
-- Safe to run more than once.

alter table public.user_billing
  add column if not exists problem_usage_day date;

comment on column public.user_billing.problem_usage_day is
  'UTC day that problem_diagnoses_used_today and problem_ocr_used_today count for. NULL or an earlier day means both are zero.';

-- No client reads the column (the web and iOS never select the counters), so
-- it is deliberately left out of the column grant to authenticated in 0022.

create or replace function public.increment_problem_diagnoses_used_today(p_user_id uuid)
returns void
language sql
set search_path = ''
as $$
  update public.user_billing
  set problem_diagnoses_used_today =
        case when problem_usage_day = (now() at time zone 'utc')::date
             then problem_diagnoses_used_today else 0 end + 1,
      problem_ocr_used_today =
        case when problem_usage_day = (now() at time zone 'utc')::date
             then problem_ocr_used_today else 0 end,
      problem_usage_day = (now() at time zone 'utc')::date
  where user_id = p_user_id;
$$;

create or replace function public.increment_problem_ocr_used_today(p_user_id uuid)
returns void
language sql
set search_path = ''
as $$
  update public.user_billing
  set problem_ocr_used_today =
        case when problem_usage_day = (now() at time zone 'utc')::date
             then problem_ocr_used_today else 0 end + 1,
      problem_diagnoses_used_today =
        case when problem_usage_day = (now() at time zone 'utc')::date
             then problem_diagnoses_used_today else 0 end,
      problem_usage_day = (now() at time zone 'utc')::date
  where user_id = p_user_id;
$$;

-- Server-only, as in 0016. `create or replace` keeps existing grants; these
-- lines make the file correct on a database where 0016 never ran.
revoke all on function public.increment_problem_diagnoses_used_today(uuid) from public, anon, authenticated;
revoke all on function public.increment_problem_ocr_used_today(uuid) from public, anon, authenticated;
grant execute on function public.increment_problem_diagnoses_used_today(uuid) to service_role;
grant execute on function public.increment_problem_ocr_used_today(uuid) to service_role;
