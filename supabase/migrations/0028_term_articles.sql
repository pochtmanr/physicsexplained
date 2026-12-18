--------------------------------------------------------------------------------
-- 0028_term_articles
--   Full dictionary articles, published so that clients without the web bundle
--   can read them: the iOS app first. Source of truth stays in the web repo
--   (lib/content/term-articles/*.ts, section names in messages/<locale>/
--   common.json). Rows are written by `pnpm content:publish-term-articles`;
--   the shape of `body` is lib/content/term-article-rows.ts.
--   Public-read, written by the service role only (pattern of 0010 and 0027).
--------------------------------------------------------------------------------

create table if not exists public.term_articles (
  slug       text        not null check (char_length(slug) between 1 and 120),
  locale     text        not null check (char_length(locale) between 2 and 10),
  body       jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (slug, locale)
);

alter table public.term_articles enable row level security;
drop policy if exists "anyone reads term_articles" on public.term_articles;
create policy "anyone reads term_articles" on public.term_articles
  for select to anon, authenticated using (true);
revoke insert, update, delete, truncate on public.term_articles from anon, authenticated;
