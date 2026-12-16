--------------------------------------------------------------------------------
-- 0022_security_audit
-- From the December 2026 security audit (docs/audits/2026-12-16-security.md).
-- Safe to run more than once.
--
-- PREREQUISITE: the audit found that 0011_rate_limit.sql and
-- 0016_security_hardening.sql were never applied to production. Apply those
-- two first, in that order; this file does not repeat them.
--
--   1. newsletter_subscribers: put the table under migration control and drop
--      its anonymous INSERT policy (the server action inserts with the
--      service role after the rate-limit check).
--   2. user_billing: a signed-in user may read their own row but not the saved
--      payment-method token or the Revolut customer id.
--   3. problem_attempts: only the server records attempts, so a user can no
--      longer insert rows that mark problems solved.
--   4. Length limits on user-writable text columns.
--   5. handle_new_user_billing: pinned search_path, not callable through the API.
--------------------------------------------------------------------------------

-- 1. newsletter_subscribers ---------------------------------------------------
-- Created by hand in April 2026; this matches the live table exactly.
create table if not exists public.newsletter_subscribers (
  id              uuid        primary key default gen_random_uuid(),
  email           text        not null,
  subscribed_at   timestamptz not null default now(),
  unsubscribed_at timestamptz
);
create unique index if not exists idx_newsletter_subscribers_email
  on public.newsletter_subscribers (email);
alter table public.newsletter_subscribers enable row level security;
drop policy if exists "Allow anonymous inserts" on public.newsletter_subscribers;

-- 2. user_billing column access ----------------------------------------------
-- RLS limits which rows a user sees; column grants limit which columns. The
-- web (app/actions/account.ts) and the iOS app name their columns explicitly
-- and never ask for the two withheld here. Writes stay service-role only.
revoke all on public.user_billing from anon;
revoke all on public.user_billing from authenticated;
grant select (
  user_id, plan, status, provider,
  tokens_allowance, tokens_used, free_questions_used,
  cycle_start, cycle_end, next_charge_at, canceled_at, apple_expires_at,
  problem_diagnoses_used_today, problem_ocr_used_today, updated_at
) on public.user_billing to authenticated;

-- billing_orders and the RevenueCat event log are written by the server only.
revoke insert, update, delete on public.billing_orders from anon, authenticated;
revoke all on public.billing_rc_events from anon, authenticated;

-- 3. problem_attempts ---------------------------------------------------------
-- app/api/problems/[id]/check writes attempts with the service role. The
-- insert policy let a user post `correct = true` rows straight to the API.
drop policy if exists "users insert own attempts" on public.problem_attempts;
revoke insert, update, delete on public.problem_attempts from anon, authenticated;

-- 4. Length limits ------------------------------------------------------------
-- NOT VALID: enforced for new and changed rows without scanning old ones.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'ask_conversations_title_len') then
    alter table public.ask_conversations
      add constraint ask_conversations_title_len check (title is null or char_length(title) <= 300) not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'ask_conversations_summary_len') then
    alter table public.ask_conversations
      add constraint ask_conversations_summary_len check (summary is null or char_length(summary) <= 8000) not valid;
  end if;
  if not exists (select 1 from pg_constraint where conname = 'topic_favorites_slug_len') then
    alter table public.topic_favorites
      add constraint topic_favorites_slug_len
      check (char_length(branch_slug) between 1 and 200 and char_length(slug) between 1 and 200) not valid;
  end if;
end $$;

-- 5. handle_new_user_billing --------------------------------------------------
-- A SECURITY DEFINER trigger function. Its body is schema-qualified, so an
-- empty search_path is safe. A trigger fires whatever the caller's EXECUTE
-- right, so revoking it only closes /rest/v1/rpc/handle_new_user_billing.
alter function public.handle_new_user_billing() set search_path = '';
revoke all on function public.handle_new_user_billing() from public, anon, authenticated;
