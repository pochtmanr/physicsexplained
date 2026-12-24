/**
 * Canvas drawing for the two benches. Pure functions of what they are given:
 * no React, no clocks. Positions come in metres and are turned into pixels here.
 */
import {
  drawArrow,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import type { Vec2 } from "@/lib/physics/rotating-frame";
import { niceBelow, numberText, roundSig } from "./format";
import {
  flightAt,
  forcesAt,
  slideAt,
  thinned,
  type Flight,
  type FlightSample,
  type LaunchSetup,
  type Slide,
  type SlideState,
  type TurntableSetup,
} from "./physics";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface CanvasLabels {
  pace: string;
  height: string;
  distance: string;
  position: string;
  velocity: string;
  acceleration: string;
  time: string;
  noAir: string;
  before: string;
  noFlight: string;
  outside: string;
  onDisc: string;
  noForce: string;
}

/* ---------------------------------------------------------------- layout */

export interface LaunchLayout {
  /** Where the throw is drawn, axis numbers outside it. */
  scene: Box;
  /** Position, velocity and acceleration; one time axis under the last. */
  graphs: [Box, Box, Box];
}

/** The throw beside the graphs on a wide or a low canvas, above them on an upright one. */
export function launchLayout(W: number, H: number, s: number): LaunchLayout {
  const u = (n: number) => n * s;
  const beside = (W >= u(520) || H < u(330)) && W > H * 1.05;
  const gutter = u(38);
  const foot = u(34);
  const title = u(16);
  const top = u(28);
  const scene: Box = beside
    ? { x: gutter, y: top, w: W * 0.56 - gutter - u(10), h: H - top - foot }
    : { x: gutter, y: top, w: W - gutter - u(8), h: Math.max(u(70), H * 0.46 - top - foot + u(4)) };
  const x = beside ? W * 0.56 + gutter : gutter;
  const y0 = beside ? u(6) : scene.y + scene.h + foot;
  const each = (H - foot - y0) / 3;
  const graph = (i: number): Box => ({
    x,
    y: y0 + i * each + title,
    w: W - u(10) - x,
    h: Math.max(u(14), each - title - u(4)),
  });
  return { scene, graphs: [graph(0), graph(1), graph(2)] };
}

/** The share of the run under a point of the graphs, or null away from them. */
export function shareAt(layout: LaunchLayout, x: number, y: number, slack = 10): number | null {
  const [first, , last] = layout.graphs;
  if (y < first.y - slack || y > last.y + last.h + slack * 2) return null;
  if (x < first.x - slack || x > first.x + first.w + slack) return null;
  return Math.min(1, Math.max(0, (x - first.x) / first.w));
}

export interface TurntableLayout {
  outside: { cx: number; cy: number; r: number };
  onDisc: { cx: number; cy: number; r: number };
}

/** Two discs of one size: side by side on a wide canvas, one above the other on a narrow one. */
export function turntableLayout(W: number, H: number, s: number): TurntableLayout {
  const u = (n: number) => n * s;
  const beside = W > H * 1.05;
  const foot = u(26);
  const head = u(38);
  const cell = beside ? { w: W / 2, h: H - foot } : { w: W, h: (H - foot) / 2 };
  const tail = u(30);
  // Room beside the disc for the arrows of a puck at the rim.
  const r = Math.max(u(24), Math.min(cell.w / 2 - u(44), (cell.h - head - tail) / 2));
  const cy = head + (cell.h - head - tail) / 2;
  return beside
    ? { outside: { cx: cell.w / 2, cy, r }, onDisc: { cx: cell.w * 1.5, cy, r } }
    : { outside: { cx: W / 2, cy, r }, onDisc: { cx: W / 2, cy: cy + cell.h, r } };
}

/* ------------------------------------------------------- launch: picture */

/** Everything about a run that does not change from frame to frame. */
export interface LaunchPicture {
  setup: LaunchSetup;
  flight: Flight;
  trace: FlightSample[];
  /** The same throw without air, when it is shown and differs. */
  vacuum: { flight: Flight; trace: FlightSample[] } | null;
  ghost: FlightSample[] | null;
  /** Far corner of the view, m; the near one is the ground below the launch point. */
  far: { x: number; y: number };
  /** Longest force and velocity of the run: they set the scale of the arrows. */
  maxForce: number;
  maxSpeed: number;
}

const reach = (trace: readonly FlightSample[]) =>
  trace.reduce((far, p) => ({ x: Math.max(far.x, p.x), y: Math.max(far.y, p.y) }), { x: 0, y: 0 });

/** Another path widens the view only up to this many times; beyond it leaves the picture. */
const WIDEN_MAX = 3;

export function launchPicture(
  setup: LaunchSetup,
  flight: Flight,
  vacuum: Flight | null,
  ghost: Flight | null,
): LaunchPicture {
  const trace = thinned(flight);
  const own = reach(trace);
  const size = Math.max(own.x, own.y, 0.5);
  const far = { ...own };
  const others = { vacuum: vacuum ? thinned(vacuum) : null, ghost: ghost ? thinned(ghost) : null };
  for (const other of [others.vacuum, others.ghost]) {
    if (!other) continue;
    const r = reach(other);
    far.x = Math.max(far.x, Math.min(r.x, WIDEN_MAX * size));
    far.y = Math.max(far.y, Math.min(r.y, WIDEN_MAX * size));
  }
  let maxForce = 0;
  let maxSpeed = 0;
  for (const p of trace) {
    const f = forcesAt(setup, p);
    for (const v of [f.weight, f.drag, f.net]) maxForce = Math.max(maxForce, Math.hypot(v.x, v.y));
    maxSpeed = Math.max(maxSpeed, Math.hypot(p.vx, p.vy));
  }
  return {
    setup,
    flight,
    trace,
    vacuum: vacuum && others.vacuum ? { flight: vacuum, trace: others.vacuum } : null,
    ghost: others.ghost,
    far: { x: far.x, y: Math.max(far.y, 0.5) },
    maxForce,
    maxSpeed,
  };
}

/* --------------------------------------------------------------- helpers */

type Ctx = CanvasRenderingContext2D;

function line(ctx: Ctx, x0: number, y0: number, x1: number, y1: number) {
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function curve<T>(ctx: Ctx, points: readonly T[], x: (p: T) => number, y: (p: T) => number) {
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(x(p), y(p));
    else ctx.lineTo(x(p), y(p));
  });
  ctx.stroke();
}

