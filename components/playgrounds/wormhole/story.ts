/**
 * The story: eight chapters, each a function of time and nothing else, so the
 * same second of the same chapter is always the same picture. That is what lets
 * a take be filmed again, a link open on a chapter, and the slider scrub.
 *
 * A chapter starts where the one before ended. Its keys name only what changes;
 * every value eases from its last key to its next.
 */
import { CHAPTER_COUNT, FILM_LENGTH, FILM_WIDTH, type ViewId } from "./schema";
import type { WormholeKind } from "./physics";

/** Every number that a picture depends on. */
export interface Numbers {
  a: number;
  width: number;
  l: number;
  yaw: number;
  elevation: number;
  lookYaw: number;
  lookPitch: number;
  fov: number;
  /** 0: the second picture is a small inset. 1: it fills the screen. */
  grow: number;
  /** Opacity of the inset. */
  inset: number;
  shapeYaw: number;
  shapeTilt: number;
  /** Distance of the camera from the drawing, in throat radii. */
  shapeAway: number;
  outYaw: number;
  outTilt: number;
  outAway: number;
  grid: number;
  rings: number;
  markers: number;
  /** The fan of light on the drawing, and the light over the city. */
  rays: number;
  /** How far round the mouth the light over the city goes: 0 a few rays, 1 all the way. */
  spread: number;
  /** The rays that make the orange marker's images. */
  images: number;
  /** Glow where the matter must be exotic. */
  exotic: number;
  time: number;
  pulse: number;
  /** 0 is black. */
  light: number;
}

export interface Scene extends Numbers {
  kind: WormholeKind;
  main: ViewId;
  second: ViewId;
}

interface Chapter {
  seconds: number;
  kind: WormholeKind;
  /** When each caption comes up. */
  captions: readonly number[];
  views: readonly { t: number; main: ViewId; second: ViewId }[];
  /** `cut` holds the old values until `t`, then takes the new ones at once: for a change of view. */
  keys: readonly ({ t: number; cut?: true } & Partial<Numbers>)[];
}

export const REST: Numbers = {
  a: FILM_LENGTH / 2,
  width: FILM_WIDTH,
  l: 6,
  yaw: 0.4,
  elevation: 0.12,
  lookYaw: 0,
  lookPitch: 0,
  fov: 50,
  grow: 0,
  inset: 0,
  shapeYaw: 0.5,
  shapeTilt: 0.42,
  shapeAway: 24,
  outYaw: -0.5,
  outTilt: 0.62,
  outAway: 19,
  grid: 0,
  rings: 0,
  markers: 0,
  rays: 0,
  spread: 0,
  images: 0,
  exotic: 0,
  time: 0,
  pulse: 0,
  light: 1,
};

const EYE_SHAPE = { main: "eye", second: "shape" } as const;

