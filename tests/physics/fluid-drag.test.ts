import { describe, expect, it } from "vitest";
import { ELEMENTARY_CHARGE } from "@/lib/physics/constants";
import { ballDragCoefficient } from "@/lib/physics/terminal-fall";
import {
  CRISIS_END, MILLIKAN_DROP, MILLIKAN_RISES, airBallReynolds, ballFallSpeed, chargeFromSpeeds, dropRiseSpeed,
  dropSpeed, dropWeight, equalDragDisc, riderDrag, riderPower, rollingForce, shapeDrag, sphereDragCoefficient,
  stokesFallSpeed, viscosityFromFall, LIQUIDS,
} from "@/lib/physics/fluid-drag";

describe("standard drag curve of a sphere (Clift, Grace and Weber)", () => {
  it("starts on Stokes' law and leaves it near Re = 1", () => {
    expect(sphereDragCoefficient(0.001) * 0.001).toBeCloseTo(24, 2);
    expect(sphereDragCoefficient(0.1) / 240).toBeCloseTo(1.018, 2);
    expect(sphereDragCoefficient(1) / 24).toBeCloseTo(1.1315, 4);
  });
  it("matches the published check value at Re = 200", () => {
    expect(sphereDragCoefficient(200)).toBeCloseTo(0.77563, 4);
  });
  it("agrees with Brown and Lawler's fit within 10% up to 2×10⁵", () => {
    for (let w = -1; w <= 5.3; w += 0.1) {
      const re = 10 ** w;
      expect(Math.abs(sphereDragCoefficient(re) / ballDragCoefficient(re) - 1), `${re}`).toBeLessThan(0.1);
    }
  });
  it("is nearly flat, then falls about fivefold in the crisis", () => {
    for (const re of [1e3, 3e3, 1e4, 1e5, 3e5]) {
      expect(sphereDragCoefficient(re)).toBeGreaterThan(0.37);
      expect(sphereDragCoefficient(re)).toBeLessThan(0.53);
    }
    expect(sphereDragCoefficient(CRISIS_END)).toBeCloseTo(0.089, 2);
    expect(sphereDragCoefficient(1e6)).toBeCloseTo(0.11, 6);
  });
  it("has no jump above 0.02 where the pieces meet", () => {
    for (const re of [0.01, 20, 260, 1500, 1.2e4, 4.4e4, 3.38e5, 4e5, 4.1e5]) {
      const [a, b] = [sphereDragCoefficient(re * (1 - 1e-9)), sphereDragCoefficient(re * (1 + 1e-9))];
      expect(Math.abs(b / a - 1), `${re}`).toBeLessThan(0.1);
    }
  });
  it("puts the balls of the figure where they belong", () => {
    expect(airBallReynolds("droplet")).toBeCloseTo(0.016, 3);
    expect(airBallReynolds("tableTennis")).toBeCloseTo(26600, -2);
    expect(airBallReynolds("football")).toBeCloseTo(4.39e5, -4);
  });
});

describe("shapes and the cyclist", () => {
  it("gives a disc a fifth as wide the drag of a streamlined body", () => {
    expect(equalDragDisc("streamlined", 0.1)).toBeCloseTo(0.0191, 4);
    expect(shapeDrag("disc", equalDragDisc("streamlined", 0.1), 30)).toBeCloseTo(shapeDrag("streamlined", 0.1, 30), 9);
    expect(shapeDrag("disc", 0.1, 30)).toBeCloseTo(4.68, 2);
  });
  it("needs about eight times the air power at twice the speed", () => {
    expect(riderDrag(10, 0, "racing")).toBeCloseTo(19.07, 2);
    expect(rollingForce).toBeCloseTo(4.17, 2);
    expect(riderDrag(12, 0, "upright") * 12).toBeCloseTo(8 * riderDrag(6, 0, "upright") * 6, 9);
    expect(riderDrag(3, -5, "upright")).toBeLessThan(0);
    expect(riderPower(10, 0, "racing")).toBeCloseTo(232.4, 1);
  });
});

describe("falling-ball viscometer", () => {
  it("recovers the viscosity of a thick liquid and misreads a thin one", () => {
    const honey = ballFallSpeed(0.002, "honey");
    expect(honey).toBeCloseTo(stokesFallSpeed(0.002, "honey"), 6);
    expect(viscosityFromFall(honey, 0.002, "honey") / LIQUIDS.honey.viscosity).toBeCloseTo(1, 2);
    expect(viscosityFromFall(ballFallSpeed(0.005, "oliveOil"), 0.005, "oliveOil")).toBeGreaterThan(1.5 * 0.08);
  });
});

describe("Millikan's drop No. 6", () => {
  it("falls at the speed he printed, 0.08584 cm/s, within 1%", () => {
    expect(dropSpeed(dropWeight) / 8.584e-4).toBeCloseTo(1, 1);
    expect(Math.abs(dropSpeed(dropWeight) / 8.584e-4 - 1)).toBeLessThan(0.01);
  });
  it("rises as he timed it, for every charge", () => {
    for (const [n, inverse] of MILLIKAN_RISES) {
      expect(Math.abs(dropRiseSpeed(n) - inverse * MILLIKAN_DROP.fallDistance), `${n}`).toBeLessThan(1.2e-5);
    }
  });
  it("gives the charge back from the two speeds", () => {
    expect(chargeFromSpeeds(dropSpeed(dropWeight), dropRiseSpeed(18)) / ELEMENTARY_CHARGE).toBeCloseTo(18, 9);
  });
});
