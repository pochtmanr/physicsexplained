/**
 * Canvas drawing for the two benches. Pure functions of what they are given:
 * no React, no clocks. The picture always runs from the fixed end to the piston
 * in the same direction, on Hebrew pages too.
 */
import {
  drawArrow,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import { axisUnits, temperatureText, type Unit } from "./format";
import {
  BIN,
  BOX,
  DIVIDER,
  KEPT,
  SPECIES,
  TICK,
  speedDensity,
  thermalSpeed,
  type GasBox,
  type Sample,
  type WallId,
} from "./gas-box";
import { alongLeg, cycleAt, type Cycle, type CycleSetup, type GasState, type LegKind } from "./physics";
import type { GraphId } from "./schema";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

type Ctx = CanvasRenderingContext2D;

export interface CanvasLabels {
  /** "20 ps in a second" */
  pace: string;
  speeds: string;
  temperature: string;
  pressure: string;
  share: string;
  argon: string;
  helium: string;
  all: string;
  measured: string;
  ideal: string;
  gasPressure: string;
  volume: string;
  entropy: string;
  legs: Record<LegKind, string>;
  heatIn: string;
  heatOut: string;
  noHeat: string;
  workOut: string;
  workIn: string;
  noWork: string;
}

/* --------------------------------------------------------------- helpers */

function line(ctx: Ctx, x0: number, y0: number, x1: number, y1: number) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function trace(ctx: Ctx, points: readonly { x: number; y: number }[]) {
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
}

function circle(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

interface Pen {
  ctx: Ctx;
  tokens: SceneTokens;
  u: (n: number) => number;
  /** Writes small text and returns the box it fills. */
  text: (text: string, x: number, y: number, options?: { color?: string; align?: "left" | "center" | "right"; plate?: boolean }) => Box;
  width: (text: string) => number;
}

function pen(ctx: Ctx, tokens: SceneTokens, W: number, H: number): Pen {
  const s = tokens.scale;
  return {
    ctx,
    tokens,
    u: (n) => n * s,
    text: (text, x, y, options = {}) => {
      const b = drawLabel(ctx, text, x, y, {
        bounds: { width: W, height: H },
        font: tokens.fontHudSmall,
        scale: s,
        margin: 2,
        color: options.color ?? tokens.textLabel,
        align: options.align ?? "left",
        plate: options.plate ? hexToRgba(tokens.colors.bg0, 0.8) : undefined,
      });
      return { x: b.x, y: b.y, w: b.width, h: b.height };
    },
    width: (text) => {
      ctx.font = tokens.fontHudSmall;
      return ctx.measureText(text).width;
    },
  };
}

interface Axes {
  box: Box;
  X: (v: number) => number;
  Y: (v: number) => number;
}

/** Grid and numbers of a graph. y begins at zero, x at `from`; numbers below zero are left out. The last number of x carries its unit. */
function axes(p: Pen, box: Box, x: { from?: number; to: number; unit?: string }, y: { to: number }): Axes {
  const { ctx, tokens, u } = p;
  const from = x.from ?? 0;
  const X = (v: number) => box.x + ((v - from) / (x.to - from)) * box.w;
  const Y = (v: number) => box.y + box.h - (v / y.to) * box.h;
  ctx.lineWidth = 1;
  const rows = niceTicks(0, y.to, Math.max(1, Math.min(4, box.h / u(26))));
  for (const v of rows.ticks) {
    ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
    line(ctx, box.x, Y(v), box.x + box.w, Y(v));
    p.text(formatTick(v, rows.step), box.x - u(5), Y(v), { align: "right" });
  }
  const columns = niceTicks(Math.max(0, from), x.to, Math.max(1, Math.min(6, box.w / u(48))));
  columns.ticks.forEach((v, i) => {
    ctx.strokeStyle = tokens.grid;
    line(ctx, X(v), box.y, X(v), box.y + box.h);
    const unit = x.unit && i === columns.ticks.length - 1 ? ` ${x.unit}` : "";
    p.text(formatTick(v, columns.step) + unit, X(v), box.y + box.h + u(10), { align: "center" });
  });
  ctx.strokeStyle = tokens.axes;
  line(ctx, box.x, box.y, box.x, box.y + box.h);
  return { box, X, Y };
}

/** Runs `draw` with everything outside `box` cut off. */
function within(ctx: Ctx, box: Box, draw: () => void) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  draw();
  ctx.restore();
}

/* ------------------------------------------------------------- molecules */

export interface MoleculesLayout {
  /** The full box, inside its walls. */
  gas: Box;
  /** Pixels per nanometre. */
  px: number;
  /** Speed histogram and record, each with room for its title above and numbers around it. */
  graphs: [Box, Box];
  /** Middle of the line of names under the box. */
  names: number;
}

export function moleculesLayout(W: number, H: number, s: number): MoleculesLayout {
  const u = (n: number) => n * s;
  const head = u(22);
  const side = u(12);
  const rod = u(18);
  const beside = H < u(330) && W > H * 1.2;
  const room = beside ? { w: W * 0.55, h: H - head - u(26) } : { w: W, h: H * 0.5 - head };
  const px = Math.max(1, Math.min((room.w - side - rod) / BOX.length, room.h / BOX.height));
  const w = px * BOX.length;
  const gas: Box = { x: side + Math.max(0, (room.w - side - rod - w) / 2), y: head, w, h: px * BOX.height };
  const names = gas.y + gas.h + u(15);
  const gutter = u(36);
  const above = u(33);
  const below = u(20);
  const area: Box = beside
    ? { x: W * 0.55 + u(6), y: 0, w: W * 0.45 - u(6), h: H }
    : { x: 0, y: names + u(8), w: W, h: H - names - u(8) };
  const stacked = beside ? H >= u(170) : area.w < u(440) && area.h >= u(300);
  const cell = stacked ? { w: area.w, h: area.h / 2 } : { w: area.w / 2, h: area.h };
  const graph = (i: number): Box => ({
    x: area.x + gutter + (stacked ? 0 : i * cell.w),
    y: area.y + above + (stacked ? i * cell.h : 0),
    w: Math.max(u(30), cell.w - gutter - u(10)),
    h: Math.max(u(16), cell.h - above - below),
  });
  return { gas, px, graphs: [graph(0), graph(1)], names };
}

/** The piston's place, as a share of the full box, for a pointer at `x`. */
export function volumeAt(layout: MoleculesLayout, x: number): number {
  return (x - layout.gas.x) / layout.gas.w;
}

export interface MoleculesFrame {
  box: GasBox;
  walls: WallId;
  graph: GraphId;
  /** Temperature the run started from, K: it sets the speed axis. */
  nominal: number;
  /** Show the names of the parts A and B. */
  parts: boolean;
  labels: CanvasLabels;
}

const DASH: Record<"line" | "dash", readonly number[]> = { line: [], dash: [5, 4] };

export function drawMolecules(ctx: Ctx, tokens: SceneTokens, W: number, H: number, frame: MoleculesFrame): void {
  const { box, labels } = frame;
  const layout = moleculesLayout(W, H, tokens.scale);
  const p = pen(ctx, tokens, W, H);
  const { u } = p;
  const { gas, px } = layout;
  const X = (nm: number) => gas.x + nm * px;
  const Y = (nm: number) => gas.y + gas.h - nm * px;
  const piston = X(box.length);
  const parts = frame.parts || box.partition !== "out";

  // The room the gas has, and the bath around the fixed walls.
  ctx.fillStyle = hexToRgba(tokens.colors.fg3, 0.12);
  ctx.fillRect(gas.x, gas.y, piston - gas.x, gas.h);
  const thick = u(5);
  if (frame.walls === "bath") {
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1);
    const step = u(7);
    for (let x = gas.x; x < gas.x + gas.w; x += step) {
      line(ctx, x, gas.y, x + thick, gas.y - thick);
      line(ctx, x, gas.y + gas.h + thick, x + thick, gas.y + gas.h);
    }
    for (let y = gas.y; y < gas.y + gas.h - step / 2; y += step) line(ctx, gas.x - thick, y + thick, gas.x, y);
  }
  ctx.strokeStyle = tokens.textDim;
  ctx.lineWidth = frame.walls === "bath" ? u(1.5) : u(3);
  const edge = ctx.lineWidth / 2;
  trace(ctx, [
    { x: gas.x + gas.w, y: gas.y - edge },
    { x: gas.x - edge, y: gas.y - edge },
    { x: gas.x - edge, y: gas.y + gas.h + edge },
    { x: gas.x + gas.w, y: gas.y + gas.h + edge },
  ]);
  ctx.stroke();

  // Partition: whole when shut, broken when the demon tends it, faint when it is out.
  if (parts && X(DIVIDER) < piston) {
    const shut = box.partition === "in";
    ctx.strokeStyle = box.partition === "out" ? tokens.textMute : tokens.textBright;
    ctx.lineWidth = box.partition === "out" ? u(1) : u(2.5);
    ctx.setLineDash(box.partition === "out" ? [u(2), u(6)] : shut ? [] : [u(9), u(5)]);
    line(ctx, X(DIVIDER), gas.y, X(DIVIDER), gas.y + gas.h);
    ctx.setLineDash([]);
  }

  // Discs with a short trail, so that a still picture shows the motion too.
  for (let i = 0; i < box.n; i++) {
    const d = box.disc(i);
    const helium = box.kind[i] === 1;
    const color = helium ? tokens.amber : tokens.cyan;
    const r = Math.max(u(1.6), box.radius(i) * px);
    ctx.strokeStyle = hexToRgba(color, 0.4);
    ctx.lineWidth = u(1);
    // The trail ends at the wall it would cross.
    const back = Math.min(TRAIL, reach(d.x, d.vx, box.length), reach(d.y, d.vy, BOX.height));
    line(ctx, X(d.x), Y(d.y), X(d.x - d.vx * back), Y(d.y - d.vy * back));
    circle(ctx, X(d.x), Y(d.y), helium ? Math.max(u(1), r - u(0.7)) : r);
    if (helium) {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.4);
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
  }

  // Piston and its rod.
  ctx.fillStyle = tokens.textDim;
  ctx.fillRect(piston, gas.y, u(5), gas.h);
  ctx.fillRect(piston + u(5), gas.y + gas.h / 2 - u(2), u(11), u(4));
  if (box.pistonSpeed !== 0) {
    const to = Math.sign(box.pistonSpeed) * u(26);
    drawArrow(ctx, piston - to / 2, gas.y + gas.h / 2, piston + to / 2, gas.y + gas.h / 2, tokens.magenta, u(2), u(8));
  }

  p.text(`t = ${Math.round(box.now)} ps`, gas.x, u(9), { color: tokens.textBright });
  p.text(labels.pace, Math.min(W - u(4), gas.x + gas.w + u(16)), u(9), { align: "right" });
  if (parts) {
    const middle = (from: number, to: number) => X((from + to) / 2);
    p.text(partText("A", box.temperature("a")), middle(0, DIVIDER), layout.names, { align: "center", color: tokens.textBright });
    p.text(partText("B", box.temperature("b")), middle(DIVIDER, BOX.length), layout.names, { align: "center", color: tokens.textBright });
  } else {
    p.text(temperatureText(box.temperature()), X(BOX.length / 2), layout.names, { align: "center", color: tokens.textBright });
  }

  drawSpeeds(p, layout.graphs[0], frame);
  drawRecord(p, layout.graphs[1], frame);
}

