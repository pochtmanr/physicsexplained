/**
 * Dot-particle figures for the landing page's branch cards: one small 3D
 * sculpture per branch of physics, built from points and drawn as dots.
 *
 * Everything here is pure maths (no DOM), shared by the static SVG fallback
 * and the animated canvas.
 */

export const BRANCH_FIGURE_KINDS = [
  "classical-mechanics",
  "electromagnetism",
  "relativity",
  "thermodynamics",
  "quantum",
  "modern-physics",
] as const;

export type BranchFigureKind = (typeof BRANCH_FIGURE_KINDS)[number];

export function isBranchFigureKind(value: string): value is BranchFigureKind {
  return (BRANCH_FIGURE_KINDS as readonly string[]).includes(value);
}

/** A point of a figure. `g` is a group within the figure; `a`, `b`, `c` are per-group parameters. */
export interface FigurePoint {
  x: number;
  y: number;
  z: number;
  g: number;
  a: number;
  b: number;
  c: number;
}

/** A point after animation and rotation, ready to draw. */
export interface PosedPoint {
  x: number;
  y: number;
  z: number;
  /** Brightness multiplier, 1 = neutral. */
  light: number;
  /** Radius multiplier, 1 = neutral. */
  size: number;
}

/** Logical drawing space shared by the SVG and the canvas. */
export const VIEW_W = 140;
export const VIEW_H = 100;
/**
 * Side of the square, centred in the drawing space, that every figure stays
 * inside at every moment. Both renderers fit this square to their box, so a
 * figure fills a box of any shape without being stretched.
 */
export const FIT_BOX = 96;
const CENTER_X = VIEW_W / 2;
const CENTER_Y = VIEW_H / 2;
const SCALE = 40;

const TAU = Math.PI * 2;

function point(x: number, y: number, z: number, g = 0, a = 0, b = 0, c = 0): FigurePoint {
  return { x, y, z, g, a, b, c };
}

/** Small deterministic generator, so server and client build identical figures. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Latitude/longitude dots on a sphere. */
function sphere(radius: number, rows: number, perRow: number, g = 0): FigurePoint[] {
  const points: FigurePoint[] = [];
  for (let i = 0; i < rows; i++) {
    const lat = -Math.PI / 2 + (Math.PI * (i + 0.5)) / rows;
    const count = Math.max(1, Math.round(perRow * Math.cos(lat)));
    for (let j = 0; j < count; j++) {
      const lon = (TAU * (j + (i % 2) * 0.5)) / count;
      points.push(
        point(
          radius * Math.cos(lat) * Math.cos(lon),
          radius * Math.sin(lat),
          radius * Math.cos(lat) * Math.sin(lon),
          g,
        ),
      );
    }
  }
  return points;
}

/** Peaks at 1 when `delta` is a multiple of 2π; `sharpness` narrows the peak. */
function band(delta: number, sharpness: number): number {
  return Math.pow((1 + Math.cos(delta)) / 2, sharpness);
}

/** Triangle wave with range [-1, 1]: a particle bouncing between two walls. */
function bounce(s: number): number {
  const m = (((s + 1) % 4) + 4) % 4;
  return m < 2 ? m - 1 : 3 - m;
}

const ORBIT_A = 0.95;
const ORBIT_B = 0.62;

function buildClassical(): FigurePoint[] {
  // A central body, an elliptical orbit, and a planet that rides it.
  const points = sphere(0.3, 14, 28, 0);
  for (let i = 0; i < 150; i++) points.push(point(0, 0, 0, 1, (TAU * i) / 150));
  for (const p of sphere(0.085, 6, 10, 2)) points.push(p);
  return points;
}

function buildElectromagnetism(): FigurePoint[] {
  // Dipole field lines, r = L·sin²θ, around a small core.
  const points = sphere(0.12, 7, 13, 0);
  const shells = [0.55, 0.8, 1.05];
  for (const reach of shells) {
    for (let k = 0; k < 10; k++) {
      const phi = (TAU * k) / 10;
      for (let j = 0; j <= 30; j++) {
        const theta = 0.2 + ((Math.PI - 0.4) * j) / 30;
        const r = reach * Math.sin(theta) ** 2;
        if (r < 0.15) continue;
        points.push(
          point(
            r * Math.sin(theta) * Math.cos(phi),
            r * Math.cos(theta),
            r * Math.sin(theta) * Math.sin(phi),
            1,
            theta,
          ),
        );
      }
    }
  }
  return points;
}