export const CHAPTERS: readonly Chapter[] = [
  // 1. A hole you can walk around.
  {
    seconds: 20,
    kind: "film",
    captions: [0.8, 7, 13.5],
    views: [{ t: 0, ...EYE_SHAPE }],
    keys: [
      { t: 0, light: 0, l: 7.6, yaw: 0.35 },
      { t: 2.2, light: 1 },
      { t: 3, yaw: 0.45 },
      { t: 6, l: 5 },
      { t: 13, rings: 0 },
      { t: 15, rings: 1 },
      { t: 19, yaw: 0.45 + Math.PI, elevation: 0.32 },
      { t: 20, l: 4.6 },
    ],
  },
  // 2. The flat drawing.
  {
    seconds: 22,
    kind: "film",
    captions: [0.5, 7, 14],
    views: [{ t: 0, ...EYE_SHAPE }],
    keys: [
      { t: 0, shapeYaw: -0.4, shapeTilt: 1.25, shapeAway: 24 },
      { t: 1.5, inset: 1, grow: 0 },
      { t: 4, rings: 0, grow: 1 },
      { t: 6, shapeTilt: 1.25 },
      { t: 12, shapeTilt: 0.3, shapeAway: 21 },
      { t: 17, shapeYaw: 1.2, grow: 1 },
      { t: 21, grow: 0, shapeAway: 22, shapeTilt: 0.42 },
      { t: 22, elevation: 0.12 },
    ],
  },
  // 3. Why the sky bends.
  {
    seconds: 30,
    kind: "film",
    captions: [0.5, 8, 15, 22.5],
    views: [
      { t: 0, ...EYE_SHAPE },
      { t: 8, main: "eye", second: "outside" },
      { t: 12, main: "outside", second: "eye" },
    ],
    keys: [
      { t: 0, inset: 1, grow: 0 },
      { t: 0.8, inset: 0 },
      { t: 1, width: FILM_WIDTH, l: 4.6, grid: 0 },
      { t: 2, grid: 1 },
      { t: 7, width: 0.9, l: 6 },
      { t: 8, cut: true, grow: 0, inset: 0, outYaw: -0.9, outTilt: 0.5, outAway: 17 },
      { t: 8.8, inset: 1 },
      { t: 9.2, grow: 0 },
      { t: 11.9, grow: 1 },
      { t: 12, cut: true, grow: 0, inset: 0 },
      { t: 12.6, rays: 0 },
      { t: 13, inset: 1 },
      { t: 15, rays: 1 },
      { t: 20, spread: 0 },
      { t: 25, spread: 1 },
      { t: 30, outYaw: 0.5, outTilt: 0.42, outAway: 15 },
    ],
  },
  // 4. The same thing twice.
  {
    seconds: 26,
    kind: "film",
    captions: [0.8, 8, 16],
    views: [
      { t: 0, main: "outside", second: "eye" },
      { t: 3, ...EYE_SHAPE },
    ],
    keys: [
      { t: 0, grow: 0 },
      { t: 2.9, grow: 1 },
      { t: 3, cut: true, grow: 0, inset: 0, rays: 0, spread: 0, yaw: 0.45 + Math.PI, elevation: 0.12, shapeYaw: 0.4, shapeTilt: 0.95, shapeAway: 24 },
      { t: 3.2, grid: 1 },
      { t: 4.5, inset: 1, grid: 0 },
      { t: 5.5, markers: 1 },
      // The marker passes behind the mouth, where its image opens into a ring.
      { t: 14, yaw: 0.6715 + 2 * Math.PI, elevation: 0.1 },
      { t: 15.5, images: 0 },
      { t: 17.5, images: 1 },
      { t: 19, yaw: 0.6715 + 2 * Math.PI },
      { t: 26, yaw: 1.15 + 2 * Math.PI, elevation: 0.16 },
    ],
  },
  // 5. Stretch the tunnel.
  {
    seconds: 24,
    kind: "film",
    captions: [0.6, 8, 16],
    views: [{ t: 0, ...EYE_SHAPE }],
    keys: [
      { t: 0, l: 6, a: FILM_LENGTH / 2 },
      { t: 2, images: 0, markers: 0 },
      { t: 3, width: 0.12, rings: 0, l: 4 },
      { t: 5, rings: 1, a: FILM_LENGTH / 2, l: 4 },
      { t: 15, a: 3, l: 6.6, shapeTilt: 0.35, shapeAway: 27 },
      { t: 18, rings: 1 },
      { t: 21, l: 5.2, rings: 0.25, fov: 50 },
      { t: 24, fov: 42 },
    ],
  },
  // 6. Through.
  {
    seconds: 34,
    kind: "film",
    captions: [0.6, 9, 16.5, 27],
    views: [{ t: 0, ...EYE_SHAPE }],
    keys: [
      { t: 0, l: 5.2, lookYaw: 0 },
      { t: 3, fov: 64, rings: 0, shapeAway: 24 },
      { t: 13, l: 0.2, lookYaw: 0 },
      { t: 17, lookYaw: Math.PI / 2, fov: 84, l: 0 },
      { t: 21, lookYaw: Math.PI / 2, l: -0.2, fov: 84 },
      { t: 25, lookYaw: 0 },
      { t: 28, l: -5.4, fov: 60 },
      { t: 32, lookYaw: Math.PI, l: -8 },
      { t: 33, light: 1, inset: 1 },
      { t: 34, light: 0, inset: 0 },
    ],
  },
  // 7. The one that shuts.
  {
    seconds: 32,
    kind: "bridge",
    captions: [1.2, 9, 16.5, 25],
    views: [
      { t: 0, ...EYE_SHAPE },
      { t: 12.5, main: "shape", second: "eye" },
    ],
    keys: [
      {
        t: 0, l: 7.5, yaw: 0.35 + 2 * Math.PI, elevation: 0.12, lookYaw: 0, fov: 60, light: 0, inset: 0, grow: 0, time: -0.96,
        shapeYaw: 0.4, shapeTilt: 0.24, shapeAway: 25,
      },
      { t: 1.5, light: 1 },
      { t: 8, l: 5, inset: 0, grow: 0 },
      { t: 9.2, inset: 1, grow: 0 },
      { t: 12.4, grow: 1 },
      { t: 12.5, cut: true, grow: 0, inset: 0, pulse: 0 },
      { t: 13.2, inset: 1, time: -0.96 },
      { t: 14, pulse: 1 },
      { t: 19.5, time: 0 },
      { t: 25, time: 1 },
      { t: 29.5, time: 1.6, shapeYaw: 1.3 },
      { t: 31, light: 1, inset: 1 },
      { t: 32, light: 0, inset: 0 },
    ],
  },
  // 8. What it would cost. Ends where free exploring begins.
  {
    seconds: 30,
    kind: "film",
    captions: [1, 9, 17, 24],
    views: [
      { t: 0, main: "shape", second: "eye" },
      { t: 20, ...EYE_SHAPE },
    ],
    keys: [
      {
        t: 0, a: 1, width: 0.6, l: 5, yaw: 0.4 + 2 * Math.PI, elevation: 0.12, fov: 50, pulse: 0, time: 0,
        light: 0, grow: 0, inset: 0, shapeYaw: 0.2, shapeTilt: 0.24, shapeAway: 25,
      },
      { t: 1.5, light: 1 },
      { t: 2, exotic: 0 },
      { t: 5, exotic: 1 },
      { t: 8, inset: 0 },
      { t: 9, inset: 1 },
      { t: 16, shapeYaw: 1.5, grow: 0, a: 1, width: 0.6 },
      { t: 19.9, grow: 1, a: FILM_LENGTH / 2, width: FILM_WIDTH, exotic: 1 },
      { t: 20, cut: true, grow: 0, inset: 0, shapeYaw: 0.5, shapeTilt: 0.42, shapeAway: 24 },
      { t: 21.5, inset: 1, exotic: 0.4 },
      { t: 30, l: 6 },
    ],
  },
];

