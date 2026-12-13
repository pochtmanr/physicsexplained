// Adapted from the "Particle Globe" component built in Forge (forge.ui8.ai),
// project "Dotted Globe". Changes for this playground: the city layer, flight
// arcs and halo rings are gone; Earth's spin is driven by simulated time; the
// view (not the planet) turns when dragged, so orbits stay fixed in space
// while Earth rotates beneath them.
import { useEffect, useMemo, useRef } from "react";
import type { ReactNode, RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { terrainGeometry, coastGeometry, shellGeometry, rad } from "./globe-geometry";
import * as shader from "./globe-shaders";
import { cameraDistance, MIN_ZOOM } from "./globe-navigation";
import { earthRotation } from "./spacecraft";
import type { Theme } from "@/lib/theme";

export const GLOBE = {
  pitch: 0.55, dotFill: 0.72, size: 0.62, tilt: 18, twinkle: 0.55,
  glow: 1.1, atmosphere: 1.15, shellThickness: 0.055, dust: 1, turbulence: 0.6,
  coast: 0.8, wireframe: 0.14, ocean: 0.3, xray: 0.06,
  scan: 0.45, scanSpeed: 0.22, elevation: 0.3, dispersion: 0,
  lightAngle: -25, lightStrength: 0.55, longitude: -30, maxZoom: 6,
};

/** What changes with the site theme. The light globe is drawn in ink. */
export const GLOBE_THEME = {
  dark: {
    light: false, color: "#EEF2F9", accent: "#6FB8C6", corona: "#EEF2F9",
    /** Behind the globe, and the globe's own solid body. */
    background: "#07090D", body: "#07090D",
    dustOpacity: 1, coronaStrength: 1,
  },
  light: {
    light: true, color: "#1F2D47", accent: "#2B7D8E", corona: "#6FA6B5",
    background: "#E7ECF3", body: "#FBFCFE",
    dustOpacity: 0.55, coronaStrength: 0.9,
  },
} as const;
type Settings = typeof GLOBE & (typeof GLOBE_THEME)[Theme];

/**
 * A colour for our custom shaders, which write their output as is. On light
 * that has to be the plain hex value, or ink comes out too dark; the dark
 * theme keeps the converted (slightly deeper) values it was tuned with.
 */
export function shaderColor(hex: string, light: boolean): THREE.Color {
  return light
    ? new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace)
    : new THREE.Color(hex);
}

/** Light adds up on dark; on a pale background it would vanish, so ink covers. */
const blendingFor = (light: boolean) => (light ? THREE.NormalBlending : THREE.AdditiveBlending);

/** Shared clock and flags, written by the scene every frame and read by its layers. */
export interface GlobeClock {
  /** Real seconds since mount, for shimmer and scan effects. */
  time: number;
  age: number;
  /** Simulated seconds of flight. */
  sim: number;
  /** Simulated seconds per real second. */
  rate: number;
  playing: boolean;
  reduced: boolean;
  zoom: number;
}

/** Pointer and keyboard input, written by the host element. */
export interface GlobeInput {
  yaw: number;
  pitch: number;
  down: boolean;
  x: number;
  y: number;
  zoom: number;
}

type Uniforms = Record<string, number | THREE.Color>;

function useMaterial(vertexShader: string, fragmentShader: string, values: Uniforms, clock: RefObject<GlobeClock>, light: boolean) {
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false, depthTest: false,
    uniforms: Object.fromEntries(Object.entries(values).map(([key, value]) => [key, { value }])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), []);
  useEffect(() => {
    material.blending = blendingFor(light);
    for (const [key, value] of Object.entries(values)) material.uniforms[key].value = value;
  });
  useEffect(() => () => material.dispose(), [material]);
  useFrame(() => {
    const state = clock.current, u = material.uniforms;
    if (u.uTime) u.uTime.value = state.time;
    if (u.uDetail) u.uDetail.value = THREE.MathUtils.smoothstep(state.zoom, 1.5, 5);
    if (u.uReveal) u.uReveal.value = state.reduced ? 1 : Math.min(1, state.age / 1.8);
  });
  return material;
}

