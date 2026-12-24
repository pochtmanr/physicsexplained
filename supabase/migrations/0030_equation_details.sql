--------------------------------------------------------------------------------
-- 0030_equation_details
--   What a formula needs to stand on its own (for the formulas page, the app and
--   the tutor): the kind of statement, its symbols with units, its rearranged
--   forms, related equations and terms; and, per language, when it holds and what
--   each symbol means. Source: lib/content/equations.ts and
--   messages/<locale>/equations/*.json, written by `pnpm content:publish-problems`.
--   Shapes: Equation in lib/content/types.ts, EquationStrings in
--   lib/problems/equation-strings.ts. Read policies are those of 0010.
--------------------------------------------------------------------------------

alter table public.equations
  add column if not exists kind              text
    check (kind in ('definition', 'law', 'derived', 'approximation')),
  add column if not exists symbols           jsonb  not null default '[]'::jsonb,
  add column if not exists forms             jsonb  not null default '[]'::jsonb,
  add column if not exists related_equations text[] not null default '{}',
  add column if not exists terms             text[] not null default '{}';

alter table public.equation_strings
  add column if not exists validity text,
  add column if not exists symbols  jsonb;
