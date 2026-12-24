/**
 * Canvas drawing for the two benches. Pure functions of what they are given:
 * no React, no clocks. Positions come in metres and are turned into pixels here.
 */
import { drawArrow, formatTick, hexToRgba, niceTicks, type SceneTokens } from "@/components/physics/_shared/scene-tokens";
import { niceBelow } from "../motion-lab/format";
import { metresText, microText } from "./format";
import {
  ARM,
  C,
  CLOCK_IDS,
  RUN_TICKS,
  STRIKE_IDS,
  TICK,
  clockVelocity,
  excessOf,
  flashAt,
  lyingAt,
  lyingClock,
  markX,
  toPlatform,
  uprightAt,
  uprightPeriod,
  wholeTicks,
  type ClockId,
  type ClockSetup,
  type Event,
  type FrameId,
  type FramesRun,
  type StrikeId,
} from "./physics";
import { LIMITS } from "./schema";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CanvasLabels {
  pace: string;
  platformFrame: string;
  trainFrame: string;
  nowPlatform: string;
  nowTrain: string;
  clockA: string;
  clockB: string;
  atRest: string;
  moving: string;
  upright: string;
  lying: string;
  slowCases: string;
  muons: string;
  protons: string;
}

type Ctx = CanvasRenderingContext2D;

const NAMES: Record<StrikeId, string> = { a: "A", b: "B" };

/* ---------------------------------------------------------------- layout */

export interface FramesLayout {
  pictures: Record<FrameId, Box>;
  diagram: Box;
}

/** The two pictures beside the diagram on a wide canvas, above it on an upright one. */
export function framesLayout(W: number, H: number, s: number): FramesLayout {
  const u = (n: number) => n * s;
  const foot = u(22);
  const gap = u(10);
  const edge = u(4);
  if (W > H * 1.05) {
    const w = Math.max(W * 0.5, W - H - u(30)) - gap;
    const h = Math.min(u(260), (H - foot - gap) / 2);
    const top = (H - foot - gap - 2 * h) / 2;
    return {
      pictures: { platform: { x: edge, y: top, w, h }, train: { x: edge, y: top + h + gap, w, h } },
      diagram: { x: w + 2 * gap, y: edge, w: W - w - 2 * gap - edge, h: H - foot - edge },
    };
  }
  const h = Math.min(u(150), Math.max(u(72), H * 0.21));
  const y = 2 * h + 2 * gap;
  return {
    pictures: {
      platform: { x: edge, y: 0, w: W - 2 * edge, h },
      train: { x: edge, y: h + gap, w: W - 2 * edge, h },
    },
    diagram: { x: edge, y, w: W - 2 * edge, h: H - foot - y },
  };
}

/** The smallest stretch of spacetime the diagram shows, m: room for every place an event can be dragged to. */
const VIEW = { x: 620, past: 420, future: 820 };

export interface DiagramView {
  box: Box;
  /** Pixels per metre, the same along x and along ct, so light runs at 45°. */
  px: number;
  X: (x: number) => number;
  Y: (ct: number) => number;
  /** The event under a point of the canvas, as x and ct in metres. */
  at: (px: number, py: number) => { x: number; ct: number };
}

export function diagramView(box: Box): DiagramView {
  const tall = VIEW.past + VIEW.future;
  const px = Math.min(box.w / (2 * VIEW.x), box.h / tall);
  const x0 = box.x + box.w / 2;
  const y0 = box.y + (box.h * VIEW.future) / tall;
  return {
    box,
    px,
    X: (x) => x0 + x * px,
    Y: (ct) => y0 - ct * px,
    at: (qx, qy) => ({ x: (qx - x0) / px, ct: (y0 - qy) / px }),
  };
}

const inside = (b: Box, x: number, y: number) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;

export type Grip = { on: StrikeId } | { on: "time" } | null;

/** What a press at this point of the canvas takes hold of: a strike, or the time of the platform. */
export function gripAt(view: DiagramView, run: FramesRun, x: number, y: number, reach: number): Grip {
  let best: Grip = null;
  let least = reach;
  for (const id of STRIKE_IDS) {
    const e = run.strikes[id].platform;
    const d = Math.hypot(view.X(e.x) - x, view.Y(C * e.t) - y);
    if (d <= least) {
      least = d;
      best = { on: id };
    }
  }
  return best ?? (inside(view.box, x, y) ? { on: "time" } : null);
}