function Terrain({ p, clock }: { p: Settings; clock: RefObject<GlobeClock> }) {
  const { gl, size } = useThree();
  const geometry = useMemo(() => terrainGeometry(p.pitch), [p.pitch]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const material = useMaterial(shader.surfaceVertex, shader.surfaceFragment, {
    uTime: 0, uReveal: 0, uSize: 0.014 * (0.45 + p.dotFill), uResolution: Math.min(size.width, size.height) * gl.getPixelRatio(),
    uTwinkle: p.twinkle, uOcean: p.ocean, uElevation: p.elevation, uDispersion: p.dispersion, uBurst: 0,
    uScan: p.scan, uScanSpeed: p.scanSpeed, uPulse: -20, uXray: p.xray, uLightAngle: rad(p.lightAngle), uLightStrength: p.lightStrength,
    uColor: shaderColor(p.color, p.light), uAccent: shaderColor(p.accent, p.light), uGlow: p.glow, uCoast: p.coast, uDetail: 0, uLight: p.light ? 1 : 0,
  }, clock, p.light);
  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

function Structure({ p, clock }: { p: Settings; clock: RefObject<GlobeClock> }) {
  const coast = useMemo(coastGeometry, []);
  const wire = useMemo(() => {
    const base = new THREE.IcosahedronGeometry(0.998, 2);
    const geometry = new THREE.WireframeGeometry(base);
    base.dispose();
    return geometry;
  }, []);
  useEffect(() => () => { coast.dispose(); wire.dispose(); }, [coast, wire]);
  const coastMaterial = useMaterial(shader.lineVertex, shader.lineFragment, { uXray: p.xray, uColor: shaderColor(p.color, p.light), uOpacity: p.coast * 0.68, uReveal: 0, uDetail: 0 }, clock, p.light);
  const wireMaterial = useMaterial(shader.lineVertex, shader.lineFragment, { uXray: p.xray, uColor: shaderColor(p.accent, p.light), uOpacity: p.wireframe, uReveal: 0, uDetail: 0 }, clock, p.light);
  return <group><lineSegments geometry={coast} material={coastMaterial} /><lineSegments geometry={wire} material={wireMaterial} /></group>;
}

function Dust({ p, clock }: { p: Settings; clock: RefObject<GlobeClock> }) {
  const { gl, size } = useThree();
  const count = Math.round(24000 * p.dust);
  const geometry = useMemo(() => shellGeometry(count), [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const material = useMaterial(shader.dustVertex, shader.dustFragment, {
    uTime: 0, uThickness: p.shellThickness, uTurbulence: p.turbulence, uResolution: Math.min(size.width, size.height) * gl.getPixelRatio(),
    uDispersion: p.dispersion, uBurst: 0, uReveal: 0, uAccent: shaderColor(p.accent, p.light), uOpacity: (0.42 + p.glow * 0.4) * p.dustOpacity, uDetail: 0,
  }, clock, p.light);
  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

function Corona({ p }: { p: Settings }) {
  return <group>
    <mesh renderOrder={-9}>
      <planeGeometry args={[3, 3]} />
      <shaderMaterial transparent depthWrite={false} depthTest={false} blending={blendingFor(p.light)}
        uniforms={{ uColor: { value: shaderColor(p.corona, p.light) }, uIntensity: { value: p.atmosphere * p.glow * p.coronaStrength }, uLightAngle: { value: rad(p.lightAngle) } }}
        vertexShader={`varying vec2 vPosition;void main(){vPosition=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
        fragmentShader={`varying vec2 vPosition;uniform vec3 uColor;uniform float uIntensity,uLightAngle;void main(){float r=length(vPosition);vec2 n=normalize(vPosition+vec2(.0001));vec2 light=normalize(vec2(sin(uLightAngle)*.5,.95));float lit=.04+.96*pow(max(0.,dot(n,light)),5.);float corona=exp(-pow((r-1.035)/.085,2.))*smoothstep(.95,1.015,r);gl_FragColor=vec4(uColor,corona*lit*uIntensity*.2);}`} />
    </mesh>
    {[{ scale: 1.013, intensity: 0.65, power: 6 }, { scale: 1.055, intensity: 0.26, power: 3 }, { scale: 1.11, intensity: 0.10, power: 2 }].map((layer, i) =>
      <mesh key={i} scale={layer.scale}>
        <sphereGeometry args={[1, 80, 64]} />
        <shaderMaterial vertexShader={shader.atmosphereVertex} fragmentShader={shader.atmosphereFragment} transparent depthWrite={false} depthTest={false} side={THREE.BackSide} blending={blendingFor(p.light)}
          uniforms={{ uColor: { value: shaderColor(i === 0 ? p.corona : p.accent, p.light) }, uIntensity: { value: p.atmosphere * layer.intensity * (0.7 + p.glow * 0.5) * p.coronaStrength }, uPower: { value: layer.power }, uLightAngle: { value: rad(p.lightAngle) } }} />
      </mesh>
    )}
  </group>;
}

/**
 * The dotted Earth. `children` are drawn in the non-rotating frame around it
 * (Earth's axis is y, the equator is the xz plane), which is where orbits live.
 */
export function GlobeScene({ theme, clock, input, children }: { theme: Theme; clock: RefObject<GlobeClock>; input: RefObject<GlobeInput>; children?: ReactNode }) {
  const p = useMemo<Settings>(() => ({ ...GLOBE, ...GLOBE_THEME[theme] }), [theme]);
  const root = useRef<THREE.Group>(null), view = useRef<THREE.Group>(null), planet = useRef<THREE.Group>(null);
  const { camera, size } = useThree();
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05), state = clock.current, m = input.current;
    state.age += dt;
    if (!state.reduced) state.time += dt;
    if (state.playing) state.sim += dt * state.rate;
    if (planet.current) planet.current.rotation.y = -rad(p.longitude) + earthRotation(state.sim);
    if (view.current) view.current.rotation.y = THREE.MathUtils.damp(view.current.rotation.y, m.yaw, 8, dt);
    if (root.current) root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, rad(p.tilt) + m.pitch, 8, dt);
    const aspect = size.width / size.height;
    m.zoom = THREE.MathUtils.clamp(m.zoom, MIN_ZOOM, p.maxZoom);
    const distance = cameraDistance(p.size, aspect, m.zoom);
    camera.position.z = state.reduced ? distance : THREE.MathUtils.damp(camera.position.z, distance, 5, dt);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    state.zoom = (cameraDistance(p.size, aspect, 1) - 1.04) / (camera.position.z - 1.04);
  }, -2);
  return <>
    <group ref={root} rotation={[rad(p.tilt), 0, 0]}>
      <group ref={view}>
        <group ref={planet} rotation={[0, -rad(p.longitude), 0]}>
          {/* Solid body: hides the far side of the globe and of every orbit. */}
          <mesh renderOrder={-10}><sphereGeometry args={[0.992, 80, 64]} /><meshBasicMaterial key={theme} color={p.body} toneMapped={!p.light} /></mesh>
          <Terrain p={p} clock={clock} />
          <Structure p={p} clock={clock} />
          <Dust p={p} clock={clock} />
        </group>
        {children}
      </group>
    </group>
    <Corona key={theme} p={p} />
  </>;
}
