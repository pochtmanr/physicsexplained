/**
 * Maths of the dictionary figures of wave 8b, term set 2: laser cooling
 * (a cloud in optical molasses, a beam brought to rest), the heat death
 * (a row of bodies evening out, the sky of an accelerating universe) and
 * dissipative structures (the Brusselator, in a dish and in a stirred flask).
 */
import { ATOMIC_MASS_UNIT, BOLTZMANN_CONSTANT, H_BAR, PLANCK_CONSTANT, YEAR_S } from "@/lib/physics/constants";
import { COSMIC_BACKGROUND, LINEWIDTH_SPEED, RECOIL_SPEED, RUBIDIUM, dopplerLimit } from "./cold-frontier";
import { gaussian, type Rng } from "./random";

// ── Laser cooling: atoms, their lines and their limits ───────────────────

export type CoolingAtom = "Rb" | "Na" | "Cs";

export interface CoolingLine {
  /** Mass of the atom, kg. */
  mass: number;
  /** Wavelength of the cooling light, m. */
  wavelength: number;
  /** Natural width of the line, Hz. */
  linewidth: number;
}

/** Cooling lines (D2). D. A. Steck, alkali data: rubidium-87, sodium-23, caesium-133. */
export const COOLING_LINES: Record<CoolingAtom, CoolingLine> = {
  Rb: RUBIDIUM,
  Na: { mass: 22.98976928 * ATOMIC_MASS_UNIT, wavelength: 589.158e-9, linewidth: 9.795e6 },
  Cs: { mass: 132.905452 * ATOMIC_MASS_UNIT, wavelength: 852.347e-9, linewidth: 5.234e6 },
};

/** Speed an atom gains from one photon, m/s. */
export const recoilSpeed = (line: CoolingLine) => PLANCK_CONSTANT / (line.mass * line.wavelength);

/** Recoil temperature, K: the spread of speeds of one photon's kick. */
export const recoilTemperature = (line: CoolingLine) => (line.mass * recoilSpeed(line) ** 2) / BOLTZMANN_CONSTANT;

// ── Laser cooling: a cloud of rubidium in crossed beams ──────────────────

/** Intensity of each beam over the saturation intensity. */
export const MOLASSES_INTENSITY = 0.02;

