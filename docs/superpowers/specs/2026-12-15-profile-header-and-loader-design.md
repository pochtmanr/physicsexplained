# Dashboard profile header and page loader

Date: 2026-12-15 · Size: small change

## Why

The profile header is the one block on the dashboard that doesn't use the
frame-with-cards ("card in card") look. Its buttons sit over the picture at all
times, with text labels even on phones. The page loader should move like the
Doppler landing's loader (`thinking-orbs`) instead of our hand-drawn SVG atom.

## Goals

- The header becomes a frame holding two things: the picture card (avatar,
  tag, greeting) and a row of three info cards under it: **Joined**, **Plan**
  (plus "renews / ends <date>" when subscribed) and **Signed in with**
  (Google / Apple / email, with an icon).
- Edit plus Settings (Sign out on the account page):
  - desktop (`hover: hover`): hidden, then fading in when the card is
    hovered or anything in it gets keyboard focus;
  - phones/touch: always shown, icon only, round glass buttons in the
    picture's top corner, with an `aria-label` for each.
- Tidy the type in the header so it matches the dashboard's stat cards: mono
  11px uppercase labels in `--color-cyan-dim`, values in `fg-0`, the title a
  step smaller on phones, and even padding and gaps.
- The loader uses `thinking-orbs` in its `working` state (dots on tilted
  orbits) at size 64, tinted to `--color-cyan`, in all three loading screens
  (the whole site, the dashboard frame, Ask).

## Non-goals

- No new data. Saved, solved and questions-left counts stay out of the
  header, because they're already shown right under it.
- No change to the profile editor dialog, the backgrounds or the avatars.
- The Russian locale has no dashboard strings today; this change adds none.

## Approaches considered

- Header: **A**, an info card floating on the picture, or **B**, the picture
  card plus an info row inside one frame. **B was chosen** because it matches
  the rest of the dashboard and reads the same on every background.
- Loader: (1) Doppler's `solving` state in plain black/white; (2) `solving`
  tinted cyan; (3) the `working` state tinted cyan. **3 was chosen.**

## How

- `components/dashboard/profile-card.tsx` and its CSS module: the outer
  element uses `surface.shell` with inner padding. The picture card keeps the
  cover. The info row is a grid of `surface.card` tiles: 3 columns from `sm`,
  stacked on narrow phones as compact rows (an icon and a label/value pair).
- New props: `planNote` (a formatted renew/end date, or null) and `provider`.
  Both pages compute them on the server, the same way `memberSince` is done
  now.
- New strings in `messages/en/dashboard.json` and `messages/he/dashboard.json`
  (Hebrew written by hand): `joined`, `planLabel`, `renews`, `ends`,
  `signedInWith`, provider names.
- Loader: add the `thinking-orbs` dependency. `PageLoader` becomes a small
  client component wrapping `<ThinkingOrb state="working" size={64}
  theme="dark">`. A CSS filter turns its white ink cyan, which only works
  because the ink is pinned white. Keep the label, the 150ms delayed fade-in
  and the `fill` prop. The package handles reduced motion (a still frame).

## Left to the builder

- The exact filter values for the cyan tint, checked against the token in both
  themes.
- Which lucide icons to use (Calendar, Sparkles/CreditCard, Google/Apple/Mail
  marks).
