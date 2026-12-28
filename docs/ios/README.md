# iOS docs — index

Specs and plans for the Physics.explained iOS/iPadOS app. The code is a
separate repository (`pochtmanr/physicsios`) checked out at `ios/` and ignored
by this repo. Agent rules for the app: `ios/AGENTS.md`.

**Starting new iOS work? Read `12-release-plan-1.1.md`; its §6 lists the
sessions (P11-1 onward) in order.** The per-session prompt files were removed
from this repo in December 2026. They are in git history at commit `2d55a4f`
under `docs/ios/prompts/`; write a fresh prompt from the plan or restore one
with `git show 2d55a4f:docs/ios/prompts/<file>`.

| Document | What it settles |
|---|---|
| `00-prd.md` | MVP scope and acceptance |
| `01-architecture.md` | Target layering, concurrency, dependencies, testing |
| `02-api-contracts.md` | Tables, queries, wire schemas |
| `03-design-system.md` | Tokens, type scale, chrome, glass, iPad conventions |
| `04-block-rendering-spec.md` | `Block[]` → SwiftUI |
| `05-scene-porting-playbook.md` | Porting web scenes to SwiftUI `Canvas` |
| `06-backend-changes.md` | Web and Supabase changes made for the app |
| `08-risk-register.md` | Risks and mitigations |
| `09-go-live.md`, `10-revenuecat-setup.md`, `store/` | App Store release, billing, store copy |
| `11-web-parity-audit.md` | State of the app vs the website (Dec 2026), gaps, ranked ideas |
| `12-release-plan-1.1.md` | Plan for 1.1 (adaptive layout, iPhone Duo, iPad, dashboard, saved, multi-window), 1.2 (Train), 1.3 (guides) |
| `13-home-design.md` | Home tab (Dec 2026): tabs become Home, Ask, Profile; living branch deck, resume, knowledge, Play and Ask cards; build steps H0–H6 |
| `14-ask-design.md` | Ask tab (Dec 2026): always a chat; history drawer (phone), floating panel (medium), sidebar (iPad); glass composer with dictation; message actions; deep links |
| `15-shell-design.md` | App shell (Dec 2026): split tab bar (Home + Ask, Search detached), full-screen Ask on a phone, Search tab and its ranking, Profile as a sheet |
| `16-figure-standard-plan.md` | Every iOS figure at the Circular Motion standard (Dec 2026): web against iOS element by element, real web state per topic, rules for a run, the "done" checklist |
| `17-figure-status.md` | Status table, one row per iOS scene (112): web state, kit, playback, readouts, guide, tests, owner checked; also the lock between parallel runs |
| `18-figure-loop-prompt.md` | The one prompt re-run until the status table is done; one topic per run |
| `../dictionary-status.md`, `../dictionary-loop-prompt.md` | Dictionary terms, web article and iOS figures per row (letter A first), and the prompt that works through them; one term per run |
| `20-design-reference.md` | **Read before building any screen.** Every token, card, chip, header, formula, figure and reader-page part as shipped, with settings and Gallery deep links; rules for a new tab |
| `23-wormhole-playground.md` | The Wormhole playground's native form (Dec 2026): the story, the three views, landscape only, how the drawing matches the web, what differs |
| `22-black-hole-playground.md` | The Black Hole playground's native form (Dec 2026): the two looks, the Metal passes, what differs from the web, haptics and motion |
| `21-ask-elsewhere-prompt.md` | Hand-off prompt: Ask ChatGPT / Claude / Google on iOS and the web |
| `19-spacecraft-playground.md` | The Spacecraft playground's native form (Dec 2026): real Earth and sky layers, the one tabbed panel (bottom panel or docked card), performance, loading, bundled assets and their licences |

Older documents name `/Users/roman/Developer/physics`; the checkout is now
`/Volumes/RomanSSD/physics`.
