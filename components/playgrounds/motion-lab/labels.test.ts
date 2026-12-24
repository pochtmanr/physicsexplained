import { describe, expect, it } from "vitest";
import { sceneFont, type SceneTokens } from "@/components/physics/_shared/scene-tokens";
import play from "@/messages/en/play.json";
import { crosses, drawLaunch, drawTurntable, launchPicture, turntablePicture, type Box } from "./draw";
import { simulateLaunch, slideOf } from "./physics";
import { PRESETS } from "./presets";
import { motionLabSchema } from "./schema";

const labels = { ...play["motion-lab"].canvas, pace: play["motion-lab"].pace["0_1"].canvas };
const colors = new Proxy({}, { get: () => "#808080" });
const tokens = new Proxy({} as SceneTokens, {
  get: (_, key: string) =>
    key === "scale" ? 1 : key === "colors" ? colors : key.startsWith("font") ? sceneFont(key === "fontHud" ? 12 : 11) : "#808080",
});

/** Collects every text with the box it fills, in a typeface whose letters are 0.6 of its size wide. */
function recorder() {
  const texts: (Box & { text: string })[] = [];
  const state: Record<string, unknown> = { font: "11px m" };
  const size = () => parseFloat(/([\d.]+)px/.exec(String(state.font))![1]);
  const ctx = new Proxy(state, {
    get: (t, key: string) => {
      if (key === "measureText") {
        return (text: string) => ({ width: text.length * size() * 0.6, actualBoundingBoxAscent: size() * 0.74, actualBoundingBoxDescent: size() * 0.2 });
      }
      if (key === "fillText") {
        // Every text here is drawn from its start, on its middle line.
        return (text: string, x: number, y: number) =>
          texts.push({ text, x, y: y - size() * 0.42, w: text.length * size() * 0.6, h: size() * 0.84 });
      }
      return t[key] ?? (() => undefined);
    },
    set: (t, key: string, value) => ((t[key] = value), true),
  });
  return { ctx: ctx as unknown as CanvasRenderingContext2D, texts };
}

/** Stage sizes in windows 320 to 2560 px wide, a phone on its side among them. */
const STAGES = [[294, 366], [364, 640], [322, 846], [718, 806], [398, 212], [566, 480], [834, 582], [2114, 1222]];

describe("canvas labels", () => {
  it("stay on the canvas and off each other through every preset", () => {
    const faults: string[] = [];
    for (const [id, preset] of Object.entries(PRESETS)) {
      const state = motionLabSchema.parse(preset);
      const launch = state.mode === "launch"
        ? launchPicture(state, simulateLaunch(state), state.air === "none" ? null : simulateLaunch({ ...state, air: "none" }), null)
        : null;
      for (const [W, H] of STAGES) {
        for (const share of [0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1]) {
          const { ctx, texts } = recorder();
          if (launch) drawLaunch(ctx, tokens, W, H, { picture: launch, share, labels });
          else drawTurntable(ctx, tokens, W, H, { picture: turntablePicture(state, slideOf(state), null), share, labels });
          const where = `${id} ${W}×${H} at ${share}`;
          texts.forEach((a, i) => {
            if (a.x < 0 || a.y < 0 || a.x + a.w > W || a.y + a.h > H) faults.push(`${where}: ${a.text} off the canvas`);
            for (const b of texts.slice(i + 1)) {
              const apart = a.x + a.w <= b.x + 0.5 || b.x + b.w <= a.x + 0.5 || a.y + a.h <= b.y + 0.5 || b.y + b.h <= a.y + 0.5;
              if (!apart) faults.push(`${where}: ${a.text} on ${b.text}`);
            }
          });
        }
      }
    }
    expect(faults).toEqual([]);
  });
});

describe("crosses", () => {
  const box = { x: 10, y: 10, w: 10, h: 10 };
  it("tells a line through a box from one that misses it or stops short", () => {
    expect(crosses(box, { x: 0, y: 15 }, { x: 30, y: 15 })).toBe(true);
    expect(crosses(box, { x: 12, y: 12 }, { x: 13, y: 13 })).toBe(true);
    expect(crosses(box, { x: 0, y: 5 }, { x: 30, y: 5 })).toBe(false);
    expect(crosses(box, { x: 0, y: 15 }, { x: 8, y: 15 })).toBe(false);
    expect(crosses(box, { x: 0, y: 25 }, { x: 5, y: 0 })).toBe(false);
  });
});
