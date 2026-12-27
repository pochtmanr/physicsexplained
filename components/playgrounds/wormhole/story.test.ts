import { describe, expect, it } from "vitest";
import en from "@/messages/en/play.json";
import he from "@/messages/he/play.json";
import { CAMERA_OUT } from "./physics";
import { CHAPTERS, REST, captionAt, storyScene, type Numbers, type Scene } from "./story";
import { CHAPTER_COUNT, LIMITS, wormholeSchema } from "./schema";

const STEP = 1 / 30;
const numbers = Object.keys(REST) as (keyof Numbers)[];
/** What is on the screen: a second picture that fills it is the main one. */
const seen = (s: Scene) => (s.grow > 0.999 ? s.second : s.main);

describe("the story", () => {
  it("has eight chapters with words in both languages", () => {
    expect(CHAPTERS).toHaveLength(CHAPTER_COUNT);
    expect(CHAPTERS.every((chapter) => chapter.kind === "film")).toBe(true);
    expect(storyScene(7, 16).main).toBe("outside");
    for (const file of [en, he]) {
      const text = ((file as Record<string, any>).play ?? file).wormhole.story.chapters;
      CHAPTERS.forEach((chapter, i) => {
        expect(text[i + 1].title).toBeTruthy();
        expect(Object.keys(text[i + 1].captions)).toHaveLength(chapter.captions.length);
      });
    }
  });

  it.each(CHAPTERS.map((_, i) => [i + 1]))("chapter %i stays in bounds and never jumps", (index) => {
    const chapter = CHAPTERS[index - 1];
    let last = storyScene(index, 0);
    for (let t = STEP; t <= chapter.seconds; t += STEP) {
      const s = storyScene(index, t);
      expect(s.a * 2).toBeGreaterThanOrEqual(LIMITS.length.min - 1e-9);
      expect(s.a * 2).toBeLessThanOrEqual(LIMITS.length.max);
      expect(s.width).toBeGreaterThanOrEqual(LIMITS.width.min);
      expect(s.width).toBeLessThanOrEqual(LIMITS.width.max);
      expect(Math.abs(s.l) - s.a).toBeLessThanOrEqual(CAMERA_OUT);
      for (const f of ["grow", "inset", "grid", "rings", "markers", "rays", "spread", "images", "exotic", "light"] as const) {
        expect(s[f]).toBeGreaterThanOrEqual(0);
        expect(s[f]).toBeLessThanOrEqual(1);
      }
      const what = `chapter ${index} at ${t.toFixed(2)}`;
      // The main picture may only change while the second one fills the screen.
      if (s.main !== last.main) expect([what, last.grow > 0.98, s.main]).toEqual([what, true, last.second]);
      else if (s.second !== last.second) expect([what, last.inset < 0.02]).toEqual([what, true]);
      // What the eye sees moves smoothly for as long as it is on the screen.
      if (seen(s) === "eye" && seen(last) === "eye" && s.main === last.main) {
        for (const [f, most] of [["l", 0.12], ["yaw", 0.06], ["lookYaw", 0.06], ["elevation", 0.03], ["a", 0.03], ["fov", 0.8]] as const) {
          expect(Math.abs(s[f] - last[f]), `${what}: ${f}`).toBeLessThan(most);
        }
      }
      last = s;
    }
  });

  it("joins each chapter to the next", () => {
    for (let i = 1; i < CHAPTER_COUNT; i++) {
      const end = storyScene(i, 1e9);
      const start = storyScene(i + 1, 0);
      if (end.light === 0) {
        expect(start.light).toBe(0);
        continue;
      }
      expect(start.kind).toBe(end.kind);
      expect(seen(start)).toBe(seen(end));
      for (const f of numbers) {
        if (f.startsWith("shape") && end.inset === 0) continue;
        expect([i, f, start[f]]).toEqual([i, f, end[f]]);
      }
    }
  });

  it("gives the same picture for the same second", () => {
    expect(storyScene(5, 9.37)).toEqual(storyScene(5, 9.37));
    expect(captionAt(1, 0)).toBe(-1);
    expect(captionAt(1, 14)).toBe(2);
  });

  it("ends where free exploring begins", () => {
    const end = storyScene(8, 1e9);
    const start = wormholeSchema.parse({});
    expect([end.kind, end.l, end.a * 2, end.main]).toEqual(["film", start.l, start.length, start.view]);
    expect(end.width).toBeCloseTo(start.width, 9);
    expect(((end.yaw - REST.yaw) / (2 * Math.PI)) % 1).toBeCloseTo(0, 9);
  });
});
