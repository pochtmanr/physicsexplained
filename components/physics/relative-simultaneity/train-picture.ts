import { drawArrow, drawLabel, hexToRgba, type SceneTokens } from "@/components/physics/_shared";
import {
  lightFrontX,
  pictureX,
  trainClockReading,
  type PictureFrame,
  type TrainLightning,
} from "@/lib/physics/relativity/train-lightning";

/**
 * Drawing of Einstein's train and platform in one frame, shared by FIG.05a
 * (the platform's picture) and FIG.05b (both pictures). Positions come from
 * lib/physics/relativity/train-lightning.ts; nothing is computed here.
 */

/** Train and platform have the same rest length (m). */
export const REST_LENGTH = 600;
/** Up to here the train stays in view until its passenger has seen both flashes. */
export const BETA_MAX = 0.7;
/** Stretch of line shown in the platform's picture (m); the train's picture is its mirror image. */
const X_NEAR = -340;
const X_FAR = 800;
/** How long a bolt stays visible (µs on the clocks of the picture). */
const BOLT_US = 0.35;

const US = 1e-6;

/** "−0.60": signed, two decimals, never "−0.00". */
export function signed(value: number, digits = 2): string {
  const text = Math.abs(value).toFixed(digits);
  return Number(text) === 0 ? text : value < 0 ? `−${text}` : `+${text}`;
}

export interface PictureLetters {
  /** Platform observer, passenger, rear end, front end: one letter each. */
  P: string;
  T: string;
  R: string;
  F: string;
}

export interface PictureLayout {
  boltTop: number;
  carTop: number;
  carBottom: number;
  clockY: number;
  observerY: number;
  slabTop: number;
  slabBottom: number;
  arrowY: number;
  radius: number;
  toPx: (metres: number) => number;
}

/** Heights in units that scale with the text (`u`) and with the objects (`o`). */
const PICTURE_U = { clocks: 16, noClocks: 6, foot: 2, arrow: 14 };
const PICTURE_O = { bolt: 20, car: 30, observer: 18, slab: 7 };

/** Object scale that fits a picture into `room` px of height. */
export function pictureObjectScale(room: number, width: number, scale: number, clocks: boolean): number {
  const fixed = ((clocks ? PICTURE_U.clocks : PICTURE_U.noClocks) + PICTURE_U.foot + PICTURE_U.arrow) * scale;
  const objects = PICTURE_O.bolt + PICTURE_O.car + PICTURE_O.observer + PICTURE_O.slab;
  return Math.max(1, Math.min(2.6, (room - fixed) / objects, width / 220));
}

export function pictureLayout(args: {
  frame: PictureFrame;
  top: number;
  room: number;
  width: number;
  scale: number;
  objectScale: number;
  clocks: boolean;
}): PictureLayout {
  const { frame, top, room, width, scale, objectScale, clocks } = args;
  const u = (n: number) => n * scale;
  const o = (n: number) => n * objectScale;
  const radius = Math.max(o(9), u(9));
  const gap = u(clocks ? PICTURE_U.clocks : PICTURE_U.noClocks);
  const used =
    o(PICTURE_O.bolt + PICTURE_O.car + PICTURE_O.slab) + 2 * radius + gap + u(PICTURE_U.foot + PICTURE_U.arrow);
  const boltTop = top + Math.max(0, (room - used) / 2);
  const carTop = boltTop + o(PICTURE_O.bolt);
  const carBottom = carTop + o(PICTURE_O.car);
  const slabTop = carBottom + gap + 2 * radius + u(PICTURE_U.foot);
  const slabBottom = slabTop + o(PICTURE_O.slab);
  const pad = u(8);
  const [lo, hi] = frame === "platform" ? [X_NEAR, X_FAR] : [-X_FAR, -X_NEAR];
  return {
    boltTop,
    carTop,
    carBottom,
    clockY: carBottom + gap / 2,
    observerY: slabTop - u(PICTURE_U.foot) - radius,
    slabTop,
    slabBottom,
    arrowY: slabBottom + u(PICTURE_U.arrow / 2),
    radius,
    toPx: (metres) => pad + ((metres - lo) / (hi - lo)) * (width - 2 * pad),
  };
}

export interface PictureEmphasis {
  length?: boolean;
  clocks?: boolean;
  passenger?: boolean;
  platformObserver?: boolean;
}

