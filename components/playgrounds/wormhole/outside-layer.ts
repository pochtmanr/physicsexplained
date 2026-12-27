/**
 * A flat-space projection of the exterior, in throat radii. Each ray is
 * traced in its own plane and drawn at r(l). This compresses radial distances
 * close to the mouth. The view through the sphere uses the sky tracer itself.
 */
import * as THREE from "three";
import { Beams } from "./beams";
import { buildCity, MOUTH, VIEWER } from "./city";
import { halo } from "./glow";
import { profile, type Shape } from "./physics";
import { buildRayTable, HALF, traceRay, type PathPoint } from "./ray-table";
import { mouthFragment, mouthVertex } from "./sky-shader";
import type { Scene } from "./story";
import type { Vec3 } from "./vec";

const AMBER = new THREE.Color(1, 0.55, 0.19);
const GOLD = new THREE.Color(1, 0.79, 0.41);
const ICE = new THREE.Color(0.34, 0.78, 1);
const AXIS = VIEWER.clone().sub(MOUTH).normalize();
const RIGHT = AXIS.clone().cross(new THREE.Vector3(0, 1, 0)).normalize();
const UP = RIGHT.clone().cross(AXIS);
const COUNT = 20;

/** Invert the radius of the exterior. r'(l) approaches 1 from below. */
export function exteriorPlace(shape: Shape, distance: number) {
  let l = distance + shape.a;
  for (let i = 0; i < 10; i++) {
    const { r, r1 } = profile(shape, l);
    if (Math.abs(r - distance) < 1e-8) break;
    l -= (r - distance) / r1;
  }
  return l;
}

export function exteriorRays(width: number) {
  // A returning ray never enters the cylindrical part, so a drops out.
  const shape: Shape = { kind: "film", a: 0, width };
  const distance = VIEWER.distanceTo(MOUTH);
  const l = exteriorPlace(shape, distance);
  // Three impact parameters sample different deflections. Only rotations
  // within the same cone are equivalent by spherical symmetry.
  const offset = (width ** 1.45 * 1.95) / (1 + width ** 1.22 * 1.62);
  const cones = [1, 0.64, 1.54].map((factor) => {
    const b = 1 + offset * factor;
    const path: PathPoint[] = [];
    traceRay(shape, l, Math.asin(b / distance), path, 0.24);
    return path.map(({ l, phi }) => {
      const r = profile(shape, l).r;
      return [r * Math.cos(phi), r * Math.sin(phi)] as const;
    });
  });
  return Array.from({ length: COUNT }, (_, i) => {
    const cone = i < 12 ? 0 : i < 16 ? 1 : 2;
    const angle = cone ? (i % 4) * Math.PI / 2 + (cone === 1 ? 0.28 : -0.28) : i * Math.PI / 6;
    const tangent = RIGHT.clone().multiplyScalar(Math.sin(angle)).addScaledVector(UP, Math.cos(angle));
    const line: Vec3[] = [];
    for (const [x, y] of cones[cone]) {
      const p = MOUTH.clone().addScaledVector(AXIS, x).addScaledVector(tangent, y);
      line.push(p.toArray());
      if (x < -7.2 || p.y < 0 || p.distanceToSquared(MOUTH) > 85) break;
    }
    return { line, color: cone === 1 ? ICE : cone === 2 ? GOLD : AMBER, secondary: (i > 2 && i < 10) || cone !== 0 };
  });
}

export class OutsideLayer {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(36, 1, 0.05, 200);
  private readonly city: ReturnType<typeof buildCity>;
  private readonly rays = new Beams(COUNT, 144);
  private readonly rim = halo(10 / 3, ICE, true);
  private readonly beacon = halo(0.75, GOLD);
  private readonly sphere: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  private readonly data = new Float32Array(HALF * 2 * 4);
  private readonly texture = new THREE.DataTexture(this.data, HALF * 2, 1, THREE.RGBAFormat, THREE.FloatType);
  private lensKey = "";
  private beamKey = "";

  constructor(sky: Record<string, THREE.IUniform> = {}, small = false) {
    this.city = buildCity(this.scene, small);
    const uniforms = {
      ...sky, uTable: { value: this.texture }, uN: { value: new THREE.Vector3() }, uCritical: { value: 0 },
      uMeets: { value: new THREE.Vector4(1, 1, 0, 0) }, uFates: { value: new THREE.Vector2(1, 0) },
      uShow: { value: new THREE.Vector4(0, 0, 0, 1) }, uUp: { value: new THREE.Vector3(0, 1, 0) },
      uPixel: { value: 0 }, uTime: { value: 0 },
    };
    this.sphere = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 80),
      new THREE.ShaderMaterial({ vertexShader: mouthVertex, fragmentShader: mouthFragment, uniforms }));
    this.sphere.position.copy(MOUTH);
    this.rim.position.copy(MOUTH);
    this.beacon.position.copy(VIEWER);
    this.scene.add(this.sphere, this.rim, this.beacon, this.rays.mesh);
  }

  update(s: Scene, aspect: number, shift: readonly [number, number], seconds = 0, height = 800) {
    this.city.update(seconds);
    this.rays.update(aspect, height, seconds, s.rays, s.spread);
    if (this.rays.mesh.visible && this.beamKey !== s.width.toFixed(4)) {
      this.beamKey = s.width.toFixed(4);
      exteriorRays(s.width).forEach(({ line, color, secondary }, i) => this.rays.set(i, line, color, secondary));
      this.rays.commit();
    }
    // Fit the skyline into the usable width without moving into the fog on phones.
    const away = s.outAway;
    const ct = Math.cos(s.outTilt);
    const { camera } = this;
    const available = Math.max(0.2, aspect * (1 - Math.abs(shift[0])));
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(Math.PI / 10) * Math.max(1, 1.48 / available)));
    // Orbit at constant radius. Panning/tilting then reuses the lens table.
    camera.position.set(away * ct * Math.sin(s.outYaw), MOUTH.y + away * Math.sin(s.outTilt), away * ct * Math.cos(s.outYaw));
    camera.lookAt(0, MOUTH.y - 0.55, 0);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8] -= shift[0];
    camera.projectionMatrix.elements[9] -= shift[1];
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();

    const u = this.sphere.material.uniforms;
    const distance = camera.position.distanceTo(MOUTH);
    const key = `${distance.toFixed(3)}/${s.a.toFixed(4)}/${s.width.toFixed(4)}`;
    if (this.lensKey !== key) {
      this.lensKey = key;
      const shape = { kind: s.kind, a: s.a, width: s.width };
      const table = buildRayTable(shape, exteriorPlace(shape, distance));
      this.data.set(table.data);
      this.texture.needsUpdate = true;
      u.uCritical.value = table.critical;
    }
    u.uN.value.copy(camera.position).sub(MOUTH).normalize();
    u.uTime.value = seconds % 1000;
    u.uPixel.value = 2 * Math.tan(camera.fov * Math.PI / 360) / Math.max(1, height);
    u.uShow.value.set(s.grid, s.rings, s.markers, 1);
    // Tangent cone projected onto the plane through the centre.
    this.rim.scale.setScalar(distance / Math.sqrt(distance * distance - 1));
  }

  dispose() {
    this.city.dispose();
    this.rays.dispose();
    this.texture.dispose();
    for (const mesh of [this.sphere, this.rim, this.beacon]) {
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
  }
}
