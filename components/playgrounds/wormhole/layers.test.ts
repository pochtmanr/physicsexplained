import type * as THREE from "three";
import { describe, expect, it } from "vitest";
import { buildBridgeTable, bridgeCameraRadius } from "./bridge";
import { eyeCamera } from "./camera";
import { DEFAULT_AIM, Explorer, fit, fromStory, placeEnd } from "./explore";
import { closingSeconds, power } from "./format";
import { OutsideLayer } from "./outside-layer";
import { buildRayTable } from "./ray-table";
import { wormholeSchema } from "./schema";
import { ShapeLayer } from "./shape-layer";
import { CHAPTERS, storyScene, type Scene } from "./story";

const table = (s: Scene) =>
  s.kind === "bridge" ? buildBridgeTable(bridgeCameraRadius(s.l)) : buildRayTable({ kind: s.kind, a: s.a, width: s.width }, s.l);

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
    for (const kind of ["film", "ellis", "bridge"] as const) {
      for (const length of [0.01, 10]) {
        for (const width of [0.02, 2]) {
          for (const l of [-13, 0, 13]) {
            const state = fit(wormholeSchema.parse({ kind, length, width, l, mode: "explore", markers: true, view: "shape", time: 1.7 }));
            const s = new Explorer().step(state, { ...DEFAULT_AIM }, true, 0.016, true);
            shape.update(s, table(s), eyeCamera(s).n, 1, [0, 0]);
            expect([kind, length, width, l, broken(shape.scene)]).toEqual([kind, length, width, l, []]);
          }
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

  it("reaches the view and the kind that were asked for", () => {
    const explorer = new Explorer();
    const first = wormholeSchema.parse({ mode: "explore" });
    explorer.step(first, { ...DEFAULT_AIM }, false, 0.016, false);
    const run = (state: typeof first) => {
      let s = explorer.step(state, { ...DEFAULT_AIM }, false, 0.016, false);
      for (let i = 0; i < 300; i++) s = explorer.step(state, { ...DEFAULT_AIM }, false, 0.016, false);
      return s;
    };
    for (const view of ["shape", "outside", "eye"] as const) {
      const s = run({ ...first, view });
      expect([s.main, s.grow]).toEqual([view, 0]);
      expect(s.inset).toBeGreaterThan(0.99);
      expect(s.second).not.toBe(view);
    }
    const bridge = run({ ...first, kind: "bridge" });
    expect([bridge.kind, bridge.light]).toEqual(["bridge", 1]);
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