function buildRelativity(): FigurePoint[] {
  // A light cone: past and future meeting at one event, with a worldline through it.
  const points: FigurePoint[] = [point(0, 0, 0, 0)];
  for (let i = -13; i <= 13; i++) {
    if (i === 0) continue;
    const y = (i / 13) * 0.9;
    const radius = Math.abs(y) * 0.88;
    const count = Math.max(8, Math.round(50 * Math.abs(y)));
    for (let j = 0; j < count; j++) {
      const angle = (TAU * (j + (i % 2) * 0.5)) / count;
      points.push(point(radius * Math.cos(angle), y, radius * Math.sin(angle), 1, Math.abs(y)));
    }
  }
  for (let i = -16; i <= 16; i++) {
    if (i !== 0) points.push(point(0, (i / 16) * 0.9, 0, 2));
  }
  return points;
}

function buildThermodynamics(): FigurePoint[] {
  // Gas in a box: the cube's edges, and particles bouncing inside it.
  const points: FigurePoint[] = [];
  const h = 0.62;
  const steps = 14;
  for (let axis = 0; axis < 3; axis++) {
    for (const u of [-h, h]) {
      for (const v of [-h, h]) {
        for (let i = 0; i <= steps; i++) {
          const w = -h + (2 * h * i) / steps;
          if (axis === 0) points.push(point(w, u, v, 0));
          else if (axis === 1) points.push(point(u, w, v, 0));
          else points.push(point(u, v, w, 0));
        }
      }
    }
  }
  const random = seeded(41);
  for (let i = 0; i < 96; i++) {
    points.push(
      point(
        random() * 2 - 1,
        random() * 2 - 1,
        random() * 2 - 1,
        1,
        (random() - 0.5) * 0.9,
        (random() - 0.5) * 0.9,
        (random() - 0.5) * 0.9,
      ),
    );
  }
  return points;
}

function buildQuantum(): FigurePoint[] {
  // A 2p orbital: a cloud of dots drawn from |ψ|² ∝ y²·e^(−r/a), with its nodal ring.
  const points: FigurePoint[] = [];
  const random = seeded(7);
  const a = 0.17;
  const peak = (2 * a) ** 2 * Math.exp(-2);
  let guard = 0;
  while (points.length < 540 && guard++ < 400000) {
    const x = random() * 2 - 1;
    const y = random() * 2 - 1;
    const z = random() * 2 - 1;
    const r = Math.hypot(x, y, z);
    if (r > 1) continue;
    if (random() * peak > y * y * Math.exp(-r / a)) continue;
    points.push(point(x, y, z, 1, random()));
  }
  for (let i = 0; i < 52; i++) {
    const angle = (TAU * i) / 52;
    points.push(point(0.5 * Math.cos(angle), 0, 0.5 * Math.sin(angle), 0));
  }
  return points;
}

function buildModern(): FigurePoint[] {
  // The atom: a nucleus and three electron orbits.
  const points: FigurePoint[] = [];
  for (let i = 0; i < 24; i++) {
    const y = 1 - (2 * (i + 0.5)) / 24;
    const r = Math.sqrt(1 - y * y);
    const angle = i * 2.399963;
    points.push(point(0.13 * r * Math.cos(angle), 0.13 * y, 0.13 * r * Math.sin(angle), 0));
  }
  for (let k = 0; k < 3; k++) {
    const tilt = (Math.PI / 3) * k + Math.PI / 6;
    for (let i = 0; i < 84; i++) {
      const angle = (TAU * i) / 84;
      const x = 0.92 * Math.cos(angle);
      const z = 0.92 * Math.sin(angle);
      points.push(point(x * Math.cos(tilt), x * Math.sin(tilt), z, 1 + k, angle));
    }
  }
  return points;
}

const BUILDERS: Record<BranchFigureKind, () => FigurePoint[]> = {
  "classical-mechanics": buildClassical,
  electromagnetism: buildElectromagnetism,
  relativity: buildRelativity,
  thermodynamics: buildThermodynamics,
  quantum: buildQuantum,
  "modern-physics": buildModern,
};

const cache = new Map<BranchFigureKind, FigurePoint[]>();

export function figurePoints(kind: BranchFigureKind): FigurePoint[] {
  let points = cache.get(kind);
  if (!points) {
    points = BUILDERS[kind]();
    cache.set(kind, points);
  }
  return points;
}

/** How fast each figure turns about its vertical axis, in radians per second. */
const SPIN: Record<BranchFigureKind, number> = {
  "classical-mechanics": 0.12,
  electromagnetism: 0.2,
  relativity: 0.16,
  thermodynamics: 0.14,
  quantum: 0.18,
  "modern-physics": 0.15,
};