function dot(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

interface ArrowStyle {
  color: string;
  width: number;
  /** Letter at the tip, with a subscript. */
  name: string;
  sub?: string;
}

interface Arrow extends ArrowStyle {
  from: Vec2;
  tip: Vec2;
}

/** An arrow for a vector in y-up axes; `perUnit` is its scale in pixels. Too short to see is not drawn. */
function vector(ctx: Ctx, tokens: SceneTokens, from: Vec2, v: Vec2, perUnit: number, style: ArrowStyle): Arrow[] {
  const s = tokens.scale;
  const tip = { x: from.x + v.x * perUnit, y: from.y - v.y * perUnit };
  const length = Math.hypot(tip.x - from.x, tip.y - from.y);
  if (!(length > 2 * s)) return [];
  drawArrow(ctx, from.x, from.y, tip.x, tip.y, style.color, style.width * s, Math.min(length * 0.6, (5 + style.width * 1.5) * s));
  return length < 9 * s ? [] : [{ ...style, from, tip }];
}

const overlap = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Whether the straight line from `p` to `q` passes through the box. */
export function crosses(box: Box, p: Vec2, q: Vec2): boolean {
  // Most lines are nowhere near: say so before working anything out.
  if (Math.max(p.x, q.x) < box.x || Math.min(p.x, q.x) > box.x + box.w) return false;
  if (Math.max(p.y, q.y) < box.y || Math.min(p.y, q.y) > box.y + box.h) return false;
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  let from = 0;
  let to = 1;
  for (const [step, room] of [
    [-dx, p.x - box.x],
    [dx, box.x + box.w - p.x],
    [-dy, p.y - box.y],
    [dy, box.y + box.h - p.y],
  ]) {
    if (step === 0) {
      if (room < 0) return false;
    } else if (step < 0) from = Math.max(from, room / step);
    else to = Math.min(to, room / step);
  }
  return from <= to;
}

/** Places for a letter around an arrow: turned by `turn` from its direction, at the tip or beside the shaft, `off` pixels away. */
const LETTER_PLACES = [
  ...[0, 50, -50, 90, -90].map((turn) => ({ along: 1, turn, off: 3 })),
  ...[90, -90].map((turn) => ({ along: 0.6, turn, off: 3 })),
  ...[0, 50, -50, 90, -90].map((turn) => ({ along: 1, turn, off: 16 })),
];

/**
 * The letters of the arrows, each in the place where it is easiest to read:
 * inside `area`, off the `taken` boxes and the other letters, then off the
 * arrows, then off the `curves`.
 */
function nameArrows(ctx: Ctx, tokens: SceneTokens, arrows: Arrow[], area: Box, taken: readonly Box[], curves: readonly Vec2[][]) {
  const s = tokens.scale;
  const boxes = [...taken];
  ctx.save();
  ctx.direction = "ltr";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.lineJoin = "round";
  for (const arrow of arrows) {
    const { from, tip, name, sub } = arrow;
    const nameFont = `italic ${tokens.fontHud}`;
    ctx.font = nameFont;
    const nameWidth = ctx.measureText(name).width;
    ctx.font = tokens.fontHudSmall;
    const w = nameWidth + (sub ? s + ctx.measureText(sub).width : 0);
    const h = (sub ? 16 : 12) * s;
    const length = Math.hypot(tip.x - from.x, tip.y - from.y);
    const n = { x: (tip.x - from.x) / length, y: (tip.y - from.y) / length };
    let best: { box: Box; cost: number } | null = null;
    LETTER_PLACES.forEach(({ along, turn, off }, i) => {
      const angle = (turn * Math.PI) / 180;
      const d = { x: n.x * Math.cos(angle) - n.y * Math.sin(angle), y: n.x * Math.sin(angle) + n.y * Math.cos(angle) };
      // From the arrow to the middle of the letters, so that their box just clears it.
      const reach = Math.min(w / 2 / Math.max(Math.abs(d.x), 1e-6), h / 2 / Math.max(Math.abs(d.y), 1e-6));
      const gap = reach + (turn === 0 ? off : off + arrow.width) * s;
      const box: Box = {
        x: from.x + (tip.x - from.x) * along + d.x * gap - w / 2,
        y: from.y + (tip.y - from.y) * along + d.y * gap - h / 2,
        w,
        h,
      };
      const inside = box.x >= area.x && box.y >= area.y && box.x + w <= area.x + area.w && box.y + h <= area.y + area.h;
      let cost = i * 0.1 + (off > 3 ? 5 : 0) + (inside ? 0 : 200);
      for (const other of boxes) if (overlap(box, other)) cost += 50;
      for (const other of arrows) if (crosses(box, other.from, other.tip)) cost += 20;
      for (const points of curves) if (points.some((p, k) => k > 0 && crosses(box, points[k - 1], p))) cost += 2;
      if (!best || cost < best.cost) best = { box, cost };
    });
    const { box } = best!;
    // Kept on the canvas even when no place was free.
    box.x = Math.min(Math.max(box.x, area.x), area.x + area.w - w);
    box.y = Math.min(Math.max(box.y, area.y), area.y + area.h - h);
    boxes.push(box);
    // A rim of the background keeps the letters readable over a line.
    ctx.strokeStyle = tokens.bg;
    ctx.fillStyle = arrow.color;
    ctx.lineWidth = 3 * s;
    const y = box.y + 6 * s;
    ctx.font = nameFont;
    ctx.strokeText(name, box.x, y);
    ctx.fillText(name, box.x, y);
    if (sub) {
      ctx.font = tokens.fontHudSmall;
      ctx.strokeText(sub, box.x + nameWidth + s, y + 4 * s);
      ctx.fillText(sub, box.x + nameWidth + s, y + 4 * s);
    }
  }
  ctx.restore();
}

/** The parts of a curve near a point, in pixels: the only ones a letter there can meet. */
function near<T>(points: readonly T[], place: (p: T) => Vec2, at: Vec2, reach: number): Vec2[] {
  return points.map(place).filter((p) => Math.abs(p.x - at.x) < reach && Math.abs(p.y - at.y) < reach);
}

/** A bar as long as an arrow of a round size, with that size beside it. Returns where the next may start. */
function scaleBar(ctx: Ctx, tokens: SceneTokens, W: number, H: number, x: number, y: number, max: number, perUnit: number, unit: string, color: string) {
  if (!(max > 0)) return x;
  const s = tokens.scale;
  const value = niceBelow(max);
  const length = value * perUnit;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2 * s;
  line(ctx, x, y, x + length, y);
  ctx.lineWidth = s;
  line(ctx, x, y - 3 * s, x, y + 3 * s);
  line(ctx, x + length, y - 3 * s, x + length, y + 3 * s);
  const text =
    value >= 1000 ? `${roundSig(value / 1000)} k${unit}` : value < 0.1 ? `${roundSig(value * 1000)} m${unit}` : `${value} ${unit}`;
  const label = drawLabel(ctx, text, x + length + 5 * s, y, {
    bounds: { width: W, height: H }, font: tokens.fontHudSmall, color: tokens.textLabel, scale: s,
  });
  return label.x + label.width + 14 * s;
}

/* ---------------------------------------------------------- launch: frame */

/**
 * Metres to pixels, one scale both ways so angles are true; the picture is
 * centred in its box. Under the ground line a band stays free for the arrows
 * that point down, so they never reach the axis numbers or the graphs.
 */
export function launchView(box: Box, far: { x: number; y: number }, s: number) {
  const band = Math.min(68 * s, box.h * 0.36);
  const roomTop = Math.min(24 * s, box.h * 0.15);
  const roomSide = Math.min(50 * s, box.w * 0.14);
  const px = Math.min((box.w - 2 * roomSide) / Math.max(far.x, 1e-9), (box.h - roomTop - band) / far.y);
  const x0 = box.x + (box.w - far.x * px) / 2;
  const y0 = box.y + box.h - band;
  return { px, X: (x: number) => x0 + x * px, Y: (y: number) => y0 - y * px, x0, band };
}

export function drawLaunch(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  p: { picture: LaunchPicture; share: number; labels: CanvasLabels },
) {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  const layout = launchLayout(W, H, tokens.scale);
  const t = p.share * p.picture.flight.duration;
  const now = flightAt(p.picture.flight, t);
  drawThrow(ctx, tokens, W, H, layout.scene, p.picture, p.labels, t, now);
  drawGraphs(ctx, tokens, W, H, layout, p.picture, p.labels, t, now);
}

function drawThrow(ctx: Ctx, tokens: SceneTokens, W: number, H: number, box: Box, picture: LaunchPicture, labels: CanvasLabels, t: number, now: FlightSample) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const small = { bounds: { width: W, height: H }, font: tokens.fontHudSmall, scale: s } as const;
  const { px, X, Y, x0, band } = launchView(box, picture.far, s);
  const right = box.x + box.w;
  const ground = Y(0);
  const axis = box.y + box.h;

  // Height and distance axes, in metres from the ground below the launch point.
  ctx.lineWidth = 1;
  ctx.fillStyle = hexToRgba(tokens.colors.fg2, 0.07);
  ctx.fillRect(box.x, ground, box.w, band);
  const numbers: Box[] = [];
  const rows = niceTicks(0, (ground - box.y) / px, Math.max(2, (ground - box.y) / u(52)));
  for (const y of rows.ticks) {
    if (y > 0) {
      ctx.strokeStyle = tokens.grid;
      line(ctx, box.x, Y(y), right, Y(y));
    }
    const number = drawLabel(ctx, formatTick(y, rows.step), box.x - u(5), Y(y), { ...small, color: tokens.textLabel, align: "right" });
    numbers.push({ x: number.x, y: number.y, w: number.width, h: number.height });
  }
  const cols = niceTicks((box.x - x0) / px, (right - x0) / px, Math.max(2, box.w / u(70)));
  for (const x of cols.ticks) {
    if (x < 0) continue;
    ctx.strokeStyle = tokens.grid;
    line(ctx, X(x), ground, X(x), axis);
    ctx.strokeStyle = tokens.axes;
    line(ctx, X(x), axis, X(x), axis + u(4));
    drawLabel(ctx, formatTick(x, cols.step), X(x), axis + u(12), { ...small, color: tokens.textLabel, align: "center" });
  }
  ctx.lineWidth = u(1.5);
  line(ctx, box.x, ground, right, ground);
  ctx.font = tokens.fontHudSmall;
  const distance = `${labels.distance} (m)`;
  const foot = ctx.measureText(labels.pace).width + ctx.measureText(distance).width + u(12);
  drawLabel(ctx, foot <= box.w ? distance : "x (m)", right, axis + u(25), { ...small, color: tokens.textLabel, align: "right" });
  drawLabel(ctx, `${labels.height} (m)`, u(4), box.y - u(9), { ...small, color: tokens.textLabel });

  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y - u(4), box.w, ground - box.y + u(5));
  ctx.clip();
  ctx.lineJoin = "round";
  const path = (points: readonly FlightSample[]) => curve(ctx, points, (q) => X(q.x), (q) => Y(q.y));

  if (picture.ghost) {
    ctx.strokeStyle = hexToRgba(tokens.colors.fg2, 0.55);
    ctx.lineWidth = u(1.5);
    path(picture.ghost);
  }
  if (picture.vacuum) {
    ctx.strokeStyle = tokens.textLabel;
    ctx.lineWidth = u(1.3);
    ctx.setLineDash([u(2), u(5)]);
    path(picture.vacuum.trace);
    ctx.setLineDash([]);
  }
  ctx.strokeStyle = hexToRgba(tokens.colors.fg0, 0.35);
  ctx.lineWidth = u(1.5);
  path(picture.trace);
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = u(2.2);
  path([...picture.trace.filter((q) => q.t < t), now]);
  ctx.restore();

  // The ball that meets no air, at the same moment.
  if (picture.vacuum) {
    const q = flightAt(picture.vacuum.flight, t);
    if (X(q.x) <= right && Y(q.y) >= box.y) {
      ctx.strokeStyle = tokens.textLabel;
      ctx.lineWidth = u(1.5);
      dot(ctx, X(q.x), Y(q.y), u(4));
      ctx.stroke();
    }
  }

  // The body, at its true size where that can be seen.
  const at = { x: X(now.x), y: Y(now.y) };
  const r = Math.min(u(14), Math.max(u(4.5), (picture.setup.diameter / 2) * px));
  const forces = forcesAt(picture.setup, now);
  const longest = band - u(8);
  const perNewton = picture.maxForce > 0 ? Math.min(u(58), longest) / picture.maxForce : 0;
  const perSpeed = picture.maxSpeed > 0 ? Math.min(u(58), longest) / picture.maxSpeed : 0;
  const net = vector(ctx, tokens, at, forces.net, perNewton, {
    color: hexToRgba(tokens.colors.mint, 0.75), width: 5, name: "F", sub: "net",
  });
  // In a steep fall the velocity lies along the weight: it moves aside so that both can be seen.
  const steep = now.vy < 0 ? -now.vy / Math.hypot(now.vx, now.vy) : 0;
  const aside = { x: at.x + Math.max(0, (steep - 0.97) / 0.03) * u(7), y: at.y };
  const arrows = [
    ...vector(ctx, tokens, aside, { x: now.vx, y: now.vy }, perSpeed, { color: tokens.cyan, width: 2, name: "v" }),
    ...vector(ctx, tokens, at, forces.weight, perNewton, { color: tokens.amber, width: 2, name: "W" }),
    ...vector(ctx, tokens, at, forces.drag, perNewton, { color: tokens.magenta, width: 2, name: "F", sub: "d" }),
    ...net,
  ];
  ctx.fillStyle = tokens.textBright;
  dot(ctx, at.x, at.y, r);
  ctx.fill();

  // Names of the two other paths, beside a part of them that is in view. A name moves on while the body passes it.
  const body: Box = { x: at.x - r, y: at.y - r, w: 2 * r, h: 2 * r };
  const taken: Box[] = [];
  const name = (points: readonly FlightSample[], text: string, shares: readonly number[]) => {
    ctx.font = tokens.fontHudSmall;
    const w = ctx.measureText(text).width + u(8);
    for (const share of shares) {
      const q = points[Math.floor((points.length - 1) * share)];
      const spot = { x: Math.min(X(q.x) + u(6), right - w), y: Y(q.y) - u(21), w, h: u(15) };
      if (X(q.x) >= right || spot.y < box.y || taken.some((other) => overlap(spot, other))) continue;
      if (overlap(spot, body) || arrows.some((arrow) => crosses(spot, arrow.from, arrow.tip))) continue;
      taken.push(spot);
      drawLabel(ctx, text, spot.x, spot.y + spot.h / 2, {
        ...small, color: tokens.textLabel, plate: hexToRgba(tokens.colors.bg0, 0.75),
      });
      return;
    }
  };
  if (picture.flight.duration > 0) {
    if (picture.vacuum) name(picture.vacuum.trace, labels.noAir, [0.62, 0.8, 0.4]);
    if (picture.ghost) name(picture.ghost, labels.before, [0.3, 0.15, 0.5, 0.8]);
  }

  const place = (q: FlightSample) => ({ x: X(q.x), y: Y(q.y) });
  const curves = [picture.trace, picture.vacuum?.trace ?? [], picture.ghost ?? []].map((points) => near(points, place, at, u(100)));
  nameArrows(ctx, tokens, arrows, { x: u(4), y: box.y, w: right - u(4), h: box.h }, [...numbers, ...taken, body], curves);

  if (picture.flight.duration === 0) {
    drawLabel(ctx, labels.noFlight, box.x + box.w / 2, box.y + box.h / 2, {
      ...small, color: tokens.textBright, align: "center", plate: tokens.bg1,
    });
  }

  // The scale of the arrows, and of time.
  const next = scaleBar(ctx, tokens, W, H, Math.min(box.x + u(56), right - u(190)), u(9), picture.maxSpeed, perSpeed, "m/s", tokens.cyan);
  scaleBar(ctx, tokens, W, H, next, u(9), picture.maxForce, perNewton, "N", tokens.amber);
  drawLabel(ctx, labels.pace, box.x, axis + u(25), { ...small, color: tokens.textLabel });
}

