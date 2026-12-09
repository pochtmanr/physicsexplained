--------------------------------------------------------------------------------
-- 0018_business_os_accounts
--   Read-only account figures for Business OS (the company's internal
--   dashboard), served by app/api/internal/business-os/accounts.
--   Two functions, service role only. They return counts and, per account,
--   the email, sign-in provider, plan and dates. Nothing from Ask, no tokens.
--------------------------------------------------------------------------------

-- Totals, splits and sign-ups per UTC day for the last 90 days.
create or replace function public.bos_accounts_summary()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with u as (
    select au.created_at,
           au.last_sign_in_at,
           coalesce(nullif(au.raw_app_meta_data->>'provider', ''), 'email') as provider,
           coalesce(b.plan, 'free') as plan,
           coalesce(b.status, 'active') as status,
           b.provider as billing_provider
    from auth.users au
    left join public.user_billing b on b.user_id = au.id
  )
  select jsonb_build_object(
    'registered', (select count(*) from u),
    'new_7d', (select count(*) from u where created_at >= now() - interval '7 days'),
    'new_30d', (select count(*) from u where created_at >= now() - interval '30 days'),
    'active_7d', (select count(*) from u where last_sign_in_at >= now() - interval '7 days'),
    'active_30d', (select count(*) from u where last_sign_in_at >= now() - interval '30 days'),
    'paying', (select count(*) from u where plan <> 'free' and status = 'active'),
    'last_signup_at', (select max(created_at) from u),
    'by_provider', coalesce((select jsonb_object_agg(provider, n) from (select provider, count(*) as n from u group by provider) p), '{}'::jsonb),
    'by_plan', coalesce((select jsonb_object_agg(plan, n) from (select plan, count(*) as n from u group by plan) p), '{}'::jsonb),
    'paid_by_billing_provider', coalesce((
      select jsonb_object_agg(billing_provider, n)
      from (select billing_provider, count(*) as n from u where plan <> 'free' and billing_provider is not null group by billing_provider) p
    ), '{}'::jsonb),
    'signups_daily', coalesce((
      select jsonb_agg(jsonb_build_object('date', day, 'count', n) order by day)
      from (
        select (created_at at time zone 'UTC')::date as day, count(*) as n
        from u
        where created_at >= now() - interval '90 days'
        group by 1
      ) d
    ), '[]'::jsonb)
  );
$$;

-- One page of accounts in id order. p_after is the last id of the previous page.
create or replace function public.bos_accounts_page(p_after uuid default null, p_limit int default 500)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(to_jsonb(r) order by r.id), '[]'::jsonb)
  from (
    select au.id,
           au.email,
           coalesce(nullif(au.raw_app_meta_data->>'provider', ''), 'email') as provider,
           coalesce(b.plan, 'free') as plan,
           coalesce(b.status, 'active') as status,
           case when coalesce(b.plan, 'free') <> 'free' then b.provider end as billing_provider,
           au.created_at,
           au.last_sign_in_at
    from auth.users au
    left join public.user_billing b on b.user_id = au.id
    where p_after is null or au.id > p_after
    order by au.id
    limit least(greatest(coalesce(p_limit, 500), 1), 1000)
  ) r;
$$;

revoke all on function public.bos_accounts_summary() from public, anon, authenticated;
revoke all on function public.bos_accounts_page(uuid, int) from public, anon, authenticated;
grant execute on function public.bos_accounts_summary() to service_role;
grant execute on function public.bos_accounts_page(uuid, int) to service_role;
