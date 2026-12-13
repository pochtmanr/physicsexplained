import { useEffect, useMemo, useRef } from "react";
import type { RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Theme } from "@/lib/theme";
import { shaderColor, type GlobeClock } from "./globe-scene";
import {
  SPACECRAFT,
  SPACECRAFT_IDS,
  craftColor,
  displayRadius,
  orbitState,
  periodSeconds,
  type Spacecraft,
  type SpacecraftId,
} from "./spacecraft";

/** How much orbit altitudes are stretched when not at true scale. */
export const EXAGGERATION = 4;
/** Dots per orbit, spaced equally in time: they bunch up where the craft is slow. */
const ORBIT_DOTS = 160;

const DOT_VERTEX = /* glsl */ `
  uniform float uSize;
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = uSize;
  }
`;
const DOT_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.32, d);
    if (a <= 0.0) discard;
    gl_FragColor = vec4(uColor, a * uOpacity);
  }
`;

function dotMaterial(color: THREE.Color) {
  return new THREE.ShaderMaterial({
    vertexShader: DOT_VERTEX,
    fragmentShader: DOT_FRAGMENT,
    transparent: true,
    depthWrite: false,
    uniforms: {
      uColor: { value: color },
      uSize: { value: 2 },
      uOpacity: { value: 1 },
    },
  });
}

export interface Telemetry {
  altitudeKm: number;
  speedKmS: number;
  trueAnomalyRad: number;
}

interface OrbitProps {
  craft: Spacecraft;
  theme: Theme;
  selected: boolean;
  exaggeration: number;
  clock: RefObject<GlobeClock>;
  onTelemetry?: (telemetry: Telemetry) => void;
}

function Orbit({ craft, theme, selected, exaggeration, clock, onTelemetry }: OrbitProps) {
  const pixelRatio = useThree((state) => state.gl.getPixelRatio());

  const path = useMemo(() => {
    const period = periodSeconds(craft);
    const positions = new Float32Array(ORBIT_DOTS * 3);
    for (let i = 0; i < ORBIT_DOTS; i++) {
      const state = orbitState(craft, (period * i) / ORBIT_DOTS);
      const r = displayRadius(state.altitudeKm, exaggeration);
      positions[i * 3] = state.direction[0] * r;
      positions[i * 3 + 1] = state.direction[1] * r;
      positions[i * 3 + 2] = state.direction[2] * r;
    }
    return new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(positions, 3));
  }, [craft, exaggeration]);
  const marker = useMemo(
    () => new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(3), 3)),
    [],
  );
  const light = theme === "light";
  const color = useMemo(() => shaderColor(craftColor(craft, theme), light), [craft, theme, light]);
  const pathMaterial = useMemo(() => dotMaterial(color), [color]);
  const markerMaterial = useMemo(() => dotMaterial(color), [color]);
  const haloMaterial = useMemo(() => dotMaterial(color), [color]);

  useEffect(
    () => () => {
      path.dispose();
      marker.dispose();
      pathMaterial.dispose();
      markerMaterial.dispose();
      haloMaterial.dispose();
    },
    [path, marker, pathMaterial, markerMaterial, haloMaterial],
  );

  const sinceReport = useRef(1);

  useFrame((_, delta) => {
    const state = orbitState(craft, clock.current.sim);
    const r = displayRadius(state.altitudeKm, exaggeration);
    const position = marker.getAttribute("position") as THREE.BufferAttribute;
    position.setXYZ(0, state.direction[0] * r, state.direction[1] * r, state.direction[2] * r);
    position.needsUpdate = true;

    pathMaterial.uniforms.uSize.value = (selected ? 2.6 : 2) * pixelRatio;
    pathMaterial.uniforms.uOpacity.value = selected ? 0.85 : light ? 0.45 : 0.3;
    markerMaterial.uniforms.uSize.value = (selected ? 11 : 7) * pixelRatio;
    markerMaterial.uniforms.uOpacity.value = selected ? 1 : 0.75;
    const pulse = 0.5 + (clock.current.reduced ? 0 : 0.5 * Math.sin(clock.current.time * 3));
    haloMaterial.uniforms.uSize.value = (20 + 8 * pulse) * pixelRatio;
    haloMaterial.uniforms.uOpacity.value = selected ? 0.28 - 0.12 * pulse : 0;

    if (selected && onTelemetry) {
      sinceReport.current += delta;
      if (sinceReport.current > 0.12) {
        sinceReport.current = 0;
        onTelemetry({
          altitudeKm: state.altitudeKm,
          speedKmS: state.speedKmS,
          trueAnomalyRad: state.trueAnomalyRad,
        });
      }
    }
  });

  return (
    <group>
      <points geometry={path} material={pathMaterial} frustumCulled={false} />
      <points geometry={marker} material={haloMaterial} frustumCulled={false} />
      <points geometry={marker} material={markerMaterial} frustumCulled={false} />
    </group>
  );
}

export function OrbitLayer({
  selected,
  visible,
  trueScale,
  theme,
  clock,
  onTelemetry,
}: {
  selected: SpacecraftId;
  visible: readonly SpacecraftId[];
  trueScale: boolean;
  theme: Theme;
  clock: RefObject<GlobeClock>;
  onTelemetry: (telemetry: Telemetry) => void;
}) {
  const exaggeration = trueScale ? 1 : EXAGGERATION;
  const drawn = SPACECRAFT_IDS.filter((id) => visible.includes(id));
  return (
    <>
      {drawn.map((id) => (
        <Orbit
          key={id}
          craft={SPACECRAFT[id]}
          theme={theme}
          selected={id === selected}
          exaggeration={exaggeration}
          clock={clock}
          onTelemetry={id === selected ? onTelemetry : undefined}
        />
      ))}
    </>
  );
}
