import { describe, expect, it } from "vitest";
import { ELECTRON_MASS, H_BAR, SPEED_OF_LIGHT } from "@/lib/physics/constants";
import {
  doublingTime, freePacket, matterGroupVelocity, matterOmega, matterPhaseVelocity, packetComponents, packetWidth,
  relativisticPhaseVelocity, speedSpread, sumComponents,
} from "@/lib/physics/quantum/wave-packet";

const m = ELECTRON_MASS;
const v = 1e6;
const k0 = (m * v) / H_BAR;

describe("velocities", () => {
  it("the packet moves at v, the crests at v/2, and dω/dk agrees", () => {
    expect(matterGroupVelocity(k0, m)).toBeCloseTo(v, 3);
    expect(matterPhaseVelocity(k0, m)).toBeCloseTo(v / 2, 3);
    const h = k0 * 1e-5;
    expect((matterOmega(k0 + h, m) - matterOmega(k0 - h, m)) / (2 * h) / v).toBeCloseTo(1, 8);
  });
  it("with the rest energy the crests beat light: v_p v = c²", () => {
    expect(relativisticPhaseVelocity(v) * v).toBeCloseTo(SPEED_OF_LIGHT ** 2, -3);
  });
});

describe("spreading", () => {
  it("an electron 0.1 nm wide doubles in 0.3 fs; a microgram grain 1 µm wide takes a million years", () => {
    expect(doublingTime(1e-10, m) * 1e15).toBeCloseTo(0.299, 3);
    expect(packetWidth(1e-10, m, doublingTime(1e-10, m)) / 1e-10).toBeCloseTo(2, 12);
    expect(doublingTime(1e-6, 1e-9) / 3.156e7 / 1e6).toBeCloseTo(1.04, 2);
  });
  it("late growth is the spread of speeds", () => {
    const t = 1e-12;
    expect(packetWidth(1e-10, m, t) / t / speedSpread(1e-10, m)).toBeCloseTo(1, 4);
  });
  it("the closed form keeps total probability 1, moves at v, has width σ(t), and solves the equation", () => {
    const p = { k0, sigma0: 1e-9, mass: m };
    const t = 3e-14;
    let total = 0, mean = 0, square = 0;
    const dx = 2e-11;
    const centre = v * t;
    for (let x = centre - 4e-8; x < centre + 4e-8; x += dx) {
      const { density } = freePacket(x, t, p);
      total += density * dx; mean += x * density * dx; square += x * x * density * dx;
    }
    expect(total).toBeCloseTo(1, 6);
    expect(mean / centre).toBeCloseTo(1, 6);
    expect(Math.sqrt(square - mean * mean) / packetWidth(1e-9, m, t)).toBeCloseTo(1, 4);
    // iħ ∂ψ/∂t = −ħ²/2m ∂²ψ/∂x²  →  ∂Re/∂t = −(ħ/2m) ∂²Im/∂x²
    const x = centre + 0.7e-9, hx = 1e-12, ht = 1e-19;
    const dRe = (freePacket(x, t + ht, p).re - freePacket(x, t - ht, p).re) / (2 * ht);
    const d2Im = (freePacket(x + hx, t, p).im - 2 * freePacket(x, t, p).im + freePacket(x - hx, t, p).im) / (hx * hx);
    expect(dRe / ((-H_BAR / (2 * m)) * d2Im)).toBeCloseTo(1, 3);
  });
});

describe("building a packet", () => {
  it("one wave has no envelope; many give σ_x = 1/(2σ_k)", () => {
    expect(sumComponents(17, packetComponents(10, 0.5, 1)).envelope).toBeCloseTo(1, 12);
    const many = packetComponents(10, 0.5, 41);
    const sigma = 1 / (2 * 0.5);
    expect(sumComponents(0, many).envelope).toBeCloseTo(1, 12);
    expect(sumComponents(sigma, many).envelope ** 2).toBeCloseTo(Math.exp(-0.5), 1);
  });
});
