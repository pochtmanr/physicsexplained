# iOS docs — index

Specs and plans for the Physics.explained iOS/iPadOS app. The code is a
separate repository (`pochtmanr/physicsios`) checked out at `ios/` and ignored
by this repo. Agent rules for the app: `ios/AGENTS.md`.

**Starting new iOS work? Read `11-web-parity-audit.md`, then run
`prompts/P11-0-planning.md`.**

| Document | What it settles |
|---|---|
| `00-prd.md` | MVP scope and acceptance |
| `01-architecture.md` | Target layering, concurrency, dependencies, testing |
| `02-api-contracts.md` | Tables, queries, wire schemas |
| `03-design-system.md` | Tokens, type scale, chrome, glass, iPad conventions |
| `04-block-rendering-spec.md` | `Block[]` → SwiftUI |
| `05-scene-porting-playbook.md` | Porting web scenes to SwiftUI `Canvas` |
| `06-backend-changes.md` | Web and Supabase changes made for the app |
| `07-implementation-phases.md` | MVP phase plan P0–P10 (shipped as 1.0.x) |
| `08-risk-register.md` | Risks and mitigations |
| `09-go-live.md`, `10-revenuecat-setup.md`, `store/` | App Store release, billing, store copy |
| `P3-TEX-AUDIT.md`, `P4-COMPLETION.md`, `P8-2-PERF-GLASS.md` | Phase completion notes |
| `11-web-parity-audit.md` | State of the app vs the website (Dec 2026), gaps, ranked ideas |
| `prompts/` | One prompt per execution session; `P11-0-planning.md` plans the next release |

Prompts written before December 2026 name `/Users/roman/Developer/physics`;
the checkout is now `/Volumes/RomanSSD/physics`.