const clamp = (v: number, [min, max]: readonly [number, number]) => Math.min(max, Math.max(min, v));
const toStep = (v: number, step: number) => Math.round(v / step) * step + 0;

/** The controls after strike `id` is dragged to (x, ct). The other strike mirrors it about the origin. */
export function draggedTo(id: StrikeId, x: number, ct: number): { separation: number; delay: number } {
  const side = id === "a" ? -2 : 2;
  return {
    separation: clamp(toStep(side * x, 10), LIMITS.separation),
    delay: clamp(toStep(side * ct, 10), LIMITS.delay),
  };
}

export interface ClockLayout {
  lanes: Record<ClockId, Box>;
  graph: Box;
}

export function clockLayout(W: number, H: number, s: number): ClockLayout {
  const u = (n: number) => n * s;
  const foot = u(22);
  const gutter = u(26);
  const beside = W > H * 1.05;
  const w = beside ? W * 0.62 - u(8) : W - u(8);
  const lanes = (beside ? H - foot : H * 0.6) - u(6);
  const each = Math.min(u(250), (lanes - u(10)) / 2);
  const top = (lanes - u(10) - 2 * each) / 2;
  const lane = (i: number): Box => ({ x: u(4), y: top + i * (each + u(10)), w, h: each });
  const graph: Box = beside
    ? { x: W * 0.62 + gutter, y: u(20), w: W * 0.38 - gutter - u(12), h: Math.min(H - foot - u(40), u(420)) }
    : { x: gutter + u(4), y: H * 0.6 + u(18), w: W - gutter - u(16), h: H * 0.4 - foot - u(38) };
  return { lanes: { b: lane(0), a: lane(1) }, graph };
}

/* --------------------------------------------------------------- helpers */

