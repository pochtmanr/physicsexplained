import type * as THREE from "three";
import { describe, expect, it } from "vitest";
import { MOUTH, VIEWER } from "./city";
import { profile } from "./physics";
import { eyeCamera } from "./camera";
import { DEFAULT_AIM, Explorer, fit, fromStory, placeEnd } from "./explore";
import { closingSeconds, power } from "./format";
import { OutsideLayer, exteriorPlace, exteriorRays } from "./outside-layer";
import { buildRayTable } from "./ray-table";
import { wormholeSchema } from "./schema";
import { ShapeLayer } from "./shape-layer";
import { CHAPTERS, storyScene, type Scene } from "./story";

const table = (s: Scene) =>
  buildRayTable({ kind: s.kind, a: s.a, width: s.width }, s.l);

/** Every number of every mesh, so one bad point in a line is found. */
function broken(scene: THREE.Scene): string[] {
  const bad: string[] = [];
  scene.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (!mesh.position.toArray().every(Number.isFinite)) bad.push(`position of ${mesh.geometry.type}`);
    for (const [name, a] of Object.entries(mesh.geometry.attributes)) {
      // One sum finds any NaN or infinity, and is quick.
      let sum = 0;
      for (const v of a.array as Float32Array) sum += Math.abs(v);
      if (!Number.isFinite(sum)) bad.push(`${mesh.geometry.type} ${name}`);
    }
  });
  return bad;
}

describe("the drawn views", () => {
  it("have finite geometry through the whole story", () => {
    const shape = new ShapeLayer();
    const outside = new OutsideLayer();
    CHAPTERS.forEach((chapter, i) => {
      for (let t = 0; t <= chapter.seconds; t += 0.9) {
        const s = storyScene(i + 1, t);
        shape.update(s, table(s), eyeCamera(s).n, 16 / 9, [0, 0.1]);
        expect([i + 1, t, broken(shape.scene)]).toEqual([i + 1, t, []]);
        if (s.main === "outside" || s.second === "outside") {
          outside.update(s, 16 / 9, [0, 0.1]);
          expect([i + 1, t, broken(outside.scene)]).toEqual([i + 1, t, []]);
        }
      }
    });
    shape.dispose();
    outside.dispose();
  }, 30_000);

  it("have finite geometry at the ends of every setting", () => {
    const shape = new ShapeLayer();
    for (const length of [0.01, 10]) {
      for (const width of [0.02, 2]) {
        for (const l of [-13, 0, 13]) {
          const state = fit(wormholeSchema.parse({ length, width, l, mode: "explore", markers: true, view: "shape" }));
          const s = new Explorer().step(state, { ...DEFAULT_AIM }, 0.016, true);
          shape.update(s, table(s), eyeCamera(s).n, 1, [0, 0]);
          expect([length, width, l, broken(shape.scene)]).toEqual([length, width, l, []]);
        }
      }
    }
    shape.dispose();
  });
});

describe("free exploring", () => {
  it("takes over from any moment of the story with settings the address accepts", () => {
    CHAPTERS.forEach((chapter, i) => {
      for (let t = 0; t <= chapter.seconds; t += 0.5) {
        const { state } = fromStory(storyScene(i + 1, t), wormholeSchema.parse({}));
        expect(wormholeSchema.safeParse(state).success, `chapter ${i + 1} at ${t}`).toBe(true);
        expect(Math.abs(state.l)).toBeLessThanOrEqual(placeEnd(state) + 1e-9);
      }
    });
  });

  it("reaches every view with one adjustable model", () => {
    const explorer = new Explorer();
    const first = wormholeSchema.parse({ mode: "explore" });
    explorer.step(first, { ...DEFAULT_AIM }, 0.016, false);
    const run = (state: typeof first) => {
      let s = explorer.step(state, { ...DEFAULT_AIM }, 0.016, false);
      for (let i = 0; i < 300; i++) s = explorer.step(state, { ...DEFAULT_AIM }, 0.016, false);
      return s;
    };
    for (const view of ["shape", "outside", "eye"] as const) {
      const s = run({ ...first, view });
      expect([s.main, s.grow]).toEqual([view, 0]);
      expect(s.inset).toBeGreaterThan(0.99);
      expect(s.second).not.toBe(view);
    }
    const city = run({ ...first, view: "outside", rays: false });
    expect(city.kind).toBe("film");
    expect(city.rays).toBeLessThan(0.001);
  });
});

describe("numbers as readers see them", () => {
  it("writes powers of ten and closing times", () => {
    expect(power(4.82e36, "en")).toBe("4.8 × 10³⁶");
    expect(power(9.99e5, "en")).toBe("1 × 10⁶");
    expect(power(2.5e-7, "en")).toBe("2.5 × 10⁻⁷");
    // Ten Suns: about 0.15 ms, as the page says.
    expect(closingSeconds(10) * 1000).toBeCloseTo(0.155, 3);
  });
});

describe("the exterior projection", () => {
  it("keeps the rooftop in frame and the island clear of fog on phones", () => {
    const outside = new OutsideLayer({}, true);
    const scene = new Explorer().step(wormholeSchema.parse({ mode: "explore", view: "outside" }), DEFAULT_AIM, 0, true);
    for (const [aspect, shift] of [[390 / 844, 0], [1.6, 0.3], [1.6, -0.3]]) {
      outside.update(scene, aspect, [shift, 0]);
      outside.camera.updateMatrixWorld();
      expect(outside.camera.position.distanceTo(MOUTH)).toBeLessThan(20);
      expect(Math.abs(VIEWER.clone().project(outside.camera).x - shift)).toBeLessThan(1 - Math.abs(shift));
    }
    outside.dispose();
  });

  it.each([0.02, 0.05, 0.9, 2])("inverts the radial profile and keeps the rays outside at width %f", (width) => {
    const shape = { kind: "film" as const, a: 5, width };
    for (const distance of [4.6, 7, 45, 99]) {
      expect(profile(shape, exteriorPlace(shape, distance)).r).toBeCloseTo(distance, 7);
    }
    const paths = exteriorRays(width);
    const closest = new Set<number>();
    for (const { line } of paths) {
      expect(VIEWER.distanceTo({ x: line[0][0], y: line[0][1], z: line[0][2] })).toBeLessThan(1e-6);
      const r = Math.min(...line.map(([x, y, z]) => Math.hypot(x - MOUTH.x, y - MOUTH.y, z - MOUTH.z)));
      expect(r).toBeGreaterThan(1);
      if (line.at(-1)![1] > 0) closest.add(Math.round(r * 1e5));
    }
    expect(closest.size).toBe(3);
  });
});
