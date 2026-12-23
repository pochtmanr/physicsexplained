/**
 * Refractive index and absorption across one absorption line, and what the
 * line does to a pulse of light.
 *
 * Part 1, the Lorentz oscillator. Electrons held by springs of natural
 * frequency ω₀, damped at rate γ. With x = ω/ω₀, strength f = ω_p²/ω₀² and
 * width g = γ/ω₀ (time dependence e^{−iωt}, so κ > 0 is absorption):
 *
 *   (n + iκ)² = 1 + f / (1 − x² − i g x)
 *
 * The group index is n_g = d(xn)/dx. Between the maximum and the minimum of
 * n(x) the index falls with frequency: anomalous dispersion.
 *
 * Part 2, a pulse tuned to the centre of a narrow, weak line of half-width Γ
 * (half width at half maximum, rad per unit time). In time measured from the
 * moment light in vacuum would arrive, the slowly varying field obeys
 *
 *   E_out(τ) = E_in(τ) − ∫₀^∞ K(s) E_in(τ − s) ds,
 *   K(s) = bΓ e^{−Γs} J₁(2√(bΓs)) / √(bΓs),
 *
 * where e^{−2b} is the transmitted intensity at the centre of the line. The
 * integral reaches only into the past: nothing at the exit can depend on
 * light that a pulse in vacuum would not have brought yet. For a long smooth
 * pulse the result is e^{−b} E_in(τ + b/Γ), a peak that is early by b/Γ.
 */

// ── The Lorentz line ─────────────────────────────────────────────────────

export interface LorentzLine {
  /** f = ω_p²/ω₀², how strongly the electrons respond. */
  strength: number;
  /** g = γ/ω₀, the relative width of the line. */
  width: number;
}

export interface OpticalResponse {
  /** Refractive index. */
  n: number;
  /** Extinction coefficient κ. */
  kappa: number;
  /** Group index; the group velocity is c / groupIndex. */
  groupIndex: number;
}

export function lorentzResponse(x: number, { strength: f, width: g }: LorentzLine): OpticalResponse {
  const re = 1 - x * x;
  const im = -g * x;
  const m2 = re * re + im * im;
  // ε = 1 + f / (re + i im)
  const er = 1 + (f * re) / m2;
  const ei = (-f * im) / m2;
  const mod = Math.hypot(er, ei);
  const n = Math.sqrt((mod + er) / 2);
  const kappa = ei / (2 * n);
  // dε/dx = f (2x + i g) / (re + i im)²
  const qr = re * re - im * im;
  const qi = 2 * re * im;
  const q2 = m2 * m2;
  const dr = (f * (2 * x * qr + g * qi)) / q2;
  const di = (f * (g * qr - 2 * x * qi)) / q2;
  // N' = ε' / (2N); its real part is dn/dx.
  const dn = (dr * n + di * kappa) / (2 * (n * n + kappa * kappa));
  return { n, kappa, groupIndex: n + x * dn };
}

/** How far the electrons lag behind the field, in degrees: 0 to 180, 90 at x = 1. */
export function electronLag(x: number, width: number): number {
  return (Math.atan2(width * x, 1 - x * x) * 180) / Math.PI;
}

/** The part of the intensity left after a path of one vacuum wavelength. */
export function leftAfterWavelength(kappa: number): number {
  return Math.exp(-4 * Math.PI * kappa);
}

/** The frequencies x of the maximum and the minimum of n(x), around x = 1. */
export function anomalousBand(line: LorentzLine): { from: number; to: number } {
  const n = (x: number) => lorentzResponse(x, line).n;
  const extreme = (lo: number, hi: number, sign: 1 | -1): number => {
    // One smooth hill between the ends: ternary search.
    let a = lo;
    let b = hi;
    for (let i = 0; i < 80; i++) {
      const p = a + (b - a) / 3;
      const q = b - (b - a) / 3;
      if (sign * n(p) < sign * n(q)) a = p;
      else b = q;
    }
    return (a + b) / 2;
  };
  return { from: extreme(0.5, 1, 1), to: extreme(1, 1.6, -1) };
}

// ── A pulse through the line ─────────────────────────────────────────────

export interface FastLight {
  /** Half the absorbance: e^{−2b} of the light passes at the line centre. */
  b: number;
  /** Half-width of the line Γ, per unit time. */
  gamma: number;
  /** The field of the pulse is exp(−τ²/2σ²) before the cut. */
  sigma: number;
  /** The input is switched off at this time; null leaves it whole. */
  cut: number | null;
}

/** J₁(2√u)/√u as a power series; 1 at u = 0. */
export function besselKernel(u: number): number {
  let term = 1;
  let sum = 1;
  for (let k = 1; k < 80; k++) {
    term *= -u / (k * (k + 1));
    sum += term;
    if (Math.abs(term) < 1e-14) break;
  }
  return sum;
}

/** Field of the pulse that crossed vacuum. Its peak is 1 at τ = 0. */
export function inputField(tau: number, p: FastLight): number {
  if (p.cut !== null && tau > p.cut) return 0;
  return Math.exp(-(tau * tau) / (2 * p.sigma * p.sigma));
}

/** Field of the pulse that crossed the medium, at the same detector time. */
export function outputField(tau: number, p: FastLight, steps = 160): number {
  // Only s ≥ 0 counts, and after the cut only the light sent before it.
  const from = p.cut === null ? 0 : Math.max(0, tau - p.cut);
  const h = 14 / p.gamma / steps;
  let sum = 0;
  for (let i = 0; i <= steps; i++) {
    const s = from + i * h;
    const weight = i === 0 || i === steps ? 1 : i % 2 ? 4 : 2;
    const past = tau - s;
    sum +=
      weight *
      Math.exp(-p.gamma * s - (past * past) / (2 * p.sigma * p.sigma)) *
      besselKernel(p.b * p.gamma * s);
  }
  return inputField(tau, p) - (p.b * p.gamma * sum * h) / 3;
}

/** Time and intensity of the peak at the exit, for the whole pulse. */
export function outputPeak(p: FastLight): { tau: number; intensity: number } {
  const whole = { ...p, cut: null };
  const intensity = (tau: number) => outputField(tau, whole) ** 2;
  let a = (-2 * p.b) / p.gamma - 1;
  let b = 1;
  for (let i = 0; i < 40; i++) {
    const m = a + (b - a) / 3;
    const n = b - (b - a) / 3;
    if (intensity(m) < intensity(n)) a = m;
    else b = n;
  }
  const tau = (a + b) / 2;
  return { tau, intensity: intensity(tau) };
}

/** Group index at the line centre for a sample that light in vacuum crosses in `transit`. */
export function centreGroupIndex(b: number, gamma: number, transit: number): number {
  return 1 - b / gamma / transit;
}
