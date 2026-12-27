/**
 * A calorimetry run with a heat leak, and the cooling correction that repairs
 * it. Used by `CoolingCorrectionScene` (dictionary article calorimetry).
 * React-free; the iOS port mirrors this file.
 *
 * A hot sample is dropped into water that starts at room temperature. Heat
 * passes from sample to water through a conductance G, and from the water to
 * the room through a conductance L (Newton's law of cooling):
 *
 *   C_s dT_s/dt = −G (T_s − T_w)
 *   C_w dT_w/dt =  G (T_s − T_w) − L (T_w − T_room)
 *
 * Two linear equations, solved exactly below. With L = 0 the water ends at
 * the temperature of the heat balance; with a leak it peaks below that value
 * and then drifts down. The correction takes two late readings, when sample
 * and water have long been at one temperature, finds from them the rate at
 * which the excess over the room decays, and follows that decay back to the
 * moment of the drop.
 *
 * Units: grams, J/(g·K), °C, seconds. The data are simulated.
 */
import {
  CUP_WATER_MASS,
  CUP_WATER_TEMPERATURE,
  WATER_SPECIFIC_HEAT,
  mixtureFinalTemperature,
  specificHeatFromMixture,
  substance,
} from "./heat-capacity";

/** The run of the figure: 150 g of copper from boiling water into the cup of FIG.03b. */
export const RUN_SAMPLE_MASS = 150;
export const RUN_SAMPLE_TEMPERATURE = 100;
export const RUN_SAMPLE_SPECIFIC_HEAT = substance("copper").specificHeat;
/** Seconds of readings before the sample goes in, and the length of the record. */
export const RUN_DROP_TIME = 60;
export const RUN_DURATION = 600;
/** The two late readings the correction curve is drawn through, s. */
export const RUN_FIT_TIMES: readonly [number, number] = [360, 600];

export interface CalorimeterRunSettings {
  /** Time constant with which sample and water approach each other, s. */
  mixingTime: number;
  /** Percent of the water's excess over the room that leaks away each minute; 0 for a perfect cup. */
  leakPercentPerMinute: number;
}

export interface CalorimeterReading {
  /** °C */
  sample: number;
  water: number;
}

export interface CalorimeterRun {
  /** Temperatures at time t (s) from the start of the record. */
  at(time: number): CalorimeterReading;
  /** Final temperature of the heat balance with no leak, °C. */
  ideal: number;
  /** The highest water temperature in the record and when it is read. */
  peak: { time: number; temperature: number };
  /** The late readings followed back to the moment of the drop, °C. */
  corrected: number;
  /** The cooling curve through the two late readings, at any time, °C. */
  correctionAt(time: number): number;
  /** Mean slope between the two late readings, K/s (negative when the cup leaks). */
  drift: number;
  /** Specific heat of the sample worked out from the peak and from the corrected value, J/(g·K). */
  specificHeatFromPeak: number;
  specificHeatCorrected: number;
}

export function calorimeterRun(settings: CalorimeterRunSettings): CalorimeterRun {
  const { mixingTime, leakPercentPerMinute } = settings;
  if (!(mixingTime > 0)) throw new RangeError("the mixing time must be positive");
  if (!(leakPercentPerMinute >= 0)) throw new RangeError("the leak cannot be negative");

  const room = CUP_WATER_TEMPERATURE;
  const cs = RUN_SAMPLE_MASS * RUN_SAMPLE_SPECIFIC_HEAT;
  const cw = CUP_WATER_MASS * WATER_SPECIFIC_HEAT;
  // Two bodies that exchange heat only with each other close their gap at the rate G (1/C_s + 1/C_w).
  const g = (cs * cw) / (cs + cw) / mixingTime;
  const leak = (cw * leakPercentPerMinute) / 100 / 60;

  // x = (T_s − T_room, T_w − T_room), x' = A x.
  const a = g / cs;
  const b = g / cw;
  const d = (g + leak) / cw;
  const trace = -(a + d);
  const det = a * d - a * b;
  const root = Math.sqrt(Math.max(0, trace * trace - 4 * det));
  const fast = (trace - root) / 2;
  const slow = (trace + root) / 2;
  // Eigenvectors (a, λ + a); start from x(0) = (ΔT, 0).
  const start = RUN_SAMPLE_TEMPERATURE - room;
  const k1 = (-start * (slow + a)) / (a * (fast - slow));
  const k2 = start / a - k1;

  const at = (time: number): CalorimeterReading => {
    if (time <= RUN_DROP_TIME) return { sample: RUN_SAMPLE_TEMPERATURE, water: room };
    const t = time - RUN_DROP_TIME;
    const e1 = k1 * Math.exp(fast * t);
    const e2 = k2 * Math.exp(slow * t);
    return { sample: room + a * (e1 + e2), water: room + (fast + a) * e1 + (slow + a) * e2 };
  };

  const ideal = mixtureFinalTemperature(
    { mass: RUN_SAMPLE_MASS, specificHeat: RUN_SAMPLE_SPECIFIC_HEAT, temperature: RUN_SAMPLE_TEMPERATURE },
    { mass: CUP_WATER_MASS, specificHeat: WATER_SPECIFIC_HEAT, temperature: room },
  );

  let peak = { time: RUN_DROP_TIME, temperature: room };
  for (let time = RUN_DROP_TIME; time <= RUN_DURATION; time += 0.5) {
    const water = at(time).water;
    if (water > peak.temperature) peak = { time, temperature: water };
  }

  const [t1, t2] = RUN_FIT_TIMES;
  const x1 = at(t1).water - room;
  const x2 = at(t2).water - room;
  const drift = (x2 - x1) / (t2 - t1);
  const decay = x1 > 0 && x2 > 0 ? Math.log(x1 / x2) / (t2 - t1) : 0;
  const correctionAt = (time: number) => room + x1 * Math.exp(decay * (t1 - time));
  const corrected = correctionAt(RUN_DROP_TIME);

  const fromFinal = (finalTemperature: number) =>
    specificHeatFromMixture({
      sampleMass: RUN_SAMPLE_MASS,
      sampleTemperature: RUN_SAMPLE_TEMPERATURE,
      coldHeatCapacity: cw,
      coldTemperature: room,
      finalTemperature,
    });

  return {
    at,
    ideal,
    peak,
    corrected,
    correctionAt,
    drift,
    specificHeatFromPeak: fromFinal(peak.temperature),
    specificHeatCorrected: fromFinal(corrected),
  };
}