function drawGraphs(ctx: Ctx, tokens: SceneTokens, W: number, H: number, layout: LaunchLayout, picture: LaunchPicture, labels: CanvasLabels, t: number, now: FlightSample) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const small = { bounds: { width: W, height: H }, font: tokens.fontHudSmall, scale: s } as const;
  const { trace, flight } = picture;
  const end = flight.duration || 1;
  const rows = [
    { box: layout.graphs[0], title: `${labels.position} (m)`, brief: "x, y (m)", x: (q: FlightSample) => q.x, y: (q: FlightSample) => q.y },
    { box: layout.graphs[1], title: `${labels.velocity} (m/s)`, brief: "v (m/s)", x: (q: FlightSample) => q.vx, y: (q: FlightSample) => q.vy },
    { box: layout.graphs[2], title: `${labels.acceleration} (m/s²)`, brief: "a (m/s²)", x: (q: FlightSample) => q.ax, y: (q: FlightSample) => q.ay },
  ];
  const cursor = rows[0].box.x + (t / end) * rows[0].box.w;

  // The room kept for the values does not change with time. Where it is short the names give way, then the values.
  ctx.font = tokens.fontHudSmall;
  const width = (text: string) => ctx.measureText(text).width;
  const spans = rows.map(({ box, title, brief, x, y }) => {
    let lo = 0;
    let hi = 0;
    for (const q of trace) {
      lo = Math.min(lo, x(q), y(q));
      hi = Math.max(hi, x(q), y(q));
    }
    const value = Math.max(...["−00.0", numberText(lo), numberText(hi)].map((text) => width(`x ${text}`)));
    const room = box.w - 2 * value - u(20);
    return { lo, hi: hi - lo < 1e-9 ? lo + 1 : hi, value, full: width(title) <= room, values: width(brief) <= room };
  });
  const full = spans.every((span) => span.full);
  const values = spans.every((span) => span.values);

  for (const [i, { box, title, brief, x, y }] of rows.entries()) {
    const { lo, hi, value } = spans[i];
    const pad = (hi - lo) * 0.08;
    const from = lo - (lo < 0 ? pad : 0);
    const to = hi + pad;
    const Y = (v: number) => box.y + box.h - ((v - from) / (to - from)) * box.h;
    const X = (time: number) => box.x + (time / end) * box.w;

    ctx.lineWidth = 1;
    const ticks = niceTicks(from, to, Math.max(1, Math.min(4, box.h / u(24))));
    for (const v of ticks.ticks) {
      ctx.strokeStyle = v === 0 ? tokens.axes : tokens.grid;
      line(ctx, box.x, Y(v), box.x + box.w, Y(v));
      const number = Math.abs(v) >= 10_000 ? `${roundSig(v / 1000)}k` : formatTick(v, ticks.step);
      drawLabel(ctx, number.replace("-", "−"), box.x - u(5), Y(v), {
        ...small, color: tokens.textLabel, align: "right",
      });
    }
    ctx.strokeStyle = tokens.axes;
    line(ctx, box.x, box.y, box.x, box.y + box.h);

    ctx.lineJoin = "round";
    ctx.lineWidth = u(1.8);
    ctx.strokeStyle = tokens.cyan;
    curve(ctx, trace, (q) => X(q.t), (q) => Y(x(q)));
    ctx.strokeStyle = tokens.magenta;
    ctx.setLineDash([u(5), u(3)]);
    curve(ctx, trace, (q) => X(q.t), (q) => Y(y(q)));
    ctx.setLineDash([]);

    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = 1;
    line(ctx, cursor, box.y, cursor, box.y + box.h);
    ctx.fillStyle = tokens.cyan;
    dot(ctx, cursor, Y(x(now)), u(3));
    ctx.fill();
    ctx.fillStyle = tokens.magenta;
    dot(ctx, cursor, Y(y(now)), u(3));
    ctx.fill();

    // Name of the graph, and the two values under the cursor.
    const row = box.y - u(7);
    drawLabel(ctx, full ? title : brief, box.x, row, { ...small, color: tokens.textLabel });
    if (values) {
      const end = box.x + box.w;
      drawLabel(ctx, `y ${numberText(y(now))}`, end, row, { ...small, color: tokens.magenta, align: "right" });
      drawLabel(ctx, `x ${numberText(x(now))}`, end - value - u(12), row, { ...small, color: tokens.cyan, align: "right" });
    }
  }

  // One time axis for all three.
  const last = layout.graphs[2];
  const bottom = last.y + last.h;
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1;
  line(ctx, last.x, bottom, last.x + last.w, bottom);
  const times = niceTicks(0, end, Math.max(2, last.w / u(60)));
  for (const time of times.ticks) {
    const x = last.x + (time / end) * last.w;
    line(ctx, x, bottom, x, bottom + u(4));
    drawLabel(ctx, formatTick(time, times.step), x, bottom + u(12), { ...small, color: tokens.textLabel, align: "center" });
  }
  drawLabel(ctx, `${labels.time} (s)`, last.x + last.w, bottom + u(25), { ...small, color: tokens.textLabel, align: "right" });
  drawLabel(ctx, `t = ${t.toFixed(2)} s`, last.x, bottom + u(25), { ...small, color: tokens.textBright });
}

