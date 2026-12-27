/**
 * Draws stills of the wormhole playground with its own shader and ray table, on
 * this Mac's GPU through Metal. No browser.
 *
 *   tsx scripts/playgrounds/render-wormhole.ts            the card and share pictures
 *   tsx scripts/playgrounds/render-wormhole.ts <dir>      every view in VIEWS, as PNG, to look at
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BUOY_OTHER, BUOY_OURS, eyeCamera } from "@/components/playgrounds/wormhole/camera";
import { EYE_BODY, EYE_IMAGES, EYE_UNIFORMS } from "@/components/playgrounds/wormhole/sky-shader";
import { bridgeCameraRadius, buildBridgeTable } from "@/components/playgrounds/wormhole/bridge";
import { HALF, buildRayTable, type RayTable } from "@/components/playgrounds/wormhole/ray-table";
import type { WormholeKind } from "@/components/playgrounds/wormhole/physics";

// sharp comes with Next.js.
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve("next/package.json"))("sharp");

const FATE = { ours: 0, other: 1, captured: 2 } as const;
/** Each output pixel is the mean of SS × SS. */
const SS = 3;

interface View {
  kind: WormholeKind;
  a: number;
  width: number;
  l: number;
  yaw: number;
  elevation: number;
  lookYaw?: number;
  lookPitch?: number;
  fov?: number;
  /** Without the images, as it looks until they come. */
  drawn?: boolean;
  /** Grid, rings, markers. */
  show?: [number, number, number];
}

const CARD: View = { kind: "film", a: 0.005, width: 0.05, l: 3.3, yaw: 0.62, elevation: 0.2, fov: 44, lookYaw: -0.1 };

const VIEWS: Record<string, View> = {
  card: CARD,
  start: { ...CARD, l: 6, yaw: 0.4, elevation: 0.12, lookYaw: 0, fov: 50 },
  lensing: { ...CARD, l: 6, width: 0.9, lookYaw: 0, fov: 50, show: [1, 0, 1] },
  long: { ...CARD, a: 3, l: 6.5, lookYaw: 0, fov: 40, show: [0, 1, 1] },
  middle: { ...CARD, a: 3, l: 0, lookYaw: Math.PI / 2, fov: 90, show: [0, 1, 0] },
  leaving: { ...CARD, l: -4, lookYaw: Math.PI, fov: 60, show: [0, 0, 1] },
  ellis: { ...CARD, kind: "ellis", l: 5, lookYaw: 0, fov: 60 },
  drawn: { ...CARD, l: 6, lookYaw: -0.1, fov: 50, show: [0, 0, 1], drawn: true },
  earth: { ...CARD, l: 8, yaw: 1.17, elevation: 0.1, lookYaw: 0.5, fov: 24, show: [0, 0, 1] },
  mars: { ...CARD, l: -3, yaw: 0.857, elevation: -0.12, lookYaw: 0, fov: 40, show: [0, 0, 1] },
  saturn: { ...CARD, l: 8, yaw: 1.437, elevation: 0, lookYaw: 0.5, fov: 24 },
  bridge: { ...CARD, kind: "bridge", l: 5, lookYaw: 0, fov: 50, show: [1, 0, 0] },
};

