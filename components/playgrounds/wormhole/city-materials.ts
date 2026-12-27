import * as THREE from "three";

/** Tileable data atlas. R is noise, G is the glazing mask, B is room lighting.
 * Mipmaps integrate groups of windows at a distance instead of flickering. */
export function cityAtlas(rand: () => number) {
  const size = 512;
  const pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 8) {
    const occupancy = rand() * 0.53;
    for (let x = 0; x < size; x += 8) {
      const room = rand() < occupancy ? 100 + 155 * rand() : 0;
      for (let j = 0; j < 8; j++) {
        for (let i = 0; i < 8; i++) {
          const index = ((y + j) * size + x + i) * 4;
          const glass = i > 0 && j > 1 && j < 7;
          pixels[index] = rand() * 255;
          pixels[index + 1] = glass ? 255 : 0;
          pixels[index + 2] = glass ? room : 0;
          pixels[index + 3] = 255;
        }
      }
    }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.generateMipmaps = true;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

export function facades(atlas: THREE.Texture) {
  const material = new THREE.MeshLambertMaterial();
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCity = { value: atlas };
    shader.vertexShader = /* glsl */ `
      varying vec3 vBlock, vFace, vLocal;
      varying float vId;
    ` + shader.vertexShader.replace("#include <begin_vertex>", /* glsl */ `
      #include <begin_vertex>
      vBlock = (instanceMatrix * vec4(position, 1.)).xyz;
      vFace = normal;
      vLocal = position;
      vId = fract(dot(instanceMatrix[3].xz, vec2(37.31, 123.27)));
    `);
    shader.fragmentShader = /* glsl */ `
      uniform sampler2D uCity;
      varying vec3 vBlock, vFace, vLocal;
      varying float vId;
    ` + shader.fragmentShader.replace("#include <color_fragment>", /* glsl */ `
      #include <color_fragment>
      vec3 eye = normalize(cameraPosition - vBlock);
      vec3 reflected = reflect(-eye, vFace);
      float wall = 1. - abs(vFace.y);
      vec2 uvCity = vec2(dot(vBlock.xz, abs(vFace.zx)), vBlock.y);
      vec3 tex = texture2D(uCity, uvCity * vec2(3.35 + vId * 1.5, 3.65) + vId).rgb;
      float shade = smoothstep(0., 0.21, vBlock.y);
      float sky = clamp(0.54 + reflected.y * 0.65, 0., 1.);
      float west = pow(max(0., dot(reflected, normalize(vec3(-0.74, 0.19, -0.65)))), 12.);
      vec3 glass = mix(vec3(0.018, 0.042, 0.091), vec3(0.32, 0.50, 0.69), sky);
      glass += west * vec3(0.84, 0.39, 0.19);
      float glazing = tex.g * wall;
      diffuseColor.rgb *= mix(0.55, 1.12, shade) * (1. - glazing * 0.74);
      float roof = smoothstep(0.38, 0.47, max(abs(vLocal.x), abs(vLocal.z)));
      diffuseColor.rgb *= mix(0.72 + tex.r * 0.24, 1., max(wall, roof));
      totalEmissiveRadiance += glazing * glass * (0.12 + 0.33 * shade);
      vec3 lights = mix(vec3(1., 0.50, 0.19), vec3(0.51, 0.79, 1.), step(0.76, vId));
      totalEmissiveRadiance += wall * tex.b * lights * (0.32 + 0.65 * shade);
    `);
  };
  return material;
}

/** Match the asphalt, sidewalks and painted lines to the lots in city.ts. */
export function streets(atlas: THREE.Texture) {
  const material = new THREE.MeshLambertMaterial({ color: "#354454" });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCity = { value: atlas };
    shader.vertexShader = "varying vec2 vStreet;\n" + shader.vertexShader.replace(
      "#include <begin_vertex>", "#include <begin_vertex>\n vStreet = vec2(position.x, -position.y);",
    );
    shader.fragmentShader = "uniform sampler2D uCity; varying vec2 vStreet;\n" + shader.fragmentShader.replace(
      "#include <color_fragment>", /* glsl */ `
      #include <color_fragment>
      vec2 pitch = vec2(0.24, 0.16);
      vec2 dist = abs(fract(vStreet / pitch + 0.5) - 0.5) * pitch;
      float d = min(dist.x, dist.y);
      float aa = max(fwidth(d), 0.0001);
      float island = 1. - smoothstep(2.6, 3.2, abs(vStreet.y));
      float pavement = smoothstep(0.011 - aa, 0.011 + aa, d);
      float paint = 1. - smoothstep(0., 0.0016 + aa, d);
      float lane = step(0.48, fract((vStreet.x + vStreet.y) * 55.));
      float detail = island * (1. - smoothstep(0.006, 0.021, aa));
      float grain = texture2D(uCity, vStreet * 0.22).r;
      diffuseColor.rgb *= mix(1., 0.48 + 1.3 * pavement + 1.5 * paint * lane, detail) * (0.76 + 0.48 * grain);
    `);
  };
  return material;
}

