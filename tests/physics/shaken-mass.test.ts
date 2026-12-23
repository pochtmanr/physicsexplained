import { describe, expect, it } from "vitest";
import { amplitudeToDecibels, flatFrom, shakenPosition, shakenResponse } from "@/lib/physics/shaken-mass";

describe("shaken mass on a spring", () => {
  it("rides with slow ground and stays still over fast ground", () => {
    const slow = shakenResponse(0.01, 0.7);
    expect(slow.mass).toBeCloseTo(1, 3);
    expect(slow.pen).toBeCloseTo(1e-4, 6);
    const fast = shakenResponse(100, 0.7);
    expect(fast.pen).toBeCloseTo(1, 3);
    expect(fast.mass).toBeLessThan(0.02);
    expect(fast.penLag).toBeCloseTo(Math.PI, 1);
  });

  it("gives the pen Q times the ground, a quarter cycle late, at the natural frequency", () => {
    for (const q of [0.5, 0.7, 2, 4]) {
      const { pen, penLag, mass } = shakenResponse(1, q);
      expect(pen).toBeCloseTo(q, 12);
      expect(penLag).toBeCloseTo(Math.PI / 2, 12);
      expect(mass).toBeCloseTo(Math.sqrt(1 + q * q), 12);
    }
  });

  it("obeys the equation of motion", () => {
    // Natural angular frequency 1, so θ = ratio·t.
    const [ratio, q, h] = [1.7, 1.3, 1e-4];
    for (const t of [0.3, 1.9, 4.4]) {
      const at = (s: number) => shakenPosition(ratio * s, ratio, q);
      const [a, b, c] = [at(t - h), at(t), at(t + h)];
      const acceleration = (a.mass - 2 * b.mass + c.mass) / (h * h);
      const slide = (c.pen - a.pen) / (2 * h);
      expect(acceleration).toBeCloseTo(-b.pen - slide / q, 5);
    }
  });

  it("matches the known transmissibility: 1 at √2 times the natural frequency for every Q", () => {
    for (const q of [0.5, 1, 4]) expect(shakenResponse(Math.SQRT2, q).mass).toBeCloseTo(1, 12);
  });

  it("follows its own lag", () => {
    const { mass, massLag } = shakenResponse(1.4, 2);
    expect(shakenPosition(0.8, 1.4, 2).mass).toBeCloseTo(mass * Math.sin(0.8 - massLag), 12);
  });
});

describe("decibels and the flat range", () => {
  it("converts amplitudes", () => {
    expect(amplitudeToDecibels(10)).toBeCloseTo(20, 12);
    expect(amplitudeToDecibels(2)).toBeCloseTo(6.02, 2);
    expect(amplitudeToDecibels(1 / Math.SQRT2)).toBeCloseTo(-3.01, 2);
  });

  it("starts at the natural frequency for Q = 0.707", () => {
    expect(flatFrom(Math.SQRT1_2)).toBeCloseTo(1, 12);
  });

  it("holds everywhere above its start and fails just below", () => {
    const limit = 3.02;
    for (const q of [0.5, 0.7, 1, 1.3, 1.5, 2, 4]) {
      const from = flatFrom(q);
      const db = (r: number) => Math.abs(amplitudeToDecibels(shakenResponse(r, q).pen));
      expect(db(from)).toBeCloseTo(3.01, 2);
      for (let r = from; r < 40; r *= 1.05) expect(db(r)).toBeLessThan(limit);
      expect(db(from * 0.98)).toBeGreaterThan(3);
    }
  });

  it("slopes at 12 dB per octave below the natural frequency", () => {
    const step = shakenResponse(0.02, 0.7).pen / shakenResponse(0.01, 0.7).pen;
    expect(amplitudeToDecibels(step)).toBeCloseTo(12.04, 1);
  });
});
