--------------------------------------------------------------------------------
-- 0023_business_os_usage
--   Read-only usage figures for Business OS (the company's internal
--   dashboard), served by app/api/internal/business-os/usage and
--   app/api/internal/business-os/accounts/[id]. Same pattern as 0018: security
--   definer functions, service role only. Days are UTC.
--   No message text, no answers, no emails except in the per-account view.
--------------------------------------------------------------------------------

-- One row per day from p_from to p_to (at most 366 days).
--   Ask: user messages and active askers from ask_messages/ask_conversations;
--        tokens from assistant rows in ask_messages; cost and web searches from
--        ask_usage_daily, the per-user ledger that outlives a deleted chat.
--   Diagnoses: problem_diagnoses (cache hits) and the tokens of cache entries
--        written that day (a miss pays once, a hit is free).
--   Train: problem_attempts. Saves: saved_items + topic_favorites.
create or replace function public.bos_usage_daily(p_from date, p_to date)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_from is null or p_to is null or p_to < p_from or p_to - p_from > 365 then
    raise exception 'bad range' using errcode = '22023';
  end if;

  return (
    with days as (
      select d::date as day from generate_series(p_from, p_to, interval '1 day') d
    ),
    ask_user as (
      select (m.created_at at time zone 'UTC')::date as day,
             count(*) as messages,
             count(distinct c.user_id) as askers
      from public.ask_messages m
      join public.ask_conversations c on c.id = m.conversation_id
      where m.role = 'user'
        and m.created_at >= p_from::timestamp at time zone 'UTC'
        and m.created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by 1
    ),
    ask_tokens as (
      select (m.created_at at time zone 'UTC')::date as day,
             coalesce(sum(m.input_tokens), 0) as input_tokens,
             coalesce(sum(m.output_tokens), 0) as output_tokens,
             coalesce(sum(m.cached_tokens), 0) as cached_tokens
      from public.ask_messages m
      where m.role = 'assistant'
        and m.created_at >= p_from::timestamp at time zone 'UTC'
        and m.created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by 1
    ),
    ask_ledger as (
      select u.day,
             sum(u.cost_micros) as cost_micros,
             sum(u.web_search_count) as web_searches
      from public.ask_usage_daily u
      where u.day between p_from and p_to
      group by 1
    ),
    conversations as (
      select (created_at at time zone 'UTC')::date as day, count(*) as n
      from public.ask_conversations
      where created_at >= p_from::timestamp at time zone 'UTC'
        and created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by 1
    ),
    diagnoses as (
      select (created_at at time zone 'UTC')::date as day,
             count(*) as n,
             count(*) filter (where cache_hit) as hits
      from public.problem_diagnoses
      where created_at >= p_from::timestamp at time zone 'UTC'
        and created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by 1
    ),
    diagnosis_tokens as (
      select (created_at at time zone 'UTC')::date as day,
             sum(prompt_tokens) as prompt_tokens,
             sum(completion_tokens) as completion_tokens
      from public.diagnosis_cache
      where created_at >= p_from::timestamp at time zone 'UTC'
        and created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by 1
    ),
    attempts as (
      select (created_at at time zone 'UTC')::date as day,
             count(*) as n,
             count(*) filter (where correct) as correct,
             count(distinct user_id) as users
      from public.problem_attempts
      where created_at >= p_from::timestamp at time zone 'UTC'
        and created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by 1
    ),
    saves as (
      select (created_at at time zone 'UTC')::date as day, count(*) as n
      from (
        select created_at from public.saved_items
        union all
        select created_at from public.topic_favorites
      ) s
      where created_at >= p_from::timestamp at time zone 'UTC'
        and created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by 1
    )
    select coalesce(jsonb_agg(jsonb_build_object(
      'date', d.day,
      'ask_messages', coalesce(au.messages, 0),
      'ask_users', coalesce(au.askers, 0),
      'ask_input_tokens', coalesce(atk.input_tokens, 0),
      'ask_output_tokens', coalesce(atk.output_tokens, 0),
      'ask_cached_tokens', coalesce(atk.cached_tokens, 0),
      'ask_cost_usd', round(coalesce(al.cost_micros, 0) / 1000000.0, 6),
      'ask_web_searches', coalesce(al.web_searches, 0),
      'ask_new_conversations', coalesce(cv.n, 0),
      'diagnoses', coalesce(dg.n, 0),
      'diagnosis_cache_hit_rate', case when coalesce(dg.n, 0) > 0 then round(dg.hits::numeric / dg.n, 4) end,
      'diagnosis_prompt_tokens', coalesce(dt.prompt_tokens, 0),
      'diagnosis_completion_tokens', coalesce(dt.completion_tokens, 0),
      'attempts', coalesce(pa.n, 0),
      'attempts_correct_rate', case when coalesce(pa.n, 0) > 0 then round(pa.correct::numeric / pa.n, 4) end,
      'attempt_users', coalesce(pa.users, 0),
      'saves', coalesce(sv.n, 0)
    ) order by d.day), '[]'::jsonb)
    from days d
    left join ask_user au on au.day = d.day
    left join ask_tokens atk on atk.day = d.day
    left join ask_ledger al on al.day = d.day
    left join conversations cv on cv.day = d.day
    left join diagnoses dg on dg.day = d.day
    left join diagnosis_tokens dt on dt.day = d.day
    left join attempts pa on pa.day = d.day
    left join saves sv on sv.day = d.day
  );
end;
$$;

