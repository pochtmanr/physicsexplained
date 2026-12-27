import * as THREE from "three";
import { cross, normalize, type Vec3 } from "./vec";

const SIDES = 7;

/** A fixed number of tubes along lines that may change every frame. */
export class Tubes {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
  private readonly position: THREE.BufferAttribute;
  private readonly normal: THREE.BufferAttribute;
  private readonly color: THREE.BufferAttribute;

  constructor(
    private readonly count: number,
    private readonly points: number,
    material: THREE.Material,
  ) {
    const geometry = new THREE.BufferGeometry();
    const vertices = count * points * SIDES;
    const attribute = () => new THREE.BufferAttribute(new Float32Array(vertices * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.position = attribute();
    this.normal = attribute();
    this.color = attribute();
    geometry.setAttribute("position", this.position);
    geometry.setAttribute("normal", this.normal);
    geometry.setAttribute("color", this.color);
    const index: number[] = [];
    for (let c = 0; c < count; c++) {
      for (let i = 0; i < points - 1; i++) {
        for (let s = 0; s < SIDES; s++) {
          const base = c * points * SIDES;
          const a = base + i * SIDES + s;
          const b = base + i * SIDES + ((s + 1) % SIDES);
          index.push(a, a + SIDES, b, b, a + SIDES, b + SIDES);
        }
      }
    }
    geometry.setIndex(index);
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
  }

  /** Lays tube `c` along `line`, resampled evenly; `shown` cuts it short (0 hides it). */
  set(c: number, line: readonly Vec3[], radius: number, color: THREE.Color, shown = 1) {
    const { points } = this;
    const lengths = [0];
    for (let i = 1; i < line.length; i++) {
      lengths.push(lengths[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1], line[i][2] - line[i - 1][2]));
    }
    const total = lengths[lengths.length - 1] * Math.min(1, shown);
    const spots: Vec3[] = [];
    let k = 1;
    for (let i = 0; i < points; i++) {
      const at = (total * i) / (points - 1);
      while (k < line.length - 1 && lengths[k] < at) k++;
      const span = lengths[k] - lengths[k - 1] || 1;
      const f = Math.min(1, Math.max(0, (at - lengths[k - 1]) / span));
      const p = line[k - 1];
      const q = line[Math.min(k, line.length - 1)] ?? p;
      spots.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f]);
    }
    const width = shown > 0.001 ? radius : 0;
    let side: Vec3 = [0, 0, 0];
    for (let i = 0; i < points; i++) {
      const p = spots[Math.max(0, i - 1)];
      const q = spots[Math.min(points - 1, i + 1)];
      const along = normalize([q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
      // Carry the frame along the line, so the tube does not twist.
      if (i === 0) side = Math.abs(along[1]) < 0.9 ? normalize(cross(along, [0, 1, 0])) : [1, 0, 0];
      const other = normalize(cross(along, side));
      side = cross(other, along);
      for (let s = 0; s < SIDES; s++) {
        const angle = (s / SIDES) * Math.PI * 2;
        const cs = Math.cos(angle);
        const sn = Math.sin(angle);
        const n = (c * points + i) * SIDES + s;
        const nx = side[0] * cs + other[0] * sn;
        const ny = side[1] * cs + other[1] * sn;
        const nz = side[2] * cs + other[2] * sn;
        this.normal.setXYZ(n, nx, ny, nz);
        this.position.setXYZ(n, spots[i][0] + nx * width, spots[i][1] + ny * width, spots[i][2] + nz * width);
        this.color.setXYZ(n, color.r, color.g, color.b);
      }
    }
  }

  commit() {
    this.position.needsUpdate = true;
    this.normal.needsUpdate = true;
    this.color.needsUpdate = true;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
