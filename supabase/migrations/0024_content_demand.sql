--------------------------------------------------------------------------------
-- 0024_content_demand
--   Content demand and the user inbox for Business OS (the company's internal
--   dashboard), served by app/api/internal/business-os/content-gaps and
--   app/api/internal/business-os/inbox.
--   1. content_demand_events: first-party log of 404 hits, pages shown in
--      English in place of a translation, and "Request this topic" requests.
--      Written by app/api/demand through content_demand_record. A hashed IP,
--      no raw IP, no account id; an email only when a visitor typed one into
--      a request. Rows older than 12 months are deleted.
--   2. Read functions, service role only (pattern of 0018).
--   newsletter_subscribers is already under migration control (0022).
--------------------------------------------------------------------------------

-- 1. content_demand_events ----------------------------------------------------
create table if not exists public.content_demand_events (
  id            bigint      generated always as identity primary key,
  created_at    timestamptz not null default now(),
  kind          text        not null check (kind in ('404', 'locale_fallback', 'request')),
  path          text        not null check (char_length(path) between 1 and 300 and path ~ '^/([A-Za-z0-9_.%~-]+(/[A-Za-z0-9_.%~-]+)*)?$'),
  target        text        not null check (char_length(target) between 1 and 300 and target ~ '^/([A-Za-z0-9_.%~-]+(/[A-Za-z0-9_.%~-]+)*)?$'),
  locale        text        check (locale is null or char_length(locale) between 2 and 10),
  referrer_path text        check (referrer_path is null or char_length(referrer_path) <= 300),
  email         text        check (email is null or (kind = 'request' and char_length(email) between 3 and 320)),
  ip_hash       text        not null  -- sha256 of client IP + IP_PEPPER
);

create index if not exists content_demand_events_created_idx
  on public.content_demand_events (created_at);
create index if not exists content_demand_events_target_idx
  on public.content_demand_events (target, kind, created_at);

alter table public.content_demand_events enable row level security;
revoke all on public.content_demand_events from anon, authenticated;

-- Record one event. A visitor counts once a day per page and kind: a repeat
-- 404 or fallback hit from the same hashed IP within 24 hours is skipped.
-- Requests are always kept. About 1 call in 100 deletes events past 12 months.
-- Returns whether a row was written.
create or replace function public.content_demand_record(
  p_kind          text,
  p_path          text,
  p_target        text,
  p_locale        text,
  p_referrer_path text,
  p_email         text,
  p_ip_hash       text
) returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_kind <> 'request' and exists (
    select 1 from public.content_demand_events
     where target = p_target and kind = p_kind and ip_hash = p_ip_hash
       and created_at >= now() - interval '24 hours'
  ) then
    return false;
  end if;

  insert into public.content_demand_events (kind, path, target, locale, referrer_path, email, ip_hash)
  values (p_kind, p_path, p_target, p_locale, p_referrer_path, p_email, p_ip_hash);

  if random() < 0.01 then
    delete from public.content_demand_events
     where id in (
       select id from public.content_demand_events
        where created_at < now() - interval '12 months'
        order by created_at
        limit 5000
     );
  end if;
  return true;
end;
$$;

-- 2. Read functions -----------------------------------------------------------

-- Demand per target and kind for UTC days p_from..p_to (at most 366 days).
create or replace function public.bos_content_demand(p_from date, p_to date)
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

  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'target', target, 'kind', kind, 'events', events, 'visitors', visitors,
             'with_email', with_email, 'locales', locales, 'last_at', last_at
           ) order by events desc, target)
    from (
      select target, kind,
             count(*) as events,
             count(distinct ip_hash) as visitors,
             count(email) as with_email,
             coalesce(jsonb_agg(distinct locale) filter (where locale is not null), '[]'::jsonb) as locales,
             max(created_at) as last_at
      from public.content_demand_events
      where created_at >= p_from::timestamp at time zone 'UTC'
        and created_at < (p_to + 1)::timestamp at time zone 'UTC'
      group by target, kind
    ) d
  ), '[]'::jsonb);
end;
$$;

-- Which stored pages exist in which locale, for missing-translation gaps.
create or replace function public.bos_content_pages()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(jsonb_agg(jsonb_build_object('kind', kind, 'slug', slug, 'locale', locale)), '[]'::jsonb)
  from public.content_entries;
$$;

-- What visitors sent: contact messages, "notify me" sign-ups, newsletter
-- subscriptions and topic requests that carry an email, oldest first after
-- p_after, plus totals.
create or replace function public.bos_inbox(p_after timestamptz default null, p_limit int default 200)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with items as (
    select 'contact' as source, id::text as id, created_at, email, name, message,
           null::text as topic, null::timestamptz as unsubscribed_at
      from public.contact_messages
    union all
    select 'signup', id::text, created_at, email, null, null, branch_slug, null
      from public.email_signups
    union all
    select 'newsletter', id::text, subscribed_at, email, null, null, null, unsubscribed_at
      from public.newsletter_subscribers
    union all
    select 'request', id::text, created_at, email, null, null, target, null
      from public.content_demand_events
     where kind = 'request' and email is not null
  )
  select jsonb_build_object(
    'rows', coalesce((
      select jsonb_agg(to_jsonb(r) order by r.created_at, r.source, r.id)
      from (
        select * from items
        where p_after is null or created_at > p_after
        order by created_at, source, id
        limit least(greatest(coalesce(p_limit, 200), 1), 500)
      ) r
    ), '[]'::jsonb),
    'counts', jsonb_build_object(
      'contact', (select count(*) from public.contact_messages),
      'signups', (select count(*) from public.email_signups),
      'newsletter_active', (select count(*) from public.newsletter_subscribers where unsubscribed_at is null),
      'newsletter_unsubscribed', (select count(*) from public.newsletter_subscribers where unsubscribed_at is not null),
      'requests', (select count(*) from public.content_demand_events where kind = 'request')
    )
  );
$$;

revoke all on function public.content_demand_record(text, text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.bos_content_demand(date, date) from public, anon, authenticated;
revoke all on function public.bos_content_pages() from public, anon, authenticated;
revoke all on function public.bos_inbox(timestamptz, int) from public, anon, authenticated;
grant execute on function public.content_demand_record(text, text, text, text, text, text, text) to service_role;
grant execute on function public.bos_content_demand(date, date) to service_role;
grant execute on function public.bos_content_pages() to service_role;
grant execute on function public.bos_inbox(timestamptz, int) to service_role;
