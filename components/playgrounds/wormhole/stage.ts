/** Draws a Scene: one view over the whole canvas and a second in an inset, or growing over it. */
import * as THREE from "three";
import { BUOY_OTHER, BUOY_OURS, eyeCamera } from "./camera";
import { OutsideLayer } from "./outside-layer";
import { HALF, buildRayTable, type RayTable } from "./ray-table";
import type { ViewId } from "./schema";
import { ShapeLayer } from "./shape-layer";
import { EYE_IMAGES, EYE_UNIFORMS, eyeFragment, eyeVertex } from "./sky-shader";
import type { Scene } from "./story";
import { SkyImages } from "./textures";

/** CSS pixels from the top left. */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Layout {
  width: number;
  height: number;
  inset: Rect;
  /** Where the middle of the main picture goes, in clip space (−1 to 1). */
  shift: readonly [number, number];
}

const FATE = { ours: 0, other: 1, captured: 2 } as const;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export class Stage {
  private table: RayTable | null = null;
  private tableKey = "";
  private readonly data = new Float32Array(HALF * 2 * 4);
  private readonly texture: THREE.DataTexture;
  private readonly eye: THREE.ShaderMaterial;
  private readonly eyeScene = new THREE.Scene();
  private readonly flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private readonly quad = new THREE.PlaneGeometry(2, 2);
  private shape: ShapeLayer | null = null;
  private outside: OutsideLayer | null = null;
  private shadowed = false;
  private readonly small: boolean;
  readonly images: SkyImages;
  /** Stands in for an image that is not there; the shader does not read it. */
  private readonly blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);

  constructor(
    private readonly gl: THREE.WebGLRenderer,
    onProgress: (progress: number) => void,
  ) {
    const small = gl.capabilities.maxTextureSize < 4096 || Math.min(window.innerWidth, window.innerHeight) < 600;
    this.small = small;
    this.images = new SkyImages(small, onProgress, (texture) => gl.initTexture(texture));
    this.blank.needsUpdate = true;
    this.texture = new THREE.DataTexture(this.data, HALF * 2, 1, THREE.RGBAFormat, THREE.FloatType);
    this.texture.minFilter = THREE.NearestFilter;
    this.texture.magFilter = THREE.NearestFilter;
    const uniforms: Record<string, THREE.IUniform> = { uTable: { value: this.texture } };
    for (const [name, type] of EYE_UNIFORMS) {
      uniforms[name] = {
        value: type === "float" ? 0 : type === "vec2" ? new THREE.Vector2() : type === "vec3" ? new THREE.Vector3() : new THREE.Vector4(),
      };
    }
    for (const [, name] of EYE_IMAGES) uniforms[name] = { value: this.blank };
    uniforms.uSkyTexels.value = (small ? 2048 : 4096) / (2 * Math.PI);
    uniforms.uBuoyOurs.value.set(...BUOY_OURS);
    uniforms.uBuoyOther.value.set(...BUOY_OTHER);
    this.eye = new THREE.ShaderMaterial({ vertexShader: eyeVertex, fragmentShader: eyeFragment, uniforms, depthTest: false, depthWrite: false });
    const mesh = new THREE.Mesh(this.quad, this.eye);
    mesh.frustumCulled = false;
    this.eyeScene.add(mesh);
    gl.autoClear = false;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFShadowMap;
    // The city never moves: one shadow picture is enough.
    gl.shadowMap.autoUpdate = false;
  }

  /** The table for this scene, rebuilt only when the camera or the shape has moved. */
  tableFor(s: Scene): RayTable {
    const key = `${s.kind}|${s.a.toFixed(5)}|${s.width.toFixed(5)}|${s.l.toFixed(5)}`;
    if (!this.table || key !== this.tableKey) {
      this.tableKey = key;
      this.table = buildRayTable({ kind: s.kind, a: s.a, width: s.width }, s.l);
      this.data.set(this.table.data);
      this.texture.needsUpdate = true;
    }
    return this.table;
  }

  render(s: Scene, layout: Layout, seconds: number) {
    const { gl } = this;
    for (const [name, texture] of this.images.textures) this.eye.uniforms[name].value = texture;
    this.eye.uniforms.uImages.value.set(...this.images.shown);
    const full: Rect = { x: 0, y: 0, width: layout.width, height: layout.height };
    gl.setScissorTest(true);
    if (s.light < 0.004) {
      gl.setViewport(0, 0, full.width, full.height);
      gl.setScissor(0, 0, full.width, full.height);
      gl.setClearColor(0x000000, 1);
      gl.clear();
      gl.setScissorTest(false);
      return;
    }
    if (s.grow < 0.999) this.view(s.main, s, full, full, layout.shift, seconds);
    if (s.inset > 0.01 || s.grow > 0.001) {
      const k = s.grow;
      const rect: Rect = {
        x: mix(layout.inset.x, 0, k),
        y: mix(layout.inset.y, 0, k),
        width: mix(layout.inset.width, full.width, k),
        height: mix(layout.inset.height, full.height, k),
      };
      // It opens from its middle line, so it can come and go without see-through.
      const open = Math.max(s.inset, k);
      const clip: Rect = { ...rect, y: rect.y + (rect.height * (1 - open)) / 2, height: rect.height * open };
      this.view(s.second, s, rect, clip, [layout.shift[0] * k, layout.shift[1] * k], seconds);
    }
    gl.setScissorTest(false);
    gl.setViewport(0, 0, full.width, full.height);
  }

  private view(id: ViewId, s: Scene, rect: Rect, clip: Rect, shift: readonly [number, number], seconds: number) {
    const { gl } = this;
    const height = gl.getSize(new THREE.Vector2()).y;
    gl.setViewport(rect.x, height - rect.y - rect.height, rect.width, rect.height);
    gl.setScissor(clip.x, height - clip.y - clip.height, clip.width, clip.height);
    gl.setClearColor(0x000000, 1);
    gl.clear();
    const aspect = rect.width / Math.max(1, rect.height);
    const cam = eyeCamera(s);
    if (id === "eye") {
      const table = this.tableFor(s);
      const u = this.eye.uniforms;
      // On a tall screen the angle given is the width's, or the mouth would not fit.
      const tan = Math.tan((s.fov * Math.PI) / 360) / Math.min(1, aspect / 1.1);
      u.uFwd.value.set(...cam.forward);
      u.uRight.value.set(...cam.right);
      u.uUp.value.set(...cam.up);
      u.uN.value.set(...cam.n);
      u.uShift.value.set(...shift);
      u.uTan.value = tan;
      u.uAspect.value = aspect;
      u.uPixel.value = (2 * tan) / Math.max(1, rect.height * gl.getPixelRatio());
      u.uCritical.value = table.critical;
      u.uTime.value = seconds % 1000;
      u.uFates.value.set(FATE[table.fates[0]], FATE[table.fates[1]]);
      u.uMeets.value.set(...(table.meets.flat().map(Number) as [number, number, number, number]));
      u.uShow.value.set(s.grid, s.rings, s.markers, s.light);
      gl.render(this.eyeScene, this.flat);
      return;
    }
    if (id === "shape") {
      this.shape ??= new ShapeLayer();
      this.shape.update(s, this.tableFor(s), cam.n, aspect, shift, seconds, rect.height * gl.getPixelRatio(), this.images);
      gl.render(this.shape.scene, this.shape.camera);
    } else {
      this.outside ??= new OutsideLayer(this.eye.uniforms, this.small);
      this.outside.update(s, aspect, shift, seconds, rect.height * gl.getPixelRatio());
      if (!this.shadowed) {
        gl.shadowMap.needsUpdate = true;
        this.shadowed = true;
      }
      gl.render(this.outside.scene, this.outside.camera);
    }
    if (s.light < 0.999) this.shade(1 - s.light);
  }

  private black: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> | null = null;
  private readonly blackScene = new THREE.Scene();

  private shade(alpha: number) {
    if (!this.black) {
      this.black = new THREE.Mesh(this.quad, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, depthTest: false }));
      this.black.frustumCulled = false;
      this.blackScene.add(this.black);
    }
    this.black.material.opacity = alpha;
    this.gl.render(this.blackScene, this.flat);
  }

  dispose() {
    this.images.dispose();
    this.blank.dispose();
    this.texture.dispose();
    this.eye.dispose();
    this.quad.dispose();
    this.shape?.dispose();
    this.outside?.dispose();
    this.black?.material.dispose();
  }
}