export interface MolassesAtom {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

/** Photons a beam makes an atom scatter per second; `shifted` is the detuning it sees, in linewidths. */
const scattering = (shifted: number, s: number) => (Math.PI * RUBIDIUM.linewidth * s) / (1 + s + 4 * shifted * shifted);

/** Atoms of a gas at `kelvin`, within a disc of `radius` metres. */
export function molassesCloud(rng: Rng, count: number, kelvin: number, radius: number): MolassesAtom[] {
  const spread = Math.sqrt((BOLTZMANN_CONSTANT * kelvin) / RUBIDIUM.mass);
  return Array.from({ length: count }, () => {
    const r = radius * Math.sqrt(rng());
    const angle = 2 * Math.PI * rng();
    return { x: r * Math.cos(angle), y: r * Math.sin(angle), vx: spread * gaussian(rng), vy: spread * gaussian(rng) };
  });
}

/** Speed along one axis after `dt` seconds between two opposite beams: their push, and the random kicks. */
function throughBeams(v: number, detuning: number, dt: number, rng: Rng): { v: number; photons: number } {
  const shift = v / LINEWIDTH_SPEED;
  const against = scattering(detuning + shift, MOLASSES_INTENSITY);
  const along = scattering(detuning - shift, MOLASSES_INTENSITY);
  const photons = (against + along) * dt;
  // Each photon kicks twice: its absorption comes at random moments, its emission in a random direction.
  const kick = RECOIL_SPEED * Math.sqrt(2 * photons) * gaussian(rng);
  return { v: v + (along - against) * RECOIL_SPEED * dt + kick, photons };
}

/** Moves the cloud on by `dt` seconds. Returns the photons scattered per atom. */
export function stepMolasses(atoms: MolassesAtom[], detuning: number, beams: boolean, dt: number, rng: Rng): number {
  let photons = 0;
  for (const a of atoms) {
    if (beams) {
      const [x, y] = [throughBeams(a.vx, detuning, dt, rng), throughBeams(a.vy, detuning, dt, rng)];
      a.vx = x.v;
      a.vy = y.v;
      photons += x.photons + y.photons;
    }
    a.x += a.vx * dt;
    a.y += a.vy * dt;
  }
  return photons / atoms.length;
}

/** Temperature of the cloud from the spread of its speeds in the plane, K. */
export function cloudTemperature(atoms: readonly MolassesAtom[]): number {
  const sum = atoms.reduce((s, a) => s + a.vx * a.vx + a.vy * a.vy, 0);
  return (RUBIDIUM.mass * sum) / (2 * atoms.length * BOLTZMANN_CONSTANT);
}

// ── Laser cooling: an atomic beam brought to rest ────────────────────────

/** Deceleration by one opposing beam, m/s². `missed` is how far the light is from the atom's line, as a speed. */
export function lightDeceleration(line: CoolingLine, s: number, missed: number): number {
  const off = missed / (line.linewidth * line.wavelength);
  return (recoilSpeed(line) * Math.PI * line.linewidth * s) / (1 + s + 4 * off * off);
}

export interface Stop {
  metres: number;
  seconds: number;
  photons: number;
  deceleration: number;
}

/** What it takes to stop an atom when the light is kept on its line all the way. */
export function stopInLight(line: CoolingLine, s: number, speed: number): Stop {
  const deceleration = lightDeceleration(line, s, 0);
  return {
    metres: speed ** 2 / (2 * deceleration),
    seconds: speed / deceleration,
    photons: speed / recoilSpeed(line),
    deceleration,
  };
}

export interface FlightPoint {
  t: number;
  x: number;
  v: number;
}

/** Flight of an atom against light of one fixed colour, set for its first speed, until it has gone `length` metres. */
export function flightInFixedLight(line: CoolingLine, s: number, speed: number, length: number, steps = 1200): FlightPoint[] {
  const dt = (1.3 * length) / speed / steps;
  const out: FlightPoint[] = [{ t: 0, x: 0, v: speed }];
  let [x, v] = [0, speed];
  for (let i = 1; i <= steps && x < length; i++) {
    const middle = v - (lightDeceleration(line, s, speed - v) * dt) / 2;
    const next = v - lightDeceleration(line, s, speed - middle) * dt;
    x += ((v + next) / 2) * dt;
    v = next;
    out.push({ t: i * dt, x, v });
  }
  return out;
}

/** Flight when the light follows the atom's line: a steady deceleration to rest. */
export function flightInFollowingLight(line: CoolingLine, s: number, speed: number, t: number): FlightPoint {
  const { deceleration, seconds, metres } = stopInLight(line, s, speed);
  if (t >= seconds) return { t, x: metres, v: 0 };
  return { t, x: speed * t - (deceleration * t * t) / 2, v: speed - deceleration * t };
}

/** Doppler limit of a line, K. */
export const dopplerLimitOf = (line: CoolingLine) => dopplerLimit(line.linewidth);

// ── Heat death: bodies in an isolated box that even out ──────────────────

export const BODIES = 6;
/** Heat capacity of each body, J/K. */
export const BODY_CAPACITY = 1000;
/** Heat that passes between neighbours per second and per kelvin, W/K. */
export const CONTACT = 1;
/** Temperature of the cold bodies, K. */
export const COLD_START = 300;

export type StartPattern = "one" | "half" | "alternate";

export function startTemperatures(pattern: StartPattern, hot: number): number[] {
  return Array.from({ length: BODIES }, (_, i) => {
    const isHot = pattern === "one" ? i === 0 : pattern === "half" ? i < BODIES / 2 : i % 2 === 0;
    return isHot ? hot : COLD_START;
  });
}

const mean = (list: readonly number[]) => list.reduce((s, v) => s + v, 0) / list.length;

/** Heat flows between neighbours of a closed ring for `seconds`. */
export function evenOut(start: readonly number[], seconds: number, step = 20): number[] {
  let now = [...start];
  const n = now.length;
  const steps = Math.ceil(seconds / step);
  const f = steps === 0 ? 0 : (CONTACT * (seconds / steps)) / BODY_CAPACITY;
  for (let s = 0; s < steps; s++) {
    now = now.map((T, i) => T + f * (now[(i + 1) % n] + now[(i + n - 1) % n] - 2 * T));
  }
  return now;
}

/** Most work that engines could still draw from the bodies: all entropy kept, one temperature at the end, J. */
export function workLeft(temps: readonly number[]): number {
  const common = Math.exp(mean(temps.map(Math.log)));
  return BODY_CAPACITY * temps.length * (mean(temps) - common);
}

/** Entropy the bodies can still gain by evening out, J/K. */
export function entropyLeft(temps: readonly number[]): number {
  return BODY_CAPACITY * temps.reduce((s, T) => s + Math.log(mean(temps) / T), 0);
}

// ── Heat death: the sky of a universe that keeps expanding ───────────────

/** Planck Collaboration 2018 (VI): Hubble constant in km/s per Mpc, share of matter. */
export const HUBBLE_NOW = 67.4;
export const MATTER_SHARE = 0.315;
const MEGAPARSEC = 3.0856775814913673e22;
const RATE_NOW = (HUBBLE_NOW * 1000) / MEGAPARSEC;
/** Expansion rate that a constant dark energy leaves in the end, 1/s. */
export const RATE_FINAL = RATE_NOW * Math.sqrt(1 - MATTER_SHARE);

/** Temperature of the horizon of an empty universe with constant dark energy (Gibbons and Hawking), K. */
export const HORIZON_TEMPERATURE = (H_BAR * RATE_FINAL) / (2 * Math.PI * BOLTZMANN_CONSTANT);

/** Natural logarithm of how much distances have grown `years` from now, in a flat universe. */
export function logGrowth(years: number, darkEnergy: boolean): number {
  const seconds = years * YEAR_S;
  if (!darkEnergy) return (2 / 3) * Math.log(1 + 1.5 * RATE_NOW * seconds);
  const ratio = MATTER_SHARE / (1 - MATTER_SHARE);
  const today = Math.asinh(1 / Math.sqrt(ratio));
  const z = today + 1.5 * RATE_FINAL * seconds;
  // ln sinh z, written so that it does not overflow.
  const logSinh = z + Math.log1p(-Math.exp(-2 * z)) - Math.LN2;
  return (Math.log(ratio) + 2 * logSinh) / 3;
}

/** Power of ten of the background radiation's temperature in kelvin, `years` from now. */
export const logBackground = (years: number, darkEnergy: boolean) =>
  Math.log10(COSMIC_BACKGROUND) - logGrowth(years, darkEnergy) / Math.LN10;

/** Years until the background is as cold as the horizon, with constant dark energy. */
export function yearsToHorizonTemperature(): number {
  let [low, high] = [0, 1e14];
  const goal = Math.log10(HORIZON_TEMPERATURE);
  for (let i = 0; i < 80; i++) {
    const middle = (low + high) / 2;
    if (logBackground(middle, true) > goal) low = middle;
    else high = middle;
  }
  return high;
}

/** Years in which distances double once dark energy is alone. */
export const DOUBLING_YEARS = Math.LN2 / RATE_FINAL / YEAR_S;

// ── Dissipative structures: the Brusselator ──────────────────────────────
// Prigogine and Lefever (1968). Rates and times are pure numbers.

/** Supply A of the dish, and how fast the two substances spread through it. */
export const DISH = { a: 4.5, spreadX: 1, spreadY: 8, cell: 0.5, dt: 0.005 } as const;

/** Supply B above which an even mixture breaks up into a pattern. */
export const patternThreshold = (a: number, spreadX: number, spreadY: number) => (1 + a * Math.sqrt(spreadX / spreadY)) ** 2;

/** Supply B above which a stirred mixture begins to swing. */
export const clockThreshold = (a: number) => 1 + a * a;

/** Distance from spot to spot at the threshold, in the length unit of the dish. */
export const patternWavelength = (a: number, spreadX: number, spreadY: number) =>
  (2 * Math.PI) / Math.sqrt(a / Math.sqrt(spreadX * spreadY));

export interface Dish {
  columns: number;
  rows: number;
  x: Float32Array;
  y: Float32Array;
  nextX: Float32Array;
  nextY: Float32Array;
}

/** An even mixture with small random differences of about one percent. */
export function evenDish(columns: number, rows: number, b: number, rng: Rng): Dish {
  const size = columns * rows;
  const dish: Dish = {
    columns, rows, x: new Float32Array(size), y: new Float32Array(size), nextX: new Float32Array(size), nextY: new Float32Array(size),
  };
  for (let i = 0; i < size; i++) {
    dish.x[i] = DISH.a * (1 + 0.01 * gaussian(rng));
    dish.y[i] = (b / DISH.a) * (1 + 0.01 * gaussian(rng));
  }
  return dish;
}

/** One time step; opposite edges of the dish are joined. Without supply A and B are zero. */
export function stepDish(dish: Dish, b: number, fed: boolean): void {
  const { columns, rows, x, y, nextX, nextY } = dish;
  const [supplyA, supplyB] = fed ? [DISH.a, b] : [0, 0];
  const { dt } = DISH;
  const px = (DISH.spreadX * dt) / DISH.cell ** 2;
  const py = (DISH.spreadY * dt) / DISH.cell ** 2;
  for (let r = 0; r < rows; r++) {
    const up = ((r + rows - 1) % rows) * columns;
    const down = ((r + 1) % rows) * columns;
    const row = r * columns;
    for (let c = 0; c < columns; c++) {
      const i = row + c;
      const back = row + (c === 0 ? columns - 1 : c - 1);
      const on = row + (c === columns - 1 ? 0 : c + 1);
      const X = x[i];
      const Y = y[i];
      const made = X * X * Y;
      nextX[i] = X + dt * (supplyA - (supplyB + 1) * X + made) + px * (x[back] + x[on] + x[up + c] + x[down + c] - 4 * X);
      nextY[i] = Y + dt * (supplyB * X - made) + py * (y[back] + y[on] + y[up + c] + y[down + c] - 4 * Y);
    }
  }
  dish.x = nextX;
  dish.y = nextY;
  dish.nextX = x;
  dish.nextY = y;
}

/** How uneven the dish is: spread of X over its even value A. */
export function dishContrast(dish: Dish): number {
  let sum = 0;
  let squares = 0;
  for (const v of dish.x) {
    sum += v;
    squares += v * v;
  }
  const average = sum / dish.x.length;
  return Math.sqrt(Math.max(0, squares / dish.x.length - average * average)) / DISH.a;
}

/** Supply A of the stirred flask. */
export const FLASK_A = 1;

export interface FlaskState {
  x: number;
  y: number;
}

const flaskRates = (s: FlaskState, b: number): FlaskState => {
  const made = s.x * s.x * s.y;
  return { x: FLASK_A - (b + 1) * s.x + made, y: b * s.x - made };
};

/** The stirred flask after `dt`, by one Runge–Kutta step. */
export function stepFlask(s: FlaskState, b: number, dt: number): FlaskState {
  const add = (k: FlaskState, f: number): FlaskState => ({ x: s.x + f * k.x, y: s.y + f * k.y });
  const k1 = flaskRates(s, b);
  const k2 = flaskRates(add(k1, dt / 2), b);
  const k3 = flaskRates(add(k2, dt / 2), b);
  const k4 = flaskRates(add(k3, dt), b);
  return {
    x: s.x + (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
    y: s.y + (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
  };
}

export const FLASK_DT = 0.02;

/** Course of the flask from `start` over `duration`, one state every FLASK_DT. */
export function flaskRun(start: FlaskState, b: number, duration: number): FlaskState[] {
  const out = [start];
  for (let i = 1; i <= Math.round(duration / FLASK_DT); i++) out.push(stepFlask(out[i - 1], b, FLASK_DT));
  return out;
}

export interface Swing {
  /** Lowest and highest X once the start is forgotten. */
  low: number;
  high: number;
  /** Time from peak to peak, or null when the swing dies out. */
  period: number | null;
}

/** What the flask settles to. */
export function settledSwing(b: number): Swing {
  if (b <= clockThreshold(FLASK_A)) return { low: FLASK_A, high: FLASK_A, period: null };
  const late = flaskRun({ x: FLASK_A + 1, y: b }, b, 260).slice(Math.round(200 / FLASK_DT));
  const peaks: number[] = [];
  for (let i = 1; i < late.length - 1; i++) {
    if (late[i].x > late[i - 1].x && late[i].x >= late[i + 1].x) peaks.push(i);
  }
  const xs = late.map((s) => s.x);
  return {
    low: Math.min(...xs),
    high: Math.max(...xs),
    period: peaks.length > 1 ? ((peaks[peaks.length - 1] - peaks[0]) / (peaks.length - 1)) * FLASK_DT : null,
  };
}