/** Length of the trail behind a disc, ps. */
const TRAIL = 1.2;

/** How long ago a disc at `x` with speed `v` would have been at a wall, ps. */
function reach(x: number, v: number, size: number): number {
  return v > 0 ? Math.max(0, x / v) : v < 0 ? Math.max(0, (x - size) / v) : Infinity;
}

function partText(name: string, temperature: number): string {
  return `${name}: ${temperatureText(temperature)}`;
}

interface Key {
  name: string;
  color: string;
  mark: "line" | "dash" | "disc" | "ring" | "none";
}

/** A title above a graph with the names of its curves in the line under it. */
function heading(p: Pen, box: Box, title: string, keys: readonly Key[]) {
  const { ctx, u } = p;
  p.text(title, box.x - u(30), box.y - u(26), { color: p.tokens.textDim });
  let x = box.x - u(28);
  const y = box.y - u(12);
  for (const key of keys) {
    const w = u(14) + p.width(key.name) + u(8);
    if (x + w > box.x + box.w + u(10)) break;
    ctx.strokeStyle = ctx.fillStyle = key.color;
    ctx.lineWidth = u(1.8);
    if (key.mark === "line" || key.mark === "dash") {
      ctx.setLineDash(DASH[key.mark].map((d) => d * p.tokens.scale * 0.8));
      line(ctx, x, y, x + u(12), y);
      ctx.setLineDash([]);
    } else {
      circle(ctx, x + u(6), y, u(3));
      if (key.mark === "disc") ctx.fill();
      else ctx.stroke();
    }
    p.text(key.name, x + u(15), y);
    x += w;
  }
}

