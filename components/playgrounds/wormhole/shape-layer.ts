/**
 * The drawing of the wormhole's shape: the slice through its middle laid out as
 * a surface, our side on top. The camera, the markers and the light all sit on
 * the surface, because the surface is all the space there is in this picture.
 */
import * as THREE from "three";
import { BUOY_OURS } from "./camera";
import { halo } from "./glow";
import type { SkyImages } from "./textures";
import { BUOY_OUT, matter, sheet, tunnelHalf, type Shape, type SheetPoint } from "./physics";
import { markerImages, traceRay, type PathPoint, type RayTable } from "./ray-table";
import { Beams } from "./beams";
import { dot, type Vec3 } from "./vec";
import type { Scene } from "./story";

const HALF_ROWS = 72;
const ROWS = HALF_ROWS * 2 + 1;
const COLUMNS = 193;
const OUT = BUOY_OUT + 0.6;
/** Rays of the fan, each side of the line of sight. */
const FAN = [0.35, 0.7, 0.9, 0.99, 1.02, 1.15, 1.5, 2.2, 3.4];
const RAY_COUNT = FAN.length * 2;
const IMAGE_COUNT = 4;
/** Step of the drawn rays, against the table's: they are seen as lines, so they must be smooth. */
const FINE = 0.35;

const color = (hex: string) => new THREE.Color(hex);
/** The exact hex value, unconverted: the surface's shader writes colours as they are. */
const raw = (hex: string) => new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace);
const OURS = color("#5CC8F5");
const OTHER = color("#FFA24D");
const MARKER = color("#3F8CFF");
const MARKER_OTHER = color("#FF7A1F");
const WHITE = color("#F4F8FF");

const VERTEX = /* glsl */ `
  attribute float aSide;
  attribute float aAlong;
  attribute float aAngle;
  attribute float aExotic;
  varying float vSide;
  varying float vAlong;
  varying float vAngle;
  varying float vExotic;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vSide = aSide;
    vAlong = aAlong;
    vAngle = aAngle;
    vExotic = aExotic;
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalMatrix * normal;
    vView = -eye.xyz;
    gl_Position = projectionMatrix * eye;
  }
`;
const FRAGMENT = /* glsl */ `
  precision highp float;
  uniform vec3 uOurs, uOther;
  uniform float uExotic;
  varying float vSide;
  varying float vAlong;
  varying float vAngle;
  varying float vExotic;
  varying vec3 vNormal;
  varying vec3 vView;
  float line(float x, float width) {
    float w = max(0.00001, fwidth(x));
    float d = abs(fract(x + 0.5) - 0.5);
    return (1.0 - smoothstep(w * width, w * (width + 1.0), d)) * (1.0 - smoothstep(0.25, 0.7, w));
  }
  void main() {
    vec3 tint = mix(uOther, uOurs, smoothstep(-0.06, 0.06, vSide));
    float rings = line(vAlong, 0.28);
    float spokes = line(vAngle * 32., 0.26);
    float minor = max(line(vAlong * 4., 0.06), line(vAngle * 96., 0.05));
    float grid = max(rings, spokes);
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(vView);
    float facing = abs(dot(n, eye));
    float rim = pow(1. - min(facing, 1.), 3.);
    float edge = 1. - smoothstep(0.79, 1., abs(vSide));
    float neck = exp(-abs(vAlong) * 0.72);
    float waist = 1. - smoothstep(0., max(fwidth(vAlong) * 1.45, 0.015), abs(vAlong));
    float key = abs(dot(n, normalize(vec3(-0.55, 0.83, 0.26))));
    vec3 reflection = reflect(-eye, n);
    float sheen = pow(max(0., dot(reflection, normalize(vec3(0.55, 0.75, -0.4)))), 14.);
    float hot = clamp(vExotic * uExotic * 1.6, 0., 1.);
    tint = mix(tint, vec3(1., 0.13, 0.52), hot);
    float a = 0.17 + key * 0.11 + 0.42 * rim + 0.29 * grid + 0.08 * minor + neck * 0.22;
    vec3 c = tint * (0.23 + 0.24 * key + 0.71 * grid + 0.19 * minor + 0.9 * rim + 0.22 * neck);
    c += vec3(0.52, 0.68, 0.85) * sheen * 0.44 + 0.24 * rim * rim;
    c = mix(c, vec3(1.), 0.86 * waist);
    c += hot * vec3(0.44, 0.01, 0.18);
    a = min(1., a + hot * 0.55 + waist * 0.65) * edge;
    gl_FragColor = vec4(c, a);
  }
`;