const FIELDS = Object.keys(REST) as (keyof Numbers)[];
const ease = (x: number) => Math.min(1, Math.max(0, x * x * x * (x * (x * 6 - 15) + 10)));

/** Fields where equal steps should be equal ratios. */
const RATIO: ReadonlySet<keyof Numbers> = new Set(["width", "shapeAway", "outAway"]);

type Track = { t: number; v: number; cut?: true }[];

function build(): Record<keyof Numbers, Track>[] {
  let carry = { ...REST };
  return CHAPTERS.map((chapter) => {
    const tracks = {} as Record<keyof Numbers, Track>;
    for (const field of FIELDS) {
      const track: Track = chapter.keys.flatMap((k) => (k[field] === undefined ? [] : [{ t: k.t, v: k[field]!, cut: k.cut }]));
      if (!track.length || track[0].t > 0) track.unshift({ t: 0, v: carry[field] });
      tracks[field] = track;
    }
    carry = Object.fromEntries(FIELDS.map((f) => [f, tracks[f].at(-1)!.v])) as unknown as Numbers;
    return tracks;
  });
}

const TRACKS = build();

function at(track: Track, t: number, ratio: boolean): number {
  let i = 0;
  while (i < track.length - 1 && track[i + 1].t <= t) i++;
  const from = track[i];
  const to = track[i + 1];
  if (!to || to.cut || t <= from.t) return from.v;
  const k = ease((t - from.t) / (to.t - from.t));
  return ratio ? from.v * (to.v / from.v) ** k : from.v + (to.v - from.v) * k;
}

/** The picture at second `t` of chapter `index` (from 1). */
export function storyScene(index: number, t: number): Scene {
  const i = Math.min(CHAPTER_COUNT, Math.max(1, index)) - 1;
  const chapter = CHAPTERS[i];
  const time = Math.min(chapter.seconds, Math.max(0, t));
  const scene = { kind: chapter.kind } as Scene;
  for (const field of FIELDS) scene[field] = at(TRACKS[i][field], time, RATIO.has(field));
  const views = chapter.views.filter((v) => v.t <= time).at(-1)!;
  scene.main = views.main;
  scene.second = views.second;
  return scene;
}

/** Which caption is up, from 0; −1 before the first. */
export function captionAt(index: number, t: number): number {
  return CHAPTERS[index - 1].captions.filter((c) => c <= t).length - 1;
}

export const STORY_SECONDS = CHAPTERS.reduce((sum, c) => sum + c.seconds, 0);

const CAPTION_FADE = 0.45;

/** Opacity of the caption that is up. */
export function captionAlpha(index: number, t: number): number {
  const { captions, seconds } = CHAPTERS[index - 1];
  const i = captionAt(index, t);
  if (i < 0) return 0;
  const until = captions[i + 1] ?? seconds;
  return Math.min(1, Math.max(0, (t - captions[i]) / CAPTION_FADE), Math.max(0, (until - t) / CAPTION_FADE));
}
