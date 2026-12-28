-- Proposed only. One discussion per published (post, language), independent of URL changes.
create table public.blog_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null,
  locale text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  alias text not null default left(gen_random_uuid()::text, 8),
  body text not null check (char_length(body) between 1 and 1500 and body ~ '[^[:space:]]'),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  foreign key (post_id, locale) references public.blog_posts(id, locale) on delete cascade
);
create index blog_comments_thread on public.blog_comments(post_id, locale, created_at desc, id desc) where status = 'approved';
create index blog_comments_pending on public.blog_comments(created_at, id) where status = 'pending';
create index blog_comments_owner on public.blog_comments(user_id, created_at desc);

-- Deny direct access even to the author. Only the two projections below are reader-facing.
alter table public.blog_comments enable row level security;
revoke all on public.blog_comments from public, anon, authenticated;
grant select, update on public.blog_comments to service_role;

create function public.blog_discussion(p_post uuid, p_locale text, p_offset int default 0)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'pending', exists (select 1 from public.blog_comments c where c.post_id=p_post
      and c.locale=p_locale and c.user_id=auth.uid() and c.status='pending'),
    'comments', coalesce((
      select jsonb_agg(jsonb_build_object('alias', a.alias, 'body', a.body, 'createdAt', a.created_at)
        order by a.created_at desc, a.id desc)
      from (select c.alias, c.body, c.created_at, c.id from public.blog_comments c
        where c.post_id=p_post and c.locale=p_locale and c.status='approved'
        order by c.created_at desc, c.id desc limit 21 offset greatest(p_offset,0)) a
    ), '[]'::jsonb)
  ) from public.blog_posts p where p.id=p_post and p.locale=p_locale
    and p.status='published' and p.published_at<=now();
$$;
revoke all on function public.blog_discussion(uuid,text,int) from public, anon, authenticated;

-- The authenticated JWT supplies the owner even for direct PostgREST calls.
create function public.submit_blog_comment(p_post uuid, p_locale text, p_body text)
returns text language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  message text := btrim(replace(p_body, E'\r\n', E'\n'), E' \t\r\n');
  label text;
begin
  if actor is null then return 'UNAUTHORIZED'; end if;
  if message is null or char_length(message) not between 1 and 1500
    or message !~ '[^[:space:]]' or translate(message, E'\n\t','') ~ '[[:cntrl:]]'
    then return 'BAD_REQUEST'; end if;
  -- Serialize retries from the same account, even across articles and processes.
  perform pg_advisory_xact_lock(hashtextextended(actor::text, 38));
  perform 1 from public.blog_posts where id=p_post and locale=p_locale
    and status='published' and published_at<=now() for share;
  if not found then return 'NOT_FOUND'; end if;
  if exists (select 1 from public.blog_comments where user_id=actor and post_id=p_post
    and locale=p_locale and created_at > now()-interval '10 minutes' and body=message)
    then return 'DUPLICATE'; end if;
  if (select count(*) from public.blog_comments where user_id=actor
    and created_at > now()-interval '10 minutes') >= 5 then return 'RATE_LIMITED'; end if;
  select alias into label from public.blog_comments where user_id=actor and post_id=p_post
    and locale=p_locale order by created_at desc limit 1;
  insert into public.blog_comments(post_id,locale,user_id,body,alias)
    values(p_post,p_locale,actor,message,coalesce(label,left(gen_random_uuid()::text,8)));
  return 'PENDING';
end;
$$;
revoke all on function public.submit_blog_comment(uuid,text,text) from public, anon, authenticated;

-- Reader EXECUTE grants are deliberately withheld until launch approval.
-- See docs/blog-review/comments.md for activation and rollback.
