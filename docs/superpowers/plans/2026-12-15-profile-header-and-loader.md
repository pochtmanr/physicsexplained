# Profile header and loader Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the dashboard profile header into a frame holding the picture card plus three info cards, with its buttons shown on hover on desktop and as icons on phones, and replace the SVG atom loader with a cyan `thinking-orbs` `working` orb.

**Architecture:** `ProfileCard` gains an outer `surface.shell` and a `ProfileFacts` row. Both server pages pass already-formatted strings. `PageLoader` becomes a client component that wraps `ThinkingOrb`, pinned to white ink and recoloured with a per-instance SVG filter (`feFlood` whose `flood-color` is `var(--color-cyan)`, composited `in` SourceAlpha), so the colour follows the theme token.

**Tech Stack:** Next.js 15, React 19, CSS modules, next-intl, vitest + Testing Library, `thinking-orbs@^0.3.1`.

**Spec:** `docs/superpowers/specs/2026-12-15-profile-header-and-loader-design.md`

## Global Constraints

- New strings go in `messages/en/dashboard.json` and `messages/he/dashboard.json`, written by hand. Russian has no dashboard strings and gets none.
- Buttons must be reachable by keyboard on desktop: revealed on `:hover` and `:focus-within`, inside `@media (hover: hover)` only.
- Icon-only buttons carry `aria-label`.
- Reduced motion: no fade transitions; the orb draws a still frame by itself.

## Review Focus

- A user with no `joinedAt` gets no Joined tile, and the row stays even (2 tiles).
- An unknown provider (e.g. "github") shows its name capitalised with a generic icon instead of crashing on a missing message.
- Free plan: no "renews/ends" note.
- A canceled subscription shows "ends <date>", not "renews".
- Two loaders on one page don't share a filter id.

---

### Task 1: Info row and hover/icon buttons in ProfileCard

**Files:**
- Modify: `components/dashboard/profile-card.tsx`, `components/dashboard/profile-card.module.css`
- Modify: `app/[locale]/(app)/dashboard/page.tsx`, `app/[locale]/(app)/dashboard/account/page.tsx`
- Modify: `messages/en/dashboard.json`, `messages/he/dashboard.json` (`home.profile`)
- Test: `tests/components/dashboard/profile-card.test.tsx`

**Interfaces:**
- `ProfileCard` props: drop nothing. Add `planNote: string | null` (e.g. "Renews 14 January 2027") and `provider: string`.
- Helper `planNoteOf(snapshot, format): string | null` in `components/dashboard/plan-note.ts` (server-safe, takes a translator).

- [ ] Write tests: renders "Joined" with the date; no Joined tile when `memberSince` is null; "Signed in with" Google; unknown provider "github" renders "Github"; the edit button has an accessible name "Edit" when its text is hidden.
- [ ] Run, expect FAIL.
- [ ] Implement, add strings, wire both pages.
- [ ] Run `pnpm test tests/components/dashboard`, expect PASS; `pnpm tsc --noEmit` clean.
- [ ] Commit.

### Task 2: Cyan thinking-orbs loader

**Files:**
- Modify: `package.json` (add `thinking-orbs`), `components/layout/page-loader.tsx`, `components/layout/page-loader.module.css`
- Test: `tests/components/layout/page-loader.test.tsx`

**Interfaces:** `PageLoader({ label, srLabel?, fill?, className? })`, same as now.

- [ ] Write tests: `role="status"` with the sr label; a canvas is rendered; two loaders get different filter ids.
- [ ] Run, expect FAIL (no canvas).
- [ ] `pnpm add thinking-orbs@^0.3.1`; implement.
- [ ] Run tests, expect PASS; typecheck.
- [ ] Commit.
