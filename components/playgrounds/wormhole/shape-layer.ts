/**
 * The drawing of the wormhole's shape: the slice through its middle laid out as
 * a surface, our side on top. The camera, the markers and the light all sit on
 * the surface, because the surface is all the space there is in this picture.
 */
import * as THREE from "three";
import { BUOY_OURS } from "./camera";
import { BRIDGE_T, PULSE_V, bridgeCameraRadius, bridgeSheet, kruskalRadius, outsideX, pulseEnd, pulseX } from "./bridge";
import { BUOY_OUT, matter, sheet, tunnelHalf, type Shape, type SheetPoint } from "./physics";
import { markerImages, traceRay, type PathPoint, type RayTable } from "./ray-table";
import { Tubes } from "./tubes";
import { dot, type Vec3 } from "./vec";
import type { Scene } from "./story";

const HALF_ROWS = 72;
const ROWS = HALF_ROWS * 2 + 1;
const COLUMNS = 120;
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
const MARKER = color("#FF7A1F");
const MARKER_OTHER = color("#3F8CFF");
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
    float w = fwidth(x);
    float d = abs(fract(x + 0.5) - 0.5);
    return (1.0 - smoothstep(w * width, w * (width + 1.0), d)) * (1.0 - smoothstep(0.25, 0.7, w));
  }
  void main() {
    vec3 tint = mix(uOther, uOurs, smoothstep(-0.06, 0.06, vSide));
    float rings = line(vAlong, 0.6);
    float spokes = line(vAngle * 36.0, 0.6);
    float facing = abs(dot(normalize(vNormal), normalize(vView)));
    float rim = pow(1.0 - facing, 2.5);
    float edge = 1.0 - smoothstep(0.86, 1.0, abs(vSide));
    float a = (0.10 + 0.34 * max(rings, spokes) + 0.42 * rim) * edge;
    vec3 c = tint * (0.75 + 0.6 * max(rings, spokes) + 0.5 * rim);
    float hot = vExotic * uExotic;
    c = mix(c, vec3(1.0, 0.25, 0.62), min(1.0, hot * 1.3));
    a = min(1.0, a + hot * 0.65);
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
  new THREE.Mesh(new THREE.SphereGeometry(size, 24, 16), new THREE.MeshBasicMaterial({ color: hex, transparent: true }));

export class ShapeLayer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  private readonly geometry = new THREE.BufferGeometry();
  private readonly material: THREE.ShaderMaterial;
  private readonly rays: Tubes;
  private readonly images: Tubes;
  private readonly you = ball(WHITE, 0.2);
  private readonly markerOurs = ball(MARKER, 0.32);
  private readonly markerOther = ball(MARKER_OTHER, 0.32);
  private readonly pulse = ball(WHITE, 0.17);
  private readonly trail: Tubes;
  private key = "";
  private rayKey = "";
  private points: SheetPoint[] = [];

  constructor() {
    this.scene.background = color("#070A12");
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
    const glow = () => new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true });
    this.rays = new Tubes(RAY_COUNT, 110, glow());
    this.images = new Tubes(IMAGE_COUNT, 160, glow());
    this.trail = new Tubes(1, 60, glow());
    this.scene.add(surface, this.rays.mesh, this.images.mesh, this.trail.mesh, this.you, this.markerOurs, this.markerOther, this.pulse);
  }

  private shape(points: SheetPoint[], shape: Shape | null) {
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
      const sum = shape ? Math.min(1, -matter(shape, p.l).sum / 3) : 0;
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

  update(s: Scene, table: RayTable, n: Vec3, aspect: number, shift: readonly [number, number]) {
    const bridge = s.kind === "bridge";
    const shape: Shape | null = s.kind === "bridge" ? null : { kind: s.kind, a: s.a, width: s.width };
    const key = bridge ? `b${s.time.toFixed(4)}` : `${s.kind}${s.a.toFixed(4)}/${s.width.toFixed(4)}`;
    if (key !== this.key) {
      this.key = key;
      this.shape(shape ? sheet(shape, OUT, HALF_ROWS) : bridgeSheet(s.time, 1 + OUT, HALF_ROWS), shape);
    }
    this.material.uniforms.uExotic.value = s.exotic;

    const beta = Math.acos(Math.min(1, Math.max(-1, dot(n, BUOY_OURS))));
    const showRays = shape ? s.rays : 0;
    const showImages = shape ? s.images : 0;
    this.rays.mesh.visible = showRays > 0.01;
    this.images.mesh.visible = showImages > 0.01;
    const rayKey = `${key}|${s.l.toFixed(3)}|${beta.toFixed(3)}|${showRays.toFixed(2)}|${showImages.toFixed(2)}`;
    if (shape && (showRays > 0.01 || showImages > 0.01) && rayKey !== this.rayKey) {
      this.rayKey = rayKey;
      const fan = Math.min(table.critical, Math.PI - table.critical, 0.6);
      FAN.forEach((k, i) => {
        const theta = table.critical + (k - 1) * fan;
        const path: PathPoint[] = [];
        const ray = traceRay(shape, s.l, Math.min(Math.PI, Math.max(0, theta)), path, FINE);
        for (const sign of [1, -1]) {
          this.rays.set(i * 2 + (sign > 0 ? 0 : 1), this.line(path, sign), 0.045, ray.fate === "ours" ? OURS : OTHER, showRays);
        }
      });
      this.rays.commit();
      const found = markerImages(table, "ours", beta, 1).slice(0, IMAGE_COUNT);
      for (let i = 0; i < IMAGE_COUNT; i++) {
        const image = found[i];
        if (!image) {
          this.images.set(i, [[0, 0, 0], [0, 0, 0]], 0, MARKER, 0);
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
        this.images.set(i, this.line(path, image.flip ? -1 : 1), 0.07, MARKER, showImages);
      }
      this.images.commit();
    }

    const put = (mesh: THREE.Mesh, l: number, phi: number, alpha: number) => {
      mesh.visible = alpha > 0.01;
      (mesh.material as THREE.MeshBasicMaterial).opacity = alpha;
      mesh.position.set(...place(this.points, l, phi, 0.05));
    };
    const a = shape ? tunnelHalf(shape) : 0;
    put(this.you, shape ? s.l : outsideX(bridgeCameraRadius(s.l), s.time), 0, 1);
    put(this.markerOurs, a + BUOY_OUT, beta, shape ? s.markers : 0);
    put(this.markerOther, -a - BUOY_OUT, 2.2, shape ? s.markers : 0);

    // The pulse on the bridge: it goes in from our side and never comes out.
    const end = pulseEnd();
    const T = Math.min(s.time, end.T);
    const lost = s.time >= end.T || kruskalRadius(T, pulseX(T)) < 0.02;
    put(this.pulse, pulseX(T), 0, bridge && !lost ? s.pulse : 0);
    this.trail.mesh.visible = bridge && s.pulse > 0.01;
    if (this.trail.mesh.visible) {
      // The trail lies on today's surface, back to where the pulse was sent.
      const from = PULSE_V - BRIDGE_T[0];
      const line: Vec3[] = [];
      for (let i = 0; i <= 40; i++) line.push(place(this.points, from + (pulseX(T) - from) * (i / 40), 0, 0.03));
      this.trail.set(0, line, 0.05, OURS, s.pulse);
      this.trail.commit();
    }

    // Keep the whole width in view on narrow screens.
    const away = s.shapeAway * Math.max(1, 1.25 / aspect);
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
    for (const tubes of [this.rays, this.images, this.trail]) tubes.dispose();
    for (const mesh of [this.you, this.markerOurs, this.markerOther, this.pulse]) {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    }
  }
}
