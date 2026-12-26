// Draws public/images/flow-field-wide.svg: streamlines of a made-up vector
// field with a few spiral points, in the manner of the flow
// lines on the App Store screenshots but composed for a wide area (the home
// hero, the Ask backdrop). Evenly spaced streamlines after Jobard and Lefer.
//
//   node scripts/generate-flow-field.mjs
//
// The output is fixed (seeded), so a rerun gives the same file.
import { writeFileSync } from "node:fs";

const W = 1600;
const H = 900;
const D_SEP = 30; // spacing between neighbouring lines
const D_TEST = D_SEP * 0.3; // a line stops when it comes this close to another
const STEP = 3;
const MAX_STEPS = 900;
const MIN_LENGTH = 70;
const CORE = 9; // a line stops this close to a singular point

// x, y, strength, turn. Every point is a spiral, so no line leaves a centre
// straight: about 60 to 75 winds outwards, 105 to 120 inwards, and the sign
// sets which way it turns (0 would be a plain source, 180 a plain sink).
const POINTS = [
  [215, 230, 1.0, 66],
  [520, 690, 0.9, -62],
  [835, 210, 1.2, 114],
  [1010, 760, 0.7, -110],
  [1290, 420, 1.1, 68],
  [1480, 120, 0.8, -116],
  [80, 800, 0.7, 112],
  [1560, 830, 0.8, 72],
].map(([x, y, s, deg]) => ({ x, y, s, cos: Math.cos((deg * Math.PI) / 180), sin: Math.sin((deg * Math.PI) / 180) }));

function field(x, y) {
  let vx = 0.0012;
  let vy = 0.0004;
  for (const p of POINTS) {
    const dx = x - p.x;
    const dy = y - p.y;
    const r2 = dx * dx + dy * dy + 40;
    vx += (p.s * (dx * p.cos - dy * p.sin)) / r2;
    vy += (p.s * (dx * p.sin + dy * p.cos)) / r2;
  }
  const len = Math.hypot(vx, vy) || 1;
  return [vx / len, vy / len];
}

const nearCore = (x, y) => POINTS.some((p) => Math.hypot(x - p.x, y - p.y) < CORE);
const inside = (x, y) => x >= -20 && x <= W + 20 && y >= -20 && y <= H + 20;

// Points already drawn, in buckets, to ask "is anything within d of here?".
const CELL = D_SEP;
const buckets = new Map();
const key = (cx, cy) => cx * 10007 + cy;
function addPoint(x, y, line) {
  const k = key(Math.floor(x / CELL), Math.floor(y / CELL));
  if (!buckets.has(k)) buckets.set(k, []);
  buckets.get(k).push([x, y, line]);
}
function tooClose(x, y, d, self) {
  const cx = Math.floor(x / CELL);
  const cy = Math.floor(y / CELL);
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      const list = buckets.get(key(cx + i, cy + j));
      if (!list) continue;
      for (const [px, py, line] of list) {
        if (line !== self && Math.hypot(px - x, py - y) < d) return true;
      }
    }
  }
  return false;
}

function trace(x0, y0, id) {
  const half = (dir) => {
    const pts = [];
    let x = x0;
    let y = y0;
    for (let i = 0; i < MAX_STEPS; i++) {
      const [ax, ay] = field(x, y);
      const [bx, by] = field(x + ax * STEP * 0.5 * dir, y + ay * STEP * 0.5 * dir);
      x += bx * STEP * dir;
      y += by * STEP * dir;
      if (!inside(x, y) || nearCore(x, y) || tooClose(x, y, D_TEST, id)) break;
      // A vortex would wind forever: stop when the line meets its own start.
      if (i > 40 && Math.hypot(x - x0, y - y0) < STEP * 1.5) break;
      pts.push([x, y]);
    }
    return pts;
  };
  const back = half(-1).reverse();
  return [...back, [x0, y0], ...half(1)];
}

// Seeded, so the drawing never changes between runs.
let seed = 20261226;
const rand = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};

const lines = [];
const queue = [];
for (let i = 0; i < 4000; i++) queue.push([rand() * W, rand() * H]);
// Seeds beside existing lines first give the even spacing; random ones fill gaps.
function accept(x, y) {
  if (!inside(x, y) || nearCore(x, y) || tooClose(x, y, D_SEP, -1)) return;
  const id = lines.length;
  const pts = trace(x, y, id);
  let length = 0;
  for (let i = 1; i < pts.length; i++) length += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  if (length < MIN_LENGTH) return;
  lines.push(pts);
  for (const [px, py] of pts) addPoint(px, py, id);
  for (let i = 0; i < pts.length; i += 6) {
    const [vx, vy] = field(pts[i][0], pts[i][1]);
    queue.unshift([pts[i][0] - vy * D_SEP, pts[i][1] + vx * D_SEP], [pts[i][0] + vy * D_SEP, pts[i][1] - vx * D_SEP]);
  }
}
accept(W / 2, H / 2);
while (queue.length) {
  const [x, y] = queue.shift();
  accept(x, y);
}

// Drop points that sit on the straight line between their neighbours.
function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [ax, ay] = pts[a];
    const [bx, by] = pts[b];
    const len = Math.hypot(bx - ax, by - ay) || 1;
    let worst = 0;
    let at = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / len;
      if (d > worst) {
        worst = d;
        at = i;
      }
    }
    if (worst > tol) {
      keep[at] = 1;
      stack.push([a, at], [at, b]);
    }
  }
  return pts.filter((_, i) => keep[i]);
}

const d = lines
  .map((pts) =>
    simplify(pts, 0.35)
      .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
      .join(""),
  )
  .join("");

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
  `<path d="${d}" fill="none" stroke="#000" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>\n`;

const out = new URL("../public/images/flow-field-wide.svg", import.meta.url);
writeFileSync(out, svg);
console.log(`${lines.length} lines, ${(svg.length / 1024).toFixed(0)} KB`);