/** One picture at time `t` (s) on the clocks of `frame`. */
export function drawPicture(
  ctx: CanvasRenderingContext2D,
  args: {
    layout: PictureLayout;
    frame: PictureFrame;
    story: TrainLightning;
    beta: number;
    t: number;
    tokens: SceneTokens;
    bounds: { width: number; height: number };
    objectScale: number;
    letters: PictureLetters;
    clocks: boolean;
    emphasis?: PictureEmphasis;
  },
) {
  const { layout: L, frame, story, beta, t, tokens, bounds, objectScale, letters, clocks, emphasis = {} } = args;
  const u = (n: number) => n * tokens.scale;
  const o = (n: number) => n * objectScale;
  const half = REST_LENGTH / 2;
  const place = (x0: number, home: PictureFrame) => L.toPx(pictureX(x0, home, frame, t, beta));
  const visible = (px: number) => px >= u(4) && px <= bounds.width - u(4);

  // The line the train runs on.
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(u(8), L.carBottom + 0.5);
  ctx.lineTo(bounds.width - u(8), L.carBottom + 0.5);
  ctx.stroke();

  // Platform, then train; the one that moves is shorter.
  const slabX0 = place(-half, "platform");
  const slabX1 = place(half, "platform");
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.18);
  ctx.strokeStyle = tokens.cyan;
  ctx.lineWidth = u(1.5);
  ctx.fillRect(slabX0, L.slabTop, slabX1 - slabX0, L.slabBottom - L.slabTop);
  ctx.strokeRect(slabX0, L.slabTop, slabX1 - slabX0, L.slabBottom - L.slabTop);

  const carX0 = place(-half, "train");
  const carX1 = place(half, "train");
  ctx.fillStyle = hexToRgba(tokens.magenta, 0.12);
  ctx.strokeStyle = tokens.magenta;
  ctx.fillRect(carX0, L.carTop, carX1 - carX0, L.carBottom - L.carTop);
  ctx.strokeRect(carX0, L.carTop, carX1 - carX0, L.carBottom - L.carTop);

  if (emphasis.length) {
    ctx.strokeStyle = tokens.textBright;
    ctx.setLineDash([u(4), u(3)]);
    const g = u(4);
    if (frame === "platform") {
      ctx.strokeRect(carX0 - g, L.carTop - g, carX1 - carX0 + 2 * g, L.carBottom - L.carTop + 2 * g);
    } else {
      ctx.strokeRect(slabX0 - g, L.slabTop - g, slabX1 - slabX0 + 2 * g, L.slabBottom - L.slabTop + 2 * g);
    }
    ctx.setLineDash([]);
  }

  // Which way the moving one goes.
  if (beta > 0) {
    const length = u(16) + u(30) * (beta / BETA_MAX);
    if (frame === "platform") {
      const mid = (carX0 + carX1) / 2;
      const y = L.carTop - u(7);
      drawArrow(ctx, mid - length / 2, y, mid + length / 2, y, tokens.magenta, u(1.5), u(6));
    } else {
      const mid = place(0, "platform");
      drawArrow(ctx, mid + length / 2, L.arrowY, mid - length / 2, L.arrowY, tokens.cyan, u(1.5), u(6));
    }
  }

  const carMid = (L.carTop + L.carBottom) / 2;
  const endLetter = (px: number, text: string) =>
    visible(px) &&
    drawLabel(ctx, text, px, carMid, {
      bounds,
      color: tokens.textBright,
      align: "center",
      font: tokens.fontLabel,
      direction: "inherit",
    });
  endLetter(carX0 + u(9), letters.R);
  endLetter(carX1 - u(9), letters.F);

  // Strikes: a bolt for a moment, then a mark on the train and one on the platform.
  const times = story[frame];
  const markHalf = story.trainLength / 2;
  for (const end of ["rear", "front"] as const) {
    const strike = end === "front" ? times.strikeFront : times.strikeRear;
    if (t < strike) continue;
    const sign = end === "front" ? 1 : -1;
    const trainPx = place(sign * half, "train");
    const slabPx = place(sign * markHalf, "platform");
    ctx.fillStyle = tokens.amber;
    const mark = (x: number, y: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - u(4), y - u(7));
      ctx.lineTo(x + u(4), y - u(7));
      ctx.fill();
    };
    mark(trainPx, L.carTop);
    mark(slabPx, L.slabTop);
    if (t - strike < BOLT_US * US) {
      const x = L.toPx((sign * (frame === "train" ? REST_LENGTH : story.trainLength)) / 2);
      const h = L.slabTop - L.boltTop;
      ctx.strokeStyle = tokens.amber;
      ctx.lineWidth = u(2);
      ctx.beginPath();
      ctx.moveTo(x + sign * u(5), L.boltTop);
      ctx.lineTo(x - sign * u(1), L.boltTop + h * 0.32);
      ctx.lineTo(x + sign * u(5), L.boltTop + h * 0.4);
      ctx.lineTo(x, L.slabTop);
      ctx.stroke();
    }
  }

  // The two observers, one letter each.
  const observer = (px: number, py: number, text: string, color: string, focused?: boolean) => {
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = color;
    ctx.lineWidth = u(focused ? 3 : 1.5);
    ctx.beginPath();
    ctx.arc(px, py, L.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (visible(px)) {
      drawLabel(ctx, text, px, py, { bounds, color, align: "center", font: tokens.fontHudLarge, direction: "inherit" });
    }
  };
  observer(place(0, "train"), carMid, letters.T, tokens.magenta, emphasis.passenger);
  observer(place(0, "platform"), L.observerY, letters.P, tokens.cyan, emphasis.platformObserver);

  // Light on its way to the two observers: an upright front with its direction.
  for (const end of ["rear", "front"] as const) {
    const x = lightFrontX(end, frame, t, beta, REST_LENGTH);
    if (x === null) continue;
    const px = L.toPx(x);
    const dir = end === "front" ? -1 : 1;
    ctx.strokeStyle = tokens.amber;
    ctx.fillStyle = tokens.amber;
    ctx.lineWidth = u(2);
    ctx.beginPath();
    ctx.moveTo(px, L.carTop + o(3));
    ctx.lineTo(px, L.slabTop);
    ctx.stroke();
    const y = L.carTop + o(3);
    ctx.beginPath();
    ctx.moveTo(px + dir * u(7), y + u(4));
    ctx.lineTo(px, y);
    ctx.lineTo(px, y + u(8));
    ctx.fill();
  }

  // The train's own clocks at its two ends, as they read at this moment of the picture.
  if (clocks) {
    for (const sign of [-1, 1]) {
      const px = sign < 0 ? carX0 : carX1;
      if (!visible(px)) continue;
      const reading = frame === "train" ? t : trainClockReading(t, sign * half, beta);
      drawLabel(ctx, signed(reading / US), px, L.clockY, {
        bounds,
        color: emphasis.clocks ? tokens.textBright : tokens.magenta,
        align: sign < 0 ? "left" : "right",
        font: tokens.fontHudSmall,
        plate: tokens.bg1,
        scale: tokens.scale,
      });
    }
  }
}

