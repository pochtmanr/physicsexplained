import * as THREE from "three";
import type { Vec3 } from "./vec";

/**
 * One camera-facing strip per traced path. The hot centre and the scattered
 * light share the same fragments, so even the inset needs no bloom targets.
 */
export class Beams {
  private readonly geometry = new THREE.BufferGeometry();
  private readonly material = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    forceSinglePass: true,
    depthWrite: false,
    uniforms: { viewport: { value: new THREE.Vector2() }, time: { value: 0 }, reveal: { value: 0 }, spread: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute vec3 tangent3, tint;
      attribute vec4 beam;
      uniform vec2 viewport;
      varying vec4 vBeam;
      varying vec3 vTint;
      void main() {
        vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        vec4 t = projectionMatrix * modelViewMatrix * vec4(tangent3, 0.);
        vec2 axis = (t.xy * p.w - p.xy * t.w) * viewport;
        vec2 normal2 = vec2(-axis.y, axis.x) / max(length(axis), 0.00001);
        float px = clamp(min(viewport.x, viewport.y) / 800., 0.65, 2.2);
        p.xy += 2. * normal2 * beam.x * px * 8. * p.w / viewport;
        gl_Position = p;
        vBeam = beam;
        vTint = tint;
      }`,
    fragmentShader: /* glsl */ `
      uniform float time, reveal, spread;
      varying vec4 vBeam;
      varying vec3 vTint;
      void main() {
        float x = abs(vBeam.x);
        float gate = 1. - smoothstep(reveal - 0.015, reveal, vBeam.y);
        float strength = mix(1., spread, vBeam.w);
        float pulse = abs(fract(0.13 * vBeam.z + time * 0.45) - 0.5);
        float flash = exp(-pulse * pulse * 370.);
        float core = exp(-x * x * 105.);
        float haze = exp(-x * x * 5.) * 0.15 + exp(-x * x * 22.) * 0.24;
        vec3 light = mix(vTint, vec3(1.), 0.47 * core + 0.32 * flash);
        gl_FragColor = vec4(light, gate * strength * (0.66 * core + haze) * (0.77 + flash));
      }`,
  });
  readonly mesh = new THREE.Mesh(this.geometry, this.material);
  private readonly position: THREE.BufferAttribute;
  private readonly tangent: THREE.BufferAttribute;
  private readonly tint: THREE.BufferAttribute;
  private readonly beam: THREE.BufferAttribute;

  constructor(count: number, private readonly points: number) {
    const attribute = (name: string, size: number) => {
      const a = new THREE.BufferAttribute(new Float32Array(count * points * 2 * size), size).setUsage(THREE.DynamicDrawUsage);
      this.geometry.setAttribute(name, a);
      return a;
    };
    this.position = attribute("position", 3);
    this.tangent = attribute("tangent3", 3);
    this.tint = attribute("tint", 3);
    this.beam = attribute("beam", 4);
    const indices = [];
    for (let i = 0; i < count * points; i++) {
      if ((i + 1) % points === 0) continue;
      const j = i * 2;
      indices.push(j, j + 1, j + 2, j + 1, j + 3, j + 2);
    }
    this.geometry.setIndex(indices);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
  }

  /** Resample by arc length. Camera moves, playback and fades only touch uniforms. */
  set(index: number, line: readonly Vec3[], color: THREE.Color, secondary = false) {
    const start = index * this.points * 2;
    const lengths = [0];
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1], b = line[i];
      lengths.push(lengths[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]));
    }
    const total = lengths[lengths.length - 1];
    let k = 1;
    for (let i = 0; i < this.points; i++) {
      const t = i / (this.points - 1);
      const d = t * total;
      while (k < line.length - 1 && lengths[k] < d) k++;
      const a = line[k - 1], b = line[k] ?? a;
      const f = (d - lengths[k - 1]) / (lengths[k] - lengths[k - 1] || 1);
      for (let j = 0; j < 2; j++) {
        const v = start + i * 2 + j;
        this.position.setXYZ(v, a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1]), a[2] + f * (b[2] - a[2]));
        this.tint.setXYZ(v, color.r, color.g, color.b);
        this.beam.setXYZW(v, j * 2 - 1, t, d, Number(secondary));
      }
    }
    const delta = new THREE.Vector3(), before = new THREE.Vector3();
    for (let i = 0; i < this.points; i++) {
      const v = start + i * 2;
      before.fromBufferAttribute(this.position, i ? v - 2 : v);
      delta.fromBufferAttribute(this.position, i === this.points - 1 ? v : v + 2).sub(before);
      this.tangent.setXYZ(v, delta.x, delta.y, delta.z);
      this.tangent.setXYZ(v + 1, delta.x, delta.y, delta.z);
    }
  }

  commit() {
    for (const attr of [this.position, this.tangent, this.tint, this.beam]) attr.needsUpdate = true;
  }

  update(aspect: number, height: number, seconds: number, reveal: number, spread = 1) {
    this.mesh.visible = reveal > 0.001;
    const u = this.material.uniforms;
    u.viewport.value.set(Math.max(1, aspect * height), Math.max(1, height));
    u.time.value = seconds;
    u.reveal.value = reveal;
    u.spread.value = spread;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
