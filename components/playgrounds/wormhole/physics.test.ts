import { describe, expect, it } from "vitest";
import { LIGHT_MS, WIDTH_PER_M, matter, profile, safeSpeed, sheet, throatTensionPa, tideG, type Shape } from "./physics";
import { buildRayTable, criticalAngle, lookUp, markerImages, traceRay } from "./ray-table";
import {
  CLOSING_TIME, bridgeSheet, buildBridgeTable, kruskalRadius, outsideX, pulseEnd, shadowAngle, throatClock, throatRadius, traceOutside,
} from "./bridge";

const FILM: Shape = { kind: "film", a: 0.005, width: 0.05 };
const LONG: Shape = { kind: "film", a: 3, width: 0.43 };
const ELLIS: Shape = { kind: "ellis", a: 0, width: 0 };
const SHAPES = [["film", FILM], ["long", LONG], ["ellis", ELLIS]] as const;

describe.each(SHAPES)("%s", (_, shape) => {
  it("has derivatives that match its radius", () => {
    for (const l of [-6, -3.4, 0.4, 3.2, 7]) {
      const h = 1e-4;
      const p = profile(shape, l);
      expect(p.r1).toBeCloseTo((profile(shape, l + h).r - profile(shape, l - h).r) / (2 * h), 5);
      expect(p.r2).toBeCloseTo((profile(shape, l + h).r1 - profile(shape, l - h).r1) / (2 * h), 4);
    }
  });

  it("lets light through below the critical angle and returns it above", () => {
    for (const l0 of [6, 3.5, -5]) {
      const c = criticalAngle(shape, l0);
      expect(traceRay(shape, l0, c * 0.98).fate).toBe("other");
      expect(traceRay(shape, l0, c * 1.02).fate).toBe("ours");
    }
  });

  it("bends light passing far away very little", () => {
    // From far out, looking away from the wormhole, light runs almost straight.
    expect(traceRay(shape, 8, 2.8).psi).toBeCloseTo(Math.PI - 2.8, 1);
    expect(traceRay(shape, 8, Math.PI).psi).toBeCloseTo(0, 9);
  });

  it("has a table that agrees with rays traced finely", () => {
    for (const l0 of [7, 3.1, 0, -4]) {
      const table = buildRayTable(shape, l0);
      for (let i = 1; i < 40; i++) {
        const theta = (Math.PI * i) / 40;
        if (Math.abs(theta - table.critical) < 0.01) continue;
        const exact = traceRay(shape, l0, theta, undefined, 0.1);
        const read = lookUp(table, theta);
        expect(read.fate).toBe(exact.fate);
        expect(Math.abs(read.angle - exact.psi), `l0 ${l0}, θ ${theta}`).toBeLessThan(0.005 * Math.max(1, exact.psi));
        expect(Math.abs(lookUp(table, theta, 1).angle - exact.buoy)).toBeLessThan(0.02 * Math.max(1, exact.buoy));
      }
    }
  });

  it("needs matter that breaks the null energy condition, and no ordinary place is worse than flat", () => {
    let worst = 0;
    for (let l = -9; l <= 9; l += 0.05) {
      const m = matter(shape, l);
      expect(m.sum).toBeLessThanOrEqual(0);
      expect(m.energy + m.pressure).toBeCloseTo(m.sum, 9);
      worst = Math.min(worst, m.sum);
    }
    expect(worst).toBeLessThan(-0.5);
  });

  it("draws a surface with the right distances along it", () => {
    const points = sheet(shape, 6);
    expect(points[0].z).toBeCloseTo(-points.at(-1)!.z, 9);
    let length = 0;
    for (let i = 1; i < points.length; i++) length += Math.hypot(points[i].r - points[i - 1].r, points[i].z - points[i - 1].z);
    expect(length / (points.at(-1)!.l * 2)).toBeCloseTo(1, 2);
  });
});

it("gives Ellis's energy density, −1/r⁴", () => {
  for (const l of [0, 0.7, 3]) expect(matter(ELLIS, l).energy).toBeCloseTo(-1 / (1 + l * l) ** 2, 12);
});

it("turns vertical to 45° over the lensing width", () => {
  // The paper's definition of W, by its own eq. 7.
  const shape: Shape = { kind: "film", a: 1, width: 1 };
  const x = Math.tan((Math.PI / 2) * Math.SQRT1_2);
  const l = 1 + (x * Math.PI * (1 / WIDTH_PER_M)) / 2;
  expect(profile(shape, l).r - 1).toBeCloseTo(1, 4);
});

