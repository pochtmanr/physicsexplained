/**
 * Real cases. A preset only sets controls; the panel marks it as current while
 * the controls still match it. Speeds that also appear in the figures of the
 * topic pages are taken from GAMMA_CASES, so a case has one value everywhere.
 * Sources, all opened:
 *
 * - train: A. Einstein, Relativity: The Special and General Theory (1917),
 *   section IX, tr. R. W. Lawson (Project Gutenberg 30155). He gives no numbers:
 *   the speed and the distance are ours.
 * - orbit: NASA NSSDC, Earth Fact Sheet: mean orbital velocity 29.78 km/s.
 * - muons: D. H. Frisch & J. H. Smith, Am. J. Phys. 31 (1963) 342: selected
 *   between 0.9950c and 0.9954c, so 0.9952c here; in one hour 568 at 1907 m
 *   higher, 412 near sea level, 27 expected without dilation (as quoted in
 *   arXiv:physics/0005077); factor 8.8 ± 0.8, calculated 8.4 ± 2 (abstract).
 * - airliner: Mach 0.85, 903 km/h for the Boeing 787 (Qantas fleet page). 903 km/h is Mach 0.85
 *   at 216.65 K, the standard temperature above 11 km.
 *   Hafele & Keating, Science 177 (1972) 166 and 168: 41.2 h in flight eastward,
 *   predicted −40 ± 23 ns, measured −59 ± 10 ns; westward +275 ± 21 and +273 ± 7 ns.
 * - station: NASA NTRS 20160012062: 7.66 km/s.
 * - protons: CERN, The Large Hadron Collider: 6.8 TeV per proton. The speed
 *   follows from the energy and the proton mass.
 */
import { GAMMA_CASES, betaFrom, betaGap, type GammaCaseId } from "@/lib/physics/relativity/lorentz-factor";
import type { ModeId, RelativityLabState } from "./schema";

/** β of a shared case. Close to 1 it is taken from the gap, which keeps its digits. */
export function caseBeta(id: GammaCaseId): number {
  const { p } = GAMMA_CASES.find((c) => c.id === id)!;
  return p > 100 ? 1 - betaGap(p) : betaFrom(p);
}

/** Mean speed of the muons Frisch and Smith selected. */
export const MUON_BETA = 0.9952;

export const PRESET_IDS = {
  frames: ["train", "orbit"],
  clock: ["muons", "protons", "station", "airliner"],
} as const satisfies Record<ModeId, readonly string[]>;
export type PresetId = (typeof PRESET_IDS)[ModeId][number];

export const PRESETS: Readonly<Record<PresetId, Partial<RelativityLabState>>> = {
  train: { mode: "frames", beta: 0.6, separation: 480, delay: 0, theory: "einstein" },
  orbit: { mode: "frames", beta: caseBeta("earth"), separation: 480, delay: 0, theory: "einstein" },
  muons: { mode: "clock", clockBeta: MUON_BETA },
  protons: { mode: "clock", clockBeta: caseBeta("proton") },
  station: { mode: "clock", clockBeta: caseBeta("iss") },
  airliner: { mode: "clock", clockBeta: caseBeta("airliner") },
};

/** The preset the controls still match, if any. The story of the orbit asks for Galileo's rules, so it stays under both. */
export function activePreset(state: RelativityLabState): PresetId | null {
  return (
    PRESET_IDS[state.mode].find((id) =>
      Object.entries(PRESETS[id]).every(([key, value]) => (id === "orbit" && key === "theory") || state[key as keyof RelativityLabState] === value),
    ) ?? null
  );
}
