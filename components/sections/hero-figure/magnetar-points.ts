/**
 * The home page hero's figure: a magnetar, built from points and drawn as dots.
 *
 * A neutron star spins about one axis while its magnetic axis is tilted away
 * from it, so the whole magnetosphere wobbles round like a lighthouse. The
 * field lines are a dipole (r = L·sin²θ) sheared in azimuth, which is the
 * twist that sets a magnetar apart. Plasma runs along the lines and two
 * narrow beams leave along the magnetic axis.
 *
 * One colour throughout: the parts differ only in the size and opacity of
 * their dots. Everything here is pure maths (no DOM), shared by the static
 * SVG still and the animated canvas. Nothing is random at frame time.
 */

/** Logical drawing space shared by the SVG and the canvas: a square. */
export const VIEW = 200;
/**
 * Side of the square, centred in the drawing space, that the figure stays
 * inside at every moment. Both renderers fit this square to their box.
 */
export const FIT_BOX = 192;
const CENTER = VIEW / 2;
/** Drawing units per model unit. */
const SCALE = 76;
/** Strength of the perspective: nearer dots spread out and grow a little. */
const PERSPECTIVE = 0.16;

/** Radius of the star, and of the sphere nothing in the figure leaves. */
export const STAR_RADIUS = 0.18;
const MAX_RADIUS = 1.19;

const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/* ---------------------------------------------------------------- tuning */

/** Spin of the star about its own axis, radians per second (one turn in ~13 s). */
const SPIN_RATE = 0.48;
/** Angle between the magnetic axis and the spin axis. */
const OBLIQUITY = 0.5;
/** Lean of the spin axis to the side, and its tilt toward the viewer. */
const VIEW_ROLL = 0.2;
const VIEW_PITCH = 0.42;
/** How far the field lines are sheared in azimuth. */
const TWIST = 0.34;
/** Overall opacity of the dots, set for the dark panel; the canvas eases it in light theme. */
const BRIGHTNESS = 1.2;
/** Overall dot radius. Small, so the field reads as fine lines rather than beads. */
const DOT_SIZE = 0.5;
/** Half-angle of each polar beam. */
const BEAM_ANGLE = 0.115;

/**
 * Dipole shells: reach `L` (the equatorial radius of the line), how many lines
 * go round, and the spacing of the dots along a line. The last shell is open:
 * its lines leave the figure before they can close, and frame the beams.
 */
const SHELLS = [
  { reach: 0.4, lines: 8, spacing: 0.034 },
  { reach: 0.56, lines: 10, spacing: 0.037 },
  { reach: 0.75, lines: 12, spacing: 0.04 },
  { reach: 0.96, lines: 12, spacing: 0.044 },
  { reach: 1.14, lines: 12, spacing: 0.048 },
  { reach: 2.3, lines: 8, spacing: 0.046 },
] as const;
/** Field-line dots are dropped beyond this radius (it trims the open shell). */
const FIELD_LIMIT = 1.12;

const STAR_DOTS = 820;
const HOT_SPOT_DOTS = 44;
const HOT_SPOT_ANGLE = 0.46;
const BEAM_DOTS = 190;
const HALO_DOTS = 220;

/* ----------------------------------------------------------------- types */

export const GROUP_STAR = 0;
export const GROUP_HOT_SPOT = 1;
export const GROUP_FIELD = 2;
export const GROUP_BEAM = 3;
export const GROUP_HALO = 4;

/**
 * A point of the figure. `g` is its group; `x`, `y`, `z` and `a`–`e` are
 * parameters whose meaning depends on the group (see the builders); `line` is
 * the index of its field line, or of the dot within its group.
 */
export interface MagnetarPoint {
  g: number;
  x: number;
  y: number;
  z: number;
  a: number;
  b: number;
  c: number;
  d: number;
  e: number;
  line: number;
}

/** A point after animation and rotation, ready to draw. `light` 0 means hidden. */
export interface PosedPoint {
  x: number;
  y: number;
  z: number;
  /** Brightness multiplier, 1 = neutral, 0 = not drawn. */
  light: number;
  /** Radius multiplier, 1 = neutral. */
  size: number;
}

