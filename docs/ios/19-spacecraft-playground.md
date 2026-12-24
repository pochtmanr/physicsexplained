# 19 — Spacecraft playground: native form (December 2026)

The Spacecraft playground started as a faithful port of the web (`components/playgrounds/spacecraft-globe/`):
a dot-matrix Earth, orbits stretched ×4, a transport dock, a "More controls" bubble and an info card.
Since 2026-12-18 the app goes further. The web is unchanged.

Code: `ios/PhysicsPackages/Sources/PXScenes/Spacecraft/`. Way in: Home → Playground card, or
`physicsexplained://play/spacecraft`.

## Decisions (owner, 2026-12-18)

- **It opens on the real picture.** True scale is on and the Earth is a photo (`SpacecraftModel.trueScale`
  and `earthStyle = .real` by default). The web's dot globe and ×4 altitudes are a switch away.
- **Layers:** real star sky, colour landscape (the photo Earth), city lights at night, clouds. Each is a switch.
- **One panel, never two** (revised 2026-12-19). The first cut had a control card and an info sheet that
  could be open over each other; the owner rejected it. Now a single panel holds everything, split into
  tabs, with system control sizes (grouped forms, standard toggles and rows).
- **The About tab** keeps the figure-guide form: cards with icon headers, tables.

## Layers (`GlobeRenderer`, `GlobeShaders`)

| Layer | Pass | Notes |
|---|---|---|
| Stars | `stars`, first, depth off, additive | Yale Bright Star Catalogue at J2000, ~9,100 stars, drawn at r 50 in the inertial frame (rotation only). RA/Dec use the planet's convention, so the sky is the true sky for the simulated date. Size and opacity from magnitude, colour from the spectral class, slight twinkle. Shown in the real style and with the dark dot globe. |
| Photo Earth | `earth`, replaces body, terrain, coastlines, wireframe and dust | Blue Marble day map lit by the real Sun (soft terminator, a trace of earthshine), sun glint on water (ocean mask), a blue haze toward the limb, cloud shadows. |
| City lights | inside `earth` | Black Marble 2016 on the night side, warm (SDR: the real style skips the EDR composite, see Performance). The same switch drives the dot globe's hashed night lights (`nightLights`). |
| Clouds | `clouds`, sphere r 1.008, depth test, normal blend | Cloud map drifting slowly against the ground (one turn in ~14 min of wall time), Sun-lit, thinned toward the limb. Real style only. |

The real style always draws on the dark theme (space is black); the playground also sets the chrome to dark
while it is on. The air (corona and shells) turns blue in the real style. Without the textures the dot globe
stands in. Texture coordinates: `GlobeMath.earthUV`, the inverse of `GlobeGeometry.spherePoint`; the shader
takes the u derivative modulo 1 so the date line has no mip seam.

## Assets (`Resources/Spacecraft/earth/`, all public domain)

| File | Source |
|---|---|
| `day.jpg` 4096×2048 | NASA Blue Marble Next Generation, topography + bathymetry, December 2004 |
| `aux.png` 2048×1024 | R: NASA Earth Observatory Black Marble 2016 colour map, warm light extracted. G: NASA Blue Marble 2002 cloud map. B: ocean mask from `coastlines.json`, and south of 60° S (the coastlines leave Antarctica out) from the day map |
| `stars.bin` | Yale Bright Star Catalogue, 5th ed., Harvard binary `BSC5` |

`ios/scripts/build-earth-assets.swift <source-folder>` rebuilds them; the header lists the source URLs.
About 4.9 MB in the bundle; on the GPU about 55 MB with mipmaps. Credits are in the About tab.

## The panel (`SpacecraftPanel`)

One panel, hosted one way at a time (`SpacecraftPlaygroundView`, by measured layout, never device):

- **Compact and medium width:** a glass panel at the foot of the screen, inside the playground's own view
  (not a system sheet: a sheet presented from the cover could not be closed, outlived the cover over Home,
  and in the light theme took pale glass under forced-dark text). Folded it is the header alone; open, a
  little over half the height (at least 320 pt). A chevron folds it (`play.spacecraft.sheetFolded`, folded
  by default). The globe stays usable above it.