/** Forward tilt of each figure, in radians, so its depth reads at a glance. */
const TILT: Record<BranchFigureKind, number> = {
  "classical-mechanics": 0.5,
  electromagnetism: 0.3,
  relativity: 0.32,
  thermodynamics: 0.36,
  quantum: 0.28,
  "modern-physics": 0.3,
};

/** Writes the animated, rotated position of `p` at time `t` (seconds) into `out`. */
export function posePoint(kind: BranchFigureKind, p: FigurePoint, t: number, out: PosedPoint): void {
  let x = p.x;
  let y = p.y;
  let z = p.z;
  let light = 1;
  let size = 1;

  switch (kind) {
    case "classical-mechanics": {
      const planet = t * 0.9;
      if (p.g === 1) {
        x = ORBIT_A * Math.cos(p.a);
        z = ORBIT_B * Math.sin(p.a);
        // The stretch of orbit just behind the planet glows, like a wake.
        light = 0.5 + 0.8 * band(p.a - planet + 0.35, 10);
      } else if (p.g === 2) {
        x += ORBIT_A * Math.cos(planet);
        z += ORBIT_B * Math.sin(planet);
        light = 1.4;
        size = 1.15;
      }
      break;
    }
    case "electromagnetism": {
      if (p.g === 1) {
        // A pulse runs along every field line from pole to pole.
        const pulse = band(p.a * 2 - t * 1.6, 6);
        light = 0.5 + 0.8 * pulse;
        size = 1 + 0.25 * pulse;
      } else {
        light = 1.3;
      }
      break;
    }
    case "relativity": {
      if (p.g === 1) {
        // A flash leaves the event at the apex and spreads along both cones.
        const front = (t * 0.32) % 1.2;
        const d = p.a - front;
        const flash = Math.exp(-(d * d) / 0.012);
        light = 0.5 + 0.9 * flash;
        size = 1 + 0.3 * flash;
      } else if (p.g === 2) {
        light = 0.6;
        size = 0.85;
      } else {
        light = 1.5;
        size = 1.7;
      }
      break;
    }
    case "thermodynamics": {
      if (p.g === 1) {
        x = bounce(p.x + p.a * t) * 0.54;
        y = bounce(p.y + p.b * t) * 0.54;
        z = bounce(p.z + p.c * t) * 0.54;
        light = 1.25;
        size = 1.25;
      } else {
        light = 0.7;
        size = 0.85;
      }
      break;
    }
    case "quantum": {
      if (p.g === 1) {
        // The two lobes carry opposite phase, so they brighten in turn.
        const breathe = 1 + 0.05 * Math.sin(t * 0.9);
        x *= breathe;
        y *= breathe;
        z *= breathe;
        light = 0.85 + 0.35 * Math.sin(t * 1.1) * Math.sign(p.y) + 0.2 * Math.sin(t * 2.3 + p.a * TAU);
      } else {
        light = 0.5;
        size = 0.85;
      }
      break;
    }
    case "modern-physics": {
      if (p.g === 0) {
        light = 1.4;
        size = 1.2;
      } else {
        // One bright electron runs round each orbit.
        const k = p.g - 1;
        const electron = band(p.a - t * (1.1 + 0.3 * k) - k * 2.1, 14);
        light = 0.45 + 1.1 * electron;
        size = 0.9 + 0.8 * electron;
      }
      break;
    }
  }

  const angle = t * SPIN[kind] + 0.6;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const rx = x * cos + z * sin;
  const rz = z * cos - x * sin;

  const tilt = TILT[kind] + 0.06 * Math.sin(t * 0.4);
  const tiltCos = Math.cos(tilt);
  const tiltSin = Math.sin(tilt);

  out.x = rx;
  out.y = y * tiltCos - rz * tiltSin;
  out.z = y * tiltSin + rz * tiltCos;
  out.light = light;
  out.size = size;
}

/** Screen position, radius and opacity of a posed point in the 140 × 100 drawing space. */
export function dotOf(p: PosedPoint): { cx: number; cy: number; r: number; opacity: number } {
  const depth = Math.max(-1, Math.min(1, p.z)) + 1;
  return {
    cx: CENTER_X + p.x * SCALE,
    cy: CENTER_Y - p.y * SCALE,
    // Fine dots, matched to the hero's magnetar.
    r: (0.33 + depth * 0.08) * p.size,
    opacity: Math.min(1, Math.max(0.12, (0.22 + depth * 0.3) * p.light)),
  };
}