/** Screen position, radius and opacity of a posed point in the drawing space. */
export interface Dot {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

/** Everything about one moment that all points share, worked out once per frame. */
export interface MagnetarFrame {
  t: number;
  /** Rotations (row-major 3 × 3) taking each local frame to the view. */
  star: Float64Array;
  magnetic: Float64Array;
  halo: Float64Array;
}

export function createPosedPoint(): PosedPoint {
  return { x: 0, y: 0, z: 0, light: 1, size: 1 };
}

export function createDot(): Dot {
  return { cx: 0, cy: 0, r: 0, opacity: 0 };
}

export function createFrame(): MagnetarFrame {
  return {
    t: 0,
    star: new Float64Array(9),
    magnetic: new Float64Array(9),
    halo: new Float64Array(9),
  };
}

/* -------------------------------------------------------------- building */

function point(
  g: number,
  line: number,
  x: number,
  y: number,
  z: number,
  a = 0,
  b = 0,
  c = 0,
  d = 0,
  e = 0,
): MagnetarPoint {
  return { g, x, y, z, a, b, c, d, e, line };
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

/**
 * The crust: an even Fibonacci sphere. `x`,`y`,`z` is the unit normal in the
 * star's frame, `a` a fixed surface pattern (so the spin is visible).
 */
function buildStar(points: MagnetarPoint[]): void {
  for (let i = 0; i < STAR_DOTS; i++) {
    const y = 1 - (2 * (i + 0.5)) / STAR_DOTS;
    const ring = Math.sqrt(1 - y * y);
    const lon = i * GOLDEN_ANGLE;
    const x = ring * Math.cos(lon);
    const z = ring * Math.sin(lon);
    const lat = Math.asin(y);
    const plates = 0.8 + 0.2 * Math.sin(6 * lat + 1.8 * Math.sin(3 * lon)) + 0.1 * Math.sin(2 * lon + 1);
    points.push(point(GROUP_STAR, i, x, y, z, plates));
  }
}

/**
 * Hot spots: a sunflower patch of dots on the surface at each magnetic pole.
 * `x`,`y`,`z` is the unit normal in the magnetic frame, `a` is 1 at the centre
 * of the patch and 0 at its rim, `c` a flicker phase.
 */
function buildHotSpots(points: MagnetarPoint[], random: () => number): void {
  for (const pole of [1, -1]) {
    for (let k = 0; k < HOT_SPOT_DOTS; k++) {
      const fraction = Math.sqrt((k + 0.5) / HOT_SPOT_DOTS);
      const angle = HOT_SPOT_ANGLE * fraction;
      const around = k * GOLDEN_ANGLE;
      points.push(
        point(
          GROUP_HOT_SPOT,
          k,
          Math.sin(angle) * Math.cos(around),
          pole * Math.cos(angle),
          Math.sin(angle) * Math.sin(around),
          1 - fraction,
          0,
          random() * TAU,
        ),
      );
    }
  }
}

/**
 * Field lines, with their dots evenly spaced along each line. Per dot:
 * `x` = sin θ, `y` = cos θ, `z` = radius, `a` = azimuth of the line,
 * `b` = ln tan(θ/2) (how far the twist turns this dot: opposite ways in the
 * two hemispheres, and further the nearer the pole), `c` = position along the
 * line from 0 to 1 (`d` and `e` are unused), and `line` = the line's index. The shell's index is in `shellOf`.
 */
function buildField(points: MagnetarPoint[], random: () => number): void {
  const STEPS = 480;
  const thetas = new Float64Array(STEPS + 1);
  const lengths = new Float64Array(STEPS + 1);
  let line = 0;

  SHELLS.forEach((shell, shellIndex) => {
    // The line leaves the surface where L·sin²θ equals the star's radius.
    const start = Math.asin(Math.sqrt(STAR_RADIUS / shell.reach));
    const span = Math.PI - 2 * start;
    for (let i = 0; i <= STEPS; i++) {
      const theta = start + (span * i) / STEPS;
      thetas[i] = theta;
      if (i > 0) {
        const mid = theta - span / STEPS / 2;
        const speed = shell.reach * Math.sin(mid) * Math.sqrt(1 + 3 * Math.cos(mid) ** 2);
        lengths[i] = lengths[i - 1] + (speed * span) / STEPS;
      }
    }
    const total = lengths[STEPS];
    const count = Math.max(2, Math.round(total / shell.spacing));

    for (let k = 0; k < shell.lines; k++) {
      const azimuth = (TAU * (k + (shellIndex % 2) * 0.5)) / shell.lines;
      const phase = random();
      const speed = (0.13 + 0.1 * random()) * (line % 2 === 0 ? 1 : -1);
      let step = 0;
      for (let j = 0; j < count; j++) {
        const along = (j + 0.5) / count;
        const target = along * total;
        while (step < STEPS - 1 && lengths[step + 1] < target) step++;
        const local = (target - lengths[step]) / (lengths[step + 1] - lengths[step] || 1);
        const theta = thetas[step] + (thetas[step + 1] - thetas[step]) * local;
        const sin = Math.sin(theta);
        const radius = shell.reach * sin * sin;
        if (radius > FIELD_LIMIT) continue;
        points.push(
          point(
            GROUP_FIELD,
            line,
            sin,
            Math.cos(theta),
            radius,
            azimuth,
            Math.log(Math.tan(theta / 2)),
            along,
            phase,
            speed,
          ),
        );
        shellOfLine[line] = shellIndex;
      }
      line++;
    }
  });
}

/** Which shell each field line belongs to, filled in by `buildField`. */
const shellOfLine: number[] = [];

/**
 * Polar beams: particles streaming out along the magnetic axis inside a
 * narrow cone. `y` = which pole, `a` = angle off the axis, `b` = azimuth,
 * `c` = phase, `d` = trips per second, `e` = a brightness of its own.
 */
function buildBeams(points: MagnetarPoint[], random: () => number): void {
  for (const pole of [1, -1]) {
    for (let k = 0; k < BEAM_DOTS; k++) {
      points.push(
        point(
          GROUP_BEAM,
          k,
          0,
          pole,
          0,
          BEAM_ANGLE * Math.pow(random(), 0.75),
          random() * TAU,
          random(),
          0.2 + 0.16 * random(),
          0.7 + 0.5 * random(),
        ),
      );
    }
  }
}

/**
 * Debris: a sparse, slightly flattened cloud far from the star.
 * `x`,`y`,`z` is its position, `a` = brightness, `b` = size, `c` = twinkle
 * phase, `d` = twinkle rate.
 */
function buildHalo(points: MagnetarPoint[], random: () => number): void {
  for (let i = 0; i < HALO_DOTS; i++) {
    const u = random() * 2 - 1;
    const around = random() * TAU;
    const ring = Math.sqrt(1 - u * u);
    let x = ring * Math.cos(around);
    let y = u * 0.6;
    let z = ring * Math.sin(around);
    const norm = Math.hypot(x, y, z) || 1;
    const radius = 0.6 + (MAX_RADIUS - 0.62) * Math.pow(random(), 0.7);
    x = (x / norm) * radius;
    y = (y / norm) * radius;
    z = (z / norm) * radius;
    points.push(
      point(
        GROUP_HALO,
        i,
        x,
        y,
        z,
        0.28 + 0.3 * random(),
        0.55 + 0.55 * random(),
        random() * TAU,
        0.4 + 0.9 * random(),
      ),
    );
  }
}

let cache: MagnetarPoint[] | null = null;

/** Every point of the figure. Built once; the same on the server and in the browser. */
export function magnetarPoints(): MagnetarPoint[] {
  if (!cache) {
    const points: MagnetarPoint[] = [];
    const random = seeded(1054);
    shellOfLine.length = 0;
    buildHalo(points, random);
    buildField(points, random);
    buildBeams(points, random);
    buildStar(points);
    buildHotSpots(points, random);
    cache = points;
  }
  return cache;
}

/** The moment the still version shows: chosen so the dipole is seen side-on, where it reads best. */
export const STILL_TIME = 20;

/**
 * The thinned set of points the static SVG draws: the whole star, a quarter
 * of the field lines with every other dot, a fraction of the beams and the
 * debris, and nothing that is hidden at that moment, so the server's HTML
 * stays small.
 */
export function stillPoints(): MagnetarPoint[] {
  const frame = frameAt(STILL_TIME, createFrame());
  const posed = createPosedPoint();
  let line = -1;
  let alongLine = 0;
  return magnetarPoints().filter((p) => {
    let keep = false;
    switch (p.g) {
      case GROUP_STAR:
        keep = true;
        break;
      case GROUP_HOT_SPOT:
        keep = p.line % 3 === 0;
        break;
      case GROUP_FIELD:
        // A line's dots follow one another in the list.
        if (p.line !== line) {
          line = p.line;
          alongLine = 0;
        }
        keep = p.line % 4 === 0 && alongLine++ % 2 === 0;
        break;
      case GROUP_BEAM:
      case GROUP_HALO:
        keep = p.line % 5 === 0;
        break;
    }
    if (!keep) return false;
    posePoint(p, frame, posed);
    return posed.light > 0;
  });
}

/* ---------------------------------------------------------------- posing */

function rotationY(angle: number, out: Float64Array): void {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  out[0] = c;
  out[1] = 0;
  out[2] = s;
  out[3] = 0;
  out[4] = 1;
  out[5] = 0;
  out[6] = -s;
  out[7] = 0;
  out[8] = c;
}

function rotationX(angle: number, out: Float64Array): void {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  out[0] = 1;
  out[1] = 0;
  out[2] = 0;
  out[3] = 0;
  out[4] = c;
  out[5] = -s;
  out[6] = 0;
  out[7] = s;
  out[8] = c;
}

function rotationZ(angle: number, out: Float64Array): void {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  out[0] = c;
  out[1] = -s;
  out[2] = 0;
  out[3] = s;
  out[4] = c;
  out[5] = 0;
  out[6] = 0;
  out[7] = 0;
  out[8] = 1;
}

/** out = a · b. `out` must not be `a` or `b`. */
function multiply(a: Float64Array, b: Float64Array, out: Float64Array): void {
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      out[row * 3 + col] =
        a[row * 3] * b[col] + a[row * 3 + 1] * b[3 + col] + a[row * 3 + 2] * b[6 + col];
    }
  }
}

