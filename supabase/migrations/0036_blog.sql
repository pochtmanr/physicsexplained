-- 0036_blog.sql
--
-- The blog (/blog): posts written in the Business OS editor and read by
-- everyone. See docs/blog.md.
--
-- One row per post and language. `id` is the post, the same in every language;
-- English is written first, and a translation is a second row with the same
-- id. The fields that belong to the post and not to its text (slug, category,
-- branch, tags, author, cover picture, sources, related pages, pinned,
-- published_at) are repeated on each row and kept equal by the code that
-- saves a post (lib/business-os/blog/), so that every list is one plain query.
--
-- Readers see published rows only. Drafts are written and read with the
-- service role, behind the signed Business OS endpoints.
--
-- Safe to run more than once.

create table if not exists public.blog_posts (
  id              uuid        not null default gen_random_uuid(),
  locale          text        not null check (locale in ('en', 'he')),
  slug            text        not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  status          text        not null default 'draft' check (status in ('draft', 'published')),
  title           text        not null check (char_length(title) between 1 and 160),
  seo_title       text        check (char_length(seo_title) <= 60),
  seo_description text        check (char_length(seo_description) <= 160),
  summary         text        check (char_length(summary) <= 320),
  -- Block[] as in lib/content/blocks.ts.
  blocks          jsonb       not null default '[]'::jsonb,
  -- { src, alt, credit?, width, height }; src is a path in the images bucket.
  cover           jsonb,
  category        text        not null check (category in ('news', 'explained', 'history', 'study', 'updates')),
  branch          text        check (branch ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  tags            text[]      not null default '{}' check (cardinality(tags) <= 5),
  -- [{ title, url, publisher? }]
  sources         jsonb       not null default '[]'::jsonb,
  -- { topics: ["branch/topic"], terms: [], physicists: [], playgrounds: [] }
  related         jsonb       not null default '{}'::jsonb,
  author          text        not null check (author ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  pinned          boolean     not null default false,
  correction      text        check (char_length(correction) <= 600),
  word_count      integer     not null default 0 check (word_count >= 0),
  published_at    timestamptz,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  primary key (id, locale),
  constraint blog_posts_published_has_date check (status <> 'published' or published_at is not null)
);

comment on table public.blog_posts is
  'Blog posts, one row per post and language. Readers see published rows; drafts are service-role only.';

create unique index if not exists blog_posts_locale_slug_key
  on public.blog_posts (locale, slug);

-- Every list: one language, published, newest first.
create index if not exists blog_posts_published_idx
  on public.blog_posts (locale, published_at desc)
  where status = 'published';

create index if not exists blog_posts_tags_idx
  on public.blog_posts using gin (tags)
  where status = 'published';

alter table public.blog_posts enable row level security;

drop policy if exists "public reads published posts" on public.blog_posts;
create policy "public reads published posts" on public.blog_posts
  for select to anon, authenticated
  using (status = 'published' and published_at <= now());

revoke all on public.blog_posts from anon;
revoke all on public.blog_posts from authenticated;
grant select on public.blog_posts to anon, authenticated;

-- A post's earlier addresses. The page of an old slug answers with a
-- permanent redirect to the post's slug of today.
create table if not exists public.blog_redirects (
  old_slug   text        primary key check (old_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(old_slug) <= 80),
  post_id    uuid        not null,
  created_at timestamptz not null default now()
);

comment on table public.blog_redirects is
  'Earlier slugs of blog posts, each pointing at the post that had it.';

create index if not exists blog_redirects_post_idx on public.blog_redirects (post_id);

alter table public.blog_redirects enable row level security;

drop policy if exists "public reads blog redirects" on public.blog_redirects;
create policy "public reads blog redirects" on public.blog_redirects
  for select to anon, authenticated using (true);

revoke all on public.blog_redirects from anon;
revoke all on public.blog_redirects from authenticated;
grant select on public.blog_redirects to anon, authenticated;
