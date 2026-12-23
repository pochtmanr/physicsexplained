/**
 * Canvas drawing for the bench, the screen and the histogram. Pure functions
 * of what they are given: no React, no clocks. Hits are dots on a layer of
 * their own (`addHits`), which the frame copies in, so forty thousand of them
 * cost no more per frame than one.
 *
 * Nothing is drawn between the target and the screen but a wave: where a
 * particle is there has no answer unless something records it.
 */

import {
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import { matterFringeSpacing } from "@/lib/physics/quantum/two-path";
import { PARTICLE_SYMBOL, axisUnit, lengthText } from "./format";
import { BINS, darkBand, slitSetup, type Landings } from "./physics";
import type { MatterWaveLabState } from "./schema";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A detector's field is dark whatever the page theme: this is the instrument, not UI chrome. */
const FIELD = "rgb(7, 8, 12)";
const FIELD_EDGE = "rgba(160, 170, 190, 0.35)";
const HIT = "rgb(206, 240, 255)";

export interface CanvasLabels {
  source: string;
  screenSide: string;
  notToScale: string;
  record: string;
  screenFace: string;
  hitsAxis: string;
  positionAxis: string;
  radiusAxis: string;
  fringe: string;
  darkBand: string;
}

/** A hit seen from the side: `at` is its height on the screen (−1 to 1), `age` in seconds. */
export interface Flash {
  at: number;
  age: number;
}
export const FLASH_SECONDS = 0.45;

export interface LabLayout {
  bench: Box;
  /** The screen, face on: a strip for slits, a square for the foil. */
  screen: Box;
  /** The histogram. It shares the strip's horizontal scale for slits. */
  plot: Box;
}

/**
 * Bench on top, screen and histogram below it. On a low, wide canvas (a phone
 * on its side) the bench goes beside them instead.
 */
export function labLayout(W: number, H: number, s: number, foil: boolean): LabLayout {
  const u = (n: number) => n * s;
  const beside = H < u(360) && W > H * 1.6;
  const benchH = beside
    ? Math.max(u(60), Math.min(u(200), H - u(44)))
    : Math.min(u(200), Math.max(u(84), H * 0.27));
  const bench: Box = { x: u(10), y: u(18), w: beside ? W * 0.42 : W - u(20), h: benchH };

  // The area under or beside the bench; `edge` is its start, `left` leaves room for the counts.
  const edge = beside ? bench.x + bench.w + u(14) : u(10);
  const left = edge + u(36);
  const right = W - u(14);
  const top = beside ? u(24) : bench.y + bench.h + u(40);
  const room = Math.max(u(60), H - u(40) - top);
  const gap = u(24);
  if (!foil) {
    const h = Math.max(u(20), (room - gap) * 0.46);
    return {
      bench,
      screen: { x: left, y: top, w: right - left, h },
      plot: { x: left, y: top + h + gap, w: right - left, h: Math.max(u(16), room - gap - h) },
    };
  }
  if (right - edge > room * 1.4) {
    const side = Math.min(room, (right - edge) * 0.48);
    const x = edge + side + u(46);
    return {
      bench,
      screen: { x: edge, y: top, w: side, h: side },
      plot: { x, y: top + u(8), w: Math.max(u(60), right - x), h: Math.max(u(16), side - u(8)) },
    };
  }
  const side = Math.min(right - edge, room * 0.6);
  return {
    bench,
    screen: { x: (edge + right - side) / 2, y: top, w: side, h: side },
    plot: { x: left, y: top + side + gap, w: right - left, h: Math.max(u(16), room - side - gap) },
  };
}

/* ----------------------------------------------------------------- hits */

/** Early dots are larger, so the first hits can be seen one by one. */
function dotSize(index: number): number {
  return index < 300 ? 2.6 : index < 4000 ? 1.8 : 1.2;
}

/** Draws hits `from` to `to` on the layer, whose origin is the screen's corner. */
export function addHits(
  ctx: CanvasRenderingContext2D,
  landings: Landings,
  from: number,
  to: number,
  w: number,
  h: number,
  s: number,
) {
  ctx.fillStyle = HIT;
  ctx.globalAlpha = 0.8;
  for (let i = from; i < to; i++) {
    const size = dotSize(i) * s;
    ctx.fillRect(
      ((landings.x[i] + 1) / 2) * w - size / 2,
      ((1 - landings.y[i]) / 2) * h - size / 2,
      size,
      size,
    );
  }
  ctx.globalAlpha = 1;
}

/* ---------------------------------------------------------------- frame */

export interface FrameInput {
  state: MatterWaveLabState;
  landings: Landings;
  /** Hits so far, and how many fell in each bin. */
  hits: number;
  counts: Uint32Array;
  layer: HTMLCanvasElement;
  flashes: readonly Flash[];
  /** Seconds, moves the wavefronts. */
  phase: number;
  labels: CanvasLabels;
}

export function drawFrame(ctx: CanvasRenderingContext2D, tokens: SceneTokens, W: number, H: number, p: FrameInput) {
  const L = labLayout(W, H, tokens.scale, p.state.target === "foil");
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  drawBench(ctx, tokens, W, H, L.bench, p);
  drawScreen(ctx, tokens, W, H, L.screen, p);
  drawHistogram(ctx, tokens, W, H, L.plot, p);
}

function line(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function drawBench(ctx: CanvasRenderingContext2D, tokens: SceneTokens, W: number, H: number, box: Box, p: FrameInput) {
  const { state, landings, labels } = p;
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const bounds = { width: W, height: H };
  const small = { bounds, font: tokens.fontHudSmall, scale: s } as const;
  const top = box.y + u(6);
  const bottom = box.y + box.h - u(6);
  const mid = (top + bottom) / 2;
  const reach = (bottom - top) / 2;
  const xSource = box.x + u(34);
  const xTarget = box.x + box.w * 0.4;
  const xScreen = box.x + box.w - u(34);
  const foil = state.target === "foil";
  const wave = u(11);
  const run = (p.phase * u(26)) % wave;

  // The wave coming in: flat fronts, one wavelength apart (not to scale).
  ctx.lineWidth = u(1.3);
  ctx.strokeStyle = hexToRgba(tokens.colors.cyan, 0.45);
  const front = reach * 0.62;
  for (let x = xSource + u(16) + run; x < xTarget - u(3); x += wave) line(ctx, x, mid - front, x, mid + front);

  // The wave going on from the target.
  ctx.save();
  ctx.beginPath();
  ctx.rect(xTarget + u(2), top, xScreen - xTarget - u(3), bottom - top);
  ctx.clip();
  const span = xScreen - xTarget;
  if (foil) {
    // Each ring is a cone; its edge runs from the foil to the ring.
    const strongest = Math.max(...landings.screen.rings.map((r) => r.share));
    for (const ring of landings.screen.rings) {
      const y = (ring.radius / landings.screen.half) * reach;
      ctx.strokeStyle = hexToRgba(tokens.colors.cyan, 0.2 + 0.55 * (ring.share / strongest));
      line(ctx, xTarget, mid, xScreen, mid - y);
      line(ctx, xTarget, mid, xScreen, mid + y);
    }
  }
  const ratio = state.a / state.d;
  const gap = foil ? 0 : state.target === "two" ? reach * 0.2 : 0;
  const centres = gap > 0 ? [mid - gap, mid + gap] : [mid];
  if (!foil) {
    for (const cy of centres) {
      for (let r = u(4) + run; r < span * 1.25; r += wave) {
        ctx.strokeStyle = hexToRgba(tokens.colors.cyan, 0.5 * Math.max(0.12, 1 - r / (span * 1.1)));
        ctx.beginPath();
        ctx.arc(xTarget, cy, r, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();
      }
    }
  }
  ctx.restore();

  // Source.
  ctx.fillStyle = tokens.bg1;
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = u(1.2);
  ctx.beginPath();
  ctx.roundRect(xSource - u(22), mid - u(15), u(36), u(30), u(5));
  ctx.fill();
  ctx.stroke();
  drawLabel(ctx, PARTICLE_SYMBOL[state.particle], xSource - u(4), mid, {
    bounds, font: tokens.fontHudLarge, scale: s, color: tokens.textBright, align: "center",
  });
  drawLabel(ctx, labels.source, xSource - u(22), mid + u(27), { ...small, color: tokens.textLabel });

  // Target.
  if (foil) {
    ctx.fillStyle = tokens.amber;
    ctx.fillRect(xTarget - u(2), mid - reach * 0.75, u(4), reach * 1.5);
  } else {
    // Openings in proportion to the spacing for two slits, a fixed one for a single slit.
    const half = Math.max(u(2), state.target === "two" ? ratio * gap : reach * 0.09);
    ctx.fillStyle = tokens.textDim;
    let from = top;
    for (const cy of centres) {
      ctx.fillRect(xTarget - u(2), from, u(4), cy - half - from);
      from = cy + half;
    }
    ctx.fillRect(xTarget - u(2), from, u(4), bottom - from);
  }

  // The record of the path: a marker behind one slit, as strong as the record.
  if (state.target === "two" && state.which > 0) {
    const x = xTarget + u(14);
    const y = mid - gap;
    ctx.fillStyle = hexToRgba(tokens.colors.magenta, 0.15 + 0.6 * state.which);
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(1.2);
    ctx.beginPath();
    ctx.arc(x, y, u(6), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawLabel(ctx, `${labels.record} ${Math.round(state.which * 100)} %`, x + u(11), y - u(12), {
      ...small, color: tokens.magenta, plate: hexToRgba(tokens.colors.bg0, 0.85),
    });
  }

  // Screen, with the predicted density beside it and the hits as they arrive.
  ctx.fillStyle = tokens.axes;
  ctx.fillRect(xScreen, top, u(4), bottom - top);
  if (state.curve) {
    const { half, density } = landings.screen;
    const n = Math.max(80, Math.round(bottom - top));
    const values = Array.from({ length: n + 1 }, (_, i) => density((1 - (2 * i) / n) * half));
    const peak = Math.max(...values);
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.4);
    ctx.beginPath();
    values.forEach((v, i) => {
      const x = xScreen + u(6) + (v / peak) * u(18);
      const y = top + (i / n) * (bottom - top);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }
  for (const flash of p.flashes) {
    const left = 1 - flash.age / FLASH_SECONDS;
    if (left <= 0) continue;
    ctx.fillStyle = hexToRgba(tokens.colors.magenta, left);
    ctx.beginPath();
    ctx.arc(xScreen, mid - flash.at * reach, u(2 + 2.5 * left), 0, Math.PI * 2);
    ctx.fill();
  }
  drawLabel(ctx, labels.screenSide, xScreen + u(30), top - u(9), { ...small, color: tokens.textLabel, align: "right" });

  // Distance, and the warning that the wave is drawn large.
  const yBar = bottom + u(12);
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  line(ctx, xTarget, yBar, xScreen, yBar);
  line(ctx, xTarget, yBar - u(4), xTarget, yBar + u(4));
  line(ctx, xScreen, yBar - u(4), xScreen, yBar + u(4));
  drawLabel(ctx, `L = ${lengthText(state.distance)}`, (xTarget + xScreen) / 2, yBar, {
    ...small, color: tokens.textBright, align: "center", plate: tokens.bg,
  });
  drawLabel(ctx, labels.notToScale, box.x, top - u(9), { ...small, color: tokens.textLabel });
}

function drawScreen(ctx: CanvasRenderingContext2D, tokens: SceneTokens, W: number, H: number, box: Box, p: FrameInput) {
  const { state, landings, labels } = p;
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const bounds = { width: W, height: H };
  const small = { bounds, font: tokens.fontHudSmall, scale: s } as const;
  ctx.fillStyle = FIELD;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.drawImage(p.layer, box.x, box.y, box.w, box.h);
  ctx.strokeStyle = FIELD_EDGE;
  ctx.lineWidth = 1;
  ctx.strokeRect(box.x + 0.5, box.y + 0.5, box.w - 1, box.h - 1);
  drawLabel(ctx, labels.screenFace, box.x, box.y - u(9), { ...small, color: tokens.textLabel });

  if (state.target === "foil") {
    // A stop catches the beam that goes straight through.
    ctx.fillStyle = "rgb(58, 62, 74)";
    ctx.beginPath();
    ctx.arc(box.x + box.w / 2, box.y + box.h / 2, box.w * 0.035, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  if (!state.curve) return;

  // What the wavelength predicts: the bright fringes, or the first dark bands of one slit.
  const setup = slitSetup(state);
  const { half } = landings.screen;
  const xOf = (m: number) => box.x + ((m / half + 1) / 2) * box.w;
  const two = state.target === "two";
  const step = two ? matterFringeSpacing(setup) : darkBand(setup);
  const y = box.y + box.h + u(3);
  ctx.strokeStyle = tokens.amber;
  ctx.lineWidth = u(1.6);
  const last = Math.floor(half / step + 1e-9);
  for (let m = -last; m <= last; m++) {
    if (!two && m === 0) continue;
    line(ctx, xOf(m * step), y, xOf(m * step), y + u(6));
  }
  const text = `${two ? `${labels.fringe} λL/d` : `${labels.darkBand} λL/a`} = ${lengthText(step)}`;
  drawLabel(ctx, text, box.x + box.w, y + u(13), {
    ...small, color: tokens.amber, align: "right", plate: hexToRgba(tokens.colors.bg0, 0.8),
  });
}

function drawHistogram(ctx: CanvasRenderingContext2D, tokens: SceneTokens, W: number, H: number, box: Box, p: FrameInput) {
  const { state, landings, labels, hits, counts } = p;
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const bounds = { width: W, height: H };
  const small = { bounds, font: tokens.fontHudSmall, scale: s } as const;
  const foil = state.target === "foil";
  const { half, rings } = landings.screen;
  const bottom = box.y + box.h;

  let most = 0;
  let expected = 0;
  for (let b = 0; b < BINS; b++) {
    most = Math.max(most, counts[b]);
    expected = Math.max(expected, landings.shares[b]);
  }
  const top = Math.max(5, 1.12 * Math.max(most, hits * expected));
  const yOf = (n: number) => bottom - (n / top) * box.h;

  // Counts axis.
  ctx.lineWidth = 1;
  const rows = niceTicks(0, top, box.h > u(90) ? 4 : 2);
  for (const n of rows.ticks) {
    if (!Number.isInteger(n)) continue;
    ctx.strokeStyle = tokens.grid;
    line(ctx, box.x, yOf(n), box.x + box.w, yOf(n));
    drawLabel(ctx, String(n), box.x - u(6), yOf(n), { ...small, color: tokens.textLabel, align: "right" });
  }

  // Bars, and the prediction for this many hits.
  const w = box.w / BINS;
  ctx.fillStyle = hexToRgba(tokens.colors.cyan, 0.65);
  for (let b = 0; b < BINS; b++) {
    if (counts[b] > 0) ctx.fillRect(box.x + b * w, yOf(counts[b]), Math.max(1, w - 0.5), bottom - yOf(counts[b]));
  }
  if (state.curve) {
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.6);
    ctx.lineJoin = "round";
    ctx.beginPath();
    landings.shares.forEach((share, b) => {
      const x = box.x + (b + 0.5) * w;
      if (b === 0) ctx.moveTo(x, yOf(hits * share));
      else ctx.lineTo(x, yOf(hits * share));
    });
    ctx.stroke();
  }

  // Length axis.
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  line(ctx, box.x, bottom, box.x + box.w, bottom);
  const { unit, perMetre } = axisUnit(half);
  const hi = half * perMetre;
  const lo = foil ? 0 : -hi;
  const xOf = (v: number) => box.x + ((v - lo) / (hi - lo)) * box.w;
  const cols = niceTicks(lo, hi, Math.max(3, Math.round(box.w / u(70))));
  for (const v of cols.ticks) {
    line(ctx, xOf(v), bottom, xOf(v), bottom + u(4));
    drawLabel(ctx, formatTick(v, cols.step).replace("-", "−"), xOf(v), bottom + u(13), {
      ...small, color: tokens.textLabel, align: "center",
    });
  }
  drawLabel(ctx, `${foil ? labels.radiusAxis : labels.positionAxis} (${unit})`, box.x + box.w / 2, bottom + u(28), {
    ...small, color: tokens.textLabel, align: "center",
  });
  // Under the fringe label of the strip above, so it starts at the other end.
  drawLabel(ctx, labels.hitsAxis, box.x + u(4), box.y - u(6), { ...small, color: tokens.textLabel });

  if (foil && state.curve) {
    // Ring names, dropped a row when the one before is too close.
    let lastRight = -Infinity;
    let row = 0;
    for (const ring of rings) {
      const x = xOf(ring.radius * perMetre);
      if (x > box.x + box.w) continue;
      row = x - u(12) < lastRight ? (row + 1) % 2 : 0;
      drawLabel(ctx, ring.label, x, box.y + u(6) + row * u(13), {
        ...small, color: tokens.amber, align: "center", plate: hexToRgba(tokens.colors.bg0, 0.8),
      });
      lastRight = x + u(12);
    }
  }
}

