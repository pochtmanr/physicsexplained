-- Physics.explained — web: let a signed-in reader save things other than topics.
--
-- Topics stay in `topic_favorites` (0014), which the iOS app reads and writes
-- directly; the web writes topic saves there too, so both share one list.
-- This table holds every other kind: dictionary terms, figures, equations,
-- physicists and practice problems.
--
-- `item_key` is the id part of the web's `kind:id` key (lib/saved/keys.ts),
-- e.g. `pendulum-clock` or `classical-mechanics/kepler#02`. As in 0014 there
-- is no foreign key to content: content is rebuilt from MDX on every publish,
-- and a cascade there would silently delete a reader's saved list.

create table if not exists public.saved_items (
  user_id    uuid        not null references auth.users (id) on delete cascade,
  kind       text        not null check (kind in ('dictionary', 'figure', 'equation', 'physicist', 'problem')),
  item_key   text        not null check (char_length(item_key) between 1 and 200),
  created_at timestamptz not null default now(),
  primary key (user_id, kind, item_key)
);

-- Newest-first reads of one user's list; the primary key covers point lookups.
create index if not exists saved_items_user_created_idx
  on public.saved_items (user_id, created_at desc);

alter table public.saved_items enable row level security;

drop policy if exists "user reads own saved items"   on public.saved_items;
drop policy if exists "user inserts own saved items" on public.saved_items;
drop policy if exists "user deletes own saved items" on public.saved_items;

-- No update policy: a saved item has no mutable field.
create policy "user reads own saved items"   on public.saved_items for select to authenticated using (user_id = auth.uid());
create policy "user inserts own saved items" on public.saved_items for insert to authenticated with check (user_id = auth.uid());
create policy "user deletes own saved items" on public.saved_items for delete to authenticated using (user_id = auth.uid());
