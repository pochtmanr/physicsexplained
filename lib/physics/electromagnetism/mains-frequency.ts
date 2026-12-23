/**
 * The frequency of the mains: the generator that sets it, the power it
 * delivers, and what happens to it when generation and demand part.
 */

/** Turns per minute of a synchronous generator with this many magnetic poles. */
export function generatorSpeed(frequency: number, poles: number): number {
  return (120 * frequency) / poles;
}

/** Voltage over its peak, starting from zero. Time in seconds. */
export function mainsVoltage(time: number, frequency: number): number {
  return Math.sin(2 * Math.PI * frequency * time);
}

/** Power into a plain resistor over its average: 0 to 2, twice per cycle. */
export function mainsPower(time: number, frequency: number): number {
  return 2 * mainsVoltage(time, frequency) ** 2;
}

/** Hz. */
export const GRID_NOMINAL = 50;
/** Frequency at which the grid cuts off part of its customers, Hz. */
export const SHED_AT = 48.8;
/** The share of demand cut off there, percent. */
export const SHED_SHARE = 5;
/** Demand falls by this much for each hertz lost (slower motors), percent. */
export const DEMAND_PER_HERTZ = 2.5;
/** The reserve is fully used at this distance from 50 Hz, Hz. */
export const RESERVE_BAND = 0.5;
/** Lag of the power stations that hold the reserve, s. */
export const RESERVE_LAG = 3;
/** The fault happens at this moment of the film, s. */
export const FAULT_AT = 3;
export const GRID_DURATION = 60;
const STEP = 0.02;

export interface GridFault {
  /** Generation lost, percent of demand. Negative when demand is lost instead. */
  shortage: number;
  /** Energy of all the rotors over the demand, s. */
  inertia: number;
  /** Power held ready, percent of demand. */
  reserve: number;
}

export interface GridState {
  frequency: number;
  /** Both in percent of the demand before the fault. */
  generation: number;
  demand: number;
  shed: boolean;
}

/** Speed of the first fall, Hz/s: only the inertia resists it. */
export function initialSlope({ shortage, inertia }: GridFault): number {
  return -(GRID_NOMINAL * shortage) / 100 / (2 * inertia);
}

/** The whole run, one state per STEP. Midpoint rule. */
export function gridRun(fault: GridFault): GridState[] {
  const { inertia, reserve } = fault;
  // A loss of generation lowers generation; a loss of customers lowers demand.
  const lost = Math.max(0, fault.shortage);
  const gone = Math.max(0, -fault.shortage);
  let frequency = GRID_NOMINAL;
  let help = 0;
  let shed = false;

  const demandAt = (f: number, after: boolean) =>
    (100 - (after ? gone : 0) - (shed ? SHED_SHARE : 0)) * (1 - (DEMAND_PER_HERTZ / 100) * (GRID_NOMINAL - f));
  const slopes = (f: number, h: number, after: boolean) => {
    const wanted = reserve * Math.max(-1, Math.min(1, (GRID_NOMINAL - f) / RESERVE_BAND));
    const surplus = 100 - (after ? lost : 0) + h - demandAt(f, after);
    return { df: (GRID_NOMINAL * surplus) / 100 / (2 * inertia), dh: (wanted - h) / RESERVE_LAG };
  };

  const states: GridState[] = [];
  const steps = Math.round(GRID_DURATION / STEP);
  for (let i = 0; i <= steps; i++) {
    const after = i * STEP >= FAULT_AT;
    if (frequency <= SHED_AT) shed = true;
    states.push({
      frequency,
      generation: 100 - (after ? lost : 0) + help,
      demand: demandAt(frequency, after),
      shed,
    });
    const a = slopes(frequency, help, after);
    const b = slopes(frequency + (a.df * STEP) / 2, help + (a.dh * STEP) / 2, after);
    frequency += b.df * STEP;
    help += b.dh * STEP;
  }
  return states;
}

/** The state of a run at a moment, s. */
export function gridStateAt(run: readonly GridState[], time: number): GridState {
  const i = Math.max(0, Math.min(run.length - 1, Math.round(time / STEP)));
  return run[i];
}

/** The lowest frequency of a run, Hz. */
export function lowestFrequency(run: readonly GridState[]): number {
  return run.reduce((low, s) => Math.min(low, s.frequency), Infinity);
}

/** Britain on 9 August 2019, from the operator's report, as one single loss. */
export const BRITAIN_2019: GridFault = { shortage: 7.2, inertia: 7.2, reserve: 3.5 };
