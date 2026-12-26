/**
 * The complete elliptic integral of the first kind,
 * K(k) = ∫₀^{π/2} dφ / √(1 − k² sin² φ), for a modulus |k| < 1, by the
 * arithmetic-geometric mean: K(k) = π / (2·AGM(1, √(1 − k²))). The mean
 * converges quadratically, so a handful of steps reach machine precision.
 * NaN outside the range (K diverges at |k| = 1).
 */
export function ellipticK(k: number): number {
  if (!Number.isFinite(k) || Math.abs(k) >= 1) return NaN;
  let a = 1;
  let b = Math.sqrt(1 - k * k);
  for (let i = 0; i < 40 && Math.abs(a - b) > 1e-16 * a; i++) {
    const mean = (a + b) / 2;
    b = Math.sqrt(a * b);
    a = mean;
  }
  return Math.PI / (2 * a);
}
