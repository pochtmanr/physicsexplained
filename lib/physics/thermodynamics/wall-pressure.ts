/**
 * FIG.17a: the pressure of a gas, added up blow by blow.
 *
 * Point molecules in a flat box fly straight and bounce off its four walls.
 * They do not meet each other, so each coordinate can be followed exactly: it
 * runs to and fro along the box, and every arrival at a wall gives that wall
 * 2m|v|. The result does not depend on how often the picture asks.
 *
 * The box is two-dimensional, so its pressure is a force per length of wall and
 * the law reads P·A = ½ N m⟨v²⟩ = N k_B T, with ½ where a room has ⅓.
 *
 * Units: nanometres and picoseconds, so a speed of 1 is 1 km/s. Pushes are in
 * kg·m/s, pressures in millinewtons per metre.
 */
import { BOLTZMANN_CONSTANT } from "@/lib/physics/constants";
import { SPECIES } from "./kinetic-pressure";
import { createRng, gaussian } from "./random";

export const WALL_GASES = ["H₂", "N₂", "Xe"] as const;
export type WallGasName = (typeof WALL_GASES)[number];

export const WALL_BOX = {
  /** nm; the length of the box can be changed, its height cannot. */
  height: 25,
  minLength: 20,
  maxLength: 40,
  minCount: 20,
  maxCount: 200,
  minKelvin: 100,
  maxKelvin: 600,
  /** One bar of the record, ps. */
  bin: 20,
  /** The gas is watched for this long after the last change, ps. */
  watch: 800,
  seed: 1738,
} as const;

export interface WallSetup {
  gas: WallGasName;
  count: number;
  /** K */
  kelvin: number;
  /** nm */
  length: number;
}

/** Mass of one molecule, kg. */
export const wallGasMass = (gas: WallGasName): number => SPECIES.find((s) => s.name === gas)!.mass;

/** Size of one velocity component, √(k_B T/m), in nm/ps. */
export const componentSpeed = (gas: WallGasName, kelvin: number): number =>
  Math.sqrt((BOLTZMANN_CONSTANT * kelvin) / wallGasMass(gas)) / 1000;

/** Pressure of a two-dimensional gas from its mean square speed (m²/s²), P = N m⟨v²⟩/2A, in mN/m. The area is in nm². */
export const flatKineticPressure = (count: number, mass: number, meanSquare: number, area: number): number =>
  ((count * mass * meanSquare) / (2 * area * 1e-18)) * 1e3;

/** The same from the setting of the box; ⟨v²⟩ is 2k_B T/m in two dimensions. */
export function expectedPressure({ gas, count, kelvin, length }: WallSetup): number {
  const mass = wallGasMass(gas);
  return flatKineticPressure(count, mass, (2 * BOLTZMANN_CONSTANT * kelvin) / mass, length * WALL_BOX.height);
}

/** Hits per picosecond on all four walls together, N·√(k_B T/2πm)/A per length of wall. */
export function expectedHitRate({ gas, count, kelvin, length }: WallSetup): number {
  const perLength = (count / (length * WALL_BOX.height)) * (componentSpeed(gas, kelvin) / Math.sqrt(2 * Math.PI));
  return perLength * 2 * (length + WALL_BOX.height);
}

/** Mean push of one hit, √(2πm k_B T), kg·m/s. */
export const expectedPush = (gas: WallGasName, kelvin: number): number =>
  Math.sqrt(2 * Math.PI * wallGasMass(gas) * BOLTZMANN_CONSTANT * kelvin);

/** One stretch of the record: the pressure measured in it and the one expected. */
export interface PressureBar {
  start: number;
  end: number;
  measured: number;
  expected: number;
  /** Mean since the last change, up to the end of this stretch, and when that change was. */
  mean: number;
  since: number;
}

export interface WallHit {
  /** Place on the wall as shares of the length and the height. */
  x: number;
  y: number;
  time: number;
}

/** Place in the box, 0 to 1, from the phase of a to-and-fro motion, 0 to 2. */
const fold = (phase: number) => (phase <= 1 ? phase : 2 - phase);

export class WallGas {
  setup: WallSetup;
  now = 0;
  /** When the setting was last changed, ps. */
  changedAt = 0;
  /** Since the last change: hits, and their pushes added up, kg·m/s. */
  hits = 0;
  impulse = 0;
  bars: PressureBar[] = [];
  /** The latest hits, for the picture. */
  recent: WallHit[] = [];

  /** Phases 0 to 2 along the two sides, and speeds in units of the component speed. */
  private readonly phase: [Float64Array, Float64Array];
  private readonly raw: [Float64Array, Float64Array];
  private speed: [Float64Array, Float64Array];
  private barStart = 0;
  private barImpulse = 0;