/** How often each speed occurs, averaged over the last moments, against the law for discs. */
function drawSpeeds(p: Pen, box: Box, { box: gas, nominal, labels }: MoleculesFrame) {
  const { ctx, tokens, u } = p;
  const now = gas.temperature();
  const kinds = ([0, 1] as const).filter((k) => gas.counts[k] > 0);
  const light = kinds[kinds.length - 1];
  // The axis grows in steps when the gas gets hotter, instead of trembling with it.
  const stretch = Math.max(1, Math.ceil(Math.sqrt(now / nominal) * 4 - 0.2) / 4);
  const fastest = 4 * thermalSpeed(nominal, SPECIES[light].mass) * stretch;
  const top = 1.45 * Math.max(...kinds.map((k) => {
    const m = SPECIES[k].mass;
    return speedDensity(thermalSpeed(now, m), now, m);
  }));
  const color = (k: 0 | 1) => (k === 0 ? tokens.cyan : tokens.amber);
  heading(p, box, `${labels.speeds}, m/s`, kinds.map((k) => ({ name: labels[SPECIES[k].id], color: color(k), mark: k === 0 ? "disc" : "ring" })));

  ctx.lineWidth = 1;
  ctx.strokeStyle = tokens.axes;
  line(ctx, box.x - u(28), box.y + box.h, box.x + box.w, box.y + box.h);
  // Relative numbers only, so the vertical axis carries none and the bars use its margin.
  const from = box.x - u(28);
  const X = (v: number) => from + (v / fastest) * (box.x + box.w - from);
  const Y = (f: number) => box.y + box.h - Math.min(1, f / top) * box.h;
  const ticks = niceTicks(0, fastest * 1000, Math.max(1, Math.min(6, box.w / u(52))));
  for (const v of ticks.ticks) {
    line(ctx, X(v / 1000), box.y + box.h, X(v / 1000), box.y + box.h + u(3));
    p.text(String(Math.round(v)), X(v / 1000), box.y + box.h + u(11), { align: "center" });
  }
  within(ctx, { x: from, y: box.y - 1, w: box.x + box.w - from, h: box.h + 1 }, () => {
    for (const k of kinds) {
      const m = SPECIES[k].mass;
      const width = gas.binWidth[k];
      const scale = 1 / (gas.weight * gas.counts[k] * width);
      const outline = [{ x: X(0), y: Y(0) }];
      for (let b = 0; b < BIN.count && b * width < fastest; b++) {
        const y = Y(gas.bins[k][b] * scale);
        outline.push({ x: X(b * width), y }, { x: X((b + 1) * width), y });
      }
      outline.push({ x: outline[outline.length - 1].x, y: Y(0) });
      trace(ctx, outline);
      ctx.fillStyle = hexToRgba(color(k), 0.22);
      ctx.fill();
      ctx.strokeStyle = hexToRgba(color(k), 0.7);
      ctx.lineWidth = u(1);
      ctx.stroke();
      trace(ctx, Array.from({ length: 81 }, (_, i) => {
        const v = (fastest * i) / 80;
        return { x: X(v), y: Y(speedDensity(v, now, m)) };
      }));
      ctx.strokeStyle = tokens.textBright;
      ctx.lineWidth = u(1.6);
      ctx.setLineDash(k === 1 ? [u(5), u(3)] : []);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  });
}

/** The chosen quantity over the last moments. */
function drawRecord(p: Pen, box: Box, { box: gas, graph, parts, labels }: MoleculesFrame) {
  const { ctx, tokens, u } = p;
  const { record } = gas;
  const span = KEPT * TICK;
  const from = Math.max(0, record[record.length - 1].time - span);
  let title: string;
  let curves: { key: Key; of: (s: Sample) => number }[];
  if (graph === "share") {
    title = `${labels.share}, %`;
    curves = ([0, 1] as const)
      .filter((k) => gas.counts[k] > 0)
      .map((k) => ({
        key: { name: labels[SPECIES[k].id], color: k === 0 ? tokens.cyan : tokens.amber, mark: k === 0 ? "line" : "dash" },
        of: (s) => s.share[k] * 100,
      }));
  } else if (graph === "pressure") {
    title = `${labels.pressure}, mN/m`;
    curves = [
      { key: { name: labels.measured, color: tokens.cyan, mark: "line" }, of: (s) => s.pressure },
      { key: { name: labels.ideal, color: tokens.textBright, mark: "dash" }, of: (s) => s.ideal },
    ];
  } else {
    title = `${labels.temperature}, K`;
    curves = parts
      ? [
          { key: { name: "A", color: tokens.cyan, mark: "line" }, of: (s) => s.a },
          { key: { name: "B", color: tokens.magenta, mark: "dash" }, of: (s) => s.b },
        ]
      : gas.counts[0] > 0 && gas.counts[1] > 0
        ? [
            { key: { name: labels.argon, color: tokens.cyan, mark: "line" }, of: (s) => s.each[0] },
            { key: { name: labels.helium, color: tokens.amber, mark: "dash" }, of: (s) => s.each[1] },
          ]
        : [{ key: { name: labels.all, color: tokens.cyan, mark: "line" }, of: (s) => s.all }];
  }
  heading(p, box, title, curves.map((c) => c.key));
  let top = graph === "share" ? 100 : 0;
  if (graph !== "share") for (const s of record) for (const c of curves) if (c.of(s) > top) top = c.of(s);
  // Steps, so the axis stays put while the curve wavers.
  const { step } = niceTicks(0, Math.max(top, 1e-6), 3);
  const to = graph === "share" ? 100 : Math.ceil((top * 1.05) / step) * step;
  const { X, Y } = axes(p, box, { from, to: from + span, unit: "ps" }, { to });
  within(ctx, { x: box.x, y: box.y - u(2), w: box.w, h: box.h + u(4) }, () => {
    for (const { key, of } of curves) {
      ctx.strokeStyle = key.color;
      ctx.lineWidth = u(1.8);
      ctx.setLineDash(DASH[key.mark === "dash" ? "dash" : "line"].map((d) => u(d)));
      ctx.beginPath();
      let down = false;
      for (const s of record) {
        const v = of(s);
        if (!Number.isFinite(v)) {
          down = false;
          continue;
        }
        if (down) ctx.lineTo(X(s.time), Y(v));
        else ctx.moveTo(X(s.time), Y(v));
        down = true;
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
  });
}

/* ----------------------------------------------------------------- cycle */

export interface CycleLayout {
  /** The cylinder with its piston; null where the canvas is too low for it. */
  cylinder: Box | null;
  pv: Box;
  ts: Box;
}

export function cycleLayout(W: number, H: number, s: number): CycleLayout {
  const u = (n: number) => n * s;
  const strip = H >= u(300) ? u(92) : 0;
  const cylinder: Box | null = strip > 0 ? { x: u(10), y: u(26), w: Math.min(u(380), W * 0.5 - u(24)), h: u(38) } : null;
  const stacked = W < u(500) && H - strip > W * 1.25;
  const cell = stacked ? { w: W, h: (H - strip) / 2 } : { w: W / 2, h: H - strip };
  const plot = (i: number): Box => ({
    x: (stacked ? 0 : i * cell.w) + u(42),
    y: strip + (stacked ? i * cell.h : 0) + u(22),
    w: Math.max(u(40), cell.w - u(42) - u(14)),
    h: Math.max(u(40), cell.h - u(22) - u(36)),
  });
  return { cylinder, pv: plot(0), ts: plot(1) };
}

export interface CyclePicture {
  setup: CycleSetup;
  cycle: Cycle;
  /** Points of the four legs, in the order they are run. */
  legs: GasState[][];
}

/** Points on each leg. */
const POINTS = 40;

export function cyclePicture(setup: CycleSetup, cycle: Cycle): CyclePicture {
  return {
    setup,
    cycle,
    legs: cycle.legs.map((leg) => Array.from({ length: POINTS + 1 }, (_, i) => alongLeg(leg, i / POINTS, cycle.amount))),
  };
}

/** Room before zero on the horizontal axes, as a share of their length: a corner at zero keeps clear of the numbers. */
const MARGIN = 0.1;

/** The view of the two plots: what a state's place on each is. */
export function cycleScales(layout: CycleLayout, picture: CyclePicture) {
  const all = picture.legs.flat();
  const top = (key: keyof GasState) => Math.max(...all.map((s) => s[key]));
  const max = { P: top("P") * 1.12, V: top("V") * 1.08, T: picture.setup.tHot * 1.15, S: top("S") * 1.12 };
  const { pv, ts } = layout;
  return {
    max,
    pv: (s: GasState) => ({ x: pv.x + ((s.V / max.V + MARGIN) / (1 + MARGIN)) * pv.w, y: pv.y + pv.h - (s.P / max.P) * pv.h }),
    ts: (s: GasState) => ({ x: ts.x + ((s.S / max.S + MARGIN) / (1 + MARGIN)) * ts.w, y: ts.y + ts.h - (s.T / max.T) * ts.h }),
  };
}

/** Share of the round nearest to a point of either plot, or null when it is not near a plot. */
export function shareNear(layout: CycleLayout, picture: CyclePicture, x: number, y: number, slack: number): number | null {
  const scales = cycleScales(layout, picture);
  for (const [box, at] of [[layout.pv, scales.pv], [layout.ts, scales.ts]] as const) {
    if (x < box.x - slack || x > box.x + box.w + slack || y < box.y - slack || y > box.y + box.h + slack) continue;
    let best = { share: 0, away: Infinity };
    picture.legs.forEach((leg, i) =>
      leg.forEach((s, k) => {
        const q = at(s);
        const away = Math.hypot(q.x - x, q.y - y);
        if (away < best.away) best = { share: (i + k / POINTS) / 4, away };
      }),
    );
    return best.share;
  }
  return null;
}

export function drawCycle(ctx: Ctx, tokens: SceneTokens, W: number, H: number, { picture, share, labels }: { picture: CyclePicture; share: number; labels: CanvasLabels }): void {
  const layout = cycleLayout(W, H, tokens.scale);
  const p = pen(ctx, tokens, W, H);
  const { u } = p;
  const { cycle, setup } = picture;
  const moment = cycleAt(cycle, share);
  const scales = cycleScales(layout, picture);
  const units = axisUnits(picture.legs.flat());
  const engine = setup.direction === "engine";
  const tint = engine ? tokens.mint : tokens.magenta;

  const plot = (box: Box, at: (s: GasState) => { x: number; y: number }, x: { to: number; unit: Unit; name: string }, y: { to: number; unit: Unit; name: string }, extra?: () => void) => {
    axes(p, box, { from: -MARGIN * x.to * x.unit.per, to: x.to * x.unit.per }, { to: y.to * y.unit.per });
    p.text(`${y.name}, ${y.unit.name}`, box.x - u(36), box.y - u(12), { color: tokens.textDim });
    p.text(`${x.name}, ${x.unit.name}`, box.x + box.w, box.y + box.h + u(25), { align: "right", color: tokens.textDim });
    extra?.();
    trace(ctx, picture.legs.flat().map(at));
    ctx.fillStyle = hexToRgba(tint, 0.14);
    ctx.fill();
    picture.legs.forEach((leg, i) => {
      const points = leg.map(at);
      const current = i === moment.index;
      ctx.strokeStyle = current ? tokens.textBright : hexToRgba(tokens.colors.fg0, 0.55);
      ctx.lineWidth = u(current ? 2.8 : 1.6);
      trace(ctx, points);
      ctx.stroke();
      // Which way round.
      const a = points[POINTS / 2 - 1];
      const b = points[POINTS / 2 + 1];
      const long = Math.hypot(b.x - a.x, b.y - a.y);
      const whole = Math.hypot(points[POINTS].x - points[0].x, points[POINTS].y - points[0].y);
      if (whole > u(26) && long > 0) {
        const k = u(5) / long;
        const mid = points[POINTS / 2];
        drawArrow(ctx, mid.x - (b.x - a.x) * k, mid.y - (b.y - a.y) * k, mid.x + (b.x - a.x) * k, mid.y + (b.y - a.y) * k, ctx.strokeStyle as string, u(1.6), u(8));
      }
    });
    // Corner numbers, left out where two corners fall together.
    const taken: { x: number; y: number }[] = [];
    cycle.legs.forEach((leg, i) => {
      const q = at(leg.from);
      if (taken.some((t) => Math.hypot(t.x - q.x, t.y - q.y) < u(17))) return;
      taken.push(q);
      ctx.fillStyle = tokens.bg1;
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(1);
      circle(ctx, q.x, q.y, u(7.5));
      ctx.fill();
      ctx.stroke();
      p.text(String(i + 1), q.x, q.y, { align: "center", color: tokens.textBright });
    });
    const now = at(moment.state);
    ctx.fillStyle = tokens.amber;
    ctx.strokeStyle = tokens.bg;
    ctx.lineWidth = u(1.5);
    circle(ctx, now.x, now.y, u(5));
    ctx.fill();
    ctx.stroke();
  };

  plot(layout.pv, scales.pv, { to: scales.max.V, unit: units.V, name: labels.volume }, { to: scales.max.P, unit: units.P, name: labels.gasPressure });
  plot(layout.ts, scales.ts, { to: scales.max.S, unit: units.S, name: labels.entropy }, { to: scales.max.T, unit: { name: "K", per: 1 }, name: labels.temperature }, () => {
    // The Carnot loop between the same temperatures and the same entropies: no loop can fill more.
    const floor = scales.ts({ P: 0, V: 0, T: setup.tCold, S: 0 });
    const peak = scales.ts({ P: 0, V: 0, T: setup.tHot, S: scales.max.S / 1.12 });
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(3), u(4)]);
    ctx.strokeRect(floor.x, peak.y, peak.x - floor.x, floor.y - peak.y);
    ctx.setLineDash([]);
  });

  if (layout.cylinder) drawCylinder(p, W, layout.cylinder, picture, share, labels);
}

function drawCylinder(p: Pen, W: number, box: Box, { cycle, setup }: CyclePicture, share: number, labels: CanvasLabels) {
  const { ctx, tokens, u } = p;
  const { index, state } = cycleAt(cycle, share);
  const leg = cycle.legs[index];
  const largest = Math.max(...cycle.legs.map((l) => l.from.V));
  const room = box.w - u(40);
  const piston = box.x + (state.V / largest) * room;
  const warmth = (state.T - setup.tCold) / (setup.tHot - setup.tCold);
  ctx.fillStyle = hexToRgba(tokens.amber, 0.1 + 0.5 * Math.min(1, Math.max(0, warmth)));
  ctx.fillRect(box.x, box.y, piston - box.x, box.h);
  ctx.strokeStyle = tokens.textDim;
  ctx.lineWidth = u(2.5);
  trace(ctx, [
    { x: box.x + room + u(8), y: box.y },
    { x: box.x, y: box.y },
    { x: box.x, y: box.y + box.h },
    { x: box.x + room + u(8), y: box.y + box.h },
  ]);
  ctx.stroke();
  ctx.fillStyle = tokens.textDim;
  ctx.fillRect(piston, box.y + u(1), u(5), box.h - u(2));
  ctx.fillRect(piston + u(5), box.y + box.h / 2 - u(1.5), u(12), u(3));

  const still = Math.abs(leg.Q) < 1e-9 * cycle.heatIn;
  const inwards = leg.Q > 0;
  if (!still) {
    const x = box.x + u(12);
    const [a, b] = [box.y + box.h + u(20), box.y + box.h + u(2)];
    drawArrow(ctx, x, inwards ? a : b, x, inwards ? b : a, tokens.amber, u(2.5), u(8));
    p.text("Q", x + u(9), box.y + box.h + u(12), { color: tokens.textBright });
  }
  if (leg.W !== 0) {
    const [a, b] = [piston + u(7), piston + u(27)];
    const y = box.y + box.h / 2;
    drawArrow(ctx, leg.W > 0 ? a : b, y, leg.W > 0 ? b : a, y, tokens.cyan, u(2.5), u(8));
  }

  p.text(temperatureText(state.T), box.x, u(12), { color: tokens.textBright });
  const x = box.x + box.w + u(6);
  const rows = [
    `${index + 1}. ${labels.legs[leg.kind]}`,
    still ? labels.noHeat : inwards ? labels.heatIn : labels.heatOut,
    leg.W === 0 ? labels.noWork : leg.W > 0 ? labels.workOut : labels.workIn,
  ];
  rows.forEach((row, i) => p.text(row, Math.min(x, W - u(4)), box.y + u(4) + i * u(17), { color: i === 0 ? tokens.textBright : tokens.textLabel }));
}
