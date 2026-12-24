/**
 * Textbook and real cases. A preset only sets controls; the panel marks it as
 * current while the controls still match it. Sources, all opened:
 *
 * - one, equal, dipole: OpenStax, University Physics Vol. 2, §5.6 (field lines, figures
 *   5.29 and 5.31) and §7.5 (equipotentials, figure 7.31).
 * - quadrupole: Oregon State University, Paradigms in Physics, "Drawing
 *   Equipotential Surfaces": two positive and two negative charges in a square.
 * - plates: OpenStax, University Physics Vol. 2, §7.5: between plates the
 *   equipotentials are evenly spaced and parallel. The rows of charges are our stand-in.
 * - plane: R. Fitzpatrick, Classical Electromagnetism, "The method of images".
 * - alpha: Institute of Physics, TAP episode 522: alpha particles of about 7.7 MeV,
 *   closest approach to gold about 3 × 10⁻¹⁴ m. Here they start 100 fm away, where
 *   2.28 MeV is already potential energy, so 5.42 MeV (2.71 MV) is left to launch with.
 * - deflection: J. J. Thomson, "Cathode Rays", Phil. Mag. 44 (1897) 293: plates 5 cm
 *   long and 1.5 cm apart, electric intensity 1.5 × 10¹⁰ in his units (15 kV/m),
 *   2.8 × 10⁹ cm/s. The rows of charges are wider apart than his plates.
 *
 * Sizes of the charges and their distances are chosen here unless a source is named.
 */
import type { ElectricFieldLabState, ModeId } from "./schema";

export const PRESET_IDS = {
  charges: ["dipole", "one", "equal", "quadrupole", "plates", "plane"],
  path: ["deflection", "alpha"],
} as const satisfies Record<ModeId, readonly string[]>;
export type PresetId = (typeof PRESET_IDS)[ModeId][number];

type Setting = Partial<ElectricFieldLabState>;

const bench: Setting = { mode: "charges", scale: "bench", plane: false };

const row = (y: number, q: number, xs: readonly number[]) => xs.map((x) => ({ x, y, q }));

export const PRESETS: Readonly<Record<PresetId, Setting>> = {
  dipole: { ...bench, charges: [{ x: -3, y: 0, q: 3 }, { x: 3, y: 0, q: -3 }], a: { x: 0, y: 4 }, b: { x: 6, y: 3 } },
  one: { ...bench, charges: [{ x: 0, y: 0, q: 3 }], a: { x: 3, y: 0 }, b: { x: 6, y: 0 } },
  equal: { ...bench, charges: [{ x: -3, y: 0, q: 3 }, { x: 3, y: 0, q: 3 }], a: { x: 0, y: 0 }, b: { x: 0, y: 5 } },
  quadrupole: {
    ...bench,
    charges: [{ x: -3, y: 3, q: 3 }, { x: 3, y: 3, q: -3 }, { x: 3, y: -3, q: 3 }, { x: -3, y: -3, q: -3 }],
    a: { x: 0, y: 0 },
    b: { x: 6, y: 0 },
  },
  plates: {
    ...bench,
    charges: [...row(2, 2, [-4.5, -1.5, 1.5, 4.5]), ...row(-2, -2, [-4.5, -1.5, 1.5, 4.5])],
    a: { x: 0, y: 1 },
    b: { x: 0, y: -1 },
  },
  plane: { ...bench, plane: true, charges: [{ x: 0, y: -1, q: 3 }], a: { x: 0, y: -4.9 }, b: { x: 4, y: -1 } },
  deflection: {
    ...bench,
    mode: "path",
    charges: [...row(3.5, 0.5, [-2.5, 0, 2.5]), ...row(-3.5, -0.5, [-2.5, 0, 2.5])],
    particle: "electron",
    start: { x: -9, y: 0 },
    launch: 2229,
    heading: 0,
  },
  alpha: {
    ...bench,
    mode: "path",
    scale: "nucleus",
    charges: [{ x: 0, y: 0, q: 79 }],
    particle: "alpha",
    start: { x: -10, y: 0 },
    launch: 2.71e6,
    heading: 0,
  },
};

/** The preset the controls still match, if any. */
export function activePreset(state: ElectricFieldLabState): PresetId | null {
  return (
    PRESET_IDS[state.mode].find((id) =>
      Object.entries(PRESETS[id]).every(
        ([key, value]) => JSON.stringify(state[key as keyof ElectricFieldLabState]) === JSON.stringify(value),
      ),
    ) ?? null
  );
}
