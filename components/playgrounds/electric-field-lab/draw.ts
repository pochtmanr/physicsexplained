/**
 * Canvas drawing for the lab. Pure functions of what they are given: no React,
 * no clocks. Positions come in length units and are turned into pixels here.
 */
import {
  drawArrow,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import { drawChargeGlyph } from "@/components/physics/_shared/draw-charge";
import { niceBelow } from "@/components/playgrounds/motion-lab/format";
import type { Vec2 } from "@/lib/physics/coulomb";
import { alongPolyline } from "@/lib/physics/field-lines";
import { axisUnit, chargeText, energyUnit, levelText, placeText } from "./format";
import { equipotentials, fieldLines, potentialGrid, type FieldLine, type Grid, type Level, type View } from "./lines";
import {
  SCALE,
  WORLD,
  cutBetween,
  field,
  runAt,
  runTrace,
  simulate,
  sourcesOf,
  type CutPoint,
  type Run,
  type RunMoment,
  type Scale,
  type Sources,
} from "./physics";
import type { ElectricFieldLabState } from "./schema";

type Ctx = CanvasRenderingContext2D;

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CanvasLabels {
  /** "steps of" before the voltage between equipotentials. */
  steps: string;
  ground: string;
  start: string;
  distance: string;
  time: string;
  /** Titles of the graphs. */
  voltage: string;
  along: string;
  energy: string;
  /** Names of the energy curves. */
  kinetic: string;
  potential: string;
  total: string;
}

/* ---------------------------------------------------------------- layout */

export interface LabLayout {
  field: Box;
  /** Room for the graphs, axis numbers included; null when there are none. */
  graph: Box | null;
  /** Pixels in a length unit, and where the middle of the plane is. */
  px: number;
  cx: number;
  cy: number;
  view: View;
}

/** The picture beside its graph on a wide or a low canvas, above it on an upright one. The whole plane is always in view. */
export function labLayout(W: number, H: number, s: number, graph: boolean): LabLayout {
  const beside = (W >= 520 * s || H < 330 * s) && W > H * 1.05;
  const box: Box = !graph ? { x: 0, y: 0, w: W, h: H } : beside ? { x: 0, y: 0, w: W * 0.6, h: H } : { x: 0, y: 0, w: W, h: H * 0.57 };
  const px = Math.min(box.w / (2 * WORLD.x + 1.2), box.h / (2 * WORLD.y + 1.2));
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  return {
    field: box,
    graph: !graph ? null : beside ? { x: box.w, y: 0, w: W - box.w, h: H } : { x: 0, y: box.h, w: W, h: H - box.h },
    px,
    cx,
    cy,
    view: { x0: (box.x - cx) / px, x1: (box.x + box.w - cx) / px, y0: (cy - box.y - box.h) / px, y1: (cy - box.y) / px },
  };
}

export const toPixel = (l: LabLayout, p: Vec2): Vec2 => ({ x: l.cx + p.x * l.px, y: l.cy - p.y * l.px });
export const toWorld = (l: LabLayout, x: number, y: number): Vec2 => ({ x: (x - l.cx) / l.px, y: (l.cy - y) / l.px });

/** Where the two graphs of the cut, or the one of the run, stand inside their room. */
export function graphBoxes(room: Box, s: number, count: 1 | 2): Box[] {
  const u = (n: number) => n * s;
  const foot = u(34);
  const head = u(20);
  const each = (room.h - foot) / count;
  return Array.from({ length: count }, (_, i) => ({
    x: room.x + u(44),
    y: room.y + i * each + head,
    w: Math.max(u(20), room.w - u(56)),
    h: Math.max(u(14), each - head - u(4)),
  }));
}

/** The share along the graphs under a point, or null away from them. */
export function shareAt(boxes: readonly Box[], x: number, y: number, slack = 10): number | null {
  const first = boxes[0];
  const last = boxes[boxes.length - 1];
  if (y < first.y - slack || y > last.y + last.h + 2 * slack) return null;
  if (x < first.x - slack || x > first.x + first.w + slack) return null;
  return Math.min(1, Math.max(0, (x - first.x) / first.w));
}

/* --------------------------------------------------------------- handles */

export type Handle =
  | { kind: "charge"; index: number }
  | { kind: "a" | "b" | "ring" | "radius" | "start" | "heading" };

/** The dot that sets the size of the Gaussian circle, on the circle. */
export function radiusHandle(ring: { x: number; y: number; r: number }): Vec2 {
  return { x: ring.x + ring.r * Math.SQRT1_2, y: ring.y + ring.r * Math.SQRT1_2 };
}

/** Pixels from the start to the dot that turns the start direction. */
const HEADING_ARM = 38;

export function headingHandle(l: LabLayout, state: ElectricFieldLabState, s: number): Vec2 {
  const at = toPixel(l, state.start);
  const angle = (state.heading * Math.PI) / 180;
  return { x: at.x + HEADING_ARM * s * Math.cos(angle), y: at.y - HEADING_ARM * s * Math.sin(angle) };
}

/** What a finger or pointer at (x, y) takes hold of. `reach` is wider for a finger. */
export function handleAt(l: LabLayout, state: ElectricFieldLabState, s: number, x: number, y: number, reach: number): Handle | null {
  let best: Handle | null = null;
  let least = reach;
  const offer = (handle: Handle, distance: number) => {
    if (distance < least) {
      least = distance;
      best = handle;
    }
  };
  const from = (p: Vec2) => Math.hypot(p.x - x, p.y - y);
  state.charges.forEach((c, index) => offer({ kind: "charge", index }, from(toPixel(l, c))));
  if (state.mode === "charges") {
    if (state.probes) {
      offer({ kind: "a" }, from(toPixel(l, state.a)));
      offer({ kind: "b" }, from(toPixel(l, state.b)));
    }
    if (state.loop) {
      offer({ kind: "radius" }, from(toPixel(l, radiusHandle(state.ring))));
      // The circle itself moves the sphere; anything drawn on it comes first.
      offer({ kind: "ring" }, Math.abs(from(toPixel(l, state.ring)) - state.ring.r * l.px) + 0.4 * reach);
    }
  } else {
    offer({ kind: "start" }, from(toPixel(l, state.start)));
    offer({ kind: "heading" }, from(headingHandle(l, state, s)));
  }
  return best;
}

/* --------------------------------------------------------------- picture */

/** Everything worked out from the charges: it changes only when they do. */
export interface FieldPicture {
  scale: Scale;
  sources: Sources;
  lines: FieldLine[];
  /** For the potential map and the equipotentials, on one grid. */
  grid: Grid | null;
  levels: Level[];
  /** Volts between neighbouring equipotentials. */
  step: number;
}

export function sourcesFor(state: ElectricFieldLabState): Sources {
  return sourcesOf(state.charges, state.plane, SCALE[state.scale].ball);
}

export function fieldPicture(state: ElectricFieldLabState, sources: Sources, view: View): FieldPicture {
  const scale = SCALE[state.scale];
  const step = scale.steps[state.step];
  // A whole number of cells below zero keeps the plane on a row of the grid.
  const cell = 0.2;
  const snap = (v: number) => Math.floor(v / cell) * cell;
  const grid =
    state.levels || state.map
      ? potentialGrid(sources, { x0: snap(view.x0), x1: view.x1 + cell, y0: snap(view.y0), y1: view.y1 + cell }, cell)
      : null;
  return {
    scale,
    sources,
    lines: state.lines ? fieldLines(sources, scale) : [],
    grid,
    levels: state.levels && grid ? equipotentials(sources, grid, step / scale.volts) : [],
    step,
  };
}

export type RunTrace = ReturnType<typeof runTrace>;

/** The run of the test particle and what the graph and the trail need of it. */
export interface RunPicture {
  run: Run;
  trace: RunTrace;
  /** The path as drawn, with the time of each point, s. */
  path: { x: number; y: number; time: number }[];
  topSpeed: number;
}

export function runPicture(state: ElectricFieldLabState, sources: Sources): RunPicture {
  const scale = SCALE[state.scale];
  const run = simulate(sources, scale, state);
  const trace = runTrace(run, sources, scale);
  return {
    run,
    trace,
    path: run.nodes.map((n) => ({ x: n.x, y: n.y, time: n.t * run.second })),
    topSpeed: run.nodes.reduce((top, n) => Math.max(top, Math.hypot(n.vx, n.vy)), 0) * run.speed,
  };
}

/* --------------------------------------------------------------- helpers */

function line(ctx: Ctx, x0: number, y0: number, x1: number, y1: number) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function polyline(ctx: Ctx, points: readonly Vec2[]) {
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();
}

function disc(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

const overlap = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

const plate = (tokens: SceneTokens) => hexToRgba(tokens.colors.bg0, 0.78);

/** The longest stretch of a line that lies in the view. */
function inView(points: readonly Vec2[], v: View): Vec2[] {
  let best: Vec2[] = [];
  let now: Vec2[] = [];
  for (const p of points) {
    if (p.x > v.x0 && p.x < v.x1 && p.y > v.y0 && p.y < v.y1) now.push(p);
    else {
      if (now.length > best.length) best = now;
      now = [];
    }
  }
  return now.length > best.length ? now : best;
}

/* ---------------------------------------------------------- still layers */

const CHARGE_LABEL = 13;

/** Radius of a charge on the canvas: that of its ball, but never too small to touch or read. */
export const chargeRadius = (l: LabLayout, scale: Scale, s: number) => Math.max(9 * s, scale.ball * l.px);

/**
 * All that stands still while time runs: map, equipotentials, arrows, field
 * lines, the plane, the charges and the scale. Drawn once and then copied.
 */
export function drawField(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  l: LabLayout,
  picture: FieldPicture,
  state: ElectricFieldLabState,
  labels: CanvasLabels,
  selected: number | null,
  /** A line at the top of the picture: how much the run is slowed. */
  note = "",
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const { field: box, px, view } = l;
  const { scale, sources } = picture;
  const small = { bounds: { width: box.x + box.w, height: box.y + box.h }, font: tokens.fontHudSmall, scale: s } as const;
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.lineJoin = "round";

  if (state.map && picture.grid) drawMap(ctx, tokens, l, picture.grid, picture.step / scale.volts);

  if (state.levels) {
    for (const level of picture.levels) {
      // Zero is drawn whole and heavier; the others are dashed below zero, so the sign shows without colour.
      ctx.strokeStyle = level.n === 0 ? tokens.textLabel : hexToRgba(tokens.amber, 0.7);
      ctx.lineWidth = u(level.n === 0 ? 1.6 : 1.1);
      ctx.setLineDash(level.n < 0 ? [u(4), u(3)] : []);
      ctx.beginPath();
      for (const g of level.curves) {
        ctx.moveTo(l.cx + g[0] * px, l.cy - g[1] * px);
        for (let i = 2; i < g.length; i += 2) ctx.lineTo(l.cx + g[i] * px, l.cy - g[i + 1] * px);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  if (state.arrows) drawArrowGrid(ctx, tokens, l, sources, scale);

  for (const { points } of picture.lines) {
    ctx.strokeStyle = hexToRgba(tokens.cyan, 0.85);
    ctx.lineWidth = u(1.4);
    polyline(ctx, points.map((p) => toPixel(l, p)));
    const mark = alongPolyline(inView(points, view), 0.5);
    if (mark) {
      const at = toPixel(l, mark.at);
      const d = { x: mark.dir.x * u(4), y: -mark.dir.y * u(4) };
      drawArrow(ctx, at.x - d.x, at.y - d.y, at.x + d.x, at.y + d.y, tokens.cyan, u(1.4), u(8));
    }
  }

  const taken: Box[] = [];
  if (sources.plane !== null) {
    const top = l.cy - sources.plane * px;
    ctx.fillStyle = tokens.bg1;
    ctx.fillRect(box.x, top, box.w, box.h);
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = u(1);
    for (let x = box.x - box.h; x < box.x + box.w; x += u(12)) line(ctx, x, top + box.h, x + box.h, top);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(2.2);
    line(ctx, box.x, top, box.x + box.w, top);
    const text = drawLabel(ctx, labels.ground, box.x + box.w - u(8), top + u(13), {
      ...small, color: tokens.textDim, align: "right", plate: tokens.bg1,
    });
    taken.push({ x: text.x, y: text.y, w: text.width, h: text.height });
  }

  // The charges, each with its value under it, or over it, where it covers nothing else.
  const r = chargeRadius(l, scale, s);
  taken.push(...drawScale(ctx, tokens, l, picture, state, labels));
  if (note) {
    const text = drawLabel(ctx, note, box.x + u(6), box.y + u(12), { ...small, color: tokens.textLabel, plate: plate(tokens) });
    taken.push({ x: text.x, y: text.y, w: text.width, h: text.height });
  }
  for (const p of state.mode === "path" ? [state.start] : state.probes ? [state.a, state.b] : []) {
    const at = toPixel(l, p);
    taken.push({ x: at.x - u(10), y: at.y - u(10), w: u(20), h: u(state.mode === "path" ? 34 : 20) });
  }
  for (const c of state.charges) {
    const at = toPixel(l, c);
    taken.push({ x: at.x - r, y: at.y - r, w: 2 * r, h: 2 * r });
  }
  state.charges.forEach((c, i) => {
    const at = toPixel(l, c);
    ctx.fillStyle = tokens.bg;
    disc(ctx, at.x, at.y, r);
    ctx.fill();
    drawChargeGlyph(ctx, tokens, at.x, at.y, r, c.q, u(1.8));
    if (i === selected) {
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.4);
      ctx.setLineDash([u(3), u(3)]);
      disc(ctx, at.x, at.y, r + u(4));
      ctx.stroke();
      ctx.setLineDash([]);
    }
    const value = chargeText(c.q, scale);
    ctx.font = tokens.fontHudSmall;
    const w = ctx.measureText(value).width + u(8);
    const h = u(14);
    for (const y of [at.y + r + u(CHARGE_LABEL), at.y - r - u(CHARGE_LABEL)]) {
      const spot = { x: Math.min(Math.max(at.x - w / 2, box.x + u(4)), box.x + box.w - w - u(4)), y: y - h / 2, w, h };
      if (spot.y < box.y || spot.y + h > box.y + box.h || taken.some((other) => overlap(other, spot))) continue;
      taken.push(spot);
      drawLabel(ctx, value, spot.x, y, { ...small, color: tokens.textBright, plate: plate(tokens) });
      break;
    }
  });
  if (state.levels) nameLevels(ctx, tokens, l, picture, taken);
  ctx.restore();
}

/** The potential as a tint: stronger farther from zero, one tint above it and another below. */
function drawMap(ctx: Ctx, tokens: SceneTokens, l: LabLayout, grid: Grid, step: number) {
  if (typeof document === "undefined") return;
  const small = document.createElement("canvas");
  small.width = grid.nx;
  small.height = grid.ny;
  const own = small.getContext("2d");
  const image = own?.createImageData(grid.nx, grid.ny);
  if (!own || !image?.data) return;
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const above = rgb(tokens.red);
  const below = rgb(tokens.blue);
  for (let j = 0; j < grid.ny; j++) {
    for (let i = 0; i < grid.nx; i++) {
      const v = grid.v[j * grid.nx + i];
      const tint = v > 0 ? above : below;
      const at = ((grid.ny - 1 - j) * grid.nx + i) * 4;
      image.data[at] = tint[0];
      image.data[at + 1] = tint[1];
      image.data[at + 2] = tint[2];
      image.data[at + 3] = 150 * (1 - Math.exp(-Math.abs(v) / (4 * step)));
    }
  }
  own.putImageData(image, 0, 0);
  const cell = grid.cell * l.px;
  ctx.imageSmoothingEnabled = true;
  // The middle of a picture element is its node.
  ctx.drawImage(
    small,
    l.cx + grid.x0 * l.px - cell / 2,
    l.cy - (grid.y0 + (grid.ny - 1) * grid.cell) * l.px - cell / 2,
    grid.nx * cell,
    grid.ny * cell,
  );
}

/** Arrows of one length on a grid: they show direction; a heavier arrow means a stronger field. */
function drawArrowGrid(ctx: Ctx, tokens: SceneTokens, l: LabLayout, sources: Sources, scale: Scale) {
  const s = tokens.scale;
  const every = Math.ceil((26 * s) / l.px);
  const half = Math.min(9 * s, every * l.px * 0.36);
  const color = hexToRgba(tokens.colors.fg1, 0.8);
  if (sources.data.length === 0) return;
  for (let y = Math.ceil(l.view.y0 / every) * every; y < l.view.y1; y += every) {
    for (let x = Math.ceil(l.view.x0 / every) * every; x < l.view.x1; x += every) {
      const e = field(sources, x, y);
      const size = Math.hypot(e.x, e.y);
      if (!(size > 1e-9)) continue;
      if (sources.data.some((_, i) => i % 3 === 0 && Math.hypot(x - sources.data[i], y - sources.data[i + 1]) < 2 * scale.ball)) continue;
      const at = toPixel(l, { x, y });
      const n = { x: (e.x / size) * half, y: (-e.y / size) * half };
      // One unit of charge at one unit of length counts as strong.
      const width = Math.min(2.6, Math.max(0.7, 2 + 0.7 * Math.log10(size)));
      drawArrow(ctx, at.x - n.x, at.y - n.y, at.x + n.x, at.y + n.y, color, width * s, (4 + width) * s);
    }
  }
}

/** The length bar, the axes and the voltage between equipotentials. Returns the room they take. */
function drawScale(ctx: Ctx, tokens: SceneTokens, l: LabLayout, picture: FieldPicture, state: ElectricFieldLabState, labels: CanvasLabels): Box[] {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const { field: box, px } = l;
  const opts = {
    bounds: { width: box.x + box.w, height: box.y + box.h }, font: tokens.fontHudSmall, color: tokens.textLabel, scale: s, plate: plate(tokens),
  };
  const y = box.y + box.h - u(12);
  const x = box.x + u(10);
  const bar = Math.max(1, niceBelow(u(80) / px));
  ctx.strokeStyle = tokens.textLabel;
  ctx.lineWidth = u(1.6);
  line(ctx, x, y, x + bar * px, y);
  line(ctx, x, y - u(3), x, y + u(3));
  line(ctx, x + bar * px, y - u(3), x + bar * px, y + u(3));
  const length = drawLabel(ctx, placeText(bar, picture.scale).replace(".0", ""), x + bar * px + u(4), y, opts);
  const boxes: Box[] = [{ x, y: y - u(10), w: length.x + length.width - x, h: u(20) }];
  if (state.levels) {
    const step = drawLabel(ctx, `${labels.steps} ${levelText(picture.step).slice(1)}`, box.x + box.w - u(6), y, { ...opts, align: "right" });
    boxes.push({ x: step.x, y: step.y, w: step.width, h: step.height });
  }
  return boxes;
}

/** Writes the voltage on the equipotentials where there is room: at the highest free point of each. */
function nameLevels(ctx: Ctx, tokens: SceneTokens, l: LabLayout, picture: FieldPicture, taken: Box[]) {
  const s = tokens.scale;
  const { field: box, px } = l;
  ctx.font = tokens.fontHudSmall;
  const h = 14 * s;
  const near = [...picture.levels].sort((a, b) => Math.abs(a.n) - Math.abs(b.n));
  for (const { n, segments } of near) {
    const text = levelText(n * picture.step);
    const w = ctx.measureText(text).width + 8 * s;
    let spot: Box | null = null;
    for (let i = 0; i < segments.length; i += 4) {
      const candidate = { x: l.cx + segments[i] * px - w / 2, y: l.cy - segments[i + 1] * px - h / 2, w, h };
      if (spot && candidate.y >= spot.y) continue;
      if (candidate.x < box.x + 4 * s || candidate.y < box.y + 4 * s) continue;
      if (candidate.x + w > box.x + box.w - 4 * s || candidate.y + h > box.y + box.h - 4 * s) continue;
      if (taken.some((other) => overlap(other, candidate))) continue;
      spot = candidate;
    }
    if (!spot) continue;
    taken.push(spot);
    drawLabel(ctx, text, spot.x, spot.y + h / 2, {
      bounds: { width: box.x + box.w, height: box.y + box.h }, font: tokens.fontHudSmall, color: tokens.textLabel, plate: plate(tokens), scale: s,
    });
  }
}

/* -------------------------------------------------------- moving overlay */

/** Probes, the cut and the Gaussian circle. */
export function drawInstruments(ctx: Ctx, tokens: SceneTokens, l: LabLayout, sources: Sources, state: ElectricFieldLabState, cutShare: number | null) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const bounds = { width: l.field.x + l.field.w, height: l.field.y + l.field.h };
  if (state.loop) {
    const at = toPixel(l, state.ring);
    ctx.strokeStyle = tokens.mint;
    ctx.lineWidth = u(2);
    ctx.setLineDash([u(7), u(4)]);
    disc(ctx, at.x, at.y, state.ring.r * l.px);
    ctx.stroke();
    ctx.setLineDash([]);
    const knob = toPixel(l, radiusHandle(state.ring));
    ctx.fillStyle = tokens.bg;
    disc(ctx, knob.x, knob.y, u(5));
    ctx.fill();
    ctx.stroke();
  }
  if (!state.probes) return;
  const a = toPixel(l, state.a);
  const b = toPixel(l, state.b);
  if (state.cut) {
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.3);
    ctx.setLineDash([u(2), u(4)]);
    line(ctx, a.x, a.y, b.x, b.y);
    ctx.setLineDash([]);
    if (cutShare !== null) {
      ctx.fillStyle = tokens.textBright;
      disc(ctx, a.x + (b.x - a.x) * cutShare, a.y + (b.y - a.y) * cutShare, u(3.5));
      ctx.fill();
    }
  }
  for (const [name, at, place] of [["A", a, state.a], ["B", b, state.b]] as const) {
    const e = field(sources, place.x, place.y);
    const size = Math.hypot(e.x, e.y);
    if (size > 1e-9) {
      const n = { x: e.x / size, y: -e.y / size };
      drawArrow(ctx, at.x + n.x * u(8), at.y + n.y * u(8), at.x + n.x * u(32), at.y + n.y * u(32), tokens.magenta, u(2.2), u(8));
    }
    ctx.fillStyle = tokens.bg;
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(1.6);
    disc(ctx, at.x, at.y, u(8));
    ctx.fill();
    ctx.stroke();
    drawLabel(ctx, name, at.x, at.y, { bounds, font: tokens.fontHudSmall, color: tokens.textBright, align: "center", margin: 0, scale: s });
  }
}

/** The start, the path, and the particle at `share` of the run with its velocity and the force on it. */
export function drawParticle(
  ctx: Ctx,
  tokens: SceneTokens,
  l: LabLayout,
  picture: RunPicture,
  sources: Sources,
  state: ElectricFieldLabState,
  labels: CanvasLabels,
  share: number,
): RunMoment {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const { field: box } = l;
  const { run, path } = picture;
  const time = share * run.duration;
  const now = runAt(run, sources, SCALE[state.scale], time);
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.lineJoin = "round";

  ctx.strokeStyle = hexToRgba(tokens.colors.fg0, 0.3);
  ctx.lineWidth = u(1.5);
  polyline(ctx, path.map((p) => toPixel(l, p)));
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = u(2.4);
  polyline(ctx, [...path.filter((p) => p.time < time), now].map((p) => toPixel(l, p)));

  const start = toPixel(l, state.start);
  const knob = headingHandle(l, state, s);
  ctx.strokeStyle = tokens.mint;
  ctx.lineWidth = u(1.5);
  // Without a start speed the direction has no meaning, so its arm is only hinted at.
  ctx.setLineDash(state.launch > 0 ? [] : [u(2), u(4)]);
  line(ctx, start.x, start.y, knob.x, knob.y);
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.bg;
  disc(ctx, start.x, start.y, u(6));
  ctx.fill();
  ctx.stroke();
  disc(ctx, knob.x, knob.y, u(5));
  ctx.fill();
  ctx.stroke();
  drawLabel(ctx, labels.start, start.x, start.y + u(16), {
    bounds: { width: box.x + box.w, height: box.y + box.h }, font: tokens.fontHudSmall, color: tokens.textLabel, align: "center", plate: plate(tokens), scale: s,
  });

  const at = toPixel(l, now);
  const force = Math.hypot(now.Fx, now.Fy);
  if (force > 0) {
    // Its length says nothing: near a charge the force is thousands of times larger than far away.
    drawArrow(ctx, at.x, at.y, at.x + (now.Fx / force) * u(34), at.y - (now.Fy / force) * u(34), tokens.magenta, u(2.2), u(8));
  }
  if (picture.topSpeed > 0) {
    const k = u(56) / picture.topSpeed;
    if (now.speed * k > u(3)) {
      drawArrow(ctx, at.x, at.y, at.x + now.vx * k, at.y - now.vy * k, tokens.cyan, u(2.2), Math.min(u(8), now.speed * k * 0.6));
    }
  }
  drawChargeGlyph(ctx, tokens, at.x, at.y, u(7), run.sign, u(1.6));
  ctx.restore();
  return now;
}

/* ---------------------------------------------------------------- graphs */

interface Series {
  values: readonly number[];
  color: string;
  width: number;
  dash?: readonly number[];
}

/** One graph: curves over a common horizontal axis from 0 to `end`. NaN breaks a curve; values out of range leave the box. */
function plot(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  box: Box,
  p: { title: string; series: readonly Series[]; range: readonly [number, number]; end: number; foot: string | null; cursor: number | null },
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const small = { bounds: { width: W, height: H }, font: tokens.fontHudSmall, scale: s, color: tokens.textLabel } as const;
  const lo = Math.min(0, p.range[0]);
  const hi = Math.max(0, p.range[1]);
  const pad = (hi - lo || 1) * 0.08;
  const from = lo < 0 ? lo - pad : 0;
  const to = hi > 0 || lo === 0 ? hi + pad : 0;
  const Y = (v: number) => box.y + box.h - ((v - from) / (to - from)) * box.h;
  ctx.lineWidth = 1;
  const rows = niceTicks(from, to, Math.max(1, Math.min(5, box.h / u(26))));
  for (const v of rows.ticks) {
    ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
    line(ctx, box.x, Y(v), box.x + box.w, Y(v));
    drawLabel(ctx, formatTick(v, rows.step).replace("-", "−"), box.x - u(5), Y(v), { ...small, align: "right" });
  }
  if (p.foot !== null) {
    const cols = niceTicks(0, p.end, Math.max(2, Math.min(5, box.w / u(48))));
    for (const v of cols.ticks) {
      const x = box.x + (v / p.end) * box.w;
      ctx.strokeStyle = tokens.axes;
      line(ctx, x, box.y + box.h, x, box.y + box.h + u(4));
      drawLabel(ctx, formatTick(v, cols.step), x, box.y + box.h + u(12), { ...small, align: "center" });
    }
    drawLabel(ctx, p.foot, box.x + box.w, box.y + box.h + u(25), { ...small, align: "right" });
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.lineJoin = "round";
  for (const curve of p.series) {
    ctx.strokeStyle = curve.color;
    ctx.lineWidth = u(curve.width);
    ctx.setLineDash((curve.dash ?? []).map(u));
    ctx.beginPath();
    let down = false;
    curve.values.forEach((v, i) => {
      if (!Number.isFinite(v)) {
        down = false;
        return;
      }
      const x = box.x + (i / (curve.values.length - 1)) * box.w;
      // Far outside the box a canvas may refuse to draw: a little outside is enough.
      const y = Math.min(box.y + 3 * box.h, Math.max(box.y - 2 * box.h, Y(v)));
      if (down) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
      down = true;
    });
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.restore();
  if (p.cursor !== null) {
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.2);
    const x = box.x + p.cursor * box.w;
    line(ctx, x, box.y, x, box.y + box.h);
  }
  drawLabel(ctx, p.title, box.x, box.y - u(9), small);
}

/** Least and greatest finite value of a curve. */
export function rangeOf(values: readonly number[]): [number, number] {
  let lo = Infinity;
  let hi = -Infinity;
  for (const v of values) {
    if (!Number.isFinite(v)) continue;
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  return lo <= hi ? [lo, hi] : [0, 0];
}

/** Near a charge the curves shoot up; the axis is set by the points at least this far from one, in length units. */
const CALM = 0.6;

/** Potential and field component along the cut, one above the other. */
export function drawCutGraphs(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  room: Box,
  state: ElectricFieldLabState,
  sources: Sources,
  labels: CanvasLabels,
  cursor: number | null,
): CutPoint[] {
  const scale = SCALE[state.scale];
  const points = cutBetween(sources, scale, state.a, state.b);
  const boxes = graphBoxes(room, tokens.scale, 2);
  if (points.length === 0) return points;
  const length = points[points.length - 1].s;
  const calm = points.filter((p) => {
    const x = state.a.x + ((state.b.x - state.a.x) * p.s) / length;
    const y = state.a.y + ((state.b.y - state.a.y) * p.s) / length;
    return state.charges.every((c) => c.q === 0 || Math.hypot(c.x - x, c.y - y) > CALM);
  });
  const judged = calm.length > 1 ? calm : points;
  const graph = (key: "V" | "E", unit: string, name: string, foot: string | null, color: string, box: Box) => {
    // Where the charges cancel exactly, rounding leaves a trace that would fill the graph with noise.
    const one = key === "V" ? scale.volts : scale.volts / scale.length;
    const found = rangeOf(judged.map((p) => p[key]));
    const noise = Math.max(Math.abs(found[0]), Math.abs(found[1])) < 1e-9 * one;
    const raw = noise ? [0, 0] : found;
    const { factor, text } = axisUnit(Math.max(Math.abs(raw[0]), Math.abs(raw[1])) || 1, unit);
    plot(ctx, tokens, W, H, box, {
      title: `${name} (${text})`,
      series: [{ values: points.map((p) => (noise ? p[key] * 0 : p[key] / factor)), color, width: 2 }],
      range: [raw[0] / factor, raw[1] / factor],
      end: state.scale === "bench" ? length : length * 10,
      foot,
      cursor,
    });
  };
  const unit = state.scale === "bench" ? "cm" : "fm";
  graph("V", "V", labels.voltage, null, tokens.amber, boxes[0]);
  graph("E", "V/m", labels.along, `${labels.distance} (${unit})`, tokens.magenta, boxes[1]);
  return points;
}

/** Kinetic, potential and total energy of the particle against time. */
export function drawEnergyGraph(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  room: Box,
  picture: RunPicture,
  state: ElectricFieldLabState,
  labels: CanvasLabels,
  share: number,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const [box] = graphBoxes({ ...room, y: room.y + u(16), h: room.h - u(16) }, s, 1);
  const { unit, joules } = energyUnit(state.particle);
  const { trace, run } = picture;
  const all = trace.flatMap(({ moment: m }) => [m.kinetic, m.potential, m.total]);
  const [lo, hi] = rangeOf(all.map((e) => e / joules));
  const { factor, text } = axisUnit(Math.max(Math.abs(lo), Math.abs(hi)) || 1, unit);
  const scaled = (pick: (m: RunMoment) => number) => trace.map(({ moment }) => pick(moment) / joules / factor);
  const time = axisUnit(run.duration || 1, "s");
  const series: (Series & { name: string; letter: string })[] = [
    { name: labels.total, letter: "K + U", values: scaled((m) => m.total), color: tokens.mint, width: 3 },
    { name: labels.potential, letter: "U", values: scaled((m) => m.potential), color: tokens.amber, width: 2, dash: [6, 4] },
    { name: labels.kinetic, letter: "K", values: scaled((m) => m.kinetic), color: tokens.cyan, width: 2 },
  ];
  // Where the room is narrow the names give way to letters.
  ctx.font = tokens.fontHudSmall;
  const width = (text: string) => ctx.measureText(text).width;
  const wordy = series.reduce((sum, curve) => sum + width(curve.name) + u(30), u(6)) <= room.w;
  plot(ctx, tokens, W, H, box, {
    title: `${labels.energy} (${text})`,
    series,
    range: [lo / factor, hi / factor],
    end: (run.duration || 1) / time.factor,
    foot: `${labels.time} (${time.text})`,
    cursor: share,
  });

  // The key, above the graph: a sample of each line and its name.
  const small = { bounds: { width: W, height: H }, font: tokens.fontHudSmall, scale: s, color: tokens.textLabel } as const;
  let x = room.x + u(6);
  const y = room.y + u(9);
  for (const curve of [...series].reverse()) {
    ctx.strokeStyle = curve.color;
    ctx.lineWidth = u(curve.width);
    ctx.setLineDash((curve.dash ?? []).map(u));
    line(ctx, x, y, x + u(16), y);
    ctx.setLineDash([]);
    const label = drawLabel(ctx, wordy ? curve.name : curve.letter, x + u(20), y, small);
    x = label.x + label.width + u(10);
  }
}