it("finds a marker's images, in order, and light really goes there", () => {
  const table = buildRayTable(LONG, 7);
  const images = markerImages(table, "ours", 2.6, 1);
  expect(images.length).toBeGreaterThanOrEqual(3);
  for (const image of images) {
    expect(traceRay(LONG, 7, image.theta, undefined, 0.2).buoy).toBeCloseTo(image.angle, 1);
  }
});

it("builds a table quickly enough for every frame", () => {
  buildRayTable(FILM, 5);
  const start = performance.now();
  for (let i = 0; i < 10; i++) buildRayTable(FILM, 5 - i * 0.3);
  const each = (performance.now() - start) / 10;
  console.log(`ray table: ${each.toFixed(1)} ms`);
  expect(each).toBeLessThan(40);
});

describe("tides and tension", () => {
  it("vanish at rest and reach 1 g at the safe speed", () => {
    expect(tideG(FILM, 0.005, 0, 1000)).toBe(0);
    const v = safeSpeed(FILM, 1000);
    expect(tideG(FILM, 0.005, v / LIGHT_MS, 1000)).toBeCloseTo(1, 6);
    expect(v).toBeGreaterThan(500);
    expect(v).toBeLessThan(900);
  });
  it("ask for about 5 × 10³⁶ Pa at a 1 km throat", () => {
    expect(throatTensionPa(1000) / 1e36).toBeCloseTo(4.82, 1);
  });
});

describe("the bridge", () => {
  it("solves Kruskal's relation", () => {
    for (const [T, X] of [[0, 0], [0.5, 0.2], [0.9, 0], [0, 3], [1.4, -1.1]]) {
      const r = kruskalRadius(T, X);
      expect((1 - r) * Math.exp(r)).toBeCloseTo(T * T - X * X, 8);
    }
    expect(outsideX(kruskalRadius(0.3, 2), 0.3)).toBeCloseTo(2, 8);
  });

  it("is widest at T = 0 and shut from T = 1", () => {
    expect(throatRadius(0)).toBeCloseTo(1, 9);
    expect(throatRadius(0.5)).toBeLessThan(1);
    expect(throatRadius(0.5)).toBeCloseTo(throatRadius(-0.5), 9);
    expect(throatRadius(1)).toBe(0);
    expect(throatRadius(1.3)).toBe(0);
  });

  it("shuts in π/2 of r_s/c on its own clock", () => {
    let clock = 0;
    const n = 200_000;
    for (let i = 0; i < n; i++) {
      // T = 1 − (1 − s)² packs the steps where r → 0.
      const s = (i + 0.5) / n;
      const T = 1 - (1 - s) ** 2;
      const r = throatRadius(T);
      clock += Math.sqrt((4 * Math.exp(-r)) / r) * 2 * (1 - s) * (1 / n);
      if (i === n / 2) expect(throatClock(T)).toBeCloseTo(clock, 3);
    }
    expect(clock).toBeCloseTo(CLOSING_TIME, 2);
  });

  it("lets no light from our outside reach the other outside", () => {
    for (const V of [0.05, 0.35, 0.99, 2]) {
      const end = pulseEnd(V);
      expect(kruskalRadius(end.T, end.X)).toBeLessThan(1e-3);
      // The other outside is X < −|T|.
      expect(end.X).toBeGreaterThan(-Math.abs(end.T));
    }
  });

  it("draws two joined sheets, then two apart", () => {
    const open = bridgeSheet(0, 6);
    expect(Math.min(...open.map((p) => p.r))).toBeCloseTo(1, 3);
    // Flamm: z² = 4(r − 1) at T = 0.
    const last = open.at(-1)!;
    expect(last.z).toBeCloseTo(2 * Math.sqrt(last.r - 1), 1);
    expect(Math.min(...bridgeSheet(1.3, 6).map((p) => p.r))).toBeLessThan(0.05);
  });

  it("looks like a black hole from outside", () => {
    for (const r of [2.5, 4, 8]) {
      const c = shadowAngle(r);
      expect(traceOutside(r, c * 0.99).fate).toBe("captured");
      expect(traceOutside(r, c * 1.01).fate).toBe("ours");
    }
    expect(buildBridgeTable(6).data.every(Number.isFinite)).toBe(true);
    // Weak bending: about 2·r_s/b.
    const far = traceOutside(400, Math.asin(100 / 400));
    expect(far.psi - (Math.PI - Math.asin(100 / 400))).toBeCloseTo(0.0195, 2);
  });
});