function line(ctx: Ctx, x0: number, y0: number, x1: number, y1: number) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function disc(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

interface Spot {
  x: number;
  y: number;
  align?: "left" | "center" | "right";
}

/**
 * Writes labels where there is room: each takes the first of its places that is
 * free, and stays out when none is. The most important ones are written first.
 */
class Writer {
  private readonly taken: Box[] = [];
  constructor(
    private readonly ctx: Ctx,
    private readonly tokens: SceneTokens,
    private readonly W: number,
    private readonly H: number,
  ) {}

  put(text: string, spots: readonly Spot[], color: string, font = this.tokens.fontHudSmall): Box | null {
    const { ctx, tokens, W, H } = this;
    const s = tokens.scale;
    ctx.save();
    ctx.font = font;
    const w = ctx.measureText(text).width;
    const h = 13 * s;
    let found: Box | null = null;
    for (const spot of spots) {
      const x = spot.align === "center" ? spot.x - w / 2 : spot.align === "right" ? spot.x - w : spot.x;
      const box = { x, y: spot.y - h / 2, w, h };
      if (box.x < s || box.y < 0 || box.x + w > W - s || box.y + h > H) continue;
      const gap = 3 * s;
      if (this.taken.some((b) => box.x < b.x + b.w + gap && b.x < box.x + w + gap && box.y < b.y + b.h && b.y < box.y + h)) continue;
      found = box;
      break;
    }
    if (found) {
      this.taken.push(found);
      ctx.direction = "ltr";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.lineJoin = "round";
      // A rim of the background keeps the letters readable over a line.
      ctx.strokeStyle = tokens.bg;
      ctx.lineWidth = 3 * s;
      ctx.strokeText(text, found.x, found.y + h / 2);
      ctx.fillStyle = color;
      ctx.fillText(text, found.x, found.y + h / 2);
    }
    ctx.restore();
    return found;
  }
}

/** The foot of the canvas: a length to compare with, and how much the run is slowed. */
function footer(ctx: Ctx, tokens: SceneTokens, writer: Writer, W: number, H: number, metres: number, px: number, pace: string) {
  const s = tokens.scale;
  const y = H - 9 * s;
  const x = 8 * s;
  const end = x + metres * px;
  ctx.strokeStyle = tokens.textLabel;
  ctx.lineWidth = 1.5 * s;
  line(ctx, x, y, end, y);
  line(ctx, x, y - 3 * s, x, y + 3 * s);
  line(ctx, end, y - 3 * s, end, y + 3 * s);
  writer.put(`${metres} m`, [{ x: end + 5 * s, y }], tokens.textLabel);
  writer.put(pace, [{ x: W - 6 * s, y, align: "right" }], tokens.textLabel);
}

/* ---------------------------------------------------------------- frames */

/** How far each body reaches past its marks, m. */
const OVERHANG = 45;

export interface PictureView {
  /** Pixels per metre, the same in both pictures, so their lengths can be compared. */
  px: number;
  middle: Record<FrameId, number>;
}

/** The stretch of each frame that holds the marks and the other observer until the last flash is seen. */
export function pictureView(run: FramesRun, width: number, s: number): PictureView {
  const { strikes, seen } = run;
  const span = (frame: FrameId) => {
    const other: FrameId = frame === "platform" ? "train" : "platform";
    const reach = Math.abs(strikes.a[frame].x) + OVERHANG;
    const xs = [-reach, reach, seen[other].a[frame].x, seen[other].b[frame].x];
    return [Math.min(...xs), Math.max(...xs)] as const;
  };
  const platform = span("platform");
  const train = span("train");
  const widest = Math.max(platform[1] - platform[0], train[1] - train[0]);
  return {
    px: (width - 60 * s) / widest,
    middle: { platform: (platform[0] + platform[1]) / 2, train: (train[0] + train[1]) / 2 },
  };
}

/** The strikes an observer has seen at time t of the picture, in the order they were seen. */
export function seenBy(run: FramesRun, observer: FrameId, frame: FrameId, t: number): string {
  const { a, b } = run.seen[observer];
  const ta = a[frame].t;
  const tb = b[frame].t;
  const slack = 1e-6 * (run.end - run.start);
  if (Math.abs(ta - tb) < slack) return t >= ta ? "A = B" : "";
  const inOrder = ta < tb ? ([["A", ta], ["B", tb]] as const) : ([["B", tb], ["A", ta]] as const);
  return inOrder.filter(([, when]) => t >= when).map(([name]) => name).join(", ");
}

export function drawFrames(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  p: { run: FramesRun; share: number; labels: CanvasLabels },
) {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  const { run, labels } = p;
  const s = tokens.scale;
  const layout = framesLayout(W, H, s);
  const t = run.start + p.share * (run.end - run.start);
  const writer = new Writer(ctx, tokens, W, H);
  const view = pictureView(run, layout.pictures.platform.w, s);
  footer(ctx, tokens, writer, W, H, niceBelow((layout.pictures.platform.w * 0.3) / view.px), view.px, labels.pace);
  drawPicture(ctx, tokens, writer, layout.pictures.platform, view, run, "platform", t, labels);
  drawPicture(ctx, tokens, writer, layout.pictures.train, view, run, "train", t, labels);
  drawDiagram(ctx, tokens, writer, diagramView(layout.diagram), run, t, labels);
}

/** One frame's picture: the train above, the platform below, and the light of the strikes on both. */
function drawPicture(
  ctx: Ctx,
  tokens: SceneTokens,
  writer: Writer,
  box: Box,
  view: PictureView,
  run: FramesRun,
  frame: FrameId,
  t: number,
  labels: CanvasLabels,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const { setup, strikes } = run;
  const X = (x: number) => box.x + box.w / 2 + (x - view.middle[frame]) * view.px;
  const own = frame === "platform" ? tokens.cyan : tokens.magenta;
  const row = u(16);
  const top = box.y + row;
  const mid = top + (box.h - row) / 2;
  const band = Math.min(u(30), (box.h - row) / 2 - u(13));

  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, top, box.w, box.h - row);
  ctx.clip();
  ctx.fillStyle = hexToRgba(tokens.colors.fg2, 0.05);
  ctx.fillRect(box.x, top, box.w, box.h - row);

  // The two bodies meet along the middle line; the one that is not at rest here moves and is contracted.
  const bodies = (["train", "platform"] as const).map((home) => {
    const half = Math.abs(strikes.a[home].x) + OVERHANG;
    return {
      home,
      from: X(markX(setup, -half, home, frame, t)),
      to: X(markX(setup, half, home, frame, t)),
      y: home === "train" ? mid - band : mid,
      color: home === "platform" ? tokens.cyan : tokens.magenta,
    };
  });
  for (const { home, from, to, y, color } of bodies) {
    ctx.fillStyle = hexToRgba(color, 0.14);
    ctx.fillRect(from, y, to - from, band);
    ctx.strokeStyle = hexToRgba(color, 0.75);
    ctx.lineWidth = u(1.2);
    ctx.strokeRect(from, y, to - from, band);
    // The scorch marks, once the lightning has made them.
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(2);
    for (const id of STRIKE_IDS) {
      if (t < strikes[id][frame].t) continue;
      const x = X(markX(setup, strikes[id][home].x, home, frame, t));
      line(ctx, x, mid, x, home === "train" ? mid - u(8) : mid + u(8));
    }
    if (home !== frame && setup.beta > 0) {
      const ahead = home === "train" ? 1 : -1;
      const tip = ahead > 0 ? to : from;
      drawArrow(ctx, tip + ahead * u(4), y + band / 2, tip + ahead * u(22), y + band / 2, color, u(2), u(6));
    }
  }

  // Light: a sphere for each strike, solid for A and dashed for B, with its two fronts along the track.
  for (const id of STRIKE_IDS) {
    const flash = flashAt(run, id, frame, t);
    if (!flash) continue;
    const x = X(flash.x);
    const r = flash.r * view.px;
    ctx.fillStyle = hexToRgba(tokens.colors.amber, 0.07);
    disc(ctx, x, mid, r);
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    if (id === "b") ctx.setLineDash([u(5), u(4)]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.amber;
    for (const side of [-1, 1]) {
      disc(ctx, x + side * r, mid, u(3));
      ctx.fill();
    }
    // The bolt itself, for a moment.
    if (t - strikes[id][frame].t < 0.05 * (run.end - run.start)) {
      const at = X(strikes[id][frame].x);
      ctx.lineWidth = u(2.5);
      ctx.beginPath();
      ctx.moveTo(at + u(5), top);
      ctx.lineTo(at - u(4), (top + mid) / 2);
      ctx.lineTo(at + u(4), (top + mid) / 2);
      ctx.lineTo(at, mid);
      ctx.stroke();
    }
  }

  // The observers, each in the middle of their own body.
  for (const { home, y, color } of bodies) {
    const x = X(markX(setup, 0, home, frame, t));
    const h = Math.min(u(20), band - u(4));
    const feet = y + band - u(2);
    ctx.fillStyle = color;
    disc(ctx, x, feet - h + h * 0.18, h * 0.18);
    ctx.fill();
    ctx.fillRect(x - h * 0.15, feet - h * 0.6, h * 0.3, h * 0.6);
  }
  ctx.restore();

  writer.put(frame === "platform" ? labels.platformFrame : labels.trainFrame, [{ x: box.x + u(2), y: box.y + u(7) }], own, tokens.fontHud);
  writer.put(`${frame === "platform" ? "t" : "t′"} = ${microText(t)}`, [{ x: box.x + box.w - u(4), y: box.y + u(7), align: "right" }], tokens.textBright);
  const above = mid - band - u(7);
  const below = mid + band + u(7);
  const passenger = X(markX(setup, 0, "train", frame, t));
  const waiting = X(markX(setup, 0, "platform", frame, t));
  const around = (x: number, y: number): Spot[] => [
    { x, y, align: "center" },
    { x: x + u(12), y },
    { x: x - u(12), y, align: "right" },
  ];
  const seenAbove = seenBy(run, "train", frame, t);
  const seenBelow = seenBy(run, "platform", frame, t);
  if (seenAbove) writer.put(seenAbove, around(passenger, above), tokens.magenta, tokens.fontHud);
  if (seenBelow) writer.put(seenBelow, around(waiting, below), tokens.cyan, tokens.fontHud);
  for (const id of STRIKE_IDS) {
    if (t < strikes[id][frame].t) continue;
    const x = X(markX(setup, strikes[id].platform.x, "platform", frame, t));
    if (x < box.x || x > box.x + box.w) continue;
    writer.put(NAMES[id], [{ x, y: below, align: "center" }], tokens.textBright);
  }
}

/** The platform's spacetime diagram with the axes and the present of both frames. */
function drawDiagram(
  ctx: Ctx,
  tokens: SceneTokens,
  writer: Writer,
  view: DiagramView,
  run: FramesRun,
  t: number,
  labels: CanvasLabels,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const { box, X, Y } = view;
  const { setup, strikes, seen } = run;
  const { beta, theory } = setup;
  const slope = theory === "galileo" ? 0 : beta;
  const low = view.at(box.x, box.y + box.h);
  const high = view.at(box.x + box.w, box.y);
  const at = (e: Event) => ({ x: X(e.x), y: Y(C * e.t) });

  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.fillStyle = hexToRgba(tokens.colors.fg2, 0.05);
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.lineWidth = 1;
  ctx.strokeStyle = tokens.grid;
  const every = Math.max(2, box.w / u(60));
  const places = niceTicks(low.x, high.x, every).ticks;
  for (const x of places) line(ctx, X(x), box.y, X(x), box.y + box.h);
  for (const ct of niceTicks(low.ct, high.ct, every).ticks) line(ctx, box.x, Y(ct), box.x + box.w, Y(ct));

  // Axes. The ct axis is the history of the platform observer, the ct′ axis that of the passenger.
  ctx.lineWidth = u(1.3);
  ctx.strokeStyle = tokens.cyan;
  line(ctx, box.x, Y(0), box.x + box.w, Y(0));
  line(ctx, X(0), box.y, X(0), box.y + box.h);
  ctx.strokeStyle = tokens.magenta;
  line(ctx, X(low.x), Y(slope * low.x), X(high.x), Y(slope * high.x));
  line(ctx, X(beta * low.ct), Y(low.ct), X(beta * high.ct), Y(high.ct));

  // Light from each strike, both ways, at 45°.
  ctx.strokeStyle = tokens.amber;
  ctx.lineWidth = u(1.5);
  const far = high.ct - low.ct;
  for (const id of STRIKE_IDS) {
    const e = at(strikes[id].platform);
    if (id === "b") ctx.setLineDash([u(5), u(4)]);
    line(ctx, e.x, e.y, e.x - far * view.px, e.y - far * view.px);
    line(ctx, e.x, e.y, e.x + far * view.px, e.y - far * view.px);
    ctx.setLineDash([]);
  }

  // The present of each frame at this reading of its own clocks.
  const ctNow = C * t;
  const here = toPlatform({ t, x: 0 }, beta, theory);
  const trainNow = (x: number) => C * here.t + slope * (x - here.x);
  ctx.lineWidth = u(3);
  ctx.strokeStyle = hexToRgba(tokens.colors.cyan, 0.6);
  line(ctx, box.x, Y(ctNow), box.x + box.w, Y(ctNow));
  ctx.strokeStyle = hexToRgba(tokens.colors.magenta, 0.6);
  line(ctx, X(low.x), Y(trainNow(low.x)), X(high.x), Y(trainNow(high.x)));

  // Where the light reaches each observer, then the observers now.
  ctx.lineWidth = u(1.5);
  for (const observer of ["platform", "train"] as const) {
    ctx.strokeStyle = tokens.amber;
    for (const id of STRIKE_IDS) {
      const e = at(seen[observer][id].platform);
      ctx.fillStyle = seen[observer][id][observer].t <= t ? tokens.amber : tokens.bg;
      disc(ctx, e.x, e.y, u(3.5));
      ctx.fill();
      ctx.stroke();
    }
    const now = at(observer === "platform" ? { t, x: 0 } : here);
    ctx.fillStyle = observer === "platform" ? tokens.cyan : tokens.magenta;
    disc(ctx, now.x, now.y, u(4.5));
    ctx.fill();
  }

  // The strikes, with a ring to hold them by.
  for (const id of STRIKE_IDS) {
    const e = at(strikes[id].platform);
    ctx.fillStyle = tokens.textBright;
    disc(ctx, e.x, e.y, u(5));
    ctx.fill();
    ctx.strokeStyle = hexToRgba(tokens.colors.fg0, 0.45);
    disc(ctx, e.x, e.y, u(10));
    ctx.stroke();
  }
  ctx.restore();

  for (const id of STRIKE_IDS) {
    const e = at(strikes[id].platform);
    const out = id === "a" ? -1 : 1;
    writer.put(NAMES[id], [
      { x: e.x + out * u(17), y: e.y + u(11), align: "center" },
      { x: e.x - out * u(17), y: e.y + u(11), align: "center" },
      { x: e.x + out * u(17), y: e.y - u(11), align: "center" },
      { x: e.x, y: e.y + u(18), align: "center" },
    ], tokens.textBright, tokens.fontHudLarge);
  }
  const right = box.x + box.w - u(5);
  const left = box.x + u(5);
  // An axis is named where it leaves the box.
  const ctTop = X(beta * high.ct);
  const xEnd = Y(slope * high.x);
  writer.put("ct", [{ x: X(0) - u(6), y: box.y + u(9), align: "right" }], tokens.cyan, tokens.fontHud);
  writer.put("x", [{ x: right, y: Y(0) + u(10), align: "right" }], tokens.cyan, tokens.fontHud);
  if (beta >= 0.02) {
    const inBox = ctTop < right - u(20);
    writer.put("ct′", [inBox ? { x: ctTop + u(6), y: box.y + u(9) } : { x: right, y: Y((high.x / beta) * 0.98) + u(18), align: "right" }], tokens.magenta, tokens.fontHud);
    if (slope > 0) writer.put("x′", [{ x: right, y: xEnd - u(10), align: "right" }, { x: right - u(30), y: xEnd - u(16), align: "right" }], tokens.magenta, tokens.fontHud);
  }
  const within = (y: number) => y > box.y + u(8) && y < box.y + box.h - u(8);
  const beside = (y: number, side: number): Spot[] => [{ x: left, y: y + side * u(10) }, { x: left, y: y - side * u(10) }].filter((q) => within(q.y));
  writer.put(labels.nowPlatform, [...beside(Y(ctNow), -1), { x: right, y: Y(ctNow) + u(10), align: "right" as const }].filter((q) => within(q.y)), tokens.cyan);
  writer.put(labels.nowTrain, beside(Y(trainNow(low.x + 40)), 1), tokens.magenta);
  // The bar at the foot belongs to the pictures; the diagram has its own scale, the same along both axes.
  for (const x of places) {
    if (Math.abs(x) < 1) continue;
    writer.put(metresText(Math.round(x)), [{ x: X(x), y: box.y + box.h - u(8), align: "center" }], tokens.textLabel);
  }
}

/* ----------------------------------------------------------------- clock */

export interface LaneView {
  px: number;
  /** Position on the canvas of the place where the clocks pass, x = 0. */
  origin: number;
}

/** One scale for both clocks: the whole way of the moving one fits, and so does the height of the arm. */
export function laneView(setup: ClockSetup, lane: Box, s: number): LaneView {
  const moving = CLOCK_IDS.find((id) => id !== setup.rest)!;
  const way = clockVelocity(setup, moving) * RUN_TICKS * TICK;
  const from = Math.min(0, way) - 0.35 * ARM;
  const to = Math.max(0, way) + (setup.lying ? 1.15 : 0.35) * ARM;
  const room = lane.h - 20 * s - (setup.lying ? 20 : 8) * s;
  const px = Math.min((lane.w - 12 * s) / (to - from), room / ARM);
  return { px, origin: lane.x + lane.w / 2 - ((from + to) / 2) * px };
}

/** Largest γ on the graph; the protons are far above it. */
const GAMMA_TOP = 12;

export function drawClock(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  p: { setup: ClockSetup; share: number; labels: CanvasLabels; cases: { slow: number; muons: number } },
) {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  const { setup, labels } = p;
  const s = tokens.scale;
  const layout = clockLayout(W, H, s);
  const t = p.share * RUN_TICKS * TICK;
  const writer = new Writer(ctx, tokens, W, H);
  const view = laneView(setup, layout.lanes.a, s);
  footer(ctx, tokens, writer, W, H, niceBelow((90 * s) / view.px), view.px, labels.pace);
  for (const id of CLOCK_IDS) drawLane(ctx, tokens, writer, layout.lanes[id], view, setup, id, t, labels);
  drawGraph(ctx, tokens, writer, layout.graph, setup.clockBeta, p.cases, labels);
}

function drawLane(
  ctx: Ctx,
  tokens: SceneTokens,
  writer: Writer,
  box: Box,
  view: LaneView,
  setup: ClockSetup,
  id: ClockId,
  t: number,
  labels: CanvasLabels,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const { px, origin } = view;
  const v = clockVelocity(setup, id);
  const atRest = id === setup.rest;
  const color = id === "a" ? tokens.cyan : tokens.magenta;
  const X = (x: number) => origin + x * px;
  const row = u(18);
  // The clock stands in the middle of its lane, with room under it for the legs of the second arm.
  const under = u(setup.lying ? 18 : 6);
  const floor = box.y + (row + box.h + ARM * px - under) / 2;
  const Y = (y: number) => floor - y * px;

  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y + row, box.w, box.h - row);
  ctx.clip();
  ctx.fillStyle = hexToRgba(tokens.colors.fg2, 0.05);
  ctx.fillRect(box.x, box.y + row, box.w, box.h - row);

  const now = uprightAt(t, v);
  const half = 0.25 * ARM;
  const mirrors = (x: number, alpha: number) => {
    ctx.strokeStyle = alpha < 1 ? hexToRgba(color, alpha) : color;
    ctx.lineWidth = u(3);
    line(ctx, X(x - half), Y(0), X(x + half), Y(0));
    line(ctx, X(x - half), Y(ARM), X(x + half), Y(ARM));
  };

  // The path of the light so far: straight up and down at rest, slanted when the clock moves.
  const step = uprightPeriod(v) / 2;
  ctx.strokeStyle = tokens.amber;
  ctx.lineWidth = u(1.6);
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(X(0), Y(0));
  for (let i = 1; i * step < t; i++) ctx.lineTo(X(v * i * step), Y(i % 2 ? ARM : 0));
  ctx.lineTo(X(now.x), Y(now.y));
  ctx.stroke();
  if (!atRest) mirrors(0, 0.3);
  mirrors(now.x, 1);

  // The arm along the motion: mirror at its end, and the two legs of the present round trip under it.
  let ticks = `${wholeTicks(now.ticks)}`;
  if (setup.lying) {
    const arm = lyingClock(v, setup.contracted);
    const light = lyingAt(t, v, arm);
    ticks = `${labels.upright} ${ticks} · ${labels.lying} ${wholeTicks(light.ticks)}`;
    ctx.strokeStyle = hexToRgba(color, 0.55);
    ctx.lineWidth = u(1.2);
    line(ctx, X(now.x), Y(0), X(now.x + arm.arm), Y(0));
    ctx.strokeStyle = color;
    ctx.lineWidth = u(3);
    line(ctx, X(now.x + arm.arm), Y(0) - u(7), X(now.x + arm.arm), Y(0) + u(13));
    const from = v * Math.floor(light.ticks) * arm.period;
    const turn = from + C * arm.out;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.6);
    line(ctx, X(from), Y(0) + u(5), X(light.leg === "out" ? light.x : turn), Y(0) + u(5));
    if (light.leg === "back") {
      ctx.setLineDash([u(4), u(3)]);
      line(ctx, X(turn), Y(0) + u(11), X(light.x), Y(0) + u(11));
      ctx.setLineDash([]);
    }
    ctx.fillStyle = tokens.amber;
    disc(ctx, X(light.x), Y(0) + u(light.leg === "out" ? 5 : 11), u(3.5));
    ctx.fill();
  }
  ctx.fillStyle = tokens.amber;
  disc(ctx, X(now.x), Y(now.y), u(4.5));
  ctx.fill();
  ctx.restore();

  const name = id === "a" ? labels.clockA : labels.clockB;
  const y = box.y + u(8);
  writer.put(`${name}, ${atRest ? labels.atRest : labels.moving}`, [{ x: box.x + u(2), y }], color);
  writer.put(ticks, [{ x: box.x + box.w - u(4), y, align: "right" }], tokens.textBright);
}

