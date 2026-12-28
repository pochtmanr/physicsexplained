--------------------------------------------------------------------------------
-- 0037_support
--   Support tickets: what a reader sends from the /support form or from the
--   iOS app's "Contact support" screen, through POST /api/support.
--   1. support_tickets: the message as sent, who sent it and from where.
--      A hashed IP, never the raw one. Service role only. The ticket's state
--      (status, replies, notes) lives in Business OS, not here.
--   2. support_ticket_submit: writes one ticket and returns its number. A
--      repeat with the same client_request_id returns the first ticket's
--      number. About 1 call in 50 deletes tickets older than 24 months.
--   3. bos_support_tickets: the read function behind
--      app/api/internal/business-os/support (pattern of 0024).
--------------------------------------------------------------------------------

-- 1. support_tickets ----------------------------------------------------------
create sequence if not exists public.support_ticket_number_seq;

create table if not exists public.support_tickets (
  id                uuid        primary key default gen_random_uuid(),
  number            bigint      not null unique default nextval('public.support_ticket_number_seq'),  -- shown as PX-000123
  created_at        timestamptz not null default now(),
  user_id           uuid        references auth.users (id) on delete set null,
  email             text        not null check (char_length(email) between 3 and 320),
  name              text        check (name is null or char_length(name) <= 200),
  category          text        not null check (category in ('billing', 'account', 'app_problem', 'content_error', 'ask_tutor', 'other')),
  message           text        not null check (char_length(message) between 10 and 5000),
  locale            text        check (locale is null or char_length(locale) between 2 and 10),
  source            text        not null check (source in ('web', 'ios')),
  page_url          text        check (page_url is null or char_length(page_url) <= 500),
  app_version       text        check (app_version is null or char_length(app_version) <= 80),
  os_version        text        check (os_version is null or char_length(os_version) <= 80),
  device            text        check (device is null or char_length(device) <= 80),
  user_agent        text        check (user_agent is null or char_length(user_agent) <= 500),
  ip_hash           text,       -- sha256 of client IP + IP_PEPPER
  client_request_id uuid        unique
);

alter sequence public.support_ticket_number_seq owned by public.support_tickets.number;

create index if not exists support_tickets_created_idx
  on public.support_tickets (created_at);
create index if not exists support_tickets_user_idx
  on public.support_tickets (user_id) where user_id is not null;

alter table public.support_tickets enable row level security;
revoke all on public.support_tickets from anon, authenticated;
revoke all on sequence public.support_ticket_number_seq from anon, authenticated;

-- 2. Write --------------------------------------------------------------------

-- One ticket in, its number out. The caller (the API route) has validated the
-- values; the table's checks are the second line.
create or replace function public.support_ticket_submit(
  p_user_id           uuid,
  p_email             text,
  p_name              text,
  p_category          text,
  p_message           text,
  p_locale            text,
  p_source            text,
  p_page_url          text,
  p_app_version       text,
  p_os_version        text,
  p_device            text,
  p_user_agent        text,
  p_ip_hash           text,
  p_client_request_id uuid
) returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_number bigint;
begin
  insert into public.support_tickets (
    user_id, email, name, category, message, locale, source,
    page_url, app_version, os_version, device, user_agent, ip_hash, client_request_id
  ) values (
    p_user_id, p_email, p_name, p_category, p_message, p_locale, p_source,
    p_page_url, p_app_version, p_os_version, p_device, p_user_agent, p_ip_hash, p_client_request_id
  )
  on conflict (client_request_id) do nothing
  returning number into v_number;

  -- A retried submit: the ticket is already there.
  if v_number is null then
    select number into v_number
      from public.support_tickets
     where client_request_id = p_client_request_id;
  end if;

  -- Retention: tickets are kept for 24 months (stated in the Privacy Policy).
  if random() < 0.02 then
    delete from public.support_tickets
     where id in (
       select id from public.support_tickets
        where created_at < now() - interval '24 months'
        order by created_at
        limit 2000
     );
  end if;

  return v_number;
end;
$$;

-- 3. Read ---------------------------------------------------------------------

-- Tickets oldest first after p_after, each with the account's plan and billing
-- provider when it has an account with a billing row, plus the total. No
-- hashed IP and no user agent leave the database.
create or replace function public.bos_support_tickets(p_after timestamptz default null, p_limit int default 200)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'tickets', coalesce((
      select jsonb_agg(to_jsonb(r) order by r.created_at, r.number)
      from (
        select t.id, t.number, t.created_at, t.user_id, t.email, t.name, t.category,
               t.message, t.locale, t.source, t.page_url, t.app_version, t.os_version, t.device,
               b.plan,
               case when coalesce(b.plan, 'free') <> 'free' then b.provider end as billing_provider
          from public.support_tickets t
          left join public.user_billing b on b.user_id = t.user_id
         where p_after is null or t.created_at > p_after
         order by t.created_at, t.number
         limit least(greatest(coalesce(p_limit, 200), 1), 500)
      ) r
    ), '[]'::jsonb),
    'count', (select count(*) from public.support_tickets)
  );
$$;

revoke all on function public.support_ticket_submit(uuid, text, text, text, text, text, text, text, text, text, text, text, text, uuid) from public, anon, authenticated;
revoke all on function public.bos_support_tickets(timestamptz, int) from public, anon, authenticated;
grant execute on function public.support_ticket_submit(uuid, text, text, text, text, text, text, text, text, text, text, text, text, uuid) to service_role;
grant execute on function public.bos_support_tickets(timestamptz, int) to service_role;
