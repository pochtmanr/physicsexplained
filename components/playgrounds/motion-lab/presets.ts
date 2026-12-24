/**
 * Real cases. A preset only sets controls; the panel marks it as current while
 * the controls still match it. Sources, all opened:
 *
 * - apollo: NSSDC, "The Apollo 15 Hammer-Feather Drop" (hammer 1.32 kg, about
 *   1.6 m; its note on the feather: typically 0.3 to 3 g). The size is that of nothing in particular: without air it plays no part.
 * - baseball: A. Nathan, "Going Deep on Goin' Deep", The Hardball Times (2016):
 *   103 mph (46 m/s) and 27°, 336 ft without spin and 400 ft with 2000 rpm of
 *   backspin. Ball: Official Baseball Rules 3.01 (5 to 5¼ oz, 9 to 9¼ in round).
 *   C_d is the module's typical value; NASA Glenn gives about 0.3 at 100 mph.
 * - skydiver: OpenStax, University Physics Vol. 1, §6.4, example 6.17: 85 kg,
 *   0.70 m² (a disc 0.944 m across), C_d = 1.0, 44 m/s.
 * - shot: A. Lenz & F. Rappl, arXiv:1007.3689, Table I (Woods, Munich 1972):
 *   13.9 m/s, 2.2 m, 40°, measured 21.17 m, which is George Woods' silver-medal
 *   distance (the paper gives surnames only); C_d about 1/2 from the same paper.
 * - centrifuge: M. Cohen et al., "Effects of Prolonged Centrifugation on
 *   Orthostasis", NTRS 20010106394: 9.38 rpm gives 1.25 G in all at 7.62 m. The
 *   arm is about 56 ft long (NTRS 19950007676), so the disc has half of that.
 * - carousel: CPSC, Public Playground Safety Handbook, §5.3.4: rim no faster
 *   than 13 ft/s (3.96 m/s). Size and rider as in the carousel figure of FIG.06.
 *
 * The throws on the two turntables are chosen here, not taken from a source.
 */
import type { ModeId, MotionLabState } from "./schema";

export const PRESET_IDS = {
  launch: ["baseball", "shot", "skydiver", "apollo"],
  turntable: ["carousel", "centrifuge"],
} as const satisfies Record<ModeId, readonly string[]>;
export type PresetId = (typeof PRESET_IDS)[ModeId][number];

export const PRESETS: Readonly<Record<PresetId, Partial<MotionLabState>>> = {
  baseball: {
    mode: "launch", speed: 46, angle: 27, height: 1, mass: 0.145, diameter: 0.074, dragCoefficient: 0.35,
    gravity: "earth", air: "sea",
  },
  shot: {
    mode: "launch", speed: 13.9, angle: 40, height: 2.2, mass: 7.26, diameter: 0.12, dragCoefficient: 0.5,
    gravity: "earth", air: "sea",
  },
  skydiver: {
    mode: "launch", speed: 0, angle: 0, height: 1000, mass: 85, diameter: 0.944, dragCoefficient: 1,
    gravity: "earth", air: "sea",
  },
  apollo: {
    mode: "launch", speed: 0, angle: 0, height: 1.6, mass: 1.32, diameter: 0.1, dragCoefficient: 1,
    gravity: "moon", air: "none",
  },
  carousel: { mode: "turntable", disc: 1.5, start: 0.9, push: 3, heading: 180, spin: 2.64, sense: "ccw" },
  centrifuge: { mode: "turntable", disc: 8.5, start: 7.62, push: 5, heading: 180, spin: 0.982, sense: "ccw" },
};

/** The preset the controls still match, if any. */
export function activePreset(state: MotionLabState): PresetId | null {
  return (
    PRESET_IDS[state.mode].find((id) =>
      Object.entries(PRESETS[id]).every(([key, value]) => state[key as keyof MotionLabState] === value),
    ) ?? null
  );
}
