import { describe, expect, it } from "vitest";
import {
  anomalousBand,
  besselKernel,
  centreGroupIndex,
  electronLag,
  inputField,
  leftAfterWavelength,
  lorentzResponse,
  outputField,
  outputPeak,
  type FastLight,
  type LorentzLine,
} from "@/lib/physics/anomalous-dispersion";

const line: LorentzLine = { strength: 0.02, width: 0.1 };

describe("Lorentz line", () => {
  it("solves (n + iκ)² = 1 + f/(1 − x² − igx)", () => {
    for (const x of [0.6, 0.95, 1, 1.04, 1.5]) {
      const { n, kappa } = lorentzResponse(x, line);
      const m2 = (1 - x * x) ** 2 + (0.1 * x) ** 2;
      expect(n * n - kappa * kappa).toBeCloseTo(1 + (0.02 * (1 - x * x)) / m2, 12);
      expect(2 * n * kappa).toBeCloseTo((0.02 * 0.1 * x) / m2, 12);
    }
  });

  it("has the static and the high-frequency limits", () => {
    expect(lorentzResponse(0, line).n).toBeCloseTo(Math.sqrt(1.02), 12);
    const far = lorentzResponse(50, line);
    expect(far.n).toBeLessThan(1);
    expect(far.n).toBeCloseTo(1, 4);
  });

  it("gives the group index as d(xn)/dx", () => {
    const h = 1e-5;
    for (const x of [0.7, 0.97, 1, 1.05, 1.4]) {
      const xn = (y: number) => y * lorentzResponse(y, line).n;
      expect(lorentzResponse(x, line).groupIndex).toBeCloseTo((xn(x + h) - xn(x - h)) / (2 * h), 6);
    }
  });

  it("falls with frequency only between the two extremes, about one width apart", () => {
    const { from, to } = anomalousBand(line);
    expect(from).toBeGreaterThan(0.9);
    expect(from).toBeLessThan(1);
    expect(to).toBeGreaterThan(1);
    expect(to - from).toBeCloseTo(line.width, 1);
    const n = (x: number) => lorentzResponse(x, line).n;
    for (let x = 0.6; x < 1.4; x += 0.005) {
      if (Math.abs(x - from) < 0.006 || Math.abs(x + 0.005 - from) < 0.006) continue;
      if (Math.abs(x - to) < 0.006 || Math.abs(x + 0.005 - to) < 0.006) continue;
      const falls = n(x + 0.005) < n(x);
      expect(falls, `x = ${x}`).toBe(x > from && x < to);
    }
  });

  it("has a negative group velocity in a narrow line and a fast one in a wide line", () => {
    expect(lorentzResponse(1, line).groupIndex).toBeLessThan(0);
    const wide = lorentzResponse(1, { strength: 0.02, width: 0.2 }).groupIndex;
    expect(wide).toBeGreaterThan(0);
    expect(wide).toBeLessThan(1);
    // Away from the line the pulse is slower than c, though n < 1 above it.
    expect(lorentzResponse(1.3, line).n).toBeLessThan(1);
    expect(lorentzResponse(1.3, line).groupIndex).toBeGreaterThan(1);
  });

  it("lags by 90° at the line and absorbs most there", () => {
    expect(electronLag(1, 0.1)).toBeCloseTo(90, 10);
    expect(electronLag(0.5, 0.1)).toBeLessThan(5);
    expect(electronLag(1.5, 0.1)).toBeGreaterThan(170);
    expect(leftAfterWavelength(lorentzResponse(1, line).kappa)).toBeCloseTo(0.286, 2);
  });
});

describe("pulse through an absorbing line", () => {
  const p: FastLight = { b: 1.5, gamma: 1, sigma: 4, cut: null };

  it("starts its kernel at 1 and matches J₁", () => {
    expect(besselKernel(0)).toBe(1);
    // J₁(2) = 0.5767248
    expect(besselKernel(1)).toBeCloseTo(0.5767248, 6);
    // J₁(8) = 0.2346363, u = 16
    expect(besselKernel(16) * 4).toBeCloseTo(0.2346363, 6);
  });

  it("dims steady light to e^{−2b}", () => {
    const steady = { ...p, sigma: 1e5 };
    expect(outputField(0, steady, 600) ** 2).toBeCloseTo(Math.exp(-3), 4);
  });

  it("brings the peak out early by about b/Γ", () => {
    const long = outputPeak({ ...p, sigma: 12 });
    expect(long.tau).toBeCloseTo(-1.5, 1);
    expect(long.intensity).toBeCloseTo(Math.exp(-3), 2);
    const { tau } = outputPeak(p);
    expect(tau).toBeLessThan(-1.1);
    expect(tau).toBeGreaterThan(-1.5);
  });

  it("never runs ahead of the cut: before it the output is unchanged", () => {
    const cut = { ...p, cut: -1 };
    for (const tau of [-8, -3, -1.3, -1]) expect(outputField(tau, cut)).toBe(outputField(tau, p));
    // The peak is out although the input was cut before reaching its own.
    expect(outputPeak(p).tau).toBeLessThan(cut.cut);
    // Right after the cut the atoms alone radiate, and the light changes at once.
    expect(outputField(-0.999, cut)).toBeCloseTo(outputField(-1, p) - inputField(-1, p), 2);
  });

  it("stays below the light that crossed vacuum", () => {
    for (let tau = -12; tau <= 12; tau += 0.5)
      expect(Math.abs(outputField(tau, p))).toBeLessThanOrEqual(inputField(tau, p) + 1e-6);
  });

  it("gives a negative group index in a thin sample", () => {
    expect(centreGroupIndex(1.5, 1, 0.33356)).toBeCloseTo(-3.5, 1);
    expect(centreGroupIndex(0, 1, 0.33356)).toBe(1);
  });
});
