"use client";

import { useEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Theme } from "@/lib/theme";
import { lensingFragment, lensingVertex } from "./lensing-shader";
import { buildLensTable, lensImages, type LensImage, type LensTable } from "./lens-table";
import { advanceParticle, ISCO, radius, type Particle, type Vec3 } from "./physics";

/** What changes with the site theme. Light draws the hole in ink on paper. */
export const HOLE_THEME = {
  dark: {
    light: false,
    background: "#07090D", shadow: "#000000",
    dot: "#EEF2F9", blue: "#A6E9F4", red: "#F0A24E", glow: "#D8EEF2",
    star: "#DCE4F0", grid: "#6FB8C6",
    horizon: "#6FB8C6", photon: "#FF6ADE", isco: "#F5C451",
    particles: ["#6FB8C6", "#FF6ADE", "#F5C451", "#8BE38B", "#FB923C", "#A78BFA"],
    ghost: "#EEF2F9",
  },
  light: {
    light: true,
    background: "#E7ECF3", shadow: "#1F2D47",
    dot: "#1F2D47", blue: "#2B7D8E", red: "#9A6410", glow: "#2B7D8E",
    star: "#1F2D47", grid: "#2B7D8E",
    horizon: "#9FB4C9", photon: "#B6219E", isco: "#9A6410",
    particles: ["#2B7D8E", "#B6219E", "#9A6410", "#2F7D32", "#B0531A", "#5B3FC4"],
    ghost: "#1F2D47",
  },
} as const;

/** The exact hex value, unconverted: our shaders write colours as they are. */
const raw = (hex: string) => new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace);

export const particleColor = (id: number, theme: Theme) => {
  const list = HOLE_THEME[theme].particles;
  return list[(id - 1) % list.length];
};

export const FOV = 32;
export const MIN_DISTANCE = 2.4;
export const MAX_DISTANCE = 90;
/** Steepest view, short of straight down the axis where "up" is undefined. */
export const MAX_ELEVATION = 1.5;

/** Shared clock, written by the rig every frame and read by the layers. */
export interface HoleClock {
  /** Real seconds since mount, for the intro. */
  age: number;
  /** Scene time, r_s/c. */
  sim: number;
  /** r_s/c per real second. */
  rate: number;
  playing: boolean;
  reduced: boolean;
}

/** Pointer and keyboard input. Elevation is the camera's angle above the disk plane. */
export interface HoleInput {
  yaw: number;
  elevation: number;
  zoom: number;
}

/** The camera as it is this frame, for picking what was clicked. */
export interface HoleView {
  cam: Vec3;
  right: Vec3;
  up: Vec3;
  forward: Vec3;
  tanHalf: number;
  aspect: number;
}

export interface HoleFlags {
  lensing: boolean;
  doppler: boolean;
  redshift: boolean;
  guides: boolean;
  skyGrid: boolean;
  diskOuter: number;
}

/** Distance that fits the whole disk on screen at zoom 1. */
export function baseDistance(aspect: number, diskOuter: number) {
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  const wide = tanHalf * Math.min(aspect, 1.5);
  return THREE.MathUtils.clamp((diskOuter * 1.15) / wide, 24, 70);
}

export const zoomLimits = (aspect: number, diskOuter: number) => {
  const base = baseDistance(aspect, diskOuter);
  return { min: base / MAX_DISTANCE, max: base / MIN_DISTANCE };
};

/** Moves the camera; runs first each frame. */
export function CameraRig({
  clock,
  input,
  view,
  diskOuter,
}: {
  clock: RefObject<HoleClock>;
  input: RefObject<HoleInput>;
  view: RefObject<HoleView>;
  diskOuter: number;
}) {
  const { camera, size } = useThree();
  const smooth = useRef<{ yaw: number; elevation: number; distance: number } | null>(null);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const state = clock.current;
    const m = input.current;
    state.age += dt;
    if (state.playing) state.sim += dt * state.rate;
    const aspect = size.width / Math.max(1, size.height);
    const limits = zoomLimits(aspect, diskOuter);
    m.zoom = THREE.MathUtils.clamp(m.zoom, limits.min, limits.max);
    m.elevation = THREE.MathUtils.clamp(m.elevation, -MAX_ELEVATION, MAX_ELEVATION);
    const target = baseDistance(aspect, diskOuter) / m.zoom;
    if (!smooth.current || state.reduced) {
      smooth.current = { yaw: m.yaw, elevation: m.elevation, distance: target };
    } else {
      const s = smooth.current;
      s.yaw = THREE.MathUtils.damp(s.yaw, m.yaw, 8, dt);
      s.elevation = THREE.MathUtils.damp(s.elevation, m.elevation, 8, dt);
      // Zoom in log space, so a step feels the same near and far.
      s.distance = Math.exp(THREE.MathUtils.damp(Math.log(s.distance), Math.log(target), 6, dt));
    }
    const { yaw, elevation, distance } = smooth.current;
    camera.position.set(
      distance * Math.cos(elevation) * Math.sin(yaw),
      distance * Math.sin(elevation),
      distance * Math.cos(elevation) * Math.cos(yaw),
    );
    camera.up.set(0, 1, 0);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    const v = view.current;
    v.cam = [camera.position.x, camera.position.y, camera.position.z];
    v.right = [e[0], e[1], e[2]];
    v.up = [e[4], e[5], e[6]];
    v.forward = [-e[8], -e[9], -e[10]];
    v.tanHalf = Math.tan(THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov / 2));
    v.aspect = aspect;
  }, -2);
  return null;
}