/* ------------------------------------------------------ turntable: frame */

export interface TrailPoint {
  t: number;
  outside: Vec2;
  onDisc: Vec2;
}

export interface TurntablePicture {
  setup: TurntableSetup;
  slide: Slide;
  trail: TrailPoint[];
  ghost: TrailPoint[] | null;
  /** Longest velocity and longest fictitious acceleration of the run. */
  maxSpeed: number;
  maxAccel: number;
}

const TRAIL_POINTS = 220;

function trailOf(slide: Slide): TrailPoint[] {
  return Array.from({ length: TRAIL_POINTS + 1 }, (_, i) => {
    const t = (i / TRAIL_POINTS) * slide.duration;
    const { outside, onDisc } = slideAt(slide, t);
    return { t, outside, onDisc };
  });
}

export function turntablePicture(setup: TurntableSetup, slide: Slide, ghost: Slide | null): TurntablePicture {
  const trail = trailOf(slide);
  let maxSpeed = Math.hypot(slide.velocity.x, slide.velocity.y);
  let maxAccel = 0;
  for (const { t } of trail) {
    const at = slideAt(slide, t);
    maxSpeed = Math.max(maxSpeed, Math.hypot(at.discVelocity.x, at.discVelocity.y));
    maxAccel = Math.max(
      maxAccel,
      Math.hypot(at.centrifugal.x, at.centrifugal.y),
      Math.hypot(at.coriolis.x, at.coriolis.y),
    );
  }
  return { setup, slide, trail, ghost: ghost ? trailOf(ghost) : null, maxSpeed, maxAccel };
}

