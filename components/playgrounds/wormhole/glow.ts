import * as THREE from "three";

/** A soft halo in the camera plane, with depth testing against foreground geometry. */
export function halo(size: number, color: THREE.Color, ring = false) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { tint: { value: color }, ring: { value: ring }, opacity: { value: 1 } },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vec4 centre = modelViewMatrix * vec4(0., 0., 0., 1.);
        centre.xy += position.xy;
        gl_Position = projectionMatrix * centre;
        vUv = uv * 2. - 1.;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 tint;
      uniform bool ring;
      uniform float opacity;
      varying vec2 vUv;
      void main() {
        float r = length(vUv);
        float d = abs(r - 0.6);
        float glow = ring ? 0.58 * exp(-d * 91.) + 0.19 * exp(-d * 12.) : 0.68 * exp(-r * r * 6.);
        gl_FragColor = vec4(tint, opacity * glow * (1. - smoothstep(0.82, 1., r)));
      }`,
  }));
  mesh.renderOrder = 3;
  return mesh;
}
