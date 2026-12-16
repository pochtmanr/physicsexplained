--------------------------------------------------------------------------------
-- 0025_business_os_actions
--   Account actions Business OS may take on a physics account (grant a plan,
--   reset the free quota, delete the account), served by
--   app/api/business-os/actions (HMAC-signed with BOS_ACTION_KEYS).
--
--   1. bos_action_log: one row per action call, keyed by the caller's
--      idempotency key, so a retried call returns the stored result instead of
--      acting twice. Holds the account id, never the email. Service role only.
--   2. user_billing.provider gains 'manual': a plan granted from Business OS.
--      It is never charged (billing-renew only charges 'revolut'), the
--      RevenueCat webhook only cancels or downgrades 'apple' rows, and
--      billing-renew moves it back to the free plan once cycle_end (the grant's
--      end date) has passed.
--------------------------------------------------------------------------------

-- 1. Action log ----------------------------------------------------------------

create table if not exists public.bos_action_log (
  id              uuid        primary key default gen_random_uuid(),
  action          text        not null check (action in ('grant_plan', 'reset_free_quota', 'delete_account')),
  user_id         uuid        not null,
  actor           text        not null check (char_length(actor) between 1 and 200),
  idempotency_key text        not null unique check (char_length(idempotency_key) between 16 and 128),
  request         jsonb       not null default '{}'::jsonb,
  result          jsonb,
  created_at      timestamptz not null default now()
);
-- No foreign key to auth.users: the log must outlive a deleted account.
create index if not exists bos_action_log_user_idx on public.bos_action_log (user_id, created_at desc);

alter table public.bos_action_log enable row level security;
revoke all on table public.bos_action_log from anon, authenticated;
-- No policies: only the service role reads or writes.

-- 2. Manual (granted) plans ------------------------------------------------------

-- The check was declared inline in 0015, so Postgres named it
-- user_billing_provider_check.
alter table public.user_billing drop constraint if exists user_billing_provider_check;
alter table public.user_billing
  add constraint user_billing_provider_check check (provider in ('revolut', 'apple', 'manual'));
