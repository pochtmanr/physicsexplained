# 22 — Black Hole playground: native form (December 2026)

The native version of `/play/black-hole` (`components/playgrounds/black-hole/`). Same physics, presets and text;
the picture goes further than the web's.

Code: `ios/PhysicsPackages/Sources/PXScenes/BlackHole/`, maths in `PXMath/Relativity/BlackHole*.swift`.
Way in: Home → Playgrounds → Black Hole, or `physicsexplained://play/black-hole`.

## Decisions (owner, 2026-12-24)

- **Two looks.** It opens on *Realistic*, a glowing gas disk after the card picture (`ascii-magic-48.jpg`). *Dots*,
  the website's disk, is a switch away in the panel's View tab. Light paths, brightness shift and orbits are the same
  computation in both; only the gas texture is an illustration, and the About tab says so.
- **Realistic is always dark.** Dots follow the theme, with the web's ink-on-paper light version.
- **No URL sharing and no Ask link**, as for the other native playgrounds.

## The picture (`BlackHoleShaders`, `BlackHoleDrawer`)

| # | Pass | Runs | Notes |
|---|---|---|---|
| 1 | Trace (compute) | only when the camera, the panel shift, lensing or the size changes | Follows each pixel's light back with the web's integrator. Keeps up to three crossings of the disk plane, the direction the light left in, whether it was captured, and the photon ring's glow |
| 2 | Shade | every frame | Gas or dots, stars, grid and guides, from what pass 1 kept |
| 3 | Bloom | every frame, dark looks only | Five halvings and back |
| 4 | Upscale | every frame | MetalFX spatial scaler, or bilinear where it is missing |
| 5 | Composite | every frame | Tone curve, EDR headroom (at most ×3), then particles, trails and the thrown path at full resolution |

- At most 1.6 million pixels are traced. `BlackHoleGovernor` picks the scale from the GPU time of earlier frames,
  with separate levels for a moving and a still camera; a still picture is traced once more at its sharpest.
- 120 frames a second while the view moves (60 where the GPU cannot keep up), 60 while the disk turns, 30 in Low Power
  Mode or when hot, none when nothing changes, the panel covers the scene or the app is in the background.
- Shaders compile from source at run time: there are no `.metal` files, because the Mac that builds the app has no
  Metal Toolchain. `BlackHolePreload.warm()` compiles them while the index card is on screen.
- `BlackHoleLoading` reports the real steps (shaders, the 10 pipelines, the first picture) to `PlaygroundLoadingView`,
  which stays until the first picture is drawn. A playground opened during the preload joins it at the right point.

## Differences from the web

- The gas look, EDR glow, MetalFX, a fling after a turn, and the scene sliding out from under the panel.
- Particles are painted over the gas instead of added to it: added light vanished on the white-hot disk.
- The sky grid starts off: its lines cut across the gas look. The web starts with it on.
- *Move to look* (off by default, not with Reduce Motion): a small turn that follows the device's rotation rate, with a
  reference that recentres over about 6 s. Needs no permission.
- Haptics: a pulse that quickens as the followed particle falls in, and a thud when it crosses the horizon.
- One panel, hosted as Spacecraft's (doc 19): About, Particle and View tabs.

## Checks

`swift test --package-path PhysicsPackages --filter BlackHole`: goldens against the TypeScript
(`Fixtures/gen-black-hole-goldens.ts`), shader compile, the drawn shadow's size against `shadowAngle(D)`, Doppler
brightness, no retrace for a still camera, gas that moves without pulsing, the panel's text and formats. Frame rate, heat, EDR and haptics can only be
judged on a device.
