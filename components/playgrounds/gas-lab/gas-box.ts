/**
 * The Molecules bench: hard discs in a flat box, moved from collision to
 * collision. Beyond lib/physics/thermodynamics/hard-discs.ts it has two kinds
 * of disc, a piston, walls that can hold a temperature, a partition with an
 * optional demon, and accounts of heat, work and wall pressure.
 *
 * Each disc keeps the place and moment of its own last collision, so what
 * happens does not depend on how often the picture asks: the same setting
 * always gives the same run.
 *
 * Units: nanometres, picoseconds and atomic mass units. A speed of 1 nm/ps is
 * 1000 m/s, an energy of 1 u·nm²/ps² is 1.66 zJ, and a two-dimensional
 * pressure (force per length) of 1 u/ps² is 1.66 mN/m.
 */
import { ATOMIC_MASS_UNIT, BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { createRng, gaussian, shuffled, type Rng } from "@/lib/physics/thermodynamics/random";

export const GAS_IDS = ["argon", "helium", "mixed"] as const;
export type GasId = (typeof GAS_IDS)[number];
export const START_IDS = ["all", "half", "apart"] as const;
export type StartId = (typeof START_IDS)[number];
export const PARTITION_IDS = ["out", "in", "oneway", "sort"] as const;
export type PartitionId = (typeof PARTITION_IDS)[number];
export const WALL_IDS = ["insulated", "bath"] as const;
export type WallId = (typeof WALL_IDS)[number];
export const REVERSAL_IDS = ["never", "exact", "nudged"] as const;
export type ReversalId = (typeof REVERSAL_IDS)[number];

/**
 * The two gases. Mass in u (standard atomic weights), radius in nm: half the
 * kinetic diameters 260 pm (helium) and 340 pm (argon).
 */
export const SPECIES = [
  { id: "argon", mass: 39.95, radius: 0.17 },
  { id: "helium", mass: 4.0026, radius: 0.13 },
] as const;

/** Inside of the full box, nm. */
export const BOX = { length: 24, height: 12 } as const;
/** Where the partition stands: it cuts the full box into two equal parts, A and B. */
export const DIVIDER = BOX.length / 2;
/** The partition opens, or the piston sets off, this long after the start, ps. */
export const LEAD = 10;
/** The gas runs forward for this long after that before its velocities are turned round, ps. */
export const SPREAD = 60;
/** Size of the error in each velocity component of a nudged reversal, as a share of that gas's thermal speed. */
export const NUDGE = 0.01;

/** k_B in u·nm²/ps² per kelvin. */
export const KB = BOLTZMANN_CONSTANT / (ATOMIC_MASS_UNIT * 1e6);
/** One u·nm²/ps² in zeptojoules, 10⁻²¹ J. */
export const ENERGY_ZJ = ATOMIC_MASS_UNIT * 1e6 * 1e21;
/** One u/ps² in millinewtons per metre. */
export const PRESSURE_MN = ATOMIC_MASS_UNIT * 1e24 * 1e3;

/** Time between two entries of the record, ps. */
export const TICK = 1;
/** Entries kept. */
export const KEPT = 240;
/** Averages forget the past over this time, ps. */
const MEMORY = 20;
/** Speed bins: width in thermal speeds √(kT/m) at the start, and how many. */
export const BIN = { width: 0.25, count: 48 } as const;

export interface BoxSetup {
  gas: GasId;
  count: number;
  /** Temperature at the start, and of the bath, K. */
  temperature: number;
  start: StartId;
  partition: PartitionId;
  reversal: ReversalId;
  walls: WallId;
  /** Where the piston goes, as a share of the full box. Every run begins with the full box. */
  volume: number;
  /** m/s. */
  pistonSpeed: number;
}

/** One entry of the record. */
export interface Sample {
  time: number;
  /** Temperature of all discs, of those in A and of those in B, K; NaN for an empty part. */
  all: number;
  a: number;
  b: number;
  /** Temperature that the mean energy of each gas over the last moments stands for, K; NaN for a gas that is not there. */
  each: [number, number];
  /** Wall pressure, averaged, and N k_B T over the area, mN/m. */
  pressure: number;
  ideal: number;
  /** Share of each gas that is in A; NaN for a gas that is not there. */
  share: [number, number];
}

/** √(k_B T/m): the most probable speed of a disc in two dimensions, nm/ps. */
export function thermalSpeed(temperature: number, mass: number): number {
  return Math.sqrt((KB * temperature) / mass);
}

/**
 * Speed law of a gas in two dimensions, per nm/ps:
 * f(v) = (m v/k_B T) exp(−m v²/2k_B T). Not the three-dimensional Maxwell
 * curve, which has v² in front.
 */
export function speedDensity(v: number, temperature: number, mass: number): number {
  const a = mass / (KB * temperature);
  return v <= 0 ? 0 : a * v * Math.exp((-a * v * v) / 2);
}

/** Pressure of hard discs over that of points: Henderson's formula (1975), φ the share of the area they cover. */
export function discCrowding(phi: number): number {
  return (1 + (phi * phi) / 8) / (1 - phi) ** 2;
}

/** How a gas id splits a count into argon and helium. */
export function split(gas: GasId, count: number): [number, number] {
  if (gas === "argon") return [count, 0];
  if (gas === "helium") return [0, count];
  return [Math.ceil(count / 2), Math.floor(count / 2)];
}

const NOBODY = -1;
const FLOOR = -2;
const END = -3;
const PISTON = -4;
const GATE = -5;
const CLEAR = -6;

export class GasBox {
  readonly n: number;
  /** 0 argon, 1 helium. */
  readonly kind: Uint8Array;
  readonly counts: readonly [number, number];
  now = 0;
  collisions = 0;
  /** Discs the demon let through. */
  passed = 0;
  /** Heat into the gas and work done by it since the start, u·nm²/ps². */
  heat = 0;
  work = 0;
  readonly energyAtStart: number;
  /** The piston: its place at time `now`, and its speed. */
  pistonSpeed = 0;
  reversed = false;
  readonly record: Sample[] = [];
  /** Speed histograms, fading; and the weight that goes with them. */
  readonly bins: readonly [Float64Array, Float64Array];
  readonly binWidth: readonly [number, number];
  weight = 0;

  private readonly x: Float64Array;
  private readonly y: Float64Array;
  private readonly vx: Float64Array;
  private readonly vy: Float64Array;
  /** Moment the place of each disc is given for. */
  private readonly at: Float64Array;
  private readonly when: Float64Array;
  private readonly partner: Int32Array;
  /** Discs that stand in the opening of the partition. */
  private readonly inGate: Uint8Array;
  private readonly rng: Rng;

  private piston = { place: BOX.length as number, at: 0, stop: Infinity };
  private wish: { partition: PartitionId; volume: number; speed: number };
  private partitionNow: PartitionId;
  private walls: WallId;
  private bath: number;
  private started = false;
  private readonly reversal: ReversalId;
  private tick = 0;
  private impulse: [number, number] = [0, 0];
  private pushed: [number, number] = [0, 0];
  private pushedOver: [number, number] = [0, 0];
  private kinetic: [number, number] = [0, 0];

  constructor(setup: BoxSetup, seed = 1) {
    this.rng = createRng(seed);
    this.counts = split(setup.gas, setup.count);
    const n = (this.n = setup.count);
    const start = setup.start === "apart" && setup.gas !== "mixed" ? "all" : setup.start;
    this.kind = new Uint8Array(n);
    const make = () => new Float64Array(n);
    this.x = make();
    this.y = make();
    this.vx = make();
    this.vy = make();
    this.at = make();
    this.when = make();
    this.partner = new Int32Array(n);
    this.inGate = new Uint8Array(n);
    this.walls = setup.walls;
    this.bath = setup.temperature;
    this.reversal = setup.reversal;
    this.wish = { partition: setup.partition, volume: setup.volume, speed: setup.pistonSpeed };
    this.partitionNow = start === "all" ? setup.partition : "in";

    const [argon] = this.counts;
    if (start === "apart") {
      for (let i = argon; i < n; i++) this.kind[i] = 1;
      this.fill(0, argon, 0);
      this.fill(argon, n, DIVIDER);
    } else {
      const kinds = shuffled(this.rng, Array.from({ length: n }, (_, i) => (i < argon ? 0 : 1)));
      this.kind.set(kinds);
      // A standing partition needs its line free of discs, so each part is filled by itself.
      if (start === "half") this.fill(0, n, 0);
      else {
        this.fill(0, Math.ceil(n / 2), 0);
        this.fill(Math.ceil(n / 2), n, DIVIDER);
      }
    }

    let energy = 0;
    for (let i = 0; i < n; i++) {
      const s = thermalSpeed(setup.temperature, this.mass(i));
      this.vx[i] = gaussian(this.rng, 0, s);
      this.vy[i] = gaussian(this.rng, 0, s);
      energy += this.kineticOf(i);
    }
    const scale = Math.sqrt((n * KB * setup.temperature) / energy);
    for (let i = 0; i < n; i++) {
      this.vx[i] *= scale;
      this.vy[i] *= scale;
    }
    this.energyAtStart = this.energy();
    const bins = () => new Float64Array(BIN.count);
    this.bins = [bins(), bins()];
    this.binWidth = [0, 1].map((k) => BIN.width * thermalSpeed(setup.temperature, SPECIES[k].mass)) as [number, number];
    this.planAll();
    this.note();
  }

  /* ------------------------------------------------------------ reading */

  mass(i: number): number {
    return SPECIES[this.kind[i]].mass;
  }

  radius(i: number): number {
    return SPECIES[this.kind[i]].radius;
  }

  /** Where disc `i` is now, nm from the fixed end and the floor, and its velocity, nm/ps. */
  disc(i: number): { x: number; y: number; vx: number; vy: number } {
    const dt = this.now - this.at[i];
    return { x: this.x[i] + this.vx[i] * dt, y: this.y[i] + this.vy[i] * dt, vx: this.vx[i], vy: this.vy[i] };
  }

  get partition(): PartitionId {
    return this.partitionNow;
  }

  /** Inside length of the box now, nm. */
  get length(): number {
    return this.piston.place + this.pistonSpeed * (this.now - this.piston.at);
  }

  /** Total energy, u·nm²/ps². */
  energy(): number {
    let sum = 0;
    for (let i = 0; i < this.n; i++) sum += this.kineticOf(i);
    return sum;
  }

  /** Temperature from the mean kinetic energy: k_B T for each disc, which has two directions to move in. */
  temperature(part?: "a" | "b"): number {
    let sum = 0;
    let count = 0;
    for (let i = 0; i < this.n; i++) {
      if (part && this.disc(i).x < DIVIDER !== (part === "a")) continue;
      sum += this.kineticOf(i);
      count++;
    }
    return sum / count / KB;
  }

  /** Discs of each gas in A. */
  inA(): [number, number] {
    const found: [number, number] = [0, 0];
    for (let i = 0; i < this.n; i++) if (this.disc(i).x < DIVIDER) found[this.kind[i]]++;
    return found;
  }

  /** Averaged force per length on the walls of A, of B or of the whole box, u/ps². */
  wallPressure(part?: 0 | 1): number {
    const [a, b] = this.pushed;
    const [la, lb] = this.pushedOver;
    if (part === undefined) return la + lb > 0 ? (a + b) / (la + lb) : NaN;
    const over = part === 0 ? la : lb;
    return over > 0 ? (part === 0 ? a : b) / over : NaN;
  }

  /** N k_B T/A, and the same corrected for the room the discs themselves take, u/ps². */
  expectedPressure(): { ideal: number; discs: number } {
    const L = this.length;
    const H = BOX.height;
    const ideal = (this.n * KB * this.temperature()) / (L * H);
    const covered = this.counts.reduce((sum, c, k) => sum + c * Math.PI * SPECIES[k].radius ** 2, 0);
    // The centres keep one radius away from every wall, so they cross a slightly smaller box.
    const d = 2 * this.counts.reduce((sum, c, k) => sum + (c / this.n) * SPECIES[k].radius, 0);
    const smaller = (H * (L / (L - d)) + L * (H / (H - d))) / (L + H);
    return { ideal, discs: ideal * smaller * discCrowding(covered / ((L - d) * (H - d))) };
  }

  /** Mean energy of a disc of each gas over the last moments, u·nm²/ps². */
  meanEnergy(k: 0 | 1): number {
    return this.weight > 0 && this.counts[k] > 0 ? this.kinetic[k] / this.weight / this.counts[k] : NaN;
  }

  /* ------------------------------------------------------------- acting */

  /** Changes what can change during a run. Before the first event of the run it only alters the plan. */
  configure(next: Pick<BoxSetup, "partition" | "volume" | "pistonSpeed" | "walls" | "temperature">): void {
    const partitionChanged = next.partition !== this.wish.partition;
    const pistonChanged = next.volume !== this.wish.volume || next.pistonSpeed !== this.wish.speed;
    this.wish = { partition: next.partition, volume: next.volume, speed: next.pistonSpeed };
    this.walls = next.walls;
    this.bath = next.temperature;
    if (!this.started) return;
    if (partitionChanged) this.setPartition(next.partition);
    if (pistonChanged) this.movePiston();
  }

  /** Turns every velocity round, each component off by a random error of `error` thermal speeds. */
  reverse(error = 0): void {
    const t = this.temperature();
    for (let i = 0; i < this.n; i++) {
      this.settle(i);
      const s = error * thermalSpeed(t, this.mass(i));
      this.vx[i] = -this.vx[i] + (error > 0 ? gaussian(this.rng, 0, s) : 0);
      this.vy[i] = -this.vy[i] + (error > 0 ? gaussian(this.rng, 0, s) : 0);
    }
    this.planAll();
  }

  /** Moves the box on to `time`, ps. */
  advance(time: number): void {
    for (;;) {
      let i = 0;
      for (let k = 1; k < this.n; k++) if (this.when[k] < this.when[i]) i = k;
      const own = this.nextOwn();
      const next = Math.min(this.when[i], own);
      if (!(next <= time)) break;
      this.now = Math.max(this.now, next);
      if (own <= this.when[i]) this.ownEvent();
      else this.meet(i);
    }
    this.now = Math.max(this.now, time);
  }

  /* ----------------------------------------------------- the box's own events */

  private nextOwn(): number {
    const begin = this.started ? Infinity : LEAD;
    const turn = this.reversal !== "never" && !this.reversed ? LEAD + SPREAD : Infinity;
    return Math.min(begin, turn, this.piston.stop, (this.tick + 1) * TICK);
  }

  private ownEvent(): void {
    if (this.now >= this.piston.stop) {
      this.piston = { place: this.wish.volume * BOX.length, at: this.now, stop: Infinity };
      this.pistonSpeed = 0;
      this.planAll();
    } else if (!this.started && this.now >= LEAD) {
      this.started = true;
      this.setPartition(this.wish.partition);
      this.movePiston();
    } else if (this.reversal !== "never" && !this.reversed && this.now >= LEAD + SPREAD) {
      this.reversed = true;
      this.reverse(this.reversal === "nudged" ? NUDGE : 0);
    } else {
      this.tick++;
      this.note();
    }
  }

  private setPartition(next: PartitionId): void {
    if (next !== "out" && this.partitionNow === "out") {
      // A disc that stands on the line when the partition comes in may leave it first.
      for (let i = 0; i < this.n; i++) this.inGate[i] = Math.abs(this.disc(i).x - DIVIDER) < this.radius(i) ? 1 : 0;
    }
    this.partitionNow = next;
    this.planAll();
  }

  private movePiston(): void {
    const place = this.length;
    const way = this.wish.volume * BOX.length - place;
    const speed = this.wish.speed / 1000;
    const still = Math.abs(way) < 1e-9;
    this.pistonSpeed = still ? 0 : Math.sign(way) * speed;
    this.piston = { place, at: this.now, stop: still ? Infinity : this.now + Math.abs(way) / speed };
    this.planAll();
  }

  /** Adds an entry to the record and lets the averages fade. */
  private note(): void {
    const fade = Math.exp(-TICK / MEMORY);
    const length = this.length;
    const open = [Math.min(length, DIVIDER), Math.max(0, length - DIVIDER)];
    for (const k of [0, 1] as const) {
      // Floor and ceiling of the part, and the end wall that closes it.
      const edge = 2 * open[k] + (k === 0 ? BOX.height + (length <= DIVIDER ? BOX.height : 0) : length > DIVIDER ? BOX.height : 0);
      this.pushed[k] = this.pushed[k] * fade + this.impulse[k];
      this.pushedOver[k] = this.pushedOver[k] * fade + (this.now > 0 ? edge * TICK : 0);
      this.impulse[k] = 0;
      this.kinetic[k] *= fade;
      for (let b = 0; b < BIN.count; b++) this.bins[k][b] *= fade;
    }
    this.weight = this.weight * fade + 1;
    for (let i = 0; i < this.n; i++) {
      const k = this.kind[i] as 0 | 1;
      this.kinetic[k] += this.kineticOf(i);
      const b = Math.floor(Math.hypot(this.vx[i], this.vy[i]) / this.binWidth[k]);
      if (b < BIN.count) this.bins[k][b]++;
    }
    const inA = this.inA();
    this.record.push({
      time: this.now,
      all: this.temperature(),
      a: this.temperature("a"),
      b: this.temperature("b"),
      each: [this.meanEnergy(0) / KB, this.meanEnergy(1) / KB],
      pressure: this.wallPressure() * PRESSURE_MN,
      ideal: this.expectedPressure().ideal * PRESSURE_MN,
      share: [inA[0] / this.counts[0], inA[1] / this.counts[1]],
    });
    if (this.record.length > KEPT) this.record.shift();
  }

  /* --------------------------------------------------------- collisions */

  private kineticOf(i: number): number {
    return 0.5 * this.mass(i) * (this.vx[i] ** 2 + this.vy[i] ** 2);
  }

  /** Discs `from` up to `to` on a grid in the half of the box that starts at `left`. */
  private fill(from: number, to: number, left: number): void {
    const count = to - from;
    const columns = Math.ceil(Math.sqrt((count * DIVIDER) / BOX.height));
    const rows = Math.ceil(count / columns);
    for (let k = 0; k < count; k++) {
      this.x[from + k] = left + (DIVIDER * ((k % columns) + 0.5)) / columns;
      this.y[from + k] = (BOX.height * (Math.floor(k / columns) + 0.5)) / rows;
    }
  }

  /** Brings the stored place of disc `i` to the present. */
  private settle(i: number): void {
    const dt = this.now - this.at[i];
    this.x[i] += this.vx[i] * dt;
    this.y[i] += this.vy[i] * dt;
    this.at[i] = this.now;
  }

  private pairTime(i: number, j: number): number {
    const ti = this.now - this.at[i];
    const tj = this.now - this.at[j];
    const dvx = this.vx[j] - this.vx[i];
    const dvy = this.vy[j] - this.vy[i];
    const dx = this.x[j] + this.vx[j] * tj - (this.x[i] + this.vx[i] * ti);
    const dy = this.y[j] + this.vy[j] * tj - (this.y[i] + this.vy[i] * ti);
    const b = dx * dvx + dy * dvy;
    if (b >= 0) return Infinity;
    const vv = dvx * dvx + dvy * dvy;
    const reach = this.radius(i) + this.radius(j);
    const c = dx * dx + dy * dy - reach * reach;
    const root = b * b - vv * c;
    return root < 0 ? Infinity : Math.max(0, c / (-b + Math.sqrt(root)));
  }

  /** Next meeting of disc `i` with something that is not a disc. */
  private wallMeeting(i: number): { time: number; with: number } {
    const r = this.radius(i);
    const { x, y, vx, vy } = this.disc(i);
    let time = Infinity;
    let who = NOBODY;
    const offer = (t: number, id: number) => {
      const wait = Math.max(0, t);
      if (wait < time) {
        time = wait;
        who = id;
      }
    };
    if (vy > 0) offer((BOX.height - r - y) / vy, FLOOR);
    else if (vy < 0) offer((r - y) / vy, FLOOR);
    if (vx < 0) offer((r - x) / vx, END);
    if (vx > this.pistonSpeed) offer((this.length - r - x) / (vx - this.pistonSpeed), PISTON);
    if (this.partitionNow !== "out" && vx !== 0) {
      if (this.inGate[i]) offer((DIVIDER + Math.sign(vx) * r - x) / vx, CLEAR);
      else if (x < DIVIDER === vx > 0) offer((DIVIDER - Math.sign(vx) * r - x) / vx, GATE);
    }
    return { time, with: who };
  }

  private plan(i: number): void {
    const wall = this.wallMeeting(i);
    this.when[i] = this.now + wall.time;
    this.partner[i] = wall.with;
    for (let j = 0; j < this.n; j++) {
      if (j === i) continue;
      const time = this.now + this.pairTime(i, j);
      if (time < this.when[i]) {
        this.when[i] = time;
        this.partner[i] = j;
      }
      if (time < this.when[j]) {
        // Whoever `j` was to meet instead has to look again when its own time comes.
        this.when[j] = time;
        this.partner[j] = i;
      }
    }
  }

  private planAll(): void {
    this.when.fill(Infinity);
    this.partner.fill(NOBODY);
    for (let i = 0; i < this.n; i++) this.plan(i);
  }

  private meet(i: number): void {
    const j = this.partner[i];
    if (j >= 0 && this.partner[j] !== i) {
      // The other disc has an earlier appointment: plan this one again.
      this.plan(i);
      return;
    }
    this.settle(i);
    if (j >= 0) {
      this.settle(j);
      this.collide(i, j);
    } else if (j === FLOOR || j === END) this.hitWall(i, j);
    else if (j === PISTON) this.hitPiston(i);
    else if (j === GATE) {
      if (this.opensFor(i)) {
        this.inGate[i] = 1;
        this.passed++;
      } else this.vx[i] = -this.vx[i];
    } else if (j === CLEAR) this.inGate[i] = 0;

    const stale = j >= 0 ? [i, j] : [i];
    for (let k = 0; k < this.n; k++) if (k !== i && k !== j && (this.partner[k] === i || (j >= 0 && this.partner[k] === j))) stale.push(k);
    // Forget the old appointments first, so none of these keeps a time that no longer holds.
    for (const k of stale) this.when[k] = Infinity;
    for (const k of stale) this.plan(k);
  }

  private collide(i: number, j: number): void {
    const reach = this.radius(i) + this.radius(j);
    const nx = (this.x[j] - this.x[i]) / reach;
    const ny = (this.y[j] - this.y[i]) / reach;
    const mi = this.mass(i);
    const mj = this.mass(j);
    const closing = (this.vx[j] - this.vx[i]) * nx + (this.vy[j] - this.vy[i]) * ny;
    // n is of unit length up to rounding; dividing by n² keeps the energy exact all the same.
    const push = (2 * closing) / ((1 / mi + 1 / mj) * (nx * nx + ny * ny));
    this.vx[i] += (push / mi) * nx;
    this.vy[i] += (push / mi) * ny;
    this.vx[j] -= (push / mj) * nx;
    this.vy[j] -= (push / mj) * ny;
    this.collisions++;
  }

  private hitWall(i: number, wall: number): void {
    const m = this.mass(i);
    const across = wall === FLOOR ? this.vy : this.vx;
    const along = wall === FLOOR ? this.vx : this.vy;
    const before = across[i];
    if (this.walls === "insulated") across[i] = -before;
    else {
      // The disc leaves with a velocity drawn from a gas at the bath's temperature that streams off a wall.
      const was = this.kineticOf(i);
      const s = thermalSpeed(this.bath, m);
      across[i] = -Math.sign(before) * s * Math.sqrt(-2 * Math.log(Math.max(this.rng(), 1e-12)));
      along[i] = gaussian(this.rng, 0, s);
      this.heat += this.kineticOf(i) - was;
    }
    this.impulse[this.x[i] < DIVIDER ? 0 : 1] += m * Math.abs(across[i] - before);
  }

  private hitPiston(i: number): void {
    const was = this.kineticOf(i);
    const before = this.vx[i];
    // The piston is far heavier than a disc: seen from the piston the disc just turns round.
    this.vx[i] = 2 * this.pistonSpeed - before;
    this.work += was - this.kineticOf(i);
    this.impulse[this.length > DIVIDER ? 1 : 0] += this.mass(i) * Math.abs(this.vx[i] - before);
  }

  /** Whether the partition lets disc `i` through. */
  private opensFor(i: number): boolean {
    const towardsB = this.vx[i] > 0;
    if (this.partitionNow === "in") return false;
    if (this.partitionNow === "oneway") return towardsB;
    // Half of all discs have more than k_B T ln 2 in two dimensions: those are the swift ones.
    const swift = this.kineticOf(i) > (this.energy() / this.n) * Math.LN2;
    return towardsB === swift;
  }
}