// Scratch matrices, reused every frame.
const scratchA = new Float64Array(9);
const scratchB = new Float64Array(9);
const scratchC = new Float64Array(9);
const view = new Float64Array(9);

/** Direction the star is lit from (a unit vector in the view's frame). */
const LIGHT = (() => {
  const x = -0.5;
  const y = 0.55;
  const z = 0.67;
  const norm = Math.hypot(x, y, z);
  return [x / norm, y / norm, z / norm] as const;
})();

/**
 * Works out everything the points share at time `t` (seconds). The view is
 * fixed; the star spins, and the field, beams and hot spots turn with it
 * about the tilted magnetic axis.
 */
export function frameAt(t: number, frame: MagnetarFrame): MagnetarFrame {
  frame.t = t;

  rotationZ(VIEW_ROLL, scratchA);
  rotationX(VIEW_PITCH, scratchB);
  multiply(scratchB, scratchA, view);

  rotationY(t * SPIN_RATE + 0.7, scratchA);
  multiply(view, scratchA, frame.star);
  rotationZ(OBLIQUITY, scratchB);
  multiply(frame.star, scratchB, frame.magnetic);
  rotationY(-t * 0.045, scratchA);
  multiply(view, scratchA, frame.halo);
  return frame;
}

/** Writes the animated, rotated position of `p` in `frame` into `out`. */
export function posePoint(p: MagnetarPoint, frame: MagnetarFrame, out: PosedPoint): void {
  const t = frame.t;
  let m = frame.magnetic;
  let x = 0;
  let y = 0;
  let z = 0;
  let light = 1;
  let size = 1;

  switch (p.g) {
    case GROUP_STAR: {
      m = frame.star;
      x = p.x * STAR_RADIUS;
      y = p.y * STAR_RADIUS;
      z = p.z * STAR_RADIUS;
      break;
    }
    case GROUP_HOT_SPOT: {
      const radius = STAR_RADIUS * 1.02;
      x = p.x * radius;
      y = p.y * radius;
      z = p.z * radius;
      // Told apart from the crust by size and brightness alone.
      light = (1.5 + 0.9 * p.a) * (0.82 + 0.22 * Math.sin(t * 2.6 + p.c));
      size = 1.35 + 0.45 * p.a;
      break;
    }
    case GROUP_FIELD: {
      const radius = p.z;
      const azimuth = p.a + TWIST * p.b;
      const flat = radius * p.x;
      x = flat * Math.cos(azimuth);
      y = radius * p.y;
      z = flat * Math.sin(azimuth);

      // Evenly lit: the lines turn with the star but do not pulse.
      const shell = shellOfLine[p.line] ?? 0;
      light = shell === SHELLS.length - 1 ? 0.42 : 0.66 - 0.05 * shell;
      size = 0.82;
      break;
    }
    case GROUP_BEAM: {
      const run = t * p.d + p.c;
      const along = run - Math.floor(run);
      const distance = STAR_RADIUS * 1.05 + along * (MAX_RADIUS - 0.01 - STAR_RADIUS * 1.05);
      // The stream winds round the axis as it leaves.
      const around = p.b + along * 3.2 + t * 0.5;
      const spread = Math.sin(p.a);
      x = distance * spread * Math.cos(around);
      y = distance * Math.cos(p.a) * p.y;
      z = distance * spread * Math.sin(around);
      const fade = (1 - along) * Math.sqrt(1 - along);
      light = p.e * (0.12 + 1.6 * fade);
      size = 1.15 - 0.5 * along;
      break;
    }
    default: {
      m = frame.halo;
      x = p.x;
      y = p.y;
      z = p.z;
      light = p.a * (0.75 + 0.35 * Math.sin(t * p.d + p.c));
      size = p.b;
    }
  }

  const vx = m[0] * x + m[1] * y + m[2] * z;
  const vy = m[3] * x + m[4] * y + m[5] * z;
  const vz = m[6] * x + m[7] * y + m[8] * z;

  if (p.g === GROUP_STAR) {
    if (vz < -0.004) {
      light = 0;
    } else {
      // Lit from one side, so the ball reads as a ball; the crust's pattern
      // turns with the spin.
      const lambert = Math.max(
        0,
        (vx * LIGHT[0] + vy * LIGHT[1] + vz * LIGHT[2]) / STAR_RADIUS,
      );
      light = (0.42 + 1.3 * lambert) * p.a;
      size = 1.12;
    }
  } else if (p.g === GROUP_HOT_SPOT) {
    if (vz < 0.004) light = 0;
  } else if (vz < 0 && vx * vx + vy * vy < STAR_RADIUS * STAR_RADIUS * 0.94) {
    // Behind the star: the star is solid, so it hides what is behind it.
    light = 0;
  }

  out.x = vx;
  out.y = vy;
  out.z = vz;
  out.light = light;
  out.size = size;
}

/** Writes the screen position, radius and opacity of a posed point into `out`. */
export function dotOf(p: PosedPoint, out: Dot): Dot {
  const perspective = 1 / (1 - p.z * PERSPECTIVE);
  const depth = (Math.max(-1, Math.min(1, p.z / MAX_RADIUS)) + 1) / 2;
  out.cx = CENTER + p.x * SCALE * perspective;
  out.cy = CENTER - p.y * SCALE * perspective;
  out.r = (0.3 + 0.3 * depth) * p.size * perspective * DOT_SIZE;
  out.opacity = p.light <= 0 ? 0 : Math.min(1, Math.max(0.04, (0.3 + 0.7 * depth) * p.light * BRIGHTNESS));
  return out;
}
