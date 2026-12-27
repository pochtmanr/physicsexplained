/**
 * Known cases. A preset only sets controls; the panel marks it as current while
 * the controls still match it. Sources, all opened:
 *
 * - free: OpenStax, University Physics Vol. 2, §3.6: free expansion of a gas
 *   held by a membrane in one half of an insulated container: no work, no heat.
 * - mixing: Wikipedia, "Entropy of mixing": removal of the partition between
 *   two gases at one temperature and pressure. The 11.5 J/K for 1 + 1 mol is
 *   2R ln 2 (charter §3).
 * - helium: OpenStax, same volume, §2.2: at one temperature all molecules have
 *   the same average kinetic energy, whatever their mass. Its pair is helium
 *   and xenon; ours is helium and argon.
 * - pump: the pump of FIG.08 (lib/physics/thermodynamics/pump-stroke.ts), air
 *   squeezed 3.2 times. Here with discs, so γ is 2.
 * - loschmidt: Stanford Encyclopedia of Philosophy, "Boltzmann's Work in
 *   Statistical Physics", which quotes Loschmidt (1876), p. 139.
 * - demon: J. C. Maxwell, Theory of Heat (1871), as quoted in Wikipedia,
 *   "Maxwell's demon". Maxwell calls the two parts A and B.
 * - carnot: the branch's own engine, 600 K and 300 K with 1000 J from the hot
 *   body in a round; the rule 1 − T_c/T_h as in OpenStax §4.5.
 * - otto: OpenStax §3.6, example 3.7: air and petrol vapour from 20 °C, 1 bar
 *   and 240 cm³ to 40 cm³, which brings it to 600 K. The hot end is ours.
 * - stirling: OpenStax §4.6, example 4.6: 0.0010 mol of a monatomic gas,
 *   133 °C and 33 °C, volume doubled.
 * - fridge: the branch's own refrigerator, 255 K and 298 K; the rule
 *   T_c/(T_h − T_c) as in OpenStax §4.5.
 */
import type { GasLabState, ModeId } from "./schema";
import { SETUP_KEYS } from "./schema";

export const PRESET_IDS = {
  molecules: ["free", "mixing", "helium", "pump", "loschmidt", "demon"],
  cycle: ["carnot", "otto", "stirling", "fridge"],
} as const satisfies Record<ModeId, readonly string[]>;
export type PresetId = (typeof PRESET_IDS)[ModeId][number];

const BOX = { mode: "molecules", gas: "argon", count: 80, temperature: 300, start: "all", partition: "out", reversal: "never", walls: "insulated", volume: 1, pistonSpeed: 50 } as const;

export const PRESETS: Readonly<Record<PresetId, Partial<GasLabState>>> = {
  free: { ...BOX, start: "half", graph: "share" },
  mixing: { ...BOX, gas: "mixed", start: "apart", graph: "share" },
  helium: { ...BOX, gas: "mixed", graph: "temperature" },
  pump: { ...BOX, volume: 0.3125, pistonSpeed: 50, graph: "temperature" },
  loschmidt: { ...BOX, start: "half", reversal: "exact", graph: "share" },
  demon: { ...BOX, partition: "sort", graph: "temperature" },
  carnot: { mode: "cycle", cycle: "carnot", direction: "engine", working: "monatomic", tHot: 600, tCold: 300, ratio: 2, amount: 0.289 },
  otto: { mode: "cycle", cycle: "otto", direction: "engine", working: "diatomic", tHot: 2000, tCold: 293, ratio: 6, amount: 0.00985 },
  stirling: { mode: "cycle", cycle: "stirling", direction: "engine", working: "monatomic", tHot: 406, tCold: 306, ratio: 2, amount: 0.001 },
  fridge: { mode: "cycle", cycle: "carnot", direction: "fridge", working: "monatomic", tHot: 298, tCold: 255, ratio: 2, amount: 1 },
};

/** The preset the controls still match, if any. Which graph is shown does not matter. */
export function activePreset(state: GasLabState): PresetId | null {
  return (
    PRESET_IDS[state.mode].find((id) =>
      (SETUP_KEYS[state.mode] as readonly (keyof GasLabState)[]).every((key) => state[key] === PRESETS[id][key]),
    ) ?? null
  );
}
