import { describe, expect, it } from "vitest";
import {
  DRAG_BALLS,
  bestDragAngle,
  descentAngle,
  dragFlight,
  dragRange,
  dragToWeight,
  stateAtTime,
  terminalSpeedOf,
  vacuumState,
} from "@/lib/physics/projectile-drag";
import { G_EARTH, range, timeOfFlight } from "@/lib/physics/projectile";
import { throwRange } from "@/lib/physics/projectile-range";

const rad = (deg: number) => (deg * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

describe("drag on a thrown ball", () => {
  it("has the terminal speeds that mass, size and drag coefficient give", () => {
    for (const ball of Object.values(DRAG_BALLS)) {
      expect(Math.abs(terminalSpeedOf(ball) / ball.terminal - 1)).toBeLessThan(0.03);
    }
  });

  it("goes over to the parabola when the terminal speed is huge", () => {
    for (const a of [10, 45, 80]) {
      const flight = dragFlight(30, rad(a), 1e6);
      expect(flight[flight.length - 1].x).toBeCloseTo(range(30, rad(a)), 5);
      expect(flight[flight.length - 1].t).toBeCloseTo(timeOfFlight(30, rad(a)), 5);
      expect(descentAngle(flight)).toBeCloseTo(rad(a), 6);
    }
    expect(deg(bestDragAngle(30, 1e6))).toBeCloseTo(45, 1);
  });

  it("matches the exact solution of a vertical throw", () => {
    // Rise: H = (v_t²/2g)·ln(1 + v₀²/v_t²), t = (v_t/g)·atan(v₀/v_t);
    // the ball returns at v₀·v_t/√(v₀² + v_t²).
    const [v0, vt] = [45, 40];
    const flight = dragFlight(v0, Math.PI / 2, vt);
    const top = Math.max(...flight.map((s) => s.y));
    expect(top).toBeCloseTo((vt ** 2 / (2 * G_EARTH)) * Math.log(1 + (v0 / vt) ** 2), 2);
    const end = flight[flight.length - 1];
    expect(-end.vy).toBeCloseTo((v0 * vt) / Math.hypot(v0, vt), 5);
    const rise = (vt / G_EARTH) * Math.atan(v0 / vt);
    const fall = (vt / G_EARTH) * Math.acosh(Math.exp((G_EARTH * top) / vt ** 2));
    expect(end.t).toBeCloseTo(rise + fall, 3);
  });

  it("agrees with the dictionary figure's solver", () => {
    for (const { speed, terminal } of Object.values(DRAG_BALLS)) {
      expect(dragRange(speed, rad(40), terminal)).toBeCloseTo(
        throwRange(rad(40), { speed, height: 0, terminal }),
        2,
      );
    }
  });

  it("gives the numbers quoted in the article and the guide", () => {
    const { shot, baseball, tableTennis } = DRAG_BALLS;
    const row = (b: { speed: number; terminal: number }) => {
      const best = bestDragAngle(b.speed, b.terminal);
      return [deg(best).toFixed(1), dragRange(b.speed, best, b.terminal).toFixed(1), range(b.speed, rad(45)).toFixed(1)];
    };
    expect(row(shot)).toEqual(["44.9", "19.8", "20.0"]);
    expect(row(baseball)).toEqual(["40.3", "111.9", "206.5"]);
    expect(row(tableTennis)).toEqual(["33.6", "12.8", "63.7"]);
    expect(dragToWeight(baseball.speed, baseball.terminal)).toBeCloseTo(1.27, 2);
    expect(dragToWeight(tableTennis.speed, tableTennis.terminal)).toBeCloseTo(7.7, 1);
    expect(deg(descentAngle(dragFlight(45, rad(45), 40))).toFixed(0)).toBe("59");
  });

  it("interpolates between the stored states and rests at the end", () => {
    const flight = dragFlight(45, rad(45), 40);
    const end = flight[flight.length - 1];
    expect(stateAtTime(flight, 0)).toMatchObject({ x: 0, y: 0 });
    expect(stateAtTime(flight, 1.005).x).toBeCloseTo((flight[100].x + flight[101].x) / 2, 6);
    expect(stateAtTime(flight, 99)).toEqual(end);
    expect(vacuumState(45, rad(45), 99).x).toBeCloseTo(range(45, rad(45)), 8);
    expect(dragFlight(20, 0, 40)).toHaveLength(1);
  });
});
