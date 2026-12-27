/**
 * Prepares the wormhole playground's space images from their sources:
 *
 *   tsx scripts/playgrounds/wormhole-images.ts <folder with the sources>
 *
 * The sources, their authors and licences: components/playgrounds/wormhole/SOURCES.md.
 * Needs ffmpeg, for the sky map's EXR file. Both skies come out as
 * latitude–longitude maps of the playground's own directions.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { cross, dot, normalize, type Vec3 } from "@/components/playgrounds/wormhole/vec";

const require = createRequire(import.meta.url);
// sharp comes with Next.js.
const sharp = createRequire(require.resolve("next/package.json"))("sharp");
const OUT = "public/images/play/wormhole";
const W = 4096;
const H = 2048;

interface Picture {
  width: number;
  height: number;
  /** Red, green and blue, 0 to 1. */
  at: (x: number, y: number, c: number) => number;
}

/** Between the four nearest pixels; x wraps round if asked to. */
function sample(p: Picture, x: number, y: number, c: number, wrap: boolean): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const px = (i: number) => (wrap ? ((i % p.width) + p.width) % p.width : Math.min(p.width - 1, Math.max(0, i)));
  const py = (i: number) => Math.min(p.height - 1, Math.max(0, i));
  const fx = x - x0;
  const fy = y - y0;
  const top = p.at(px(x0), py(y0), c) * (1 - fx) + p.at(px(x0 + 1), py(y0), c) * fx;
  const low = p.at(px(x0), py(y0 + 1), c) * (1 - fx) + p.at(px(x0 + 1), py(y0 + 1), c) * fx;
  return top * (1 - fy) + low * fy;
}

/** Dim light is averaged over a few pixels: the faintest stars are noise when magnified. */
function soft(p: Picture, x: number, y: number, c: number): number {
  let sum = 0;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) sum += sample(p, x + i * 1.4, y + j * 1.4, c, true);
  const mean = sum / 9;
  const keep = Math.min(1, Math.max(0, (mean - 0.03) / 0.09));
  return mean + (sample(p, x, y, c, true) - mean) * keep;
}

/** A map whose pixel in direction d is `colour(d)`; the same layout as `skyUv` in sky-shader.ts. */
async function bake(name: string, quality: number, colour: (d: Vec3) => [number, number, number]) {
  const out = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) {
    const polar = ((y + 0.5) / H) * Math.PI;
    for (let x = 0; x < W; x++) {
      const lon = ((x + 0.5) / W - 0.5) * 2 * Math.PI;
      const s = Math.sin(polar);
      const rgb = colour([s * Math.cos(lon), Math.cos(polar), s * Math.sin(lon)]);
      for (let c = 0; c < 3; c++) out[(y * W + x) * 3 + c] = Math.round(255 * Math.min(1, Math.max(0, rgb[c])));
    }
  }
  const image = sharp(out, { raw: { width: W, height: H, channels: 3 } });
  await image.clone().webp({ quality, effort: 6 }).toFile(join(OUT, `${name}.webp`));
  await image.clone().resize(W / 2, H / 2).webp({ quality: quality + 4, effort: 6 }).toFile(join(OUT, `${name}-small.webp`));
}

/** NASA's Milky Way map, turned so that its middle is behind the wormhole when the story starts. */
async function ourSky(from: string) {
  const raw = execFileSync(
    "ffmpeg",
    ["-v", "error", "-i", join(from, "milkyway_2020_4k.exr"), "-f", "rawvideo", "-pix_fmt", "gbrpf32le", "-"],
    { maxBuffer: 2 ** 28 },
  );
  const f = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
  const plane = [2, 0, 1];
  const map: Picture = { width: W, height: H, at: (x, y, c) => f[plane[c] * W * H + y * W + x] };
  const rad = Math.PI / 180;
  const equatorial = (ra: number, dec: number): Vec3 => [Math.cos(dec * rad) * Math.cos(ra * rad), Math.cos(dec * rad) * Math.sin(ra * rad), Math.sin(dec * rad)];
  // The galaxy's north pole and centre, on the map and in the playground.
  const poleMap = equatorial(192.859, 27.128);
  const midMap = equatorial(266.405, -28.936);
  const eastMap = cross(poleMap, midMap);
  const pole = normalize([0.42, 0.86, -0.3]);
  const towards: Vec3 = [0.15, 0, -1];
  const k = dot(towards, pole);
  const mid = normalize([towards[0] - k * pole[0], towards[1] - k * pole[1], towards[2] - k * pole[2]]);
  const east = cross(pole, mid);
  const tint = [0.93, 0.98, 1.1];
  await bake("our-sky", 88, (d) => {
    const a = dot(d, mid);
    const b = dot(d, east);
    const c = dot(d, pole);
    const e = [0, 1, 2].map((i) => a * midMap[i] + b * eastMap[i] + c * poleMap[i]);
    // Right ascension grows to the left on the map, from its middle.
    const u = 0.5 - Math.atan2(e[1], e[0]) / (2 * Math.PI);
    const v = Math.acos(Math.min(1, Math.max(-1, e[2]))) / Math.PI;
    return [0, 1, 2].map((i) => {
      const light = Math.max(0, soft(map, u * W - 0.5, v * H - 0.5, i) - 0.011);
      return (1 - Math.exp(-light * 3)) ** 0.86 * tint[i] + [0.010, 0.016, 0.034][i];
    }) as [number, number, number];
  });
}

