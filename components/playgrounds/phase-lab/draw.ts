/**
 * Canvas drawing for the two benches. Pure functions of what they are given:
 * no React, no clocks. Axes always run in the same direction, on Hebrew pages
 * too.
 */
import {
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import { meltingTemperature, sublimationPressure, vapourPressure } from "@/lib/physics/thermodynamics/phase-diagram";
import { ZERO_C, celsiusText, shareText } from "./format";
import { LINES, P_ATM, RANGE, heatKnown, momentAt, type Heating, type LegKind, type Moment, type Substance } from "./heating";
import { CRITICAL, KEPT, exactMagnetisation, type Magnet } from "./physics";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

type Ctx = CanvasRenderingContext2D;
interface Point {
  x: number;
  y: number;
}

export interface CanvasLabels {
  solid: string;
  liquid: string;
  gas: string;
  fluid: string;
  triple: string;
  critical: string;
  atmosphere: string;
  temperature: string;
  pressure: string;
  heat: string;
  legs: Record<LegKind, string>;
  magnetisation: string;
  energy: string;
  exact: string;
  now: string;
  mean: string;
  sweeps: string;
  up: string;
  down: string;
}

/* --------------------------------------------------------------- helpers */

function line(ctx: Ctx, x0: number, y0: number, x1: number, y1: number) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function trace(ctx: Ctx, points: readonly Point[]) {
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
}

function circle(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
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

interface TextOptions {
  color?: string;
  align?: "left" | "center" | "right";
  plate?: boolean;
}

interface Pen {
  ctx: Ctx;
  tokens: SceneTokens;
  u: (n: number) => number;
  /** Writes small text. */
  text: (text: string, x: number, y: number, options?: TextOptions) => void;
  /** Writes it only where it touches no text written before; says whether it did. */
  fit: (text: string, x: number, y: number, options?: TextOptions) => boolean;
  width: (text: string) => number;
}

function pen(ctx: Ctx, tokens: SceneTokens, W: number, H: number): Pen {
  const s = tokens.scale;
  const taken: Box[] = [];
  const width = (text: string) => {
    ctx.font = tokens.fontHudSmall;
    return ctx.measureText(text).width;
  };
  const text: Pen["text"] = (value, x, y, options = {}) => {
    const b = drawLabel(ctx, value, x, y, {
      bounds: { width: W, height: H },
      font: tokens.fontHudSmall,
      scale: s,
      margin: 2,
      color: options.color ?? tokens.textLabel,
      align: options.align ?? "left",
      plate: options.plate ? hexToRgba(tokens.colors.bg0, 0.8) : undefined,
    });
    taken.push({ x: b.x, y: b.y, w: b.width, h: b.height });
  };
  return {
    ctx,
    tokens,
    u: (n) => n * s,
    text,
    fit: (value, x, y, options = {}) => {
      const w = width(value) + (options.plate ? 8 * s : 0);
      const h = (options.plate ? 17 : 13) * s;
      const align = options.align ?? "left";
      const free = x - (align === "left" ? 0 : align === "center" ? w / 2 : w);
      const left = Math.min(Math.max(free, 2 * s), W - 2 * s - w);
      const top = y - h / 2;
      const gap = 2 * s;
      if (left < 0 || top < 0 || top + h > H) return false;
      if (taken.some((b) => left < b.x + b.w + gap && b.x < left + w + gap && top < b.y + b.h && b.y < top + h)) return false;
      text(value, x, y, options);
      return true;
    },
    width,
  };
}

interface Axis {
  range: readonly [number, number];
  /** Values with a number beside them. */
  ticks: readonly { at: number; name: string }[];
}

/** Evenly spaced round numbers for a stretch of the screen `room` long, one every `apart`. */
function steps(from: number, to: number, room: number, apart: number, unit = ""): Axis["ticks"] {
  const { ticks, step } = niceTicks(from, to, Math.max(1, Math.min(6, room / apart)));
  return ticks.map((at, i) => ({ at, name: formatTick(at, step).replace("-", "−") + (unit && i === ticks.length - 1 ? ` ${unit}` : "") }));
}

/** Grid and numbers of a graph; the maps from values to places. */
function axes(p: Pen, box: Box, x: Axis, y: Axis): { X: (v: number) => number; Y: (v: number) => number } {
  const { ctx, tokens, u } = p;
  const X = (v: number) => box.x + ((v - x.range[0]) / (x.range[1] - x.range[0])) * box.w;
  const Y = (v: number) => box.y + box.h - ((v - y.range[0]) / (y.range[1] - y.range[0])) * box.h;
  ctx.lineWidth = 1;
  ctx.strokeStyle = tokens.grid;
  for (const { at, name } of y.ticks) {
    line(ctx, box.x, Y(at), box.x + box.w, Y(at));
    p.fit(name, box.x - u(5), Y(at), { align: "right" });
  }
  for (const { at, name } of x.ticks) {
    line(ctx, X(at), box.y, X(at), box.y + box.h);
    p.fit(name, X(at), box.y + box.h + u(11), { align: "center" });
  }
  ctx.strokeStyle = tokens.axes;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  return { X, Y };
}

/* ----------------------------------------------------------------- water */

export interface WaterLayout {
  /** The sample as a bar; null where the canvas is too low for it. */
  strip: Box | null;
  map: Box;
  /** Temperature against heat; null on a phone on its side, where the map needs the width. */
  curve: Box | null;
}

export function waterLayout(W: number, H: number, s: number): WaterLayout {
  const u = (n: number) => n * s;
  const top = H >= u(330) ? u(50) : 0;
  const strip = top > 0 ? { x: u(8), y: u(24), w: W - u(16), h: u(18) } : null;
  const stacked = W < u(520) && H - top > W * 0.9;
  const room = H - top;
  const mapShare = stacked ? 0.6 : 0.58;
  const plot = (x: number, y: number, w: number, h: number): Box => ({
    x: x + u(58),
    y: y + u(22),
    w: Math.max(u(40), w - u(58) - u(10)),
    h: Math.max(u(30), h - u(22) - u(20)),
  });
  if (!stacked && W < u(520) && H < u(330)) return { strip, map: plot(0, top, W, room), curve: null };
  return stacked
    ? { strip, map: plot(0, top, W, room * mapShare), curve: plot(0, top + room * mapShare, W, room * (1 - mapShare)) }
    : { strip, map: plot(0, top, W * mapShare, room), curve: plot(W * mapShare, top, W * (1 - mapShare), room) };
}

/** Where a temperature (K) and a pressure (Pa) are on the map, and back. */
export function mapScales({ map }: WaterLayout, substance: Substance) {
  const { T, P } = RANGE[substance].map;
  const [lo, hi] = P.map(Math.log10);
  return {
    X: (kelvin: number) => map.x + ((kelvin - T[0]) / (T[1] - T[0])) * map.w,
    Y: (pascal: number) => map.y + map.h - ((Math.log10(pascal) - lo) / (hi - lo)) * map.h,
    T: (x: number) => T[0] + ((x - map.x) / map.w) * (T[1] - T[0]),
    P: (y: number) => 10 ** (lo + ((map.y + map.h - y) / map.h) * (hi - lo)),
  };
}

export interface MapLines {
  sublimation: { T: number; P: number }[];
  melting: { T: number; P: number }[];
  boiling: { T: number; P: number }[];
}

const POINTS = 60;
const between = (a: number, b: number, f: (v: number) => { T: number; P: number }) =>
  Array.from({ length: POINTS + 1 }, (_, i) => f(a + ((b - a) * i) / POINTS));

/** The three coexistence lines, from the triple point outwards. */
export function mapLines(substance: Substance): MapLines {
  const { tripleK, triplePa, criticalK } = LINES[substance];
  const { T, P } = RANGE[substance].map;
  return {
    sublimation: between(tripleK, T[0], (t) => ({ T: t, P: Math.max(sublimationPressure(substance, t), P[0] / 10) })),
    melting: between(Math.log10(triplePa), Math.log10(P[1]), (lg) => {
      const at = Math.max(triplePa, 10 ** lg);
      return { T: meltingTemperature(substance, at) ?? tripleK, P: at };
    }),
    boiling: between(tripleK, criticalK, (t) => ({ T: t, P: vapourPressure(substance, t) })),
  };
}

/** Places for the names of the phases, first choice first. */
const NAMES: Readonly<Record<Substance, Record<"solid" | "liquid" | "gas" | "fluid", readonly [number, number][]>>> = {
  water: {
    solid: [[213, 1e6], [213, 1e4]],
    liquid: [[400, 1.2e7], [360, 3e6], [400, 4e7]],
    gas: [[560, 2e3], [600, 3e4], [560, 300]],
    fluid: [[722, 4.7e7]],
  },
  co2: {
    solid: [[180, 4e6], [180, 2e7]],
    liquid: [[262, 2e7], [262, 6e7], [262, 9e6]],
    gas: [[290, 3e4], [290, 5e3], [300, 3e5]],
    fluid: [[331, 3.5e7]],
  },
};

export interface WaterFrame {
  heating: Heating;
  lines: MapLines;
  /** Share of all the heat, 0 to 1. */
  share: number;
  labels: CanvasLabels;
}

export function drawWater(ctx: Ctx, tokens: SceneTokens, W: number, H: number, { heating, lines, share, labels }: WaterFrame): void {
  const layout = waterLayout(W, H, tokens.scale);
  const p = pen(ctx, tokens, W, H);
  const moment = momentAt(heating, share);
  if (layout.strip) drawSample(p, layout.strip, moment, labels);
  drawMap(p, layout, heating, lines, moment, labels);
  if (layout.curve) drawHeatingCurve(p, layout.curve, heating, moment, labels);
}

/** The sample as a bar: hatched solid, plain liquid, dotted gas, both marks for the fluid. */
function drawSample(p: Pen, box: Box, { kind, shares }: Moment, labels: CanvasLabels) {
  const { ctx, tokens, u } = p;
  p.text(labels.legs[kind], box.x, u(11), { color: tokens.textBright });
  const parts = (["solid", "liquid", "gas", "fluid"] as const).filter((k) => shares[k] > 0);
  p.fit(parts.map((k) => `${labels[k]} ${shareText(shares[k])}`).join("  "), box.x + box.w, u(11), { align: "right" });
  let x = box.x;
  for (const k of parts) {
    const w = shares[k] * box.w;
    const cell = { x, y: box.y, w, h: box.h };
    within(ctx, cell, () => {
      if (k === "liquid" || k === "fluid") {
        ctx.fillStyle = hexToRgba(tokens.cyan, k === "liquid" ? 0.55 : 0.25);
        ctx.fillRect(x, box.y, w, box.h);
      }
      if (k === "solid") {
        ctx.fillStyle = hexToRgba(tokens.colors.fg0, 0.12);
        ctx.fillRect(x, box.y, w, box.h);
        ctx.strokeStyle = tokens.textBright;
        ctx.lineWidth = u(1);
        for (let at = box.x - box.h; at < box.x + box.w; at += u(7)) line(ctx, at, box.y + box.h, at + box.h, box.y);
      }
      if (k === "gas" || k === "fluid") {
        ctx.fillStyle = tokens.amber;
        for (let i = 0, at = box.x + u(4); at < box.x + box.w; at += u(9), i++) {
          circle(ctx, at, box.y + box.h * (0.5 + 0.28 * Math.sin(i * 2.4)), u(1.6));
          ctx.fill();
        }
      }
    });
    x += w;
  }
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
}

function drawMap(p: Pen, layout: WaterLayout, heating: Heating, lines: MapLines, moment: Moment, labels: CanvasLabels) {
  const { ctx, tokens, u } = p;
  const { substance, pressure } = heating;
  const { map } = layout;
  const { X, Y } = mapScales(layout, substance);
  const { T, P } = RANGE[substance].map;
  const s = LINES[substance];
  const at = ({ T: t, P: q }: { T: number; P: number }): Point => ({ x: X(t), y: Y(q) });

  p.text(`${labels.pressure} / ${labels.temperature}, °C`, u(4), map.y - u(11), { color: tokens.textDim });

  // Areas first: solid and liquid lightly filled, gas left empty.
  within(ctx, map, () => {
    const corner = { x: map.x, y: map.y };
    trace(ctx, [...[...lines.sublimation].reverse(), ...lines.melting].map(at).concat(corner, { x: map.x, y: map.y + map.h }));
    ctx.fillStyle = hexToRgba(tokens.colors.fg0, 0.1);
    ctx.fill();
    trace(ctx, [...[...lines.melting].reverse(), ...lines.boiling].map(at).concat({ x: X(s.criticalK), y: map.y }));
    ctx.fillStyle = hexToRgba(tokens.cyan, 0.16);
    ctx.fill();
  });

  const lo = Math.log10(P[0]);
  const hi = Math.log10(P[1]);
  const every = map.h / (hi - lo) >= u(17) ? 1 : 2;
  const decades = Array.from({ length: Math.floor((hi - lo) / every) + 1 }, (_, i) => lo + i * every);
  axes(
    p,
    map,
    { range: [T[0] - ZERO_C, T[1] - ZERO_C], ticks: steps(T[0] - ZERO_C, T[1] - ZERO_C, map.w, u(46)) },
    { range: [lo, hi], ticks: decades.map((lg) => ({ at: lg, name: decadeText(lg) })) },
  );

  within(ctx, map, () => {
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    ctx.setLineDash([u(1), u(4)]);
    line(ctx, map.x, Y(P_ATM), map.x + map.w, Y(P_ATM));
    ctx.setLineDash([]);
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(2);
    for (const curve of [lines.sublimation, lines.melting, lines.boiling]) {
      trace(ctx, curve.map(at));
      ctx.stroke();
    }
    // The pressure line of the run.
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.4);
    ctx.setLineDash([u(6), u(4)]);
    line(ctx, map.x, Y(pressure), map.x + map.w, Y(pressure));
    ctx.setLineDash([]);
  });

  // Triple point: a triangle. Critical point: a ring.
  const triple = at({ T: s.tripleK, P: s.triplePa });
  const critical = at({ T: s.criticalK, P: s.criticalPa });
  ctx.fillStyle = tokens.magenta;
  trace(ctx, [
    { x: triple.x, y: triple.y - u(6) },
    { x: triple.x + u(5.5), y: triple.y + u(4) },
    { x: triple.x - u(5.5), y: triple.y + u(4) },
  ]);
  ctx.fill();
  ctx.fillStyle = tokens.bg;
  ctx.strokeStyle = tokens.magenta;
  ctx.lineWidth = u(2);
  circle(ctx, critical.x, critical.y, u(4.5));
  ctx.fill();
  ctx.stroke();

  // Where the run meets the lines.
  const y = Y(pressure);
  const up = y - map.y > u(26) ? -1 : 1;
  for (const crossing of [heating.sublimates, heating.melts, heating.boils]) {
    if (crossing === null) continue;
    ctx.strokeStyle = tokens.amber;
    ctx.lineWidth = u(1.6);
    circle(ctx, X(crossing), y, u(4));
    ctx.stroke();
  }
  const now = { x: X(moment.T), y };
  ctx.fillStyle = tokens.amber;
  ctx.strokeStyle = tokens.bg;
  ctx.lineWidth = u(1.5);
  circle(ctx, now.x, now.y, u(6));
  ctx.fill();
  ctx.stroke();

  for (const crossing of [heating.boils, heating.sublimates, heating.melts]) {
    if (crossing === null) continue;
    const name = celsiusText(crossing);
    const x = X(crossing) + u(8);
    if (!p.fit(name, x, y + up * u(14), { color: tokens.textBright, plate: true })) p.fit(name, x, y - up * u(14), { color: tokens.textBright, plate: true });
  }
  const inside = (name: string, x: number, h: number, align: "left" | "right" | "center" = "left") => {
    const w = p.width(name);
    const left = align === "left" ? x : align === "right" ? x - w : x - w / 2;
    return left > map.x + u(2) && left + w < map.x + map.w - u(2) && h > map.y + u(8) && h < map.y + map.h - u(8);
  };
  for (const phase of ["fluid", "liquid", "gas", "solid"] as const)
    for (const [t, q] of NAMES[substance][phase]) {
      if (Math.abs(Y(q) - y) < u(11) || !inside(labels[phase], X(t), Y(q), "center")) continue;
      if (p.fit(labels[phase], X(t), Y(q), { align: "center", color: tokens.textBright })) break;
    }
  for (const [name, spot] of [[labels.triple, triple], [labels.critical, critical]] as const)
    for (const dy of [u(16), u(-14)])
      if (Math.abs(spot.y + dy - y) > u(10) && inside(name, spot.x + u(9), spot.y + dy) && p.fit(name, spot.x + u(9), spot.y + dy)) break;
  const air = Y(P_ATM) - u(8);
  if (Math.abs(air - y) > u(12) && inside(labels.atmosphere, map.x + map.w - u(4), air, "right")) p.fit(labels.atmosphere, map.x + map.w - u(4), air, { align: "right" });
}

function decadeText(lg: number): string {
  return lg >= 6 ? `${10 ** (lg - 6)} MPa` : lg >= 3 ? `${10 ** (lg - 3)} kPa` : `${10 ** lg} Pa`;
}

/** Temperature against heat: slopes while it warms, level while it changes. */
function drawHeatingCurve(p: Pen, box: Box, heating: Heating, moment: Moment, labels: CanvasLabels) {
  const { ctx, tokens, u } = p;
  const { T } = RANGE[heating.substance].map;
  const known = heatKnown(heating);
  p.text(`${labels.temperature}, °C / ${labels.heat}`, box.x - u(40), box.y - u(11), { color: tokens.textDim });
  const top = heating.total / 1e6;
  const { X, Y } = axes(
    p,
    box,
    // Without a trustworthy heat the axis carries no numbers.
    { range: [0, top], ticks: known ? steps(0, top, box.w, u(52), "MJ") : [] },
    { range: [T[0] - ZERO_C, T[1] - ZERO_C], ticks: steps(T[0] - ZERO_C, T[1] - ZERO_C, box.h, u(24)) },
  );
  const at = (q: number, t: number): Point => ({ x: X(q / 1e6), y: Y(t - ZERO_C) });
  for (const leg of heating.legs) {
    const still = leg.T0 === leg.T1;
    ctx.strokeStyle = still ? tokens.magenta : tokens.textBright;
    ctx.lineWidth = u(still ? 3 : 2);
    trace(ctx, [at(leg.q0, leg.T0), at(leg.q1, leg.T1)]);
    ctx.stroke();
  }
  const now = at(moment.q, moment.T);
  ctx.fillStyle = tokens.amber;
  ctx.strokeStyle = tokens.bg;
  ctx.lineWidth = u(1.5);
  circle(ctx, now.x, now.y, u(5));
  ctx.fill();
  ctx.stroke();
  for (const leg of heating.legs) {
    if (leg.T0 !== leg.T1) continue;
    const a = at(leg.q0, leg.T0);
    const b = at(leg.q1, leg.T1);
    const name = labels.legs[leg.kind];
    if (b.x - a.x > p.width(name) + u(6)) p.fit(name, (a.x + b.x) / 2, a.y - u(13), { align: "center" });
  }
}

/* ---------------------------------------------------------------- magnet */

export interface MagnetLayout {
  lattice: Box;
  /** Magnetisation against temperature, then against time; the second only where there is room. */
  graphs: Box[];
}

export function magnetLayout(W: number, H: number, s: number): MagnetLayout {
  const u = (n: number) => n * s;
  const head = u(22);
  const plot = (x: number, y: number, w: number, h: number): Box => ({
    x: x + u(36),
    y: y + u(34),
    w: Math.max(u(40), w - u(36) - u(10)),
    h: Math.max(u(24), h - u(34) - u(20)),
  });
  if (W > H * 1.1) {
    const side = Math.min(H - head - u(6), W * 0.52 - u(8));
    const lattice = { x: u(8), y: head + (H - head - u(6) - side) / 2, w: side, h: side };
    const x = lattice.x + side + u(10);
    const w = W - x;
    const graphs = H >= u(300) ? [plot(x, 0, w, H / 2), plot(x, H / 2, w, H / 2)] : [plot(x, 0, w, H)];
    return { lattice, graphs };
  }
  const side = Math.min(W - u(16), H * 0.52 - head);
  const lattice = { x: (W - side) / 2, y: head, w: side, h: side };
  const y = head + side + u(4);
  const room = H - y;
  const graphs =
    W < u(480) && room >= u(260)
      ? [plot(0, y, W, room / 2), plot(0, y + room / 2, W, room / 2)]
      : W >= u(480)
        ? [plot(0, y, W / 2, room), plot(W / 2, y, W / 2, room)]
        : [plot(0, y, W, room)];
  return { lattice, graphs };
}

/** Temperature (J/k_B) under a place on the first graph, or null when it is not on it. */
export function temperatureAt({ graphs: [box] }: MagnetLayout, x: number, y: number, slack = 0): number | null {
  if (x < box.x - slack || x > box.x + box.w + slack || y < box.y - slack || y > box.y + box.h + slack) return null;
  return ((x - box.x) / box.w) * HOTTEST;
}
/** End of the temperature axis, J/k_B. */
const HOTTEST = 5;

export interface MagnetFrame {
  magnet: Magnet;
  labels: CanvasLabels;
}

interface Key {
  name: string;
  color: string;
  mark: "line" | "dash" | "dot" | "ring";
}

/** A title above a graph with the names of its marks in the line under it. */
function heading(p: Pen, box: Box, title: string, keys: readonly Key[]) {
  const { ctx, u } = p;
  const left = box.x - u(30);
  p.text(title, left, box.y - u(24), { color: p.tokens.textDim });
  let x = left;
  const y = box.y - u(10);
  for (const key of keys) {
    const w = u(14) + p.width(key.name) + u(8);
    if (x + w > box.x + box.w + u(8)) break;
    if (!p.fit(key.name, x + u(15), y)) break;
    ctx.strokeStyle = ctx.fillStyle = key.color;
    ctx.lineWidth = u(1.8);
    if (key.mark === "line" || key.mark === "dash") {
      ctx.setLineDash(key.mark === "dash" ? [u(4), u(3)] : []);
      line(ctx, x, y, x + u(12), y);
      ctx.setLineDash([]);
    } else {
      circle(ctx, x + u(6), y, u(3.5));
      if (key.mark === "dot") ctx.fill();
      else ctx.stroke();
    }
    x += w;
  }
}

export function drawMagnet(ctx: Ctx, tokens: SceneTokens, W: number, H: number, { magnet, labels }: MagnetFrame): void {
  const { lattice, graphs } = magnetLayout(W, H, tokens.scale);
  const p = pen(ctx, tokens, W, H);
  drawLattice(p, lattice, magnet, labels);
  drawOrder(p, graphs[0], magnet, labels);
  if (graphs[1]) drawRecord(p, graphs[1], magnet, labels);
}

/** A cell filled for every spin that is up, left empty for every one that is down. */
function drawLattice(p: Pen, box: Box, { L, spins, sweeps }: Magnet, labels: CanvasLabels) {
  const { ctx, tokens, u } = p;
  const y = box.y - u(11);
  // The key: a filled square and an empty one.
  ctx.fillStyle = tokens.cyan;
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  ctx.fillRect(box.x, y - u(4), u(8), u(8));
  p.text(labels.up, box.x + u(12), y);
  const second = box.x + u(12) + p.width(labels.up) + u(10);
  ctx.strokeRect(second, y - u(4), u(8), u(8));
  p.text(labels.down, second + u(12), y);
  p.fit(`${sweeps} ${labels.sweeps}`, box.x + box.w, y, { align: "right" });

  const cell = box.w / L;
  ctx.fillStyle = tokens.cyan;
  for (let row = 0; row < L; row++) {
    const top = box.y + row * cell;
    // Neighbours in a row are painted as one bar, a hair taller so no seam shows.
    for (let from = 0; from < L; from++) {
      if (spins[row * L + from] < 0) continue;
      let to = from + 1;
      while (to < L && spins[row * L + to] > 0) to++;
      ctx.fillRect(box.x + from * cell, top, (to - from) * cell, Math.min(cell + 0.4, box.y + box.h - top));
      from = to;
    }
  }
  ctx.strokeStyle = tokens.axes;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
}

/** The exact magnetisation against temperature, and where this lattice is. */
function drawOrder(p: Pen, box: Box, magnet: Magnet, labels: CanvasLabels) {
  const { ctx, tokens, u } = p;
  const means = magnet.means();
  heading(p, box, `${labels.magnetisation} / T, J/k`, [
    { name: labels.exact, color: tokens.textBright, mark: "line" },
    { name: labels.now, color: tokens.amber, mark: "dot" },
    { name: labels.mean, color: tokens.magenta, mark: "ring" },
  ]);
  const { X, Y } = axes(p, box, { range: [0, HOTTEST], ticks: steps(0, HOTTEST, box.w, u(26)) }, { range: [0, 1.05], ticks: steps(0, 1, box.h, u(26)) });
  // The critical temperature.
  ctx.strokeStyle = tokens.magenta;
  ctx.lineWidth = u(1.2);
  ctx.setLineDash([u(3), u(3)]);
  line(ctx, X(CRITICAL), box.y, X(CRITICAL), box.y + box.h);
  ctx.setLineDash([]);

  const curve: Point[] = [];
  for (let t = 0.05; t < CRITICAL - 0.02; t += 0.02) curve.push({ x: X(t), y: Y(exactMagnetisation(t)) });
  // The curve falls so steeply at the end that even steps would miss it.
  for (let k = 2; k < 16; k++) curve.push({ x: X(CRITICAL - 10 ** (-k / 1.2)), y: Y(exactMagnetisation(CRITICAL - 10 ** (-k / 1.2))) });
  curve.push({ x: X(CRITICAL), y: Y(0) }, { x: X(HOTTEST), y: Y(0) });
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = u(2);
  trace(ctx, curve);
  ctx.stroke();

  const x = X(magnet.temperature);
  ctx.fillStyle = tokens.amber;
  circle(ctx, x, Y(Math.abs(magnet.m())), u(4.5));
  ctx.fill();
  if (means) {
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(2);
    circle(ctx, x, Y(means.absM), u(7));
    ctx.stroke();
  }
  const name = `T_c = ${CRITICAL.toFixed(3)}`;
  if (X(CRITICAL) + u(5) + p.width(name) < box.x + box.w) p.fit(name, X(CRITICAL) + u(5), box.y + u(10));
}

/** Magnetisation and energy per spin over the last sweeps. */
function drawRecord(p: Pen, box: Box, { record }: Magnet, labels: CanvasLabels) {
  const { ctx, tokens, u } = p;
  heading(p, box, labels.sweeps, [
    { name: labels.magnetisation, color: tokens.cyan, mark: "line" },
    { name: labels.energy, color: tokens.amber, mark: "dash" },
  ]);
  const from = Math.max(0, record[record.length - 1].sweep - KEPT + 1);
  const { X, Y } = axes(
    p,
    box,
    { range: [from, from + KEPT], ticks: steps(from, from + KEPT, box.w, u(58)) },
    { range: [-3, 1.1], ticks: steps(-3, 1, box.h, u(24)) },
  );
  within(ctx, box, () => {
    for (const [key, color, dash] of [["m", tokens.cyan, []], ["e", tokens.amber, [u(5), u(3)]]] as const) {
      ctx.strokeStyle = color;
      ctx.lineWidth = u(1.7);
      ctx.setLineDash([...dash]);
      trace(ctx, record.map((s) => ({ x: X(s.sweep), y: Y(s[key]) })));
      ctx.stroke();
    }
    ctx.setLineDash([]);
  });
}