const SPOKES = 8;

export function drawTurntable(
  ctx: Ctx,
  tokens: SceneTokens,
  W: number,
  H: number,
  p: { picture: TurntablePicture; share: number; labels: CanvasLabels },
) {
  const { picture, labels } = p;
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const small = { bounds: { width: W, height: H }, font: tokens.fontHudSmall, scale: s } as const;
  const { setup, slide, trail, ghost } = picture;
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);
  const layout = turntableLayout(W, H, s);
  const t = p.share * slide.duration;
  const now = slideAt(slide, t);
  const last = slideAt(slide, slide.duration);
  const px = layout.outside.r / setup.disc;
  const perSpeed = picture.maxSpeed > 0 ? Math.min(u(48), layout.outside.r * 0.5) / picture.maxSpeed : 0;
  const perAccel = picture.maxAccel > 0 ? Math.min(u(48), layout.outside.r * 0.5) / picture.maxAccel : 0;

  const views = [
    { ...layout.outside, title: labels.outside, own: "outside", discAngle: now.turned, worldAngle: 0 },
    { ...layout.onDisc, title: labels.onDisc, own: "onDisc", discAngle: 0, worldAngle: -now.turned },
  ] as const;

  /** The velocity arrow of a view, with room for its letter. */
  const speedArrow = ({ cx, cy }: { cx: number; cy: number }, state: SlideState, own: "outside" | "onDisc"): [Vec2, Vec2] => {
    const v = own === "outside" ? slide.velocity : state.discVelocity;
    const long = perSpeed + u(16) / Math.max(Math.hypot(v.x, v.y), 1e-9);
    const from = { x: cx + state[own].x * px, y: cy - state[own].y * px };
    return [from, { x: from.x + v.x * long, y: from.y - v.y * long }];
  };
  const lastArrows = views.map((view) => speedArrow(view, last, view.own));

  for (const { cx, cy, r, title, own, discAngle, worldAngle } of views) {
    const place = (v: Vec2): Vec2 => ({ x: cx + v.x * px, y: cy - v.y * px });
    const ring = (radius: number, angle: number): Vec2 => ({
      x: cx + radius * Math.cos(angle),
      y: cy - radius * Math.sin(angle),
    });

    // The ground around the disc: marks that stand still from outside and turn when seen from the disc.
    ctx.lineWidth = u(1.5);
    for (let i = 0; i < 24; i++) {
      const angle = worldAngle + (i * Math.PI) / 12;
      const a = ring(r + u(5), angle);
      const b = ring(r + u(i === 0 ? 13 : 9), angle);
      ctx.strokeStyle = i === 0 ? tokens.textBright : tokens.axes;
      line(ctx, a.x, a.y, b.x, b.y);
    }

    // The disc, with spokes and the place where the puck was let go.
    ctx.fillStyle = hexToRgba(tokens.colors.fg2, 0.09);
    dot(ctx, cx, cy, r);
    ctx.fill();
    ctx.strokeStyle = tokens.axes;
    ctx.lineWidth = u(1.5);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = tokens.grid;
    for (let i = 0; i < SPOKES; i++) {
      const b = ring(r, discAngle + (i * 2 * Math.PI) / SPOKES);
      line(ctx, cx, cy, b.x, b.y);
    }
    ctx.fillStyle = tokens.axes;
    dot(ctx, cx, cy, u(2.5));
    ctx.fill();
    const mark = ring(setup.start * px, discAngle);
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1.5);
    dot(ctx, mark.x, mark.y, u(6));
    ctx.stroke();

    ctx.save();
    dot(ctx, cx, cy, r + u(1));
    ctx.clip();
    ctx.lineJoin = "round";
    const path = (points: readonly Vec2[]) => curve(ctx, points, (q) => cx + q.x * px, (q) => cy - q.y * px);
    if (ghost) {
      ctx.strokeStyle = hexToRgba(tokens.colors.fg2, 0.55);
      ctx.lineWidth = u(1.5);
      path(ghost.map((q) => q[own]));
    }
    // From outside, the line the puck has drawn on the disc turns with it.
    const past = trail.filter((q) => q.t < t);
    if (own === "outside" && setup.spin > 0) {
      const c = Math.cos(discAngle);
      const n = Math.sin(discAngle);
      ctx.strokeStyle = hexToRgba(tokens.colors.fg0, 0.35);
      ctx.lineWidth = u(1.3);
      ctx.setLineDash([u(2), u(4)]);
      path([...past.map((q) => q.onDisc), now.onDisc].map((q) => ({ x: q.x * c - q.y * n, y: q.x * n + q.y * c })));
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = hexToRgba(tokens.colors.fg0, 0.3);
    ctx.lineWidth = u(1.5);
    path(trail.map((q) => q[own]));
    ctx.strokeStyle = tokens.textBright;
    ctx.lineWidth = u(2.2);
    path([...past.map((q) => q[own]), now[own]]);
    ctx.restore();

    // The captions stand in the middle, or at a side when a last velocity arrow would run through them.
    const caption = (text: string, y: number, font: string, color: string): Box => {
      ctx.font = font;
      const w = ctx.measureText(text).width;
      const side = layout.outside.cx - u(8);
      const free = [cx - w / 2, cx - side, cx + side - w].find(
        (x) => !lastArrows.some(([from, to]) => crosses({ x: x - u(5), y: y - u(11), w: w + u(10), h: u(22) }, from, to)),
      );
      const x = free ?? cx - w / 2;
      const spot = { x, y: y - u(7), w, h: u(14) };
      // On a phone a long caption has no free place: it gives way while the arrow is there.
      if (free !== undefined || !crosses(spot, ...speedArrow({ cx, cy }, now, own))) {
        drawLabel(ctx, text, x, y, { ...small, font, color });
      }
      return spot;
    };
    const taken = [
      caption(title, cy - r - u(27), tokens.fontHud, tokens.textBright),
      caption(own === "outside" ? labels.noForce : labels.pace, cy + r + u(21), tokens.fontHudSmall, tokens.textLabel),
    ];

    // The puck and its arrows.
    const at = place(now[own]);
    const arrows =
      own === "onDisc"
        ? [
            ...vector(ctx, tokens, at, now.centrifugal, perAccel, { color: tokens.amber, width: 2, name: "a", sub: "cf" }),
            ...vector(ctx, tokens, at, now.coriolis, perAccel, { color: tokens.magenta, width: 2, name: "a", sub: "Cor" }),
            ...vector(ctx, tokens, at, now.discVelocity, perSpeed, { color: tokens.cyan, width: 2, name: "v" }),
          ]
        : vector(ctx, tokens, at, slide.velocity, perSpeed, { color: tokens.cyan, width: 2, name: "v" });
    ctx.fillStyle = tokens.textBright;
    dot(ctx, at.x, at.y, u(5));
    ctx.fill();
    const area = { x: u(4), y: u(4), w: W - u(8), h: H - u(24) };
    const puck = { x: at.x - u(5), y: at.y - u(5), w: u(10), h: u(10) };
    nameArrows(ctx, tokens, arrows, area, [...taken, puck], [near(trail, (q) => place(q[own]), at, u(90))]);
  }

  const row = H - u(9);
  const next = scaleBar(ctx, tokens, W, H, u(10), row, picture.maxSpeed, perSpeed, "m/s", tokens.cyan);
  scaleBar(ctx, tokens, W, H, next, row, picture.maxAccel, perAccel, "m/s²", tokens.amber);
  drawLabel(ctx, `t = ${t.toFixed(2)} s`, W - u(6), row, { ...small, color: tokens.textLabel, align: "right" });
}