/** The ray-traced hole, disk and sky, on one full-screen quad. */
export function LensQuad({
  theme,
  flags,
  clock,
  view,
}: {
  theme: Theme;
  flags: HoleFlags;
  clock: RefObject<HoleClock>;
  view: RefObject<HoleView>;
}) {
  const { gl, size } = useThree();
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: lensingVertex,
        fragmentShader: lensingFragment,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          uResolution: { value: new THREE.Vector2(1, 1) },
          uCam: { value: new THREE.Vector3() },
          uRight: { value: new THREE.Vector3() },
          uUp: { value: new THREE.Vector3() },
          uForward: { value: new THREE.Vector3() },
          uTanHalf: { value: 0.3 },
          uAspect: { value: 1 },
          uTime: { value: 0 },
          uReveal: { value: 0 },
          uLensing: { value: 1 },
          uDoppler: { value: 1 },
          uRedshift: { value: 1 },
          uGuides: { value: 0 },
          uSkyGrid: { value: 1 },
          uDiskIn: { value: ISCO },
          uDiskOut: { value: 13 },
          uLight: { value: 0 },
          uBg: { value: new THREE.Color() },
          uShadow: { value: new THREE.Color() },
          uDot: { value: new THREE.Color() },
          uBlue: { value: new THREE.Color() },
          uRed: { value: new THREE.Color() },
          uGlow: { value: new THREE.Color() },
          uStar: { value: new THREE.Color() },
          uGrid: { value: new THREE.Color() },
          uHorizonLine: { value: new THREE.Color() },
          uPhotonLine: { value: new THREE.Color() },
          uIscoLine: { value: new THREE.Color() },
        },
      }),
    [],
  );
  useEffect(() => () => material.dispose(), [material]);

  useEffect(() => {
    const u = material.uniforms;
    const p = HOLE_THEME[theme];
    u.uLight.value = p.light ? 1 : 0;
    u.uBg.value = raw(p.background);
    u.uShadow.value = raw(p.shadow);
    u.uDot.value = raw(p.dot);
    u.uBlue.value = raw(p.blue);
    u.uRed.value = raw(p.red);
    u.uGlow.value = raw(p.glow);
    u.uStar.value = raw(p.star);
    u.uGrid.value = raw(p.grid);
    u.uHorizonLine.value = raw(p.horizon);
    u.uPhotonLine.value = raw(p.photon);
    u.uIscoLine.value = raw(p.isco);
  }, [material, theme]);

  useEffect(() => {
    const u = material.uniforms;
    u.uLensing.value = flags.lensing ? 1 : 0;
    u.uDoppler.value = flags.doppler ? 1 : 0;
    u.uRedshift.value = flags.redshift ? 1 : 0;
    u.uGuides.value = flags.guides ? 1 : 0;
    u.uSkyGrid.value = flags.skyGrid ? 1 : 0;
    u.uDiskOut.value = flags.diskOuter;
  }, [material, flags.lensing, flags.doppler, flags.redshift, flags.guides, flags.skyGrid, flags.diskOuter]);

  useFrame(() => {
    const u = material.uniforms;
    const v = view.current;
    const state = clock.current;
    const ratio = gl.getPixelRatio();
    (u.uResolution.value as THREE.Vector2).set(size.width * ratio, size.height * ratio);
    (u.uCam.value as THREE.Vector3).set(...v.cam);
    (u.uRight.value as THREE.Vector3).set(...v.right);
    (u.uUp.value as THREE.Vector3).set(...v.up);
    (u.uForward.value as THREE.Vector3).set(...v.forward);
    u.uTanHalf.value = v.tanHalf;
    u.uAspect.value = v.aspect;
    // Each ring turns at its own rate, so time cannot wrap; keep it small enough for float precision.
    u.uTime.value = state.sim % 40000;
    u.uReveal.value = state.reduced ? 1 : Math.min(1, state.age / 1.4);
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1} material={material}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

/* --------------------------------------------------------- particles */

export const MAX_PARTICLES = 12;
const TRAIL = 40;
const GHOST = 160;
const CAPACITY = (MAX_PARTICLES * (TRAIL + 1) + GHOST) * 2;

interface Trail {
  points: Vec3[];
  last: Vec3;
}

/** Test particles, their trails, and the predicted path while one is being thrown. */
export interface ParticleStore {
  list: Particle[];
  trails: Map<number, Trail>;
  nextId: number;
  /** The particle the side panel follows. */
  selected: number | null;
  ghost: Vec3[] | null;
}

export const createStore = (): ParticleStore => ({
  list: [],
  trails: new Map(),
  nextId: 1,
  selected: null,
  ghost: null,
});

export function addParticle(store: ParticleStore, p: Particle) {
  store.list.push(p);
  store.trails.set(p.id, { points: [], last: [...p.x] });
  while (store.list.length > MAX_PARTICLES) {
    const old = store.list.shift()!;
    store.trails.delete(old.id);
  }
  store.selected = p.id;
}

const POINT_VERTEX = /* glsl */ `
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    vAlpha = aAlpha;
    vColor = aColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio;
  }
`;
const POINT_FRAGMENT = /* glsl */ `
  uniform float uLight;
  varying float vAlpha;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5) * 2.0;
    float core = 1.0 - smoothstep(0.32, 0.62, d);
    float halo = exp(-d * d * 4.0) * mix(0.45, 0.2, uLight);
    float a = (core + halo) * vAlpha;
    if (a < 0.004) discard;
    vec3 c = mix(vColor, vec3(1.0), core * 0.35 * (1.0 - uLight));
    gl_FragColor = vec4(c, a);
  }
`;

/** What the side panel shows about the followed particle, every frame. */
export type ParticleTelemetry = (particle: Particle | null) => void;

export function ParticleLayer({
  store,
  clock,
  theme,
  lensing,
  redshift,
  onTelemetry,
}: {
  store: RefObject<ParticleStore>;
  clock: RefObject<HoleClock>;
  theme: Theme;
  lensing: boolean;
  redshift: boolean;
  onTelemetry: ParticleTelemetry;
}) {
  const gl = useThree((state) => state.gl);
  const table = useRef<{ table: LensTable | null; builtAt: number }>({ table: null, builtAt: -1 });
  const images = useRef<LensImage[]>([
    { dir: [0, 0, 0], order: 0 },
    { dir: [0, 0, 0], order: 0 },
    { dir: [0, 0, 0], order: 0 },
  ]);

  const { geometry, material } = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(CAPACITY * 3), 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(CAPACITY), 1).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array(CAPACITY), 1).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(CAPACITY * 3), 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setDrawRange(0, 0);
    const material = new THREE.ShaderMaterial({
      vertexShader: POINT_VERTEX,
      fragmentShader: POINT_FRAGMENT,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      uniforms: { uPixelRatio: { value: 1 }, uLight: { value: 0 } },
    });
    return { geometry, material };
  }, []);
  useEffect(() => () => { geometry.dispose(); material.dispose(); }, [geometry, material]);

  useEffect(() => {
    const light = HOLE_THEME[theme].light;
    material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    material.uniforms.uLight.value = light ? 1 : 0;
    material.needsUpdate = true;
  }, [material, theme]);

  const colors = useMemo(() => {
    const p = HOLE_THEME[theme];
    return { particles: p.particles.map(raw), ghost: raw(p.ghost) };
  }, [theme]);

  useFrame(({ camera }, delta) => {
    const s = store.current;
    const state = clock.current;
    const dt = Math.min(delta, 0.05);

    if (state.playing) {
      const step = dt * state.rate;
      for (const p of s.list) {
        advanceParticle(p, step);
        const trail = s.trails.get(p.id)!;
        const moved = Math.hypot(p.x[0] - trail.last[0], p.x[1] - trail.last[1], p.x[2] - trail.last[2]);
        if (p.alive && moved > Math.max(0.12, 0.05 * radius(p))) {
          trail.points.push([...p.x]);
          if (trail.points.length > TRAIL) trail.points.shift();
          trail.last = [...p.x];
        }
      }
    }
    const followed = s.list.find((p) => p.id === s.selected) ?? null;
    onTelemetry(followed);
    // Gone into the hole or out of the scene: keep only the live ones.
    if (s.list.some((p) => !p.alive)) {
      for (const p of s.list) if (!p.alive) s.trails.delete(p.id);
      s.list = s.list.filter((p) => p.alive);
    }

    const cam: Vec3 = [camera.position.x, camera.position.y, camera.position.z];
    const D = Math.hypot(...cam);
    const anything = s.list.length > 0 || (s.ghost?.length ?? 0) > 0;
    const t = table.current;
    if (!lensing) t.table = null;
    else if (anything && (!t.table || (Math.abs(t.table.D - D) / D > 0.015 && state.age - t.builtAt > 0.12))) {
      t.table = buildLensTable(D);
      t.builtAt = state.age;
    }
    const lens = lensing ? t.table : null;
    // The table was traced from distance lens.D; look along the same line from there.
    const from: Vec3 = lens ? [cam[0] * (lens.D / D), cam[1] * (lens.D / D), cam[2] * (lens.D / D)] : cam;

    const position = geometry.getAttribute("position") as THREE.BufferAttribute;
    const sizeAttr = geometry.getAttribute("aSize") as THREE.BufferAttribute;
    const alphaAttr = geometry.getAttribute("aAlpha") as THREE.BufferAttribute;
    const colorAttr = geometry.getAttribute("aColor") as THREE.BufferAttribute;
    const pos = position.array as Float32Array;
    const sizes = sizeAttr.array as Float32Array;
    const alphas = alphaAttr.array as Float32Array;
    const cols = colorAttr.array as Float32Array;
    let count = 0;
    const out = images.current;

    const emit = (point: Vec3, size: number, alpha: number, color: THREE.Color) => {
      const n = lensImages(lens, from, point, out);
      for (let i = 0; i < n && count < CAPACITY; i++) {
        const img = out[i];
        const secondary = img.order === 1;
        pos[count * 3] = cam[0] + img.dir[0] * 2;
        pos[count * 3 + 1] = cam[1] + img.dir[1] * 2;
        pos[count * 3 + 2] = cam[2] + img.dir[2] * 2;
        sizes[count] = secondary ? size * 0.6 : size;
        alphas[count] = secondary ? alpha * 0.5 : alpha;
        cols[count * 3] = color.r;
        cols[count * 3 + 1] = color.g;
        cols[count * 3 + 2] = color.b;
        count++;
      }
    };

    const reveal = state.reduced ? 1 : Math.min(1, state.age / 1.4);
    for (const p of s.list) {
      const color = colors.particles[(p.id - 1) % colors.particles.length];
      const r = radius(p);
      // Light climbing out from near the horizon arrives dimmer.
      const dim = redshift ? Math.sqrt(Math.max(0, 1 - 1 / r)) : 1;
      const trail = s.trails.get(p.id)!;
      const n = trail.points.length;
      for (let i = 0; i < n; i++) {
        const age = (i + 1) / (n + 1);
        emit(trail.points[i], 2.2 + 1.6 * age, 0.55 * age * dim * reveal, color);
      }
      emit(p.x, p.id === s.selected ? 10 : 8, dim * reveal, color);
    }
    if (s.ghost) {
      for (let i = 0; i < s.ghost.length; i++) {
        const fade = 1 - i / s.ghost.length;
        emit(s.ghost[i], 2.6, 0.75 * fade, colors.ghost);
      }
    }

    position.needsUpdate = true;
    sizeAttr.needsUpdate = true;
    alphaAttr.needsUpdate = true;
    colorAttr.needsUpdate = true;
    geometry.setDrawRange(0, count);
    material.uniforms.uPixelRatio.value = gl.getPixelRatio();
  });

  return <points geometry={geometry} material={material} frustumCulled={false} renderOrder={1} />;
}

/* -------------------------------------------------------- resolution */

/**
 * Every pixel traces a light ray, so the cost is the pixel count. Lower the
 * resolution while frames are slow and raise it again when there is room.
 */
export function AdaptiveResolution({ max }: { max: number }) {
  const setDpr = useThree((state) => state.setDpr);
  const current = useThree((state) => state.viewport.dpr);
  const sample = useRef({ time: 0, frames: 0, cooldown: 1.5 });
  const dpr = useRef(current);
  useFrame((_, delta) => {
    const s = sample.current;
    s.time += delta;
    s.frames += 1;
    s.cooldown -= delta;
    if (s.frames < 30) return;
    const average = s.time / s.frames;
    s.time = 0;
    s.frames = 0;
    if (s.cooldown > 0) return;
    let next = dpr.current;
    if (average > 1 / 38) next = Math.max(0.5, dpr.current * 0.82);
    else if (average < 1 / 57) next = Math.min(max, dpr.current * 1.12);
    if (Math.abs(next - dpr.current) > 0.02) {
      dpr.current = next;
      setDpr(next);
      s.cooldown = 1;
    }
  });
  return null;
}