- **Glass over the real Earth:** the chrome is forced dark there, so both hosts tint their glass black at
  45 %; the dot Earth follows the system theme untinted.
- **Regular width, or short** (iPad, Stage Manager, a phone on its side): a docked glass card on the leading
  side, full height, 380 pt (360 pt short) at most, with a chevron that folds it to its header
  (`play.spacecraft.cardFolded`).

Header, always visible: the craft's photo with flag (48 pt), name (`.headline`), live altitude and speed
(`.subheadline`, its own view so the ~8 Hz readout redraws only that line), the speed as a bordered capsule
(tap resets to ×600, long press lists ×1 live, ×60, ×600, ×3600), and play / pause as a prominent circle.
A tap on the craft opens or lowers the panel. Under it, a segmented control (remembered in
`play.spacecraft.panelTab`); picking a tab while collapsed opens the panel.

| Tab | Content |
|---|---|
| About | `SpacecraftAboutTab`: the photo, then `SpacecraftGuideCard`s (The story, Flying now, Orbit shape, Orbit tilt, Period vs altitude with the sortable table, What this model leaves out, Go deeper, Image credits) |
| Craft | Grouped list: one row per craft (photo, name, year · mean altitude, checkmark when selected, eye to show or hide the orbit; the last visible orbit refuses with a wiggle), then Show all / Only this one |
| Time | Grouped form: Play / Pause, Reset; speed presets (segmented) and slider; Now, back / forward one orbit, the simulated UTC clock; the phase note |
| View | Grouped form: True scale (note in the footer); Follow, Ground track; Earth Real / Dots, Stars, Clouds (real only), City lights; Reset view, zoom − / + |

Keys: `L` opens the View tab; Space, T, F, R, N, `[`, `]` as before. Layers are remembered
(`play.spacecraft.earthStyle`, `.stars`, `.clouds`, `.cityLights`, `.groundTrack`). True scale is not:
every open starts on the real picture.

## Performance (QA pass, 2026-12-19)

The first cut lagged on an iPhone. Fixes:

- **Frame pacing** (`GlobeRenderer.updatePacing`): 60 fps under a finger and while the view settles (was
  120 on ProMotion), 30 fps while only the clock runs (was 60 always), paused when nothing moves in the
  real style (the dot globe keeps its 30 fps idle twinkle). Low Power Mode or a serious thermal state cap
  everything at 30.
- **Resolution:** the drawable is at most 2× (`maxContentScale`); a 3× screen drew 2.25 times the pixels.
- **No EDR composite in the real style:** it resolved and re-read two full-screen half-float textures each
  frame. The dark dot globe keeps its glow.
- **Ground track** is cached on a fixed grid of sim time (period / 240) and only the new samples are solved
  as the clock moves (was 241 Kepler solves and two allocations per frame).
- **Shaders:** the corona discards outside its ring (it shaded a 3×3 plane), anisotropy 4 (was 8), cloud
  shadows reuse the ground uv.
- **SwiftUI:** the live readout is its own small view without a numeric-text animation; drag and pinch
  anchors live in a reference box, not `@State` (each touch event re-ran the globe body); the per-frame
  camera values and `age` are `@ObservationIgnored`.
- **Loading:** textures and stars decode at the caller's priority (utility from the Home preload); the dot
  geometry is built only when Dots is chosen.

Not done yet, if more is needed: draw stars after the body with a depth test, fold clouds into the earth
pass, merge the three atmosphere shells, ship ASTC textures.

## Loading

- `SpacecraftPreload.warm()` (called by Home's Playground card and the playground index when the Spacecraft
  card appears, after 0.8 s) compiles the shaders and pipelines off the main thread and decodes the textures
  and the star catalogue (`GlobeResources`, once per process).
- `PlaygroundLoadingView` (shared with the Black Hole) shows only after 150 ms (no flash on a warm open): a small Earth with a craft
  going round, the name, a status line, a bar over the two steps.
- The real Earth needs only the textures; the dot globe's geometry (~1.5 s in a debug build) is built only
  when the Dots style is chosen.
- Reveal: the globe fades in from black while the view eases in from 0.82 zoom to rest, then the panel
  appears.
  Reduce Motion: a plain fade, no dolly.
