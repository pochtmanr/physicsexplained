--------------------------------------------------------------------------------
-- 0019_business_os_export
--   Signed finance export for Business OS (the company's internal dashboard),
--   served by app/api/business-os/v1. Contract:
--   /Volumes/RomanSSD/simnetiqcom/contracts/business-os/v1.
--
--   1. bos_export_nonces + bos_claim_export_nonce: replay guard and rate limit
--      for the signed requests.
--   2. bos_finance_records: an append-only copy of every sale and refund in
--      billing_orders. It has no foreign key to auth.users on purpose:
--      billing_orders is deleted with the account, the books must not be.
--      It holds no email and no user id, only a one-way hash per subscriber.
--   3. bos_export_subscriptions: paid-plan counts and list prices.
--   Service role only. Nothing here changes billing behaviour.
--------------------------------------------------------------------------------

-- 1. Nonces ------------------------------------------------------------------

create table if not exists public.bos_export_nonces (
  key_id     text        not null,
  nonce      text        not null,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  primary key (key_id, nonce)
);
alter table public.bos_export_nonces enable row level security;
revoke all on table public.bos_export_nonces from anon, authenticated;

create or replace function public.bos_claim_export_nonce(
  p_key_id text,
  p_nonce text,
  p_expires_at timestamptz,
  p_rate_window_seconds integer,
  p_rate_limit integer
) returns text
language plpgsql
set search_path = ''
as $$
declare
  inserted_count integer;
  recent integer;
begin
  delete from public.bos_export_nonces where expires_at <= now();

  insert into public.bos_export_nonces (key_id, nonce, expires_at)
  values (p_key_id, p_nonce, p_expires_at)
  on conflict (key_id, nonce) do nothing;

  get diagnostics inserted_count = row_count;
  if inserted_count = 0 then
    return 'replayed';
  end if;

  select count(*) into recent
  from public.bos_export_nonces
  where key_id = p_key_id
    and created_at >= now() - make_interval(secs => p_rate_window_seconds);

  if recent > p_rate_limit then
    return 'rate_limited';
  end if;
  return 'claimed';
end;
$$;
revoke all on function public.bos_claim_export_nonce(text, text, timestamptz, integer, integer) from public, anon, authenticated;
grant execute on function public.bos_claim_export_nonce(text, text, timestamptz, integer, integer) to service_role;

-- 2. Finance records ---------------------------------------------------------

create table if not exists public.bos_finance_records (
  -- Starts at 2: the export reports 1 as the watermark of an empty ledger.
  change_sequence   bigint      primary key check (change_sequence >= 2),
  record_id         text        not null,
  revision          int         not null check (revision >= 1),
  record_type       text        not null check (record_type in ('sale', 'refund')),
  status            text        not null check (status in ('posted', 'void')),
  order_id          uuid        not null,
  external_order_id text        not null,
  subscriber_ref    text        not null,
  plan              text        not null,
  amount_cents      int         not null check (amount_cents >= 0),
  currency          text        not null,
  occurred_at       timestamptz not null,
  recorded_at       timestamptz not null default now(),
  unique (record_id, revision)
);
alter table public.bos_finance_records enable row level security;
revoke all on table public.bos_finance_records from anon, authenticated;

-- Appends the next revision of one record. Callers hold the advisory lock, so
-- sequences are committed in order and a reader never skips one.
create or replace function public.bos_append_finance_record(
  p_record_id text,
  p_record_type text,
  p_status text,
  p_order public.billing_orders,
  p_occurred_at timestamptz
) returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.bos_finance_records (
    change_sequence, record_id, revision, record_type, status, order_id,
    external_order_id, subscriber_ref, plan, amount_cents, currency, occurred_at
  )
  values (
    (select coalesce(max(change_sequence), 1) + 1 from public.bos_finance_records),
    p_record_id,
    (select coalesce(max(revision), 0) + 1 from public.bos_finance_records where record_id = p_record_id),
    p_record_type,
    p_status,
    p_order.id,
    p_order.revolut_order_id,
    'sub-' || left(encode(sha256(convert_to(p_order.user_id::text, 'UTF8')), 'hex'), 32),
    p_order.plan,
    p_order.amount_cents,
    p_order.currency,
    p_occurred_at
  );
end;
$$;
revoke all on function public.bos_append_finance_record(text, text, text, public.billing_orders, timestamptz) from public, anon, authenticated;

-- Brings the ledger in line with one order: a paid order has a posted sale, a
-- refunded order has a posted sale and a posted refund, anything else has
-- neither (earlier revisions are voided, never deleted).
create or replace function public.bos_sync_order_records(
  p_order public.billing_orders,
  p_event_at timestamptz
) returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_sale_id   text := 'revolut-order:' || p_order.id;
  v_refund_id text := 'revolut-refund:' || p_order.id;
  v_sale      public.bos_finance_records;
  v_refund    public.bos_finance_records;
  v_want_sale   boolean := p_order.state in ('completed', 'refunded');
  v_want_refund boolean := p_order.state = 'refunded';
begin
  perform pg_advisory_xact_lock(hashtext('public.bos_finance_records'));

  select * into v_sale from public.bos_finance_records
   where record_id = v_sale_id order by revision desc limit 1;
  select * into v_refund from public.bos_finance_records
   where record_id = v_refund_id order by revision desc limit 1;

  if v_want_sale and (v_sale.record_id is null or v_sale.status = 'void') then
    -- A sale keeps its first date if it is posted again after a void.
    perform public.bos_append_finance_record(
      v_sale_id, 'sale', 'posted', p_order,
      coalesce(v_sale.occurred_at, case when v_want_refund then p_order.created_at else p_event_at end));
  elsif not v_want_sale and v_sale.status = 'posted' then
    perform public.bos_append_finance_record(v_sale_id, 'sale', 'void', p_order, v_sale.occurred_at);
  end if;

  if v_want_refund and (v_refund.record_id is null or v_refund.status = 'void') then
    perform public.bos_append_finance_record(
      v_refund_id, 'refund', 'posted', p_order, coalesce(v_refund.occurred_at, p_event_at));
  elsif not v_want_refund and v_refund.status = 'posted' then
    perform public.bos_append_finance_record(v_refund_id, 'refund', 'void', p_order, v_refund.occurred_at);
  end if;
end;
$$;
revoke all on function public.bos_sync_order_records(public.billing_orders, timestamptz) from public, anon, authenticated;

create or replace function public.bos_on_billing_order_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'UPDATE' and new.state is not distinct from old.state then
    return new;
  end if;
  -- Orders that never took money (pending, failed) leave no record.
  if new.state not in ('completed', 'refunded')
     and (tg_op = 'INSERT' or old.state not in ('completed', 'refunded')) then
    return new;
  end if;
  -- Bookkeeping must never fail a payment. A missed record is repaired by
  -- running bos_sync_order_records for the order again (it is idempotent).
  begin
    perform public.bos_sync_order_records(new, now());
  exception when others then
    raise warning 'bos_finance_records: order % not recorded: %', new.id, sqlerrm;
  end;
  return new;
end;
$$;
revoke all on function public.bos_on_billing_order_change() from public, anon, authenticated;

drop trigger if exists bos_record_billing_order on public.billing_orders;
create trigger bos_record_billing_order
  after insert or update of state on public.billing_orders
  for each row execute function public.bos_on_billing_order_change();

-- Backfill: orders paid before this migration. The order's creation time is
-- the only date they carry, so it stands in for the payment (and refund) time.
do $$
declare
  o public.billing_orders;
begin
  for o in
    select * from public.billing_orders
     where state in ('completed', 'refunded')
     order by created_at, id
  loop
    perform public.bos_sync_order_records(o, o.created_at);
  end loop;
end;
$$;

-- 3. Subscriptions -----------------------------------------------------------

-- Paid-plan accounts by plan, billing provider and status, plus list prices.
create or replace function public.bos_export_subscriptions()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'accounts', coalesce((
      select jsonb_agg(jsonb_build_object('plan', plan, 'provider', provider, 'status', status, 'accounts', n))
      from (
        select plan, provider, status, count(*) as n
        from public.user_billing
        where plan <> 'free'
        group by plan, provider, status
      ) s
    ), '[]'::jsonb),
    'prices', coalesce((
      select jsonb_object_agg(plan, jsonb_build_object('amount_cents', amount_cents, 'currency', currency))
      from public.billing_plans
    ), '{}'::jsonb)
  );
$$;
revoke all on function public.bos_export_subscriptions() from public, anon, authenticated;
grant execute on function public.bos_export_subscriptions() to service_role;
