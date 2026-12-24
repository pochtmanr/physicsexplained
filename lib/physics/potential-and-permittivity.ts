/**
 * Maths of the dictionary figures for electric potential, the volt,
 * equipotentials, permittivity and the dielectric constant. SI units.
 */
import { ELEMENTARY_CHARGE, EPSILON_0, MU_0, PLANCK_CONSTANT, g_SI } from "./constants";

/** Height to which an energy lifts a mass, m. */
export function liftHeight(energy: number, mass: number): number {
  return energy / (mass * g_SI);
}

/** Electric energy of a charge that crosses a voltage, J. */
export function chargeEnergy(charge: number, voltage: number): number {
  return charge * voltage;
}

/**
 * Potential of uniform ground a distance r from the point where a current
 * enters it, V: ρI/(2πr), zero far away. The current spreads evenly through
 * the half space below.
 */
export function groundPotential(current: number, resistivity: number, r: number): number {
  return (resistivity * current) / (2 * Math.PI * r);
}

/**
 * Distances of two feet from that point. The middle of the step is at
 * `distance`; `angle` (rad) is 0 for a step straight away from the point and
 * π/2 for one across that direction.
 */
export function feetDistances(distance: number, step: number, angle: number): [number, number] {
  const x = (step / 2) * Math.cos(angle);
  const y = (step / 2) * Math.sin(angle);
  return [Math.hypot(distance - x, y), Math.hypot(distance + x, y)];
}

/** Voltage of one Josephson step for microwaves of frequency f, V: hf/(2e). */
export function josephsonStep(frequency: number): number {
  return (PLANCK_CONSTANT * frequency) / (2 * ELEMENTARY_CHARGE);
}

/** I_c·R of the junction in the figure, V. */
export const JUNCTION_ICR = 120e-6;
/** Microwave current in the figure, in units of the critical current. */
export const JUNCTION_DRIVE = 2;

/**
 * Mean voltage, V, across a resistively shunted junction with a steady
 * current i (in critical currents) and microwaves of frequency f:
 *   dφ/dτ = i + a sin(Ωτ) − sin φ,   V = I_cR ⟨dφ/dτ⟩,   Ω = (hf/2e)/(I_cR).
 * Fourth-order Runge–Kutta, averaged over whole microwave periods. The drive
 * repeats every period, so its sines are worked out once.
 */
export function junctionVoltage(i: number, frequency: number, drive = JUNCTION_DRIVE): number {
  const omega = josephsonStep(frequency) / JUNCTION_ICR;
  const period = (2 * Math.PI) / omega;
  const n = Math.ceil(period / 0.2);
  const dt = period / n;
  // The steady current plus the drive, at every half step of one period.
  const push = Array.from({ length: 2 * n + 1 }, (_, k) => i + drive * Math.sin((Math.PI * k) / n));
  const settle = 20;
  const measure = 40;
  let phase = 0;
  let start = 0;
  for (let cycle = 0; cycle < settle + measure; cycle++) {
    if (cycle === settle) start = phase;
    for (let k = 0; k < n; k++) {
      const half = push[2 * k + 1];
      const a = push[2 * k] - Math.sin(phase);
      const b = half - Math.sin(phase + (dt / 2) * a);
      const c = half - Math.sin(phase + (dt / 2) * b);
      const d = push[2 * k + 2] - Math.sin(phase + dt * c);
      phase += (dt / 6) * (a + 2 * b + 2 * c + d);
    }
  }
  return (JUNCTION_ICR * (phase - start)) / (measure * period);
}

/** Charge per area on plates that hold a field E in a material, C/m²: κε₀E. */
export function plateChargeDensity(field: number, kappa: number): number {
  return kappa * EPSILON_0 * field;
}

/** The ε₀ that goes with a wave speed v when μ₀ is known, F/m: 1/(μ₀v²). */
export function permittivityFromSpeed(speed: number): number {
  return 1 / (MU_0 * speed * speed);
}

/**
 * Ratio of the electric units, m/s, measured with charges and currents only.
 * The first three as listed by Maxwell (Treatise, 1873, § 787); the last from
 * Rosa and Dorsey (1907), referred to vacuum.
 */
export const UNIT_RATIOS = {
  weber: { year: 1856, speed: 3.1074e8 },
  maxwell: { year: 1868, speed: 2.88e8 },
  thomson: { year: 1869, speed: 2.82e8 },
  rosa: { year: 1907, speed: 2.9971e8 },
} as const;

/** Speed of light measured with light, m/s, as listed in the same table. */
export const LIGHT_SPEEDS = {
  fizeau: { year: 1849, speed: 3.14e8 },
  foucault: { year: 1862, speed: 2.9836e8 },
} as const;

/**
 * Static dielectric constant of water at t °C, 0 to 100, at normal pressure
 * (Malmberg and Maryott, J. Res. NBS 56, 1, 1956).
 */
export function waterStaticKappa(t: number): number {
  return 87.74 - 0.40008 * t + 9.398e-4 * t * t - 1.41e-6 * t ** 3;
}

/**
 * Dielectric constant (real part) and loss (imaginary part) of water at a
 * frequency in Hz and a temperature in °C: the double Debye model of
 * Recommendation ITU-R P.840-7, given there for up to 200 GHz.
 */
export function waterPermittivity(frequency: number, t: number): { real: number; loss: number } {
  const x = 300 / (t + 273.15) - 1;
  const e0 = 77.66 + 103.3 * x;
  const e1 = 0.0671 * e0;
  const e2 = 3.52;
  const fp = (20.2 - 146 * x + 316 * x * x) * 1e9;
  const fs = 39.8 * fp;
  const p = 1 + (frequency / fp) ** 2;
  const s = 1 + (frequency / fs) ** 2;
  return {
    real: (e0 - e1) / p + (e1 - e2) / s + e2,
    loss: (frequency * (e0 - e1)) / (fp * p) + (frequency * (e1 - e2)) / (fs * s),
  };
}