const NOISE = /* glsl */ `
  uniform sampler2D atlas;
  float noise2d(vec2 p) { return texture2D(atlas, (p + 0.5) / 512.).r; }
  float turbulence(vec2 p) {
    return 0.53 * noise2d(p) + 0.27 * noise2d(p * 2.15 + 12.4)
      + 0.14 * noise2d(p * 4.65) + 0.06 * noise2d(p * 9.2);
  }
  const vec3 sun = vec3(-0.740, 0.145, -0.657);
  vec3 dusk(vec3 d) {
    float h = max(0., d.y);
    float facing = max(0., dot(sun, d));
    vec3 horizon = mix(vec3(0.52, 0.63, 0.77), vec3(1., 0.65, 0.41), pow(facing, 4.));
    vec3 col = mix(horizon, vec3(0.065, 0.135, 0.28), 1. - exp(-h * 4.7));
    return col + vec3(1., 0.66, 0.39) * (0.31 * pow(facing, 35.) + 1.45 * pow(facing, 1500.));
  }
`;

export function atmosphere(atlas: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: { atlas: { value: atlas } },
    side: THREE.BackSide, depthWrite: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = position;
        vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vDir;
      ${NOISE}
      void main() {
        vec3 d = normalize(vDir);
        vec2 uv = d.xz / (0.07 + max(0., d.y));
        float haze = turbulence(uv * vec2(2., 4.4));
        float cloud = smoothstep(0.42, 0.76, haze) * smoothstep(0., 0.19, d.y);
        vec3 col = dusk(d);
        col = mix(col, vec3(0.89, 0.77, 0.76), cloud * 0.32);
        // Two receding ridges at the horizon, continuous as the camera orbits.
        float farRidge = 0.085 * turbulence(d.xz * 19.) + 0.015 * noise2d(d.xz * 95.);
        float nearRidge = 0.055 * turbulence(d.xz * 27. + 13.);
        col = mix(col, col * vec3(0.71, 0.79, 0.9), 1. - smoothstep(farRidge, farRidge + 0.003, d.y));
        col = mix(col, vec3(0.46, 0.55, 0.69), 1. - smoothstep(nearRidge, nearRidge + 0.002, d.y));
        gl_FragColor = vec4(col, 1.);
      }`,
  });
}

export function river(atlas: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: { atlas: { value: atlas }, time: { value: 0 } },
    transparent: true,
    vertexShader: /* glsl */ `
      varying vec3 world;
      void main() {
        world = (modelMatrix * vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(world, 1.);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 world;
      uniform float time;
      ${NOISE}
      void main() {
        vec3 view = cameraPosition - world;
        vec3 eye = normalize(view);
        vec2 uv = world.xz * vec2(38., 125.);
        float wave = turbulence(uv + vec2(time * 0.52, 0.)) - 0.5;
        float chop = noise2d(uv.yx * 0.45 - time * 0.36) - 0.5;
        vec3 n = normalize(vec3(chop * 0.085, 1., wave * 0.22));
        vec3 r = reflect(-eye, n);
        float fresnel = pow(1. - max(0., dot(eye, n)), 3.);
        vec3 water = mix(vec3(0.055, 0.15, 0.21), dusk(r), 0.26 + 0.55 * fresnel);
        water += vec3(1., 0.67, 0.36) * pow(max(0., dot(sun, r)), 280.);
        water += wave * 0.09 + chop * 0.042;
        float fog = smoothstep(20., 58., length(view));
        // Mirrored towers are drawn under this translucent surface.
        gl_FragColor = vec4(mix(water, vec3(0.52, 0.63, 0.77), fog), clamp(0.84 - 0.17 * fresnel + wave * 0.32 + fog, 0., 1.));
      }`,
  });
}
