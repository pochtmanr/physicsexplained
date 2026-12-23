import { describe, expect, it } from "vitest";
import { ELECTRON_MASS, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import { doublingTime, freePacket, matterGroupVelocity, matterPhaseVelocity, packetWidth, speedSpread, sumComponents } from "@/lib/physics/quantum/wave-packet";
import {
  SPREADING_BODIES, bestStartingWidth, builderWaves, copyDistance, copyWidth, lightPacket, matterCrest, relativeDensity, timeToWidth,
  wavenumberSpread,
} from "@/lib/physics/quantum/packet-figures";

const K0 = 2 * Math.PI;

describe("building a packet", () => {
  it("never beats σ_x σ_k = ½, for any number of waves, spread or shape", () => {
    for (const shape of ["bell", "equal"] as const)
      for (const sigma of [0.3, 0.6, 1.2])
        for (let n = 2; n <= 31; n++) {
          const waves = builderWaves(K0, sigma, n, shape);
          expect(copyWidth(waves) * wavenumberSpread(waves), `${shape} ${sigma} ${n}`).toBeGreaterThan(0.4995);
        }
  });
  it("the bell reaches the limit and equal waves do not", () => {
    const product = (shape: "bell" | "equal") => {
      const w = builderWaves(K0, 0.6, 31, shape);
      return copyWidth(w) * wavenumberSpread(w);
    };
    expect(product("bell")).toBeCloseTo(0.5, 2);
    expect(product("equal")).toBeGreaterThan(1);
  });
  it("copies repeat at 2π/spacing and move away as waves are added", () => {
    const seven = builderWaves(K0, 0.6, 7, "bell");
    expect(copyDistance(seven)).toBeCloseTo((2 * Math.PI) / (0.6 * 2 * Math.sqrt(11) / 6), 6);
    expect(sumComponents(copyDistance(seven), seven).envelope).toBeCloseTo(1, 6);
    expect(copyDistance(builderWaves(K0, 0.6, 21, "bell"))).toBeGreaterThan(20);
    expect(copyDistance(builderWaves(K0, 0.6, 1, "bell"))).toBe(Infinity);
  });
  it("each added wave sends the copies further off", () => {
    for (let n = 3; n <= 31; n++)
      expect(copyDistance(builderWaves(K0, 0.6, n, "bell"))).toBeGreaterThan(copyDistance(builderWaves(K0, 0.6, n - 1, "bell")));
  });
  it("keeps every wave's k positive and the spread as asked", () => {
    expect(builderWaves(K0, 1.2, 31, "bell")[0].k).toBeGreaterThan(0);
    expect(wavenumberSpread(builderWaves(K0, 0.6, 9, "equal"))).toBeCloseTo(0.6, 6);
    for (const n of [2, 3, 9, 10, 31]) expect(wavenumberSpread(builderWaves(K0, 0.6, n, "bell"))).toBeCloseTo(0.6, 2);
  });
});

describe("following a crest", () => {
  const k = 4e9, m = ELECTRON_MASS;
  it("the crest stays a crest of the packet and falls behind at v/2", () => {
    const x0 = (2 * Math.PI * 2) / k;
    const t = 1e-14;
    const x = matterCrest(x0, t, k, m);
    const { re, density } = freePacket(x, t, { k0: k, sigma0: 2.5e-9, mass: m });
    expect(re / Math.sqrt(density)).toBeGreaterThan(0.98);
    expect((matterGroupVelocity(k, m) - matterPhaseVelocity(k, m)) / matterGroupVelocity(k, m)).toBeCloseTo(0.5, 12);
  });
  it("light keeps its shape and its crests", () => {
    const p = { k0: k, sigma0: 2.5e-9 };
    const t = 5e-17;
    expect(lightPacket(1e-9 + SPEED_OF_LIGHT * t, t, p).re).toBeCloseTo(lightPacket(1e-9, 0, p).re, 6);
  });
});

describe("three bodies", () => {
  const { electron, c60, dust } = SPREADING_BODIES;
  it("doubling times: 0.30 fs, 9.9 µs, a million years", () => {
    expect(doublingTime(electron.sigma0, electron.mass) * 1e15).toBeCloseTo(0.299, 3);
    expect(doublingTime(c60.sigma0, c60.mass) * 1e6).toBeCloseTo(9.9, 1);
    expect(doublingTime(dust.sigma0, dust.mass) / 3.156e13).toBeCloseTo(1.04, 2);
  });
  it("C₆₀ is about 17 µm wide after the 6 ms flight to the Vienna detector", () => {
    expect(speedSpread(c60.sigma0, c60.mass) * 1e3).toBeCloseTo(2.78, 2);
    expect(packetWidth(c60.sigma0, c60.mass, 1.2 / 200) * 1e6).toBeCloseTo(16.7, 1);
  });
  it("timeToWidth inverts the width, and the density keeps its area", () => {
    const t = timeToWidth(c60.sigma0, c60.mass, 1e-6);
    expect(packetWidth(c60.sigma0, c60.mass, t) * 1e6).toBeCloseTo(1, 9);
    let area = 0;
    const s = electron.sigma0;
    for (let x = -40 * s; x < 40 * s; x += s / 50) area += relativeDensity(x, 1e-15, s, electron.mass) / 50;
    expect(area).toBeCloseTo(Math.sqrt(2 * Math.PI), 4);
  });
  it("the best starting width grows by √2 and loses to narrower and wider starts", () => {
    const t = 1e-9;
    const best = bestStartingWidth(t, ELECTRON_MASS);
    const end = packetWidth(best, ELECTRON_MASS, t);
    expect(end / best).toBeCloseTo(Math.SQRT2, 9);
    expect(packetWidth(best * 0.8, ELECTRON_MASS, t)).toBeGreaterThan(end);
    expect(packetWidth(best * 1.2, ELECTRON_MASS, t)).toBeGreaterThan(end);
  });
});
