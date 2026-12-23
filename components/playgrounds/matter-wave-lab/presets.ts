/**
 * Benches of real experiments. A preset only sets controls; the panel marks it
 * as current while the controls still match it. The numbers come from:
 *
 * - jonsson: C. Jönsson, Am. J. Phys. 42, 4 (1974), the translation of Z. Phys.
 *   161, 454 (1961): 50 kV, slits 0.5 µm wide and 2.0 µm apart, 350 mm to the
 *   plane of observation. (His summary quotes slits down to 0.3 µm and 1 µm.)
 * - tonomura: A. Tonomura et al., Am. J. Phys. 57, 117 (1989): 50 kV and a
 *   biprism whose two beams cross at 8 × 10⁻⁶ rad. The bench has slits, not a
 *   biprism; d/L = 8 × 10⁻⁶ gives the same crossing angle, hence the paper's
 *   0.7 µm fringes. The narrow slits stand for its flat illumination.
 * - zeilinger: A. Zeilinger et al., Rev. Mod. Phys. 60, 1067 (1988), as analysed
 *   by Sanz, Borondo & Bastiaans, arXiv:quant-ph/0310095: λ = 18.45 Å
 *   (214 m/s), slits of 21.9 and 22.5 µm with centres 126.3 µm apart, 5 m.
 * - carnal: O. Carnal & J. Mlynek, Phys. Rev. Lett. 66, 2689 (1991), as reported
 *   in Physics Today, July 1991, p. 17: λ = 1.03 Å (968 m/s), slits 1 µm wide
 *   and 8 µm apart, fringes of about 8 µm. 64 cm to the detector.
 * - vienna: O. Nairz, M. Arndt & A. Zeilinger, Am. J. Phys. 71, 319 (2003):
 *   200 m/s, a grating of 100 nm period with 55 nm openings, 1.2 m.
 * - thomson: G. P. Thomson, Proc. R. Soc. A 117, 600 (1928): gold, 39 400 V, 32.5 cm.
 */
import type { MatterWaveLabState } from "./schema";

export const PRESET_IDS = ["jonsson", "tonomura", "zeilinger", "carnal", "vienna", "thomson"] as const;
export type PresetId = (typeof PRESET_IDS)[number];

export const PRESETS: Readonly<Record<PresetId, Partial<MatterWaveLabState>>> = {
  jonsson: { particle: "electron", target: "two", drive: 50_000, a: 500, d: 2000, distance: 0.35, which: 0 },
  tonomura: { particle: "electron", target: "two", drive: 50_000, a: 100, d: 2800, distance: 0.35, which: 0 },
  zeilinger: { particle: "neutron", target: "two", drive: 214, a: 22_000, d: 126_000, distance: 5, which: 0 },
  carnal: { particle: "helium", target: "two", drive: 968, a: 1000, d: 8000, distance: 0.64, which: 0 },
  vienna: { particle: "c60", target: "two", drive: 200, a: 55, d: 100, distance: 1.2, which: 0 },
  thomson: { particle: "electron", target: "foil", drive: 39_400, distance: 0.325, metal: "gold" },
};

/** The preset the controls still match, if any. */
export function activePreset(state: MatterWaveLabState): PresetId | null {
  return (
    PRESET_IDS.find((id) =>
      Object.entries(PRESETS[id]).every(([key, value]) => state[key as keyof MatterWaveLabState] === value),
    ) ?? null
  );
}
