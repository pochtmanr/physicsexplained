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

export const GLOBE = {
  pitch: 0.55, dotFill: 0.72, size: 0.62, tilt: 18, twinkle: 0.55,
  color: "#EEF2F9", accent: "#6FB8C6", background: "#07090D",
  glow: 1.1, atmosphere: 1.15, shellThickness: 0.055, dust: 1, turbulence: 0.6,
  coast: 0.8, wireframe: 0.14, ocean: 0.3, xray: 0.06,
  scan: 0.45, scanSpeed: 0.22, elevation: 0.3, dispersion: 0,
  lightAngle: -25, lightStrength: 0.55, longitude: -30, maxZoom: 6,
};
type Settings = typeof GLOBE;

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

function useMaterial(vertexShader: string, fragmentShader: string, values: Uniforms, clock: RefObject<GlobeClock>) {
  const material = useMemo(() => new THREE.ShaderMaterial({
    vertexShader, fragmentShader, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    uniforms: Object.fromEntries(Object.entries(values).map(([key, value]) => [key, { value }])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), []);
  useEffect(() => { for (const [key, value] of Object.entries(values)) material.uniforms[key].value = value; });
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
    uColor: new THREE.Color(p.color), uAccent: new THREE.Color(p.accent), uGlow: p.glow, uCoast: p.coast, uDetail: 0,
  }, clock);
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
  const coastMaterial = useMaterial(shader.lineVertex, shader.lineFragment, { uXray: p.xray, uColor: new THREE.Color(p.color), uOpacity: p.coast * 0.68, uReveal: 0, uDetail: 0 }, clock);
  const wireMaterial = useMaterial(shader.lineVertex, shader.lineFragment, { uXray: p.xray, uColor: new THREE.Color(p.accent), uOpacity: p.wireframe, uReveal: 0, uDetail: 0 }, clock);
  return <group><lineSegments geometry={coast} material={coastMaterial} /><lineSegments geometry={wire} material={wireMaterial} /></group>;
}

function Dust({ p, clock }: { p: Settings; clock: RefObject<GlobeClock> }) {
  const { gl, size } = useThree();
  const count = Math.round(24000 * p.dust);
  const geometry = useMemo(() => shellGeometry(count), [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const material = useMaterial(shader.dustVertex, shader.dustFragment, {
    uTime: 0, uThickness: p.shellThickness, uTurbulence: p.turbulence, uResolution: Math.min(size.width, size.height) * gl.getPixelRatio(),
    uDispersion: p.dispersion, uBurst: 0, uReveal: 0, uAccent: new THREE.Color(p.accent), uOpacity: 0.42 + p.glow * 0.4, uDetail: 0,
  }, clock);
  return <points geometry={geometry} material={material} frustumCulled={false} />;
}

function Corona({ p }: { p: Settings }) {
  return <group>
    <mesh renderOrder={-9}>
      <planeGeometry args={[3, 3]} />
      <shaderMaterial transparent depthWrite={false} depthTest={false} blending={THREE.AdditiveBlending}
        uniforms={{ uColor: { value: new THREE.Color(p.color) }, uIntensity: { value: p.atmosphere * p.glow }, uLightAngle: { value: rad(p.lightAngle) } }}
        vertexShader={`varying vec2 vPosition;void main(){vPosition=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
        fragmentShader={`varying vec2 vPosition;uniform vec3 uColor;uniform float uIntensity,uLightAngle;void main(){float r=length(vPosition);vec2 n=normalize(vPosition+vec2(.0001));vec2 light=normalize(vec2(sin(uLightAngle)*.5,.95));float lit=.04+.96*pow(max(0.,dot(n,light)),5.);float corona=exp(-pow((r-1.035)/.085,2.))*smoothstep(.95,1.015,r);gl_FragColor=vec4(uColor,corona*lit*uIntensity*.2);}`} />
    </mesh>
    {[{ scale: 1.013, intensity: 0.65, power: 6 }, { scale: 1.055, intensity: 0.26, power: 3 }, { scale: 1.11, intensity: 0.10, power: 2 }].map((layer, i) =>
      <mesh key={i} scale={layer.scale}>
        <sphereGeometry args={[1, 80, 64]} />
        <shaderMaterial vertexShader={shader.atmosphereVertex} fragmentShader={shader.atmosphereFragment} transparent depthWrite={false} depthTest={false} side={THREE.BackSide} blending={THREE.AdditiveBlending}
          uniforms={{ uColor: { value: new THREE.Color(i === 0 ? p.color : p.accent) }, uIntensity: { value: p.atmosphere * layer.intensity * (0.7 + p.glow * 0.5) }, uPower: { value: layer.power }, uLightAngle: { value: rad(p.lightAngle) } }} />
      </mesh>
    )}
  </group>;
}

/**
 * The dotted Earth. `children` are drawn in the non-rotating frame around it
 * (Earth's axis is y, the equator is the xz plane), which is where orbits live.
 */
export function GlobeScene({ clock, input, children }: { clock: RefObject<GlobeClock>; input: RefObject<GlobeInput>; children?: ReactNode }) {
  const p = GLOBE;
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
          <mesh renderOrder={-10}><sphereGeometry args={[0.992, 80, 64]} /><meshBasicMaterial color={p.background} /></mesh>
          <Terrain p={p} clock={clock} />
          <Structure p={p} clock={clock} />
          <Dust p={p} clock={clock} />
        </group>
        {children}
      </group>
    </group>
    <Corona p={p} />
  </>;
}