  constructor(setup: WallSetup) {
    this.setup = setup;
    const rng = createRng(WALL_BOX.seed);
    const fill = (f: () => number) => Float64Array.from({ length: WALL_BOX.maxCount }, f);
    this.phase = [fill(() => 2 * rng()), fill(() => 2 * rng())];
    this.raw = [fill(() => Math.abs(gaussian(rng))), fill(() => Math.abs(gaussian(rng)))];
    this.speed = this.speeds();
  }

  /** Speeds in nm/ps. Each direction is scaled to carry exactly ½k_B T per molecule, so the gas is at T whatever its size. */
  private speeds(): [Float64Array, Float64Array] {
    const { gas, kelvin, count } = this.setup;
    const size = componentSpeed(gas, kelvin);
    return this.raw.map((raw) => {
      let square = 0;
      for (let i = 0; i < count; i++) square += raw[i] ** 2;
      const scale = size / Math.sqrt(square / count);
      return raw.map((v) => v * scale);
    }) as [Float64Array, Float64Array];
  }

  /** ⟨v²⟩ of the molecules in the box, m²/s². */
  meanSquare(): number {
    let sum = 0;
    for (let i = 0; i < this.setup.count; i++) sum += this.speed[0][i] ** 2 + this.speed[1][i] ** 2;
    return (sum / this.setup.count) * 1e6;
  }

  /** Changes the gas where it stands, and starts the averages afresh. */
  change(setup: WallSetup) {
    this.closeBar();
    this.setup = setup;
    this.speed = this.speeds();
    this.changedAt = this.now;
    this.hits = 0;
    this.impulse = 0;
  }

  position(i: number): [number, number] {
    return [fold(this.phase[0][i]), fold(this.phase[1][i])];
  }

  private pressure(impulse: number, time: number): number {
    const wall = 2 * (this.setup.length + WALL_BOX.height);
    return time > 0 ? (impulse / (wall * 1e-9 * time * 1e-12)) * 1e3 : NaN;
  }

  /** Mean pressure on the walls since the last change, mN/m; NaN before there is any. */
  measured(): number {
    return this.pressure(this.impulse, this.now - this.changedAt);
  }

  get settled(): boolean {
    return this.now - this.changedAt >= WALL_BOX.watch - 1e-6;
  }

  private closeBar() {
    const time = this.now - this.barStart;
    // A sliver left by a change would only show noise.
    if (time > WALL_BOX.bin / 4) {
      this.bars.push({
        start: this.barStart,
        end: this.now,
        measured: this.pressure(this.barImpulse, time),
        expected: expectedPressure(this.setup),
        mean: this.measured(),
        since: this.changedAt,
      });
      this.bars = this.bars.filter((bar) => bar.end > this.now - WALL_BOX.watch);
    }
    this.barStart = this.now;
    this.barImpulse = 0;
  }

  /** Lets `dt` picoseconds pass. */
  advance(dt: number) {
    let left = dt;
    while (left > 1e-9) {
      const step = Math.min(left, this.barStart + WALL_BOX.bin - this.now);
      this.move(step);
      left -= step;
      if (this.now >= this.barStart + WALL_BOX.bin - 1e-9) this.closeBar();
    }
  }

  private move(dt: number) {
    const sides = [this.setup.length, WALL_BOX.height];
    const twice = 2 * wallGasMass(this.setup.gas) * 1000;
    for (let axis = 0; axis < 2; axis++) {
      const other = 1 - axis;
      for (let i = 0; i < this.setup.count; i++) {
        const v = this.speed[axis][i];
        const from = this.phase[axis][i];
        const to = from + (v * dt) / sides[axis];
        for (let wall = Math.floor(from) + 1; wall <= to; wall++) {
          const push = twice * v;
          this.hits++;
          this.impulse += push;
          this.barImpulse += push;
          const after = ((wall - from) * sides[axis]) / v;
          // The other coordinate of axis 0 has not moved yet; that of axis 1 has.
          const lag = axis === 0 ? after : after - dt;
          const across = fold((((this.phase[other][i] + (this.speed[other][i] * lag) / sides[other]) % 2) + 2) % 2);
          const at = wall % 2;
          this.recent.push({ x: axis === 0 ? at : across, y: axis === 0 ? across : at, time: this.now + after });
        }
        this.phase[axis][i] = to % 2;
      }
    }
    this.now += dt;
    if (this.recent.length > 400) this.recent.splice(0, this.recent.length - 400);
  }
}