-- What people practise and keep over the range: top 20 of each list.
-- Counts only, no user ids.
create or replace function public.bos_usage_top(p_from date, p_to date)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  t_from timestamptz;
  t_to timestamptz;
begin
  if p_from is null or p_to is null or p_to < p_from or p_to - p_from > 365 then
    raise exception 'bad range' using errcode = '22023';
  end if;
  t_from := p_from::timestamp at time zone 'UTC';
  t_to := (p_to + 1)::timestamp at time zone 'UTC';

  return jsonb_build_object(
    'topics_by_attempts', coalesce((
      select jsonb_agg(jsonb_build_object('topic', topic, 'attempts', n, 'users', users) order by n desc, topic)
      from (
        select p.primary_topic_slug as topic, count(*) as n, count(distinct a.user_id) as users
        from public.problem_attempts a
        join public.problems p on p.id = a.problem_id
        where a.created_at >= t_from and a.created_at < t_to
        group by 1
        order by 2 desc, 1
        limit 20
      ) t
    ), '[]'::jsonb),
    'problems_by_attempts', coalesce((
      select jsonb_agg(jsonb_build_object('problem', problem_id, 'attempts', n, 'correct_rate', rate) order by n desc, problem_id)
      from (
        select a.problem_id, count(*) as n, round(count(*) filter (where a.correct)::numeric / count(*), 4) as rate
        from public.problem_attempts a
        where a.created_at >= t_from and a.created_at < t_to
        group by 1
        order by 2 desc, 1
        limit 20
      ) t
    ), '[]'::jsonb),
    'saved', coalesce((
      select jsonb_agg(jsonb_build_object('kind', kind, 'item', item, 'saves', n) order by n desc, kind, item)
      from (
        select kind, item, count(*) as n
        from (
          select s.kind, s.item_key as item from public.saved_items s
          where s.created_at >= t_from and s.created_at < t_to
          union all
          select 'topic', f.branch_slug || '/' || f.slug from public.topic_favorites f
          where f.created_at >= t_from and f.created_at < t_to
        ) x
        group by 1, 2
        order by 3 desc, 1, 2
        limit 20
      ) t
    ), '[]'::jsonb)
  );
end;
$$;

-- One account for the Business OS drawer, or null when the id is unknown.
create or replace function public.bos_account_detail(p_user_id uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'id', au.id,
    'email', au.email,
    'provider', coalesce(nullif(au.raw_app_meta_data->>'provider', ''), 'email'),
    'created_at', au.created_at,
    'last_sign_in_at', au.last_sign_in_at,
    'billing', (
      select jsonb_build_object(
        'plan', b.plan,
        'status', b.status,
        'provider', b.provider,
        'tokens_allowance', b.tokens_allowance,
        'tokens_used', b.tokens_used,
        'free_questions_used', b.free_questions_used,
        'cycle_start', b.cycle_start,
        'cycle_end', b.cycle_end,
        'next_charge_at', b.next_charge_at,
        'canceled_at', b.canceled_at,
        'apple_expires_at', b.apple_expires_at,
        'updated_at', b.updated_at
      )
      from public.user_billing b where b.user_id = au.id
    ),
    'ask_30d', (
      select jsonb_build_object(
        'messages', coalesce(sum(u.message_count), 0),
        'tokens_in', coalesce(sum(u.tokens_in), 0),
        'tokens_out', coalesce(sum(u.tokens_out), 0),
        'cost_usd', round(coalesce(sum(u.cost_micros), 0) / 1000000.0, 6),
        'web_searches', coalesce(sum(u.web_search_count), 0)
      )
      from public.ask_usage_daily u
      where u.user_id = au.id and u.day >= (now() at time zone 'UTC')::date - 29
    ),
    'conversations', (select count(*) from public.ask_conversations c where c.user_id = au.id),
    'attempts', (select count(*) from public.problem_attempts a where a.user_id = au.id),
    'attempts_correct', (select count(*) from public.problem_attempts a where a.user_id = au.id and a.correct),
    'saves', (select count(*) from public.saved_items s where s.user_id = au.id)
           + (select count(*) from public.topic_favorites f where f.user_id = au.id),
    'last_activity_at', (
      select max(t) from (
        select max(c.updated_at) as t from public.ask_conversations c where c.user_id = au.id
        union all select max(a.created_at) from public.problem_attempts a where a.user_id = au.id
        union all select max(s.created_at) from public.saved_items s where s.user_id = au.id
        union all select max(f.created_at) from public.topic_favorites f where f.user_id = au.id
        union all select au.last_sign_in_at
      ) x
    ),
    'orders', coalesce((
      select jsonb_agg(jsonb_build_object(
        'plan', o.plan,
        'amount_cents', o.amount_cents,
        'currency', o.currency,
        'state', o.state,
        'created_at', o.created_at
      ) order by o.created_at desc)
      from (
        select * from public.billing_orders o
        where o.user_id = au.id
        order by o.created_at desc
        limit 50
      ) o
    ), '[]'::jsonb)
  )
  from auth.users au
  where au.id = p_user_id;
$$;

revoke all on function public.bos_usage_daily(date, date) from public, anon, authenticated;
revoke all on function public.bos_usage_top(date, date) from public, anon, authenticated;
revoke all on function public.bos_account_detail(uuid) from public, anon, authenticated;
grant execute on function public.bos_usage_daily(date, date) to service_role;
grant execute on function public.bos_usage_top(date, date) to service_role;
grant execute on function public.bos_account_detail(uuid) to service_role;
