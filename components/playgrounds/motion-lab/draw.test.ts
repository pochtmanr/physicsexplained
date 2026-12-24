import { describe, expect, it } from "vitest";
import { launchLayout, launchPicture, launchView, shareAt, turntableLayout, turntablePicture } from "./draw";
import { simulateLaunch, slideOf } from "./physics";
import { PRESETS } from "./presets";
import { motionLabSchema } from "./schema";

// Stage sizes: phone upright, small phone, phone on its side, laptop with and without the card, large.
const SIZES = [[366, 620], [300, 390], [800, 190], [830, 560], [1240, 620], [1900, 860]];

describe("launchLayout", () => {
  it("keeps the throw and the three graphs on the canvas and apart", () => {
    for (const [W, H] of SIZES) {
      const { scene, graphs } = launchLayout(W, H, 1);
      for (const box of [scene, ...graphs]) {
        expect(box.x).toBeGreaterThanOrEqual(30);
        expect(box.x + box.w).toBeLessThanOrEqual(W);
        expect(box.w).toBeGreaterThan(200);
        expect(box.h).toBeGreaterThanOrEqual(14);
        expect(box.y + box.h).toBeLessThanOrEqual(H - 30);
      }
      expect(graphs[1].y).toBeGreaterThanOrEqual(graphs[0].y + graphs[0].h + 16);
      expect(graphs[2].y).toBeGreaterThanOrEqual(graphs[1].y + graphs[1].h + 16);
      expect(graphs[0].x >= scene.x + scene.w || graphs[0].y >= scene.y + scene.h + 34).toBe(true);
    }
  });

  it("puts the graphs beside the throw on a phone held on its side", () => {
    const { scene, graphs } = launchLayout(398, 212, 1);
    expect(graphs[0].x).toBeGreaterThan(scene.x + scene.w);
    for (const g of graphs) expect(g.w).toBeGreaterThan(120);
    expect(graphs[1].y - 16).toBeGreaterThanOrEqual(graphs[0].y + graphs[0].h);
    expect(graphs[2].y + graphs[2].h).toBeLessThanOrEqual(212 - 30);
  });

  it("reads the time under the pointer on the graphs only", () => {
    const layout = launchLayout(1240, 620, 1);
    const [g] = layout.graphs;
    expect(shareAt(layout, g.x + g.w / 4, g.y + 5)).toBeCloseTo(0.25, 9);
    expect(shareAt(layout, layout.scene.x + 20, g.y + 5)).toBeNull();
    expect(shareAt(layout, 5000, 0, 1e5)).toBe(1);
  });
});

describe("turntableLayout", () => {
  it("shows two discs of one size, whole and apart", () => {
    for (const [W, H] of SIZES) {
      const { outside: a, onDisc: b } = turntableLayout(W, H, 1);
      expect(a.r).toBe(b.r);
      for (const d of [a, b]) {
        expect(d.cx - d.r).toBeGreaterThanOrEqual(14);
        expect(d.cx + d.r).toBeLessThanOrEqual(W - 14);
        expect(d.cy - d.r).toBeGreaterThanOrEqual(30);
        expect(d.cy + d.r).toBeLessThanOrEqual(H - 45);
      }
      expect(Math.hypot(a.cx - b.cx, a.cy - b.cy)).toBeGreaterThan(2 * a.r + 28);
    }
  });
});

describe("pictures", () => {
  const state = (change: object) => motionLabSchema.parse(change);

  it("fit the whole throw and the vacuum path, but not one far beyond it", () => {
    const ball = state(PRESETS.baseball);
    const vacuum = simulateLaunch({ ...ball, air: "none" });
    const own = launchPicture(ball, simulateLaunch(ball), vacuum, null);
    expect(own.far.x).toBeCloseTo(176.5, 0);
    const light = { ...ball, mass: 0.003 };
    const short = launchPicture(light, simulateLaunch(light), vacuum, null);
    expect(short.far.x).toBeLessThan(80);
  });

  it("draw both directions to one scale, inside the box", () => {
    const box = { x: 40, y: 30, w: 500, h: 200 };
    for (const far of [{ x: 176, y: 20 }, { x: 0, y: 1000 }, { x: 0, y: 0.5 }]) {
      const view = launchView(box, far, 1);
      expect(view.X(far.x)).toBeLessThanOrEqual(box.x + box.w);
      expect(view.X(0)).toBeGreaterThanOrEqual(box.x);
      expect(view.Y(far.y)).toBeGreaterThanOrEqual(box.y);
      // Room under the ground for arrows that point down.
      expect(view.Y(0) + view.band).toBeCloseTo(box.y + box.h, 9);
      expect(view.X(1) - view.X(0)).toBeCloseTo(view.Y(0) - view.Y(1), 9);
    }
  });

  it("scale the arrows by the longest of the run", () => {
    const diver = state(PRESETS.skydiver);
    expect(launchPicture(diver, simulateLaunch(diver), null, null).maxForce).toBeCloseTo(85 * 9.80665, 6);
    const table = state(PRESETS.carousel);
    const picture = turntablePicture(table, slideOf(table), null);
    expect(picture.maxAccel).toBeGreaterThanOrEqual(15.84);
    expect(picture.trail[picture.trail.length - 1].t).toBe(slideOf(table).duration);
  });
});
