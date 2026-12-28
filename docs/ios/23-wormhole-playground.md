# 23 — Wormhole playground: native form (December 2026)

The native version of `/play/wormhole` (`components/playgrounds/wormhole/`): the same story, views, settings, numbers
and text, drawn with Metal.

Code: `ios/PhysicsPackages/Sources/PXScenes/Wormhole/`, maths in `PXMath/Relativity/Wormhole*.swift`.
Way in: Home → Playgrounds → Wormhole, or `physicsexplained://play/wormhole`.

## Decisions (owner, 2026-12-28)

- **Everything is ported, as it is on the web.** Changes to the story, the city or the text start on the web.
- **Landscape only on phones.** Held upright, `WormholeRotatePrompt` asks for the phone to be turned, and the story
  waits at the same second. The test is on the room there is (upright and narrower than 560 points), not on the
  device, so an upright iPad shows the playground. The app allows landscape everywhere, so `project.yml` is unchanged.
- **No URL sharing and no Ask link**, as for the other native playgrounds.

## Parts

| File | Holds |
|---|---|
| `WormholeStory` | The eight chapters as functions of time and nothing else (`story.ts`) |
| `WormholeExplorer` | The reader's settings, and easing from one picture to the next (`explore.ts`, `schema.ts`) |
| `WormholeModel` | The clock, trips, gestures; ticked by the renderer once a frame (`index.tsx`) |
| `WormholeEyeShader` | What the traveller sees: `EYE_BODY` of `sky-shader.ts`, **word for word** |
| `WormholeShaders`, `WormholeLines` | The funnel, light rays, halos, sky and river |
| `WormholeCity` | The city: the web's seeds and order of random calls, so it is the same city |
| `WormholeGPU`, `WormholeDrawer`, `WormholeRenderer` | Pipelines and pictures; one frame; pacing |
| `WormholePlaygroundView`, `WormholeStoryCard`, `WormholePanel` | The screen, the story's card, the side card |

To change the traveller's view, edit `EYE_BODY` on the web, copy it here and make the goldens again:
`npx tsx ios/PhysicsPackages/Tests/PXMathTests/Fixtures/gen-wormhole-goldens.ts` (from the web root, into
`wormhole-goldens.json` beside it). A test fails while the two differ.

## The picture

- The main view and the small one are drawn in one pass, by viewport and scissor, with 4× MSAA. The city's shadows are
  drawn once.
- Colours follow three.js, so both look the same: its own materials work in linear light and are encoded to sRGB with
  the fog mixed in after that; the hand-written shaders write sRGB as they are.
- At most 2 pixels a point, fewer when the GPU time runs over (`BlackHoleGovernor`). 60 frames a second, 30 when only
  the water or the light pulses move, in Low Power Mode or when hot, none when nothing changes.
- The ray table is made again whenever the place or the shape changes: every frame of a flight. Its columns are traced
  in parallel.
- The six space pictures are the web's full-size files (`Resources/Wormhole/`). Without them the drawn sky shows.
- Phones older than the A14 get the smaller city the web gives phones.

## Differences from the web

- The side panel is a folding card with four tabs (Fly, Shape, View, About). The three stops stay in its header.
- `WormholeLayout` places everything. The small picture sits under the close button, in the space the story's card or
  the side card leaves; beside the button when less than 72 points of height are left there; nowhere when there is no
  room at all. Under 500 points of height both cards are tighter. The story's card is as tall as its longest caption, so nothing moves from one
  caption to the next. Tests check every phone size from 568 × 320 up, with and without a notch, in both directions.
- The web's note about where you are ("You are in the throat…") was removed at the owner's request (2026-12-28);
  *Fly home* and *Turn around* are in the Fly tab.
- Pinch moves through the throat, or zooms the drawn views. Tap the small picture to swap.
- *Hide controls* also hides the close button and the status bar; a tap brings them back.
- The screen stays on while the story plays.
- With Reduce Motion a chapter opens 3 seconds in, since some start on black.
- Not ported: `bridge.ts` and the Ellis shape, which the web's interface no longer reaches.

## Checks

`swift test --package-path PhysicsPackages --filter Wormhole`: goldens against the TypeScript for the maths, ray
tables, story, exploring, light paths and city; every view drawn off screen; layout, trips and text. With
`WORMHOLE_SHOTS=<folder>` the views are also written as PNG, to compare with the web's own stills from
`scripts/playgrounds/render-wormhole.ts`. Frame rate and heat can only be judged on a device.
