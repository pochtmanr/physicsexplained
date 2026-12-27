/**
 * Light seen from outside: a wormhole's mouth over a clay model of a city, and
 * rays that leave a viewer, bend round the mouth and cross behind it. The rays
 * come from the same tracer as the sky. One unit is the throat's radius; the
 * city is made up, from a seeded pattern, at the scale of a 1 km throat.
 *
 * Rays are drawn at radius r(l) from the centre. Space there is curved, so no
 * flat picture is exact; close to the mouth this one is slightly squeezed.
 */
import * as THREE from "three";
import { profile, type Shape } from "./physics";
import { criticalAngle, traceRay, type PathPoint } from "./ray-table";
import { Tubes } from "./tubes";
import { cross, normalize, type Vec3 } from "./vec";
import type { Scene } from "./story";

const RAYS = 21;
const MOUTH: Vec3 = [0, 1.75, 0];
const VIEWER: Vec3 = [-7.4, 0.55, 1.1];
const FAR_END = 7.2;

const color = (hex: string) => new THREE.Color(hex);

/** Small seeded generator: the same city every time. */
function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Half the island's width at x: long, blunt at one end, tapering at the other. */
const halfWidth = (x: number) => {
  if (x < -9.6 || x > 13) return 0;
  const south = Math.min(1, Math.sqrt(Math.max(0, (x + 9.6) / 3.4)));
  const north = x > 5 ? 1 - ((x - 5) / 8) ** 1.6 * 0.72 : 1;
  return 2.35 * south * north + 0.16 * Math.sin(x * 1.7) + 0.09 * Math.sin(x * 4.1);
};
const inPark = (x: number, z: number) => x > -1.5 && x < 3.4 && Math.abs(z) < 0.72;