/** Where (l, φ) is on the drawing: radius and height from the sheet. */
function onSheet(points: readonly SheetPoint[], l: number): { r: number; z: number } {
  let lo = 0;
  let hi = points.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (points[mid].l <= l) lo = mid;
    else hi = mid;
  }
  const p = points[lo];
  const q = points[hi];
  const f = Math.min(1, Math.max(0, (l - p.l) / (q.l - p.l || 1)));
  return { r: p.r + (q.r - p.r) * f, z: p.z + (q.z - p.z) * f };
}

/** The camera's φ is 0, towards +x of the drawing. */
const place = (points: readonly SheetPoint[], l: number, phi: number, lift = 0): Vec3 => {
  const { r, z } = onSheet(points, l);
  return [r * Math.cos(phi), z + (l >= 0 ? lift : -lift), r * Math.sin(phi)];
};

const ball = (hex: THREE.Color, size: number) =>
  new THREE.Mesh(new THREE.SphereGeometry(size, 48, 32), new THREE.MeshLambertMaterial({ color: hex, transparent: true }));

/** Reuse the loaded panorama at low contrast so the grid stays legible. */
function backdrop() {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { sky: { value: null }, amount: { value: 0 } },
    vertexShader: /* glsl */ `
      varying vec2 mapUV;
      varying float latitude;
      void main() {
        mapUV = vec2(0.5 - uv.x, 1. - uv.y);
        latitude = position.y;
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D sky;
      uniform float amount;
      varying vec2 mapUV;
      varying float latitude;
      void main() {
        vec3 stars = texture2D(sky, mapUV).rgb;
        vec3 horizon = mix(vec3(0.15, 0.06, 0.035), vec3(0.035, 0.10, 0.17), smoothstep(-0.2, 0.2, latitude));
        vec3 base = vec3(0.012, 0.022, 0.05) + horizon * exp(-abs(latitude) * 3.) * 0.48;
        gl_FragColor = vec4(base + stars * (0.12 + 0.24 * stars) * amount, 1.);
      }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;
  return mesh;
}

export class ShapeLayer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  private readonly geometry = new THREE.BufferGeometry();
  private readonly material: THREE.ShaderMaterial;
  private readonly sky = backdrop();
  private readonly rays = new Beams(RAY_COUNT, 160);
  private readonly images = new Beams(IMAGE_COUNT, 200);
  private readonly you = ball(WHITE, 0.18);
  private readonly markerOurs = ball(WHITE, 0.36);
  private readonly markerOther = ball(WHITE, 0.36);
  private readonly glows = [halo(1.45, WHITE), halo(2.1, OURS), halo(2.1, OTHER)];
  private key = "";
  private rayKey = "";
  private points: SheetPoint[] = [];

  constructor() {
    this.scene.add(this.sky);
    const n = ROWS * COLUMNS;
    const add = (name: string, size: number) =>
      this.geometry.setAttribute(name, new THREE.BufferAttribute(new Float32Array(n * size), size).setUsage(THREE.DynamicDrawUsage));
    add("position", 3);
    add("normal", 3);
    add("aSide", 1);
    add("aAlong", 1);
    add("aAngle", 1);
    add("aExotic", 1);
    const index: number[] = [];
    for (let i = 0; i < ROWS - 1; i++) {
      for (let j = 0; j < COLUMNS - 1; j++) {
        const a = i * COLUMNS + j;
        index.push(a, a + COLUMNS, a + 1, a + 1, a + COLUMNS, a + COLUMNS + 1);
      }
    }
    this.geometry.setIndex(index);
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { uOurs: { value: raw("#5CC8F5") }, uOther: { value: raw("#FFA24D") }, uExotic: { value: 0 } },
    });
    const surface = new THREE.Mesh(this.geometry, this.material);
    surface.frustumCulled = false;
    this.scene.add(surface, this.rays.mesh, this.images.mesh, this.you, this.markerOurs, this.markerOther, ...this.glows);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.48));
    const key = new THREE.DirectionalLight(0xfff6e1, 2.9);
    key.position.set(4, 6, 3);
    this.scene.add(key);
  }

  private shape(points: SheetPoint[], shape: Shape) {
    this.points = points;
    const { geometry } = this;
    const array = (name: string) => geometry.getAttribute(name) as THREE.BufferAttribute;
    const [position, normal, side, along, angle, exotic] = ["position", "normal", "aSide", "aAlong", "aAngle", "aExotic"].map(array);
    const rows = points.length;
    const end = points[rows - 1].l;
    let distance = 0;
    const middle = (rows - 1) / 2;
    const run = [0];
    for (let i = 1; i < rows; i++) {
      distance += Math.hypot(points[i].r - points[i - 1].r, points[i].z - points[i - 1].z);
      run.push(distance);
    }
    for (let i = 0; i < rows; i++) {
      const p = points[i];
      const a = points[Math.max(0, i - 1)];
      const b = points[Math.min(rows - 1, i + 1)];
      const dr = b.r - a.r;
      const dz = b.z - a.z;
      const len = Math.hypot(dr, dz) || 1;
      const sum = Math.min(1, -matter(shape, p.l).sum / 3);
      for (let j = 0; j < COLUMNS; j++) {
        const phi = (j / (COLUMNS - 1)) * Math.PI * 2;
        const c = Math.cos(phi);
        const s = Math.sin(phi);
        const n = i * COLUMNS + j;
        position.setXYZ(n, p.r * c, p.z, p.r * s);
        normal.setXYZ(n, (dz / len) * c, -dr / len, (dz / len) * s);
        side.setX(n, p.l / end);
        along.setX(n, run[i] - run[middle]);
        angle.setX(n, j / (COLUMNS - 1));
        exotic.setX(n, sum);
      }
    }
    for (const a of [position, normal, side, along, angle, exotic]) a.needsUpdate = true;
  }

  private line(path: readonly PathPoint[], sign: number): Vec3[] {
    const line: Vec3[] = [];
    const end = this.points[this.points.length - 1].l;
    let last = path[0];
    for (const p of path) {
      if (Math.abs(p.l) > end) {
        const f = (Math.sign(p.l) * end - last.l) / (p.l - last.l || 1);
        line.push(place(this.points, Math.sign(p.l) * end, sign * (last.phi + (p.phi - last.phi) * f), 0.03));
        break;
      }
      // Follow the surface between two far-apart points, not a chord through it.
      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(p.phi - last.phi) / 0.12, Math.abs(p.l - last.l) / 0.4)));
      for (let k = p === last ? steps : 1; k <= steps; k++) {
        const f = k / steps;
        line.push(place(this.points, last.l + (p.l - last.l) * f, sign * (last.phi + (p.phi - last.phi) * f), 0.03));
      }
      last = p;
    }
    return line;
  }

  update(s: Scene, table: RayTable, n: Vec3, aspect: number, shift: readonly [number, number], seconds = 0, height = 800, sky?: SkyImages) {
    const shape: Shape = { kind: s.kind, a: s.a, width: s.width };
    const key = `${s.a.toFixed(4)}/${s.width.toFixed(4)}`;
    if (key !== this.key) {
      this.key = key;
      this.shape(sheet(shape, OUT, HALF_ROWS), shape);
    }
    this.material.uniforms.uExotic.value = s.exotic;
    this.sky.material.uniforms.sky.value = sky?.textures.get("uOurSky") ?? null;
    this.sky.material.uniforms.amount.value = sky?.shown[0] ?? 0;

    const beta = Math.acos(Math.min(1, Math.max(-1, dot(n, BUOY_OURS))));
    this.rays.update(aspect, height, seconds, s.rays);
    this.images.update(aspect, height, seconds, s.images);
    const rayKey = `${key}|${s.l.toFixed(3)}|${s.images > 0.001 ? beta.toFixed(3) : ""}`;
    if ((s.rays > 0.001 || s.images > 0.001) && rayKey !== this.rayKey) {
      this.rayKey = rayKey;
      const fan = Math.min(table.critical, Math.PI - table.critical, 0.6);
      FAN.forEach((k, i) => {
        const theta = table.critical + (k - 1) * fan;
        const path: PathPoint[] = [];
        const ray = traceRay(shape, s.l, Math.min(Math.PI, Math.max(0, theta)), path, FINE);
        for (const sign of [1, -1]) {
          this.rays.set(i * 2 + (sign > 0 ? 0 : 1), this.line(path, sign), ray.fate === "ours" ? OURS : OTHER);
        }
      });
      this.rays.commit();
      const found = s.images > 0.001 ? markerImages(table, "ours", beta, 1).slice(0, IMAGE_COUNT) : [];
      for (let i = 0; i < IMAGE_COUNT; i++) {
        const image = found[i];
        if (!image) {
          this.images.set(i, [[0, 0, 0], [0, 0, 0]], MARKER);
          continue;
        }
        const path: PathPoint[] = [];
        traceRay(shape, s.l, image.theta, path, FINE);
        // The light stops at the marker.
        const shell = tunnelHalf(shape) + BUOY_OUT;
        const cut = path.findIndex((p) => p.l > shell);
        if (cut > 0) {
          const [p, q] = [path[cut - 1], path[cut]];
          const f = (shell - p.l) / (q.l - p.l);
          path.splice(cut, path.length, { l: shell, phi: p.phi + (q.phi - p.phi) * f });
        }
        this.images.set(i, this.line(path, image.flip ? -1 : 1), MARKER);
      }
      this.images.commit();
    }

    const put = (mesh: typeof this.you, index: number, l: number, phi: number, alpha: number) => {
      const glow = this.glows[index];
      glow.visible = mesh.visible = alpha > 0.01;
      glow.material.uniforms.opacity.value = mesh.material.opacity = alpha;
      mesh.position.set(...place(this.points, l, phi, 0.05));
      glow.position.copy(mesh.position);
    };
    const a = tunnelHalf(shape);
    this.you.material.emissive.copy(WHITE);
    for (const [mesh, name, tint] of [[this.markerOurs, "uEarth", MARKER], [this.markerOther, "uMars", MARKER_OTHER]] as const) {
      const map = sky?.textures.get(name);
      if (map && !mesh.material.map) {
        // The eye shader uses unconverted image data. Give the diagram its own sampler settings.
        mesh.material.map = map.clone();
        mesh.material.map.flipY = true;
        mesh.material.map.colorSpace = THREE.SRGBColorSpace;
        mesh.material.map.needsUpdate = mesh.material.needsUpdate = true;
      }
      mesh.material.color.copy(map ? WHITE : tint);
    }
    put(this.you, 0, s.l, 0, 1);
    put(this.markerOurs, 1, a + BUOY_OUT, beta, s.markers);
    put(this.markerOther, 2, -a - BUOY_OUT, 2.2, s.markers);

    // Keep the whole width in view on narrow screens.
    const away = s.shapeAway * Math.max(1, 1.32 / Math.max(0.35, aspect * (1 - Math.abs(shift[0]))));
    const ct = Math.cos(s.shapeTilt);
    this.camera.position.set(away * ct * Math.sin(s.shapeYaw), away * Math.sin(s.shapeTilt), away * ct * Math.cos(s.shapeYaw));
    this.camera.lookAt(0, 0, 0);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.camera.projectionMatrix.elements[8] -= shift[0];
    this.camera.projectionMatrix.elements[9] -= shift[1];
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    for (const beams of [this.rays, this.images]) beams.dispose();
    this.markerOurs.material.map?.dispose();
    this.markerOther.material.map?.dispose();
    for (const mesh of [this.sky, this.you, this.markerOurs, this.markerOther, ...this.glows]) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
  }
}