function metalSource(): string {
  const type = { float: "float", vec2: "float2", vec3: "packed_float3", vec4: "float4" };
  const fields = EYE_UNIFORMS.map(([name, t]) => ({ name, t }));
  return `#include <metal_stdlib>
using namespace metal;
#define vec2 float2
#define vec3 float3
#define vec4 float4
#define FETCH(i) uTable.read(uint2(uint(i), 0))
constexpr sampler maps(s_address::repeat, t_address::clamp_to_edge, filter::linear, mip_filter::linear);
${EYE_IMAGES.map(([id, name]) => `#define TEX_${id}(at, size) ${name}.sample(maps, at, level(size))`).join("\n")}
inline float atan(float y, float x) { return atan2(y, x); }
struct U { ${fields.map((f) => `${type[f.t]} ${f.name};`).join(" ")} };
struct Eye {
  texture2d<float, access::read> uTable;
  ${EYE_IMAGES.map(([, name]) => `texture2d<float> ${name};`).join("\n  ")}
  ${fields.map((f) => `${f.t} ${f.name};`).join("\n  ")}
  ${EYE_BODY}
};
kernel void still(constant float *raw [[buffer(0)]], texture2d<float, access::read> table [[texture(0)]],
                  texture2d<float, access::write> target [[texture(1)]],
                  ${EYE_IMAGES.map(([, name], i) => `texture2d<float> ${name} [[texture(${i + 2})]],`).join(" ")}
                  uint2 at [[thread_position_in_grid]]) {
  Eye e;
  e.uTable = table;
  ${EYE_IMAGES.map(([, name]) => `e.${name} = ${name};`).join(" ")}
  ${(() => {
    let i = 0;
    return fields
      .map((f) => {
        const n = { float: 1, vec2: 2, vec3: 3, vec4: 4 }[f.t];
        const read = Array.from({ length: n }, (_, k) => `raw[${i + k}]`).join(", ");
        i += n;
        return `e.${f.name} = ${n === 1 ? read : `${f.t}(${read})`};`;
      })
      .join("\n  ");
  })()}
  float2 size = float2(target.get_width(), target.get_height());
  float3 sum = float3(0.0);
  for (int y = 0; y < ${SS}; y++) for (int x = 0; x < ${SS}; x++) {
    float2 p = (float2(at) + (float2(x, y) + 0.5) / ${SS}.0) / size * 2.0 - 1.0;
    sum += e.eye(float2(p.x, -p.y)).rgb;
  }
  target.write(float4(sum / ${SS * SS}.0, 1.0), at);
}
`;
}

const IMAGES = "public/images/play/wormhole";
let decoded: string | null = null;
/** Every image as plain pixels for the GPU, once a run. */
async function decodeImages(): Promise<string> {
  if (decoded) return decoded;
  decoded = mkdtempSync(join(tmpdir(), "wormhole-images-"));
  for (const [, name, file] of EYE_IMAGES) {
    const { data, info } = await sharp(join(IMAGES, `${file}.webp`)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const size = Buffer.alloc(8);
    size.writeUInt32LE(info.width, 0);
    size.writeUInt32LE(info.height, 4);
    writeFileSync(join(decoded, name), new Uint8Array(Buffer.concat([size, data])));
  }
  return decoded;
}

async function render(view: View, width: number, height: number, out: string) {
  const dir = mkdtempSync(join(tmpdir(), "wormhole-"));
  const images = await decodeImages();
  try {
    const table: RayTable =
      view.kind === "bridge"
        ? buildBridgeTable(bridgeCameraRadius(view.l))
        : buildRayTable({ kind: view.kind, a: view.a, width: view.width }, view.l);
    const cam = eyeCamera({ yaw: view.yaw, elevation: view.elevation, lookYaw: view.lookYaw ?? 0, lookPitch: view.lookPitch ?? 0 });
    const tan = Math.tan((((view.fov ?? 50) / 2) * Math.PI) / 180);
    const values: Record<(typeof EYE_UNIFORMS)[number][0], number[]> = {
      uFwd: cam.forward, uRight: cam.right, uUp: cam.up, uN: cam.n, uShift: [0, 0],
      uTan: [tan], uAspect: [width / height], uPixel: [(2 * tan) / height / 1.5],
      uCritical: [table.critical], uTime: [0],
      uFates: table.fates.map((f) => FATE[f]),
      uMeets: table.meets.flat().map(Number),
      uBuoyOurs: BUOY_OURS, uBuoyOther: BUOY_OTHER,
      uShow: [...(view.show ?? [0, 0, 0]), 1],
      uImages: view.drawn ? [0, 0, 0] : [1, 1, 1],
      uSkyTexels: [4096 / (2 * Math.PI)],
    };
    writeFileSync(join(dir, "s.metal"), metalSource());
    writeFileSync(join(dir, "u.bin"), new Float32Array(EYE_UNIFORMS.flatMap(([name]) => values[name])));
    writeFileSync(join(dir, "t.bin"), table.data);
    const args = ["s.metal", "u.bin", "t.bin"].map((f) => join(dir, f));
    const script = join(process.cwd(), "scripts/playgrounds/render-wormhole.swift");
    execFileSync("swift", [script, ...args, String(HALF * 2), String(width), String(height), out, ...EYE_IMAGES.map(([, name]) => join(images, name))], { stdio: "inherit" });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function main() {
  const dir = process.argv[2];
  if (dir) {
    const only = process.argv.slice(3);
    for (const [name, view] of Object.entries(VIEWS)) {
      if (!only.length || only.includes(name)) await render(view, 960, 540, join(dir, `${name}.png`));
    }
    return;
  }
  const tmp = mkdtempSync(join(tmpdir(), "wormhole-card-"));
  const png = join(tmp, "card.png");
  await render(CARD, 1200, 672, png);
  await sharp(readFileSync(png)).avif({ quality: 62 }).toFile("public/images/play/wormhole.avif");
  await sharp(readFileSync(png)).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 84 }).toFile("lib/seo/og-templates/play/wormhole.jpg");
  rmSync(tmp, { recursive: true, force: true });
  console.log("Wrote public/images/play/wormhole.avif and lib/seo/og-templates/play/wormhole.jpg");
}

void main().finally(() => decoded && rmSync(decoded, { recursive: true, force: true }));
