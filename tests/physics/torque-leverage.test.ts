import { describe, expect, it } from "vitest";
import {
  ELECTRIC_CORNER,
  MOTOR_RANGE,
  forceAcross,
  leverArm,
  leverArmFoot,
  leverTorque,
  motorTorque,
  shaftPower,
  torqueFromPower,
} from "@/lib/physics/torque-leverage";

const deg = (d: number) => (d * Math.PI) / 180;

describe("torque on a wrench", () => {
  it("is the cross product, with its sign", () => {
    for (const d of [0, 30, 90, 137, 180, -40]) {
      const F = { x: 300 * Math.cos(deg(d)), y: 300 * Math.sin(deg(d)) };
      expect(leverTorque(0.3, 300, deg(d))).toBeCloseTo(0.3 * F.y - 0 * F.x, 9);
    }
    expect(leverTorque(0.3, 300, deg(-40))).toBeLessThan(0);
  });

  it("comes out the same by lever arm and by the part across", () => {
    for (const d of [0, 20, 60, 90, 120, 180]) {
      const tau = leverTorque(0.45, 250, deg(d));
      expect(250 * leverArm(0.45, deg(d))).toBeCloseTo(tau, 9);
      expect(0.45 * forceAcross(250, deg(d))).toBeCloseTo(tau, 9);
    }
  });

  it("puts the foot of the lever arm on the line of the force, at a right angle", () => {
    for (const d of [10, 45, 90, 150]) {
      const foot = leverArmFoot(0.5, deg(d));
      const along = { x: Math.cos(deg(d)), y: Math.sin(deg(d)) };
      expect(foot.x * along.x + foot.y * along.y).toBeCloseTo(0, 12);
      expect((foot.x - 0.5) * along.y - foot.y * along.x).toBeCloseTo(0, 12);
      expect(Math.hypot(foot.x, foot.y)).toBeCloseTo(leverArm(0.5, deg(d)), 12);
    }
  });

  it("gives the numbers quoted in the guide and the article", () => {
    const tau = (r: number, f: number, d: number) => leverTorque(r, f, deg(d)).toFixed(1);
    expect(tau(0.3, 300, 90)).toBe("90.0");
    expect(tau(0.3, 300, 30)).toBe("45.0");
    expect(tau(0.3, 300, 150)).toBe("45.0");
    expect(tau(0.6, 300, 90)).toBe("180.0");
    expect(tau(0.3, 400, 90)).toBe("120.0");
    expect(Number(tau(0.3, 300, 70)) / 90).toBeCloseTo(0.94, 2);
  });
});

describe("torque and power of motors", () => {
  it("matches Volkswagen's figures for the petrol engine", () => {
    expect(motorTorque("petrol", 1500)).toBe(250);
    expect(motorTorque("petrol", 3500)).toBe(250);
    for (const n of [5000, 5500, 6000]) {
      expect(shaftPower(motorTorque("petrol", n), n)).toBeCloseTo(110_000, 6);
    }
  });

  it("matches Volkswagen's figures for the electric motor", () => {
    expect(ELECTRIC_CORNER).toBeCloseTo(4620.6, 1);
    expect(motorTorque("electric", 0)).toBe(310);
    expect(shaftPower(motorTorque("electric", 0), 0)).toBe(0);
    for (const n of [5000, 16000]) {
      expect(shaftPower(motorTorque("electric", n), n)).toBeCloseTo(150_000, 6);
    }
  });

  it("never exceeds the peaks and has no jumps", () => {
    for (const [kind, peak, power] of [["petrol", 250, 110e3], ["electric", 310, 150e3]] as const) {
      const { min, max } = MOTOR_RANGE[kind];
      for (let n = min; n < max; n += 10) {
        const t = motorTorque(kind, n);
        expect(t).toBeLessThanOrEqual(peak + 1e-9);
        expect(shaftPower(t, n)).toBeLessThanOrEqual(power + 1e-6);
        expect(Math.abs(motorTorque(kind, n + 10) - t)).toBeLessThan(3);
      }
    }
  });

  it("gives the numbers quoted in the guide and the article", () => {
    const at = (k: "petrol" | "electric", n: number) => [
      motorTorque(k, n).toFixed(0),
      (shaftPower(motorTorque(k, n), n) / 1000).toFixed(1),
    ];
    expect(at("petrol", 1500)).toEqual(["250", "39.3"]);
    expect(at("petrol", 3000)).toEqual(["250", "78.5"]);
    expect(at("petrol", 6000)).toEqual(["175", "110.0"]);
    expect(at("electric", 0)).toEqual(["310", "0.0"]);
    expect(at("electric", 8000)).toEqual(["179", "150.0"]);
    expect(at("electric", 16000)).toEqual(["90", "150.0"]);
    // The table: 80 080 kW at 102 rpm, and 260 W at 90 rpm.
    expect(torqueFromPower(80_080_000, 102) / 1e6).toBeCloseTo(7.5, 1);
    expect(torqueFromPower(260, 90)).toBeCloseTo(27.6, 1);
  });
});
