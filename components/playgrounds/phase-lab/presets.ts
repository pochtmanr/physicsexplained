/**
 * Known cases. A preset only sets controls; the panel marks it as current while
 * the controls still match it. Sources, all opened:
 *
 * - sea, everest: the measured line of water (Wagner and Pruss 1993, IAPWS) at
 *   the pressure of the standard atmosphere. Everest's summit, 8848 m, about a
 *   third of the pressure at sea level: Wikipedia, "Mount Everest".
 * - cooker: Wikipedia, "Pressure cooker": 1 bar (15 psi) above the air outside.
 * - freeze: Wikipedia, "Freeze drying": primary drying at a few millibars.
 * - dryice: Wikipedia, "Dry ice": no liquid at atmospheric pressure.
 * - boiler: Wikipedia, "Supercritical steam generator": above 22 MPa there is
 *   no boiling. The 25 MPa are ours.
 * - quench: Spirin, Krapivsky and Redner, "Freezing in Ising ferromagnets",
 *   arXiv:cond-mat/0105037: at zero temperature about a third of the runs end
 *   in stripes.
 * - critical: T_c = 2/ln(1 + √2) as in Wikipedia, "Square lattice Ising model",
 *   after Onsager (1944).
 * - warm: the same model above T_c; its energy is Onsager's.
 * - reversal: Richards et al., "Effects of boundary conditions on magnetization
 *   switching in kinetic Ising models of nanoscale ferromagnets",
 *   arXiv:cond-mat/9611054: a field against the magnet turns it by droplets.
 * - tiny: the lattice of 256 spins, our own runs (presets.test.ts).
 */
import type { ModeId, PhaseLabState } from "./schema";

export const PRESET_IDS = {
  water: ["sea", "everest", "cooker", "freeze", "dryice", "boiler"],
  magnet: ["quench", "critical", "warm", "reversal", "tiny"],
} as const satisfies Record<ModeId, readonly string[]>;
export type PresetId = (typeof PRESET_IDS)[ModeId][number];

export const PRESETS: Readonly<Record<PresetId, Partial<PhaseLabState>>> = {
  sea: { mode: "water", substance: "water", by: "altitude", altitude: 0 },
  everest: { mode: "water", substance: "water", by: "altitude", altitude: 8848 },
  cooker: { mode: "water", substance: "water", by: "pressure", pressure: 201_000 },
  freeze: { mode: "water", substance: "water", by: "pressure", pressure: 200 },
  dryice: { mode: "water", substance: "co2", by: "altitude", altitude: 0 },
  boiler: { mode: "water", substance: "water", by: "pressure", pressure: 25e6 },
  quench: { mode: "magnet", size: "64", start: "random", temperature: 1.5, field: 0 },
  critical: { mode: "magnet", size: "128", start: "random", temperature: 2.269, field: 0 },
  warm: { mode: "magnet", size: "64", start: "up", temperature: 3.5, field: 0 },
  reversal: { mode: "magnet", size: "64", start: "up", temperature: 1.8, field: -0.2 },
  tiny: { mode: "magnet", size: "16", start: "up", temperature: 2.3, field: 0, pace: "fast" },
};

/** The preset the controls still match, if any. The speed of the picture does not matter. */
export function activePreset(state: PhaseLabState): PresetId | null {
  return (
    PRESET_IDS[state.mode].find((id) =>
      (Object.keys(PRESETS[id]) as (keyof PhaseLabState)[]).every((key) => key === "pace" || state[key] === PRESETS[id][key]),
    ) ?? null
  );
}