/** γ against β, with the point in use and the real cases. */
function drawGraph(
  ctx: Ctx,
  tokens: SceneTokens,
  writer: Writer,
  box: Box,
  beta: number,
  cases: { slow: number; muons: number },
  labels: CanvasLabels,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const X = (b: number) => box.x + b * box.w;
  const Y = (g: number) => box.y + box.h - ((g - 1) / (GAMMA_TOP - 1)) * box.h;
  const gammaOf = (b: number) => 1 + excessOf(b);
  const bottom = box.y + box.h;

  ctx.lineWidth = 1;
  const rows = box.h > u(90) ? [1, 2, 4, 6, 8, 10] : [1, 5, 10];
  for (const g of rows) {
    ctx.strokeStyle = g === 1 ? tokens.axes : tokens.grid;
    line(ctx, box.x, Y(g), box.x + box.w, Y(g));
    writer.put(String(g), [{ x: box.x - u(5), y: Y(g), align: "right" }], tokens.textLabel);
  }
  const cols = niceTicks(0, 1, box.w > u(200) ? 5 : 2);
  for (const b of cols.ticks) {
    ctx.strokeStyle = b === 0 ? tokens.axes : tokens.grid;
    line(ctx, X(b), box.y, X(b), bottom);
    writer.put(formatTick(b, cols.step), [{ x: X(b), y: bottom + u(10), align: "center" }], tokens.textLabel);
  }
  writer.put("γ", [{ x: box.x, y: box.y - u(9), align: "center" }], tokens.textBright, tokens.fontHud);
  writer.put("β", [{ x: X(cols.step > 0.3 ? 0.75 : 0.9), y: bottom + u(10), align: "center" }], tokens.textBright, tokens.fontHud);

  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = u(2);
  ctx.beginPath();
  // Even steps in the angle of β = sin θ follow the curve where it turns up.
  const end = Math.acos(1 / GAMMA_TOP);
  for (let i = 0; i <= 80; i++) {
    const angle = (end * i) / 80;
    const x = X(Math.sin(angle));
    const y = Y(1 / Math.cos(angle));
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // The point in use: on the curve, or at the top when it is far above the graph.
  const g = gammaOf(beta);
  const over = g > GAMMA_TOP;
  const now = { x: X(beta), y: over ? box.y : Y(g) };
  ctx.strokeStyle = hexToRgba(tokens.colors.magenta, 0.7);
  ctx.lineWidth = u(1.2);
  ctx.setLineDash([u(3), u(3)]);
  line(ctx, now.x, now.y, now.x, bottom);
  if (!over) line(ctx, now.x, now.y, box.x, now.y);
  ctx.setLineDash([]);

  ctx.strokeStyle = tokens.amber;
  ctx.fillStyle = tokens.bg;
  ctx.lineWidth = u(1.6);
  for (const b of [cases.slow, cases.muons]) {
    disc(ctx, X(b), Y(gammaOf(b)), u(4));
    ctx.fill();
    ctx.stroke();
  }
  drawArrow(ctx, X(1), box.y + u(12), X(1), box.y - u(3), tokens.amber, u(1.6), u(6));
  ctx.fillStyle = tokens.magenta;
  disc(ctx, now.x, now.y, u(4.5));
  ctx.fill();

  const muonY = Y(gammaOf(cases.muons));
  writer.put(labels.slowCases, [{ x: X(0) + u(8), y: Y(1) - u(20) }], tokens.textDim);
  writer.put(labels.protons, [{ x: X(1) - u(10), y: box.y + u(3), align: "right" }], tokens.textDim);
  writer.put(labels.muons, [{ x: X(cases.muons) - u(9), y: muonY + u(4), align: "right" }, { x: X(cases.muons) - u(9), y: muonY + u(14), align: "right" }], tokens.textDim);
}
