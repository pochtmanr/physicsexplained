import { describe, expect, it } from "vitest";
import { createRng } from "@/lib/physics/thermodynamics/random";
import { CRITICAL, FIRST_WINDOW, KEPT, Magnet, ellipticK, exactEnergy, exactMagnetisation, upChance, type MagnetSetup } from "./physics";

const magnet = (setup: Partial<MagnetSetup>, seed?: number) => new Magnet({ size: "32", start: "up", temperature: 2, field: 0, ...setup }, seed);

describe("exact results", () => {
  it("know the critical point", () => {
    expect(CRITICAL).toBeCloseTo(2.269185, 6);
    // Duality: sinh(2/T) = 1 there.
    expect(Math.sinh(2 / CRITICAL)).toBeCloseTo(1, 12);
    expect(exactEnergy(CRITICAL)).toBeCloseTo(-Math.SQRT2, 9);
    expect(exactMagnetisation(CRITICAL)).toBe(0);
  });

  it("give the energy its known limits", () => {
    expect(ellipticK(0)).toBeCloseTo(Math.PI / 2, 12);
    expect(ellipticK(Math.SQRT1_2)).toBeCloseTo(1.8540746773, 9);
    expect(exactEnergy(0.5)).toBeCloseTo(-2, 5);
    // Hot: −2 tanh(1/T) for the four bonds to first order.
    expect(exactEnergy(100)).toBeCloseTo(-0.02, 4);
    // No jump in the energy: no latent heat.
    expect(exactEnergy(CRITICAL + 1e-6) - exactEnergy(CRITICAL - 1e-6)).toBeLessThan(1e-4);
  });
});

describe("the heat bath", () => {
  it("obeys detailed balance", () => {
    for (const T of [0.7, 2.269, 5])
      for (const h of [-0.4, 0, 1])
        for (const n of [-4, -2, 0, 2, 4]) {
          const up = upChance(n, T, h);
          // P(down→up) / P(up→down) = exp(−ΔE/T), with ΔE = −2(n + h) for a flip up.
          expect(up / upChance(-n, T, -h)).toBeCloseTo(Math.exp((2 * (n + h)) / T), 4);
          expect(up + upChance(-n, T, -h)).toBeCloseTo(1, 12);
        }
  });

  it("joins opposite edges and gives each spin four neighbours", () => {
    const m = magnet({ size: "16" });
    m.spins.fill(-1);
    m.spins[0] = 1;
    const seen = Array.from({ length: 256 }, (_, i) => i).filter((i) => m.neighbours(i) === -2);
    expect(seen).toEqual([1, 15, 16, 240]);
  });

  it("keeps its running sums true", () => {
    for (const temperature of [1.2, 2.269, 4]) {
      const m = magnet({ start: "random", temperature, field: 0.3 });
      m.advance(300.5);
      expect(m.count()).toEqual([m.total, m.bonds]);
      expect(m.sweeps).toBe(300);
      expect(m.e()).toBeCloseTo(-(m.bonds + 0.3 * m.total) / 1024, 12);
    }
  });

  it("fluctuates as the Boltzmann distribution demands", () => {
    // The fluctuations of the energy must give the same heat capacity as the slope of its mean: Var(E)/T² = dE/dT.
    const energyAt = (temperature: number) => {
      const m = magnet({ size: "16", temperature }, 7);
      m.advance(500);
      let sum = 0;
      let square = 0;
      const n = 20000;
      for (let i = 0; i < n; i++) {
        m.advance(1);
        const e = m.e() * 256;
        sum += e;
        square += e * e;
      }
      return { mean: sum / n, variance: square / n - (sum / n) ** 2 };
    };
    const T = 3;
    const slope = (energyAt(T + 0.1).mean - energyAt(T - 0.1).mean) / 0.2;
    expect(Math.abs(energyAt(T).variance / (T * T) / slope - 1)).toBeLessThan(0.1);
  });

  it("meets Onsager's magnetisation and energy", () => {
    for (const [temperature, sweeps] of [[1.5, 1500], [2, 3000], [3.5, 3000]] as const) {
      const m = magnet({ size: "64", temperature });
      m.advance(sweeps);
      const means = m.means()!;
      expect(Math.abs(means.e - exactEnergy(temperature))).toBeLessThan(0.01);
      if (temperature < CRITICAL) expect(Math.abs(means.absM - exactMagnetisation(temperature))).toBeLessThan(0.01);
      else expect(means.absM).toBeLessThan(0.06);
    }
  });

  it("answers a field as the high-temperature series says", () => {
    // Susceptibility of the square lattice without a field: χT = 1 + 4v + 12v² + 36v³ + 100v⁴ + …, v = tanh(1/T).
    const T = 5;
    const field = 0.05;
    const v = Math.tanh(1 / T);
    const chi = (1 + 4 * v + 12 * v ** 2 + 36 * v ** 3 + 100 * v ** 4 + 276 * v ** 5 + 740 * v ** 6) / T;
    const m = magnet({ size: "128", temperature: T, field });
    m.advance(4000);
    expect(Math.abs(m.means()!.m / (chi * field) - 1)).toBeLessThan(0.05);
  });
});

describe("the run", () => {
  it("is the same for the same setting, however it is cut into frames", () => {
    const a = magnet({ start: "random" });
    const b = magnet({ start: "random" });
    a.advance(40);
    const rng = createRng(3);
    let done = 0;
    while (done < 40) {
      const part = Math.min(40 - done, Math.ceil(rng() * 512) / 1024);
      b.advance(part);
      done += part;
    }
    expect(b.sweeps).toBe(40);
    expect([...b.spins]).toEqual([...a.spins]);
  });

  it("keeps a bounded record and drops the approach from its means", () => {
    const m = magnet({ temperature: 3.5 });
    expect(m.means()).toBeNull();
    m.advance(KEPT + 200);
    expect(m.record).toHaveLength(KEPT);
    const { sweeps, absM } = m.means()!;
    expect(sweeps).toBeGreaterThan((KEPT + 200) / 4);
    expect(sweeps).toBeLessThanOrEqual(KEPT + 200);
    // It began with m = 1: a mean that kept the start would show it.
    expect(absM).toBeLessThan(0.12);
    m.configure({ temperature: 1, field: 0 });
    expect(m.means()).toBeNull();
    m.advance(FIRST_WINDOW + 1);
    expect(m.means()).not.toBeNull();
  });
});