/** A row of the time chart: things that happen, in µs on the clocks of one frame. */
export interface ChartRow {
  letter: string;
  /** Light trip drawn as a bar from strike to arrival. */
  trip?: { from: number; to: number; label: string };
  /** Arrivals drawn as dots with a letter above. */
  dots?: { at: number; label: string }[];
  emphasised?: boolean;
}

export interface ChartLayout {
  x0: number;
  x1: number;
  axisY: number;
  rowGap: number;
  tMin: number;
  tMax: number;
  toPx: (us: number) => number;
}

export function chartLayout(args: {
  width: number;
  bottom: number;
  scale: number;
  rowGap: number;
  tMin: number;
  tMax: number;
}): ChartLayout {
  const { width, bottom, scale, rowGap, tMin, tMax } = args;
  const x0 = 24 * scale;
  const x1 = width - 10 * scale;
  return {
    x0,
    x1,
    axisY: bottom - 17 * scale,
    rowGap: rowGap * scale,
    tMin,
    tMax,
    toPx: (us) => x0 + ((us - tMin) / (tMax - tMin)) * (x1 - x0),
  };
}

/** The rows of `chart`, first row on top, above a time axis with a cursor at `now` (µs). */
export function drawChart(
  ctx: CanvasRenderingContext2D,
  args: {
    layout: ChartLayout;
    rows: ChartRow[];
    now: number;
    color: string;
    tokens: SceneTokens;
    bounds: { width: number; height: number };
    unit: string;
    cursorEmphasised?: boolean;
    strikesEmphasised?: boolean;
  },
) {
  const { layout: C, rows, now, color, tokens, bounds, unit, cursorEmphasised, strikesEmphasised } = args;
  const u = (n: number) => n * tokens.scale;
  const rowY = (i: number) => C.axisY - (rows.length - i - 0.5) * C.rowGap;

  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(C.x0, C.axisY);
  ctx.lineTo(C.x1, C.axisY);
  for (let us = Math.ceil(C.tMin); us <= C.tMax; us++) {
    ctx.moveTo(C.toPx(us), C.axisY - u(3));
    ctx.lineTo(C.toPx(us), C.axisY + u(3));
  }
  ctx.stroke();

  const nowPx = C.toPx(Math.min(C.tMax, Math.max(C.tMin, now)));
  ctx.strokeStyle = cursorEmphasised ? tokens.textBright : color;
  ctx.lineWidth = u(cursorEmphasised ? 2 : 1);
  ctx.beginPath();
  ctx.moveTo(nowPx, rowY(0) - C.rowGap / 2);
  ctx.lineTo(nowPx, C.axisY + u(3));
  ctx.stroke();

  rows.forEach((row, i) => {
    const y = rowY(i);
    if (row.trip) {
      const a = C.toPx(row.trip.from);
      const b = C.toPx(row.trip.to);
      const line = (to: number, alpha: number, width: number) => {
        ctx.strokeStyle = hexToRgba(tokens.amber, alpha);
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(a, y);
        ctx.lineTo(to, y);
        ctx.stroke();
      };
      line(b, 0.35, u(row.emphasised ? 4 : 2));
      if (nowPx > a) line(Math.min(b, nowPx), 1, u(row.emphasised ? 5 : 3));
      const s = u(strikesEmphasised ? 7 : 5);
      ctx.fillStyle = tokens.amber;
      ctx.beginPath();
      ctx.moveTo(a, y - s);
      ctx.lineTo(a + s, y);
      ctx.lineTo(a, y + s);
      ctx.lineTo(a - s, y);
      ctx.fill();
      dot(b, y, row.trip.to <= now);
      drawLabel(ctx, row.trip.label, b + u(8), y, {
        bounds,
        color: tokens.textLabel,
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
    }
    const dots = row.dots ?? [];
    for (const d of dots) dot(C.toPx(d.at), y, d.at <= now, row.emphasised);
    for (const label of mergedLabels(dots, C.toPx, u(14))) {
      drawLabel(ctx, label.text, label.px, y - u(12), {
        bounds,
        color: tokens.textLabel,
        align: "center",
        font: tokens.fontHudSmall,
        direction: "inherit",
      });
    }
    drawLabel(ctx, row.letter, u(12), y, {
      bounds,
      color: tokens.textBright,
      align: "center",
      font: tokens.fontLabel,
      direction: "inherit",
    });
  });

  for (let us = Math.ceil(C.tMin); us <= C.tMax; us++) {
    drawLabel(ctx, us < 0 ? `−${-us}` : String(us), C.toPx(us), C.axisY + u(10), {
      bounds,
      color: tokens.textLabel,
      align: "center",
      font: tokens.fontHudSmall,
    });
  }
  drawLabel(ctx, unit, C.x1, C.axisY + u(10), {
    bounds,
    color: tokens.textLabel,
    align: "right",
    font: tokens.fontHudSmall,
  });

  function dot(px: number, y: number, reached: boolean, big = false) {
    ctx.beginPath();
    ctx.arc(px, y, u(big ? 6 : 4), 0, Math.PI * 2);
    ctx.fillStyle = reached ? tokens.amber : tokens.bg;
    ctx.fill();
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.5);
    ctx.stroke();
  }
}

/** One label for dots closer than `reach` px, so letters never overlap. */
export function mergedLabels(
  dots: { at: number; label: string }[],
  toPx: (us: number) => number,
  reach: number,
): { px: number; text: string }[] {
  const out: { px: number; text: string }[] = [];
  let group: { px: number; label: string }[] = [];
  const flush = () => {
    if (group.length === 0) return;
    out.push({
      px: group.reduce((sum, d) => sum + d.px, 0) / group.length,
      text: group.map((d) => d.label).join("+"),
    });
    group = [];
  };
  for (const d of [...dots].sort((a, b) => a.at - b.at)) {
    const px = toPx(d.at);
    if (group.length > 0 && px - group[group.length - 1].px >= reach) flush();
    group.push({ px, label: d.label });
  }
  flush();
  return out;
}