export class OutsideLayer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(36, 1, 0.1, 160);
  private readonly rays: Tubes;
  private readonly trash: { dispose: () => void }[] = [];
  private key = "";

  constructor() {
    const { scene } = this;
    scene.background = color("#B9BEC4");
    scene.fog = new THREE.Fog("#B9BEC4", 24, 62);
    const keep = <T extends { dispose: () => void }>(thing: T): T => {
      this.trash.push(thing);
      return thing;
    };
    const clay = keep(new THREE.MeshStandardMaterial({ color: "#D3D7DB", roughness: 0.95 }));
    const land = keep(new THREE.MeshStandardMaterial({ color: "#C6CBD0", roughness: 1 }));
    const water = keep(new THREE.MeshStandardMaterial({ color: "#AEB5BD", roughness: 0.9 }));
    const green = keep(new THREE.MeshStandardMaterial({ color: "#D9DDDA", roughness: 1 }));

    const sea = new THREE.Mesh(keep(new THREE.PlaneGeometry(160, 160)), water);
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -0.06;
    sea.receiveShadow = true;
    scene.add(sea);

    const plate = (outline: [number, number][], material: THREE.Material, height: number) => {
      const shape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z)));
      const mesh = new THREE.Mesh(keep(new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false })), material);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = height > 0.04 ? -height : 0.001;
      mesh.receiveShadow = true;
      scene.add(mesh);
    };
    const shore: [number, number][] = [];
    for (let x = -9.6; x <= 13; x += 0.2) shore.push([x, -halfWidth(x)]);
    for (let x = 13; x >= -9.6; x -= 0.2) shore.push([x, halfWidth(x)]);
    plate(shore, land, 0.06);
    // The far banks of both rivers.
    const bank = (sign: number, gap: number): [number, number][] => {
      const line: [number, number][] = [];
      for (let x = -34; x <= 34; x += 0.4) line.push([x, sign * (gap + 0.5 * Math.sin(x * 0.35) + 0.2 * Math.sin(x * 1.3))]);
      line.push([34, sign * 34], [-34, sign * 34]);
      return sign > 0 ? line : line.reverse();
    };
    plate(bank(1, 4.6), land, 0.06);
    plate(bank(-1, 5.4), land, 0.06);
    plate([[-1.45, -0.68], [3.35, -0.68], [3.35, 0.68], [-1.45, 0.68]], green, 0.012);

    const rand = random(20151);
    const blocks: { x: number; z: number; w: number; d: number; h: number }[] = [];
    const build = (x: number, z: number, tall: number) => {
      // Four to six houses a block, streets between.
      const n = 2 + Math.floor(rand() * 2);
      for (let i = 0; i < n; i++) {
        for (const side of [-1, 1]) {
          if (rand() < 0.08) continue;
          const w = (0.27 / n) * (0.75 + rand() * 0.2);
          const h = (0.028 + 0.05 * rand() + tall * rand() ** 5) * (0.8 + rand() * 0.5);
          blocks.push({ x: x + ((i + 0.5) / n - 0.5) * 0.27, z: z + side * 0.033, w, d: 0.052 + rand() * 0.01, h });
        }
      }
    };
    for (let x = -9.2; x < 12.6; x += 0.33) {
      for (let z = -2.6; z < 2.6; z += 0.165) {
        if (Math.abs(z) > halfWidth(x) - 0.12 || inPark(x, z)) continue;
        const downtown = Math.exp(-((x + 8.2) ** 2) / 1.4);
        const midtown = Math.exp(-((x + 3.2) ** 2) / 3.2) * Math.exp(-(z * z) / 1.5);
        build(x, z, 0.07 + 0.85 * downtown + 0.95 * midtown);
      }
    }
    for (let x = -16; x < 18; x += 0.33) {
      for (const sign of [1, -1]) {
        for (let k = 0; k < 26; k++) {
          const z = sign * (5.6 + k * 0.165 + (sign < 0 ? 0.7 : 0));
          if (rand() < 0.12 + k * 0.022) continue;
          build(x, z, 0.03);
        }
      }
    }
    const boxes = new THREE.InstancedMesh(keep(new THREE.BoxGeometry(1, 1, 1)), clay, blocks.length);
    const m = new THREE.Matrix4();
    blocks.forEach((b, i) => {
      m.makeScale(b.w, b.h, b.d).setPosition(b.x, b.h / 2, b.z);
      boxes.setMatrixAt(i, m);
    });
    boxes.castShadow = true;
    boxes.receiveShadow = true;
    boxes.frustumCulled = false;
    this.trash.push({ dispose: () => boxes.dispose() });
    scene.add(boxes);

    const mouth = new THREE.Mesh(
      keep(new THREE.SphereGeometry(1, 64, 40)),
      keep(new THREE.MeshStandardMaterial({ color: "#23262B", roughness: 0.55, metalness: 0.2 })),
    );
    mouth.position.set(...MOUTH);
    mouth.castShadow = true;
    scene.add(mouth);

    // The viewer: a small cone that looks at the mouth.
    const viewer = new THREE.Mesh(
      keep(new THREE.ConeGeometry(0.13, 0.34, 20)),
      keep(new THREE.MeshStandardMaterial({ color: "#2B2F36", roughness: 0.6 })),
    );
    const toMouth = new THREE.Vector3(...MOUTH).sub(new THREE.Vector3(...VIEWER)).normalize();
    viewer.position.set(...VIEWER).addScaledVector(toMouth, -0.1);
    viewer.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), toMouth);
    scene.add(viewer);

    scene.add(new THREE.HemisphereLight("#FFFFFF", "#8E969F", 1.5));
    const sun = new THREE.DirectionalLight("#FFFFFF", 2.3);
    sun.position.set(-9, 15, -8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 12, bottom: -12, near: 1, far: 45 });
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.02;
    this.trash.push({ dispose: () => sun.dispose() });
    scene.add(sun);

    this.rays = new Tubes(RAYS, 90, new THREE.MeshStandardMaterial({ color: "#F0811A", roughness: 0.45, emissive: "#B04A00", emissiveIntensity: 0.35 }));
    scene.add(this.rays.mesh);
  }

  update(s: Scene, aspect: number, shift: readonly [number, number]) {
    // Only the bending outside the mouth shows here, so the tunnel's length does not matter.
    const width = s.kind === "film" ? s.width : 1.6;
    const key = `${s.kind}${width.toFixed(3)}|${s.rays.toFixed(3)}|${s.spread.toFixed(3)}`;
    if (key !== this.key) {
      this.key = key;
      const shape: Shape = { kind: "film", a: 0, width };
      const away: Vec3 = [VIEWER[0] - MOUTH[0], VIEWER[1] - MOUTH[1], VIEWER[2] - MOUTH[2]];
      const distance = Math.hypot(...away);
      const n = normalize(away);
      const right = normalize(cross(n, [0, 1, 0]));
      const up = cross(right, n);
      // The l at which the viewer's sphere has the radius the scene gives it.
      let l0 = distance;
      for (let i = 0; i < 30; i++) l0 += (distance - profile(shape, l0).r) * 0.9;
      const theta = criticalAngle(shape, l0) * (1.1 + 0.1 * width);
      const path: PathPoint[] = [];
      traceRay(shape, l0, theta, path, 0.2);
      const half = 0.95 + (Math.PI * (1 - 1 / RAYS) - 0.95) * s.spread;
      for (let i = 0; i < RAYS; i++) {
        const angle = ((i / (RAYS - 1)) * 2 - 1) * half;
        const T: Vec3 = [0, 1, 2].map((k) => right[k] * Math.sin(angle) + up[k] * Math.cos(angle)) as Vec3;
        const line: Vec3[] = [];
        for (const p of path) {
          const r = profile(shape, p.l).r;
          const x = r * Math.cos(p.phi);
          const y = r * Math.sin(p.phi);
          const spot = [0, 1, 2].map((k) => MOUTH[k] + n[k] * x + T[k] * y) as Vec3;
          line.push(spot);
          if (x < -FAR_END || spot[1] < 0) break;
        }
        // With few rays asked for, every fourth is drawn thick; the rest fade in with the spread.
        const strong = i % 4 === 2;
        this.rays.set(i, line, strong ? 0.042 : 0.042 * s.spread, WHITE, s.rays);
      }
      this.rays.commit();
    }
    const away = s.outAway * Math.max(1, 1.35 / aspect);
    const ct = Math.cos(s.outTilt);
    this.camera.position.set(away * ct * Math.sin(s.outYaw), Math.max(0.4, away * Math.sin(s.outTilt)), away * ct * Math.cos(s.outYaw));
    this.camera.lookAt(0, 0.9, 0);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.camera.projectionMatrix.elements[8] -= shift[0];
    this.camera.projectionMatrix.elements[9] -= shift[1];
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
  }

  dispose() {
    this.rays.dispose();
    for (const thing of this.trash) thing.dispose();
  }
}

const WHITE = new THREE.Color(1, 1, 1);
