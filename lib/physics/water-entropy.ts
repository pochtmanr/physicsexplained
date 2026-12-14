import { bounced } from "./gas-spreading";
import { createRng } from "./thermodynamics/random";

/**
 * An ice cube heated at a steady rate until it is all steam, at normal
 * pressure. Its entropy grows by dQ/T: m c ln(T₂/T₁) while it warms, and L m/T
 * at the steady temperatures where it melts and boils.
 */
export const ICE_CUBE = {
  mass: 0.03,
  /** Heater power, W. */
  power: 100,
  startCelsius: -50,
  endCelsius: 150,
} as const;

/** Specific heats, J/(kg·K): ice, water, and steam at constant pressure. */
const HEAT_CAPACITY = { ice: 2090, water: 4186, steam: 2020 } as const;
/** Latent heats, J/kg. */
const MELT = 335e3;
const BOIL = 2256e3;
const ZERO = 273.15;
const K_START = ICE_CUBE.startCelsius + ZERO;
const K_MELT = ZERO;
const K_BOIL = 100 + ZERO;
const K_END = ICE_CUBE.endCelsius + ZERO;

type Stage =
  | { kind: "warm"; from: number; to: number; c: number; heat: number; entropy: number }
  | { kind: "melt" | "boil"; at: number; heat: number; entropy: number };

const warm = (from: number, to: number, c: number): Stage => ({
  kind: "warm",
  from,
  to,
  c,
  heat: ICE_CUBE.mass * c * (to - from),
  entropy: ICE_CUBE.mass * c * Math.log(to / from),
});
const change = (kind: "melt" | "boil", at: number, latent: number): Stage => ({
  kind,
  at,
  heat: ICE_CUBE.mass * latent,
  entropy: (ICE_CUBE.mass * latent) / at,
});

const STAGES: readonly Stage[] = [
  warm(K_START, K_MELT, HEAT_CAPACITY.ice),
  change("melt", K_MELT, MELT),
  warm(K_MELT, K_BOIL, HEAT_CAPACITY.water),
  change("boil", K_BOIL, BOIL),
  warm(K_BOIL, K_END, HEAT_CAPACITY.steam),
];

const before = (index: number, key: "heat" | "entropy") =>
  STAGES.slice(0, index).reduce((sum, s) => sum + s[key], 0);

/** Heat and entropy at the start and end of each change of state. */
export const CHANGES = {
  melt: {
    heat: [before(1, "heat"), before(2, "heat")],
    entropy: [before(1, "entropy"), before(2, "entropy")],
  },
  boil: {
    heat: [before(3, "heat"), before(4, "heat")],
    entropy: [before(3, "entropy"), before(4, "entropy")],
  },
} as const;

/** Heat for the whole run, J. */
export const HEAT_TOTAL = before(STAGES.length, "heat");

export interface WaterState {
  kelvin: number;
  /** Entropy gained since the start, J/K. */
  entropy: number;
  /** Shares by mass, 0 to 1. */
  melted: number;
  boiled: number;
}

/** The sample after taking in `heat` joules. */
export function waterAfter(heat: number): WaterState {
  const share = (from: number, to: number) => Math.min(1, Math.max(0, (heat - from) / (to - from)));
  const shares = {
    melted: share(CHANGES.melt.heat[0], CHANGES.melt.heat[1]),
    boiled: share(CHANGES.boil.heat[0], CHANGES.boil.heat[1]),
  };
  let left = Math.max(0, heat);
  let entropy = 0;
  for (const s of STAGES) {
    if (left > s.heat) {
      left -= s.heat;
      entropy += s.entropy;
      continue;
    }
    if (s.kind !== "warm") return { kelvin: s.at, entropy: entropy + left / s.at, ...shares };
    const kelvin = s.from + left / (ICE_CUBE.mass * s.c);
    return {
      kelvin,
      entropy: entropy + ICE_CUBE.mass * s.c * Math.log(kelvin / s.from),
      ...shares,
    };
  }
  return { kelvin: K_END, entropy, ...shares };
}

/** Entropy gained on reaching a temperature, before any melting or boiling there. */
export function entropyAtCelsius(celsius: number): number {
  const kelvin = celsius + ZERO;
  let entropy = 0;
  for (const s of STAGES) {
    if (s.kind !== "warm") {
      if (kelvin <= s.at) return entropy;
    } else if (kelvin <= s.to) {
      return entropy + ICE_CUBE.mass * s.c * Math.log(Math.max(1, kelvin / s.from));
    }
    entropy += s.entropy;
  }
  return entropy;
}

// ---- The molecules in the picture ----

/** Molecules per row and number of rows of the ice crystal. */
const COLUMNS = 7;
const ROWS = 5;
export const MOLECULES = COLUMNS * ROWS;
/** Height of the liquid, as a share of the vessel. */
export const LIQUID = 0.3;

const rng = createRng(5);
const WANDER = Array.from({ length: MOLECULES }, () => {
  const angle = rng() * 2 * Math.PI;
  return { x: rng(), y: rng(), cos: Math.cos(angle), sin: Math.sin(angle), phase: rng() * 6.283 };
});

const smooth = (x: number) => {
  const s = Math.min(1, Math.max(0, x));
  return s * s * (3 - 2 * s);
};

/**
 * Place of molecule `i`, from 0 to 1 across the vessel and up from its floor,
 * `clock` real seconds into the film. Ice trembles on its grid, water wanders
 * at the bottom, steam flies through the whole vessel.
 */
export function moleculeAt(i: number, state: WaterState, clock: number) {
  const column = i % COLUMNS;
  // Melting starts at the top row
  const row = ROWS - 1 - Math.floor(i / COLUMNS);
  const w = WANDER[i]!;
  const tremble = 0.006 * Math.sqrt(state.kelvin / K_MELT);
  const ice = {
    x: 0.2 + (0.6 * column) / (COLUMNS - 1) + tremble * Math.sin(9 * clock + w.phase),
    y: 0.04 + 0.085 * row + tremble * Math.cos(11 * clock + w.phase),
  };
  const water = {
    x: bounced(w.x, 0.12 * w.cos, clock),
    y: 0.02 + (LIQUID - 0.04) * bounced(w.y, 0.35 * w.sin, clock),
  };
  const steam = { x: bounced(w.x, 0.6 * w.cos, clock), y: bounced(w.y, 0.6 * w.sin, clock) };
  // Each molecule takes its turn, with a short glide from one place to the next
  const turn = (share: number) => smooth(share * (MOLECULES + 2) - i);
  const loose = turn(state.melted);
  const free = turn(state.boiled);
  const mix = (a: number, b: number, s: number) => a + (b - a) * s;
  return {
    x: mix(mix(ice.x, water.x, loose), steam.x, free),
    y: mix(mix(ice.y, water.y, loose), steam.y, free),
    state: free > 0.5 ? ("steam" as const) : loose > 0.5 ? ("water" as const) : ("ice" as const),
  };
}