/** Smooth random numbers from 0 to 1, for the edge between the two halves. */
function noise(p: Vec3): number {
  const h = (x: number, y: number, z: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const [x, y, z] = p.map(Math.floor);
  const [u, v, w] = p.map((q) => (q - Math.floor(q)) ** 2 * (3 - 2 * (q - Math.floor(q))));
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    const [dx, dy, dz] = [i & 1, (i >> 1) & 1, i >> 2];
    sum += h(x + dx, y + dy, z + dz) * (dx ? u : 1 - u) * (dy ? v : 1 - v) * (dz ? w : 1 - w);
  }
  return sum;
}
const cloud = (d: Vec3) =>
  [3, 7, 15, 31].reduce((sum, f, i) => sum + noise([d[0] * f + 9, d[1] * f + 5, d[2] * f + 2]) / 2 ** (i + 1), 0) / 0.9375;

/** Hubble's Carina Nebula wrapped round the sky: one half of the picture on each side. */
async function otherSky(from: string) {
  const { data, info } = await sharp(join(from, "carina12k.jpg"), { limitInputPixels: false }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const map: Picture = { width: info.width, height: info.height, at: (x, y, c) => data[(y * info.width + x) * 3 + c] / 255 };
  // Straight through the throat when the story starts.
  const ahead = normalize([0.39, 0.1, 0.92]);
  const right = normalize(cross(ahead, [0, 1, 0]));
  const up = cross(right, ahead);
  /** Reach of each half from its middle, in tan(θ/2): a little past the edge between them. */
  const REACH = 1.27;
  const half = info.height / 2;
  const side = (d: Vec3, sign: 1 | -1, i: number) => {
    const z = 1 + sign * dot(d, ahead);
    // Both sides share one set of directions, so this side is seen as in a mirror.
    const x = (-sign * dot(d, right)) / z / REACH;
    const y = dot(d, up) / z / REACH;
    const middle = sign > 0 ? half : info.width - half;
    return sample(map, middle + x * half, half - y * half, i, false);
  };
  await bake("other-sky", 80, (d) => {
    const edge = dot(d, ahead) + (cloud(d) - 0.5) * 0.36;
    const t = Math.min(1, Math.max(0, (edge + 0.07) / 0.14));
    const k = t * t * (3 - 2 * t);
    const rgb = [0, 1, 2].map((i) => (k > 0 ? side(d, 1, i) * k : 0) + (k < 1 ? side(d, -1, i) * (1 - k) : 0));
    const grey = 0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2];
    return rgb.map((v, i) => Math.max(0, grey + (v - grey) * 1.18) ** 1.45 * [1.02, 0.92, 0.9][i]) as [number, number, number];
  });
}

async function planets(from: string) {
  const clouds = await sharp(join(from, "2k_earth_clouds.jpg")).greyscale().raw().toBuffer();
  const { data, info } = await sharp(join(from, "2k_earth_daymap.jpg")).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < info.width * info.height; i++) {
    const cover = Math.min(1, (clouds[i] / 255) * 1.1);
    for (let c = 0; c < 3; c++) data[i * 3 + c] = data[i * 3 + c] * (1 - cover) + 246 * cover;
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ quality: 78, effort: 6 }).toFile(join(OUT, "earth.webp"));
  await sharp(join(from, "2k_mars.jpg")).webp({ quality: 76, effort: 6 }).toFile(join(OUT, "mars.webp"));
  await sharp(join(from, "2k_saturn.jpg")).resize(1024, 512).webp({ quality: 86, effort: 6 }).toFile(join(OUT, "saturn.webp"));

  // One line is enough for the rings. Clear parts get the rings' own colour, or they would bleed white.
  const ring = await sharp(join(from, "2k_saturn_ring_alpha.png")).ensureAlpha().extract({ left: 0, top: 60, width: 2048, height: 1 }).raw().toBuffer();
  const strip = Buffer.alloc(2048 * 4 * 4);
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 2048; x++) {
      const a = ring[x * 4 + 3];
      const rgb = a > 8 ? [ring[x * 4], ring[x * 4 + 1], ring[x * 4 + 2]] : [170, 155, 135];
      strip.set([...rgb, a], (y * 2048 + x) * 4);
    }
  }
  await sharp(strip, { raw: { width: 2048, height: 4, channels: 4 } }).webp({ lossless: true, exact: true }).toFile(join(OUT, "saturn-rings.webp"));
}

async function main() {
  const from = process.argv[2];
  if (!from) throw new Error("Give the folder with the source files.");
  mkdirSync(OUT, { recursive: true });
  const only = process.argv[3];
  if (!only || only === "planets") await planets(from);
  if (!only || only === "ours") await ourSky(from);
  if (!only || only === "other") await otherSky(from);
}

void main();
