-- Announced topics: let the app read coming-soon topics of live branches, so a
-- branch can show its whole map (e.g. § 05 Quantum: 48 topics, Module 1 live,
-- the rest muted "coming soon" rows). Drafts stay hidden. The app (1.1+) never
-- opens a coming-soon topic; app 1.0.1 already drops anything not live.
drop policy if exists "public reads live topics" on public.taxonomy_topics;
drop policy if exists "public reads announced topics" on public.taxonomy_topics;
create policy "public reads announced topics" on public.taxonomy_topics
  for select to anon, authenticated using (
    status in ('live', 'coming-soon')
    and exists (select 1 from public.taxonomy_branches b
                where b.slug = branch_slug and b.status = 'live')
  );
