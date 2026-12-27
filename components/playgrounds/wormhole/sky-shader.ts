/**
 * What the traveller sees. One look-up in the ray table per pixel says where
 * its light came from; the rest of this file draws what is there.
 *
 * `EYE_BODY` is written in the part of GLSL that also compiles as Metal once a
 * few names are defined (no `out` arguments, no arrays, globals only read).
 * scripts/playgrounds/render-wormhole.ts wraps it for Metal to draw the card
 * picture, and the iOS app can do the same. Keep it that way. The names it
 * reads (uTable through FETCH, uCritical, …) are listed in `EYE_UNIFORMS`.
 */
import { EPS, HALF } from "./ray-table";

/** Name and GLSL type of every value the body reads, in order. */
export const EYE_UNIFORMS = [
  ["uFwd", "vec3"],
  ["uRight", "vec3"],
  ["uUp", "vec3"],
  /** From the wormhole to the camera. */
  ["uN", "vec3"],
  /** Where the straight-ahead point is drawn, so a panel does not cover it. */
  ["uShift", "vec2"],
  ["uTan", "float"],
  ["uAspect", "float"],
  /** Angle one pixel covers. */
  ["uPixel", "float"],
  ["uCritical", "float"],
  ["uTime", "float"],
  /** Where each half of the table ends: 0 our sky, 1 the other, 2 nowhere. */
  ["uFates", "vec2"],
  /** Whether each half passes our mouth and the other mouth: half 0 in xy, half 1 in zw. */
  ["uMeets", "vec4"],
  ["uBuoyOurs", "vec3"],
  ["uBuoyOther", "vec3"],
  /** Sky grid, rings, marker spheres, brightness. */
  ["uShow", "vec4"],
] as const;

export const EYE_BODY = /* glsl */ `
  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  vec3 hash32(vec2 p) {
    vec3 q = fract(vec3(p.x, p.y, p.x) * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yxz + 33.33);
    return fract((q.xxy + q.yzz) * q.zyx);
  }
  float cloudNoise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = p - i;
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    float a = mix(mix(hash13(i), hash13(i + vec3(1.0, 0.0, 0.0)), f.x),
                  mix(hash13(i + vec3(0.0, 1.0, 0.0)), hash13(i + vec3(1.0, 1.0, 0.0)), f.x), f.y);
    float b = mix(mix(hash13(i + vec3(0.0, 0.0, 1.0)), hash13(i + vec3(1.0, 0.0, 1.0)), f.x),
                  mix(hash13(i + vec3(0.0, 1.0, 1.0)), hash13(i + vec3(1.0, 1.0, 1.0)), f.x), f.y);
    return mix(a, b, f.z);
  }
  // Octaves finer than a pixel are left out, so squeezed parts do not shimmer.
  float fbm(vec3 p, float foot) {
    float sum = 0.0;
    float amp = 0.5;
    float size = foot;
    for (int i = 0; i < 6; i++) {
      float keep = 1.0 - smoothstep(0.25, 0.9, size);
      sum += amp * mix(0.5, cloudNoise(p), keep);
      p = p * 2.03 + vec3(17.1, 5.3, 9.7);
      size *= 2.03;
      amp *= 0.5;
    }
    return sum;
  }

  // Stars on the six faces of a cube round the viewer. Colour in rgb.
  vec3 starLayer(vec3 d, float n, float chance, float foot, float seed) {
    vec3 a = abs(d);
    vec2 uv;
    float face;
    float m;
    if (a.x >= a.y && a.x >= a.z) { uv = d.yz / a.x; face = d.x > 0.0 ? 0.0 : 1.0; m = a.x; }
    else if (a.y >= a.z) { uv = d.xz / a.y; face = d.y > 0.0 ? 2.0 : 3.0; m = a.y; }
    else { uv = d.xy / a.z; face = d.z > 0.0 ? 4.0 : 5.0; m = a.z; }
    vec2 g = uv * n;
    vec2 id = floor(g);
    vec3 rnd = hash32(id + face * 131.0 + seed);
    if (rnd.x > chance) return vec3(0.0);
    vec2 local = fract(g) - 0.5 - (rnd.yz - 0.5) * 0.6;
    float cells = foot / m * n * 0.5;
    float radius = 0.05 + cells * 1.1;
    float flux = pow(rnd.y, 7.0) * 2.4 + 0.10;
    float k = 0.0025 / (radius * radius);
    float s = flux * min(k, 1.0) * exp(-dot(local, local) / (radius * radius) * 2.2);
    vec3 tint = mix(vec3(1.0, 0.80, 0.62), vec3(0.68, 0.82, 1.0), rnd.z);
    return tint * s * 2.2;
  }

  float gridLines(vec3 d, float foot) {
    float lat = asin(clamp(d.y, -1.0, 1.0));
    float lon = atan(d.z, d.x);
    float spacing = 0.2617993878;
    float dLat = abs(fract(lat / spacing + 0.5) - 0.5) * spacing;
    float dLon = abs(fract(lon / spacing + 0.5) - 0.5) * spacing * cos(lat);
    float w = max(foot, 0.0011);
    float line = max(1.0 - smoothstep(w * 0.4, w * 1.4, dLat), 1.0 - smoothstep(w * 0.4, w * 1.4, dLon));
    return line * (1.0 - smoothstep(1.2, 1.5, abs(lat))) * (1.0 - smoothstep(0.03, 0.12, foot));
  }

  // A ringed planet towards c. rgb is light already multiplied by coverage, a is coverage.
  vec4 planet(vec3 d, vec3 c, float size, float foot) {
    float z = dot(d, c);
    if (z < 0.5) return vec4(0.0);
    vec3 e1 = normalize(cross(vec3(0.0, 1.0, 0.0), c));
    vec3 e2 = cross(c, e1);
    vec2 p = vec2(dot(d, e1), dot(d, e2)) / (z * size);
    float f = foot / size;
    vec3 sun = normalize(vec3(-0.75, 0.35, 0.55));
    float rr = dot(p, p);
    float body = 1.0 - smoothstep(1.0 - 1.5 * f, 1.0 + 1.5 * f, sqrt(rr));
    vec3 n = vec3(p, sqrt(max(0.0, 1.0 - rr)));
    vec3 axis = normalize(vec3(0.30, 0.86, 0.42));
    float lat = dot(n, axis);
    float bands = 0.5 + 0.5 * sin(lat * 17.0 + 2.2 * fbm(vec3(lat * 5.0, 1.0, 3.0), f * 4.0));
    vec3 skin = mix(vec3(0.78, 0.60, 0.42), vec3(0.98, 0.88, 0.70), bands);
    skin = mix(skin, vec3(0.62, 0.70, 0.80), smoothstep(0.55, 1.0, abs(lat)) * 0.6);
    float light = max(0.0, dot(n, sun));
    // The ring lies in the plane across the axis; e is that plane seen from here.
    float ringZ = -(p.x * axis.x + p.y * axis.y) / axis.z;
    float ringR = length(vec3(p, ringZ));
    float ringA = smoothstep(1.32, 1.38, ringR) * (1.0 - smoothstep(2.22, 2.28, ringR));
    float groove = 0.62 + 0.38 * cloudNoise(vec3(ringR * 15.0, 2.0, 5.0));
    groove *= 1.0 - 0.85 * smoothstep(0.035, 0.015, abs(ringR - 1.93));
    ringA *= groove * 0.86;
    // The planet's shadow on the ring.
    vec3 q = vec3(p, ringZ);
    float along = dot(q, sun);
    float off = length(q - sun * along);
    float shade = along < 0.0 ? smoothstep(0.93, 1.04, off) : 1.0;
    vec3 ringC = mix(vec3(0.66, 0.54, 0.42), vec3(0.95, 0.88, 0.76), groove) * (0.12 + 0.88 * shade);
    // The ring's shadow on the planet.
    float t = -dot(n, axis) / max(0.05, dot(sun, axis));
    float hit = length(n + sun * t);
    float band = t > 0.0 ? smoothstep(1.32, 1.38, hit) * (1.0 - smoothstep(2.2, 2.28, hit)) : 0.0;
    light *= 1.0 - 0.6 * band;
    vec3 bodyC = skin * (0.02 + 1.15 * light) + vec3(0.25, 0.40, 0.65) * pow(1.0 - n.z, 3.0) * light;
    float front = ringZ > 0.0 ? 1.0 : 1.0 - body;
    float ra = ringA * front;
    vec3 c3 = bodyC * body * (1.0 - ra) + ringC * ra;
    return vec4(c3, body + ra * (1.0 - body));
  }

  // Our side: cold and clear, the Milky Way as a band, one ringed planet.
  vec3 ourSky(vec3 d, float foot) {
    vec3 pole = normalize(vec3(0.42, 0.86, -0.30));
    float h = dot(d, pole);
    float wisps = fbm(d * 4.0 + 3.0, foot * 4.0);
    float band = exp(-pow((h + (wisps - 0.5) * 0.22) * 4.6, 2.0));
    float dust = smoothstep(0.42, 0.70, fbm(d * 7.0 + 11.0, foot * 7.0)) * exp(-h * h * 90.0);
    vec3 col = mix(vec3(0.010, 0.017, 0.038), vec3(0.022, 0.040, 0.085), wisps);
    col += band * mix(vec3(0.10, 0.17, 0.33), vec3(0.42, 0.42, 0.50), wisps * wisps * 1.7) * (0.35 + wisps);
    col *= 1.0 - 0.72 * dust;
    vec3 stars = starLayer(d, 26.0, 0.55, foot, 0.0) + 0.75 * starLayer(d, 64.0, 0.5, foot, 17.0)
      + (0.35 + 0.9 * band) * starLayer(d, 150.0, 0.42, foot, 41.0);
    col += stars * (1.0 - 0.6 * dust);
    vec4 world = planet(d, normalize(vec3(-0.98, 0.02, -0.72)), 0.088, foot);
    return col * (1.0 - world.a) + world.rgb;
  }

  // The other side: a warm nebula, a spiral galaxy, a second sun.
  vec3 otherSky(vec3 d, float foot) {
    vec3 q = d * 1.55;
    float w1 = fbm(q + 7.0, foot * 2.1);
    float w2 = fbm(q * 1.3 + vec3(2.0, 9.0, 4.0) + w1 * 1.6, foot * 3.2);
    float gas = fbm(q * 1.5 + vec3(w1, w2, w1) * 2.4, foot * 4.6);
    float thick = smoothstep(0.26, 0.86, gas);
    vec3 col = mix(vec3(0.045, 0.012, 0.030), vec3(0.62, 0.17, 0.13), thick);
    col = mix(col, vec3(1.0, 0.62, 0.28), pow(thick, 3.0) * 0.9);
    col += vec3(0.05, 0.26, 0.30) * smoothstep(0.46, 0.74, w2) * (1.0 - thick * 0.6);
    float lanes = smoothstep(0.50, 0.66, fbm(q * 3.1 + w2 * 2.0 + 21.0, foot * 6.5));
    col *= 1.0 - 0.45 * lanes;
    col += (starLayer(d, 30.0, 0.5, foot, 71.0) + 0.7 * starLayer(d, 84.0, 0.45, foot, 97.0)) * (1.0 - 0.5 * lanes);

    vec3 c = normalize(vec3(0.62, 0.34, 0.70));
    float z = dot(d, c);
    if (z > 0.6) {
      vec3 e1 = normalize(cross(vec3(0.25, 1.0, 0.0), c));
      vec3 e2 = cross(c, e1);
      vec2 p = vec2(dot(d, e1), dot(d, e2) * 1.9) / z;
      float r = length(p);
      float turn = atan(p.y, p.x) - 3.1 * log(max(r, 0.004));
      float arms = pow(0.5 + 0.5 * cos(2.0 * turn), 2.2);
      float grain = fbm(vec3(p * 30.0, 4.0), foot * 34.0);
      float disc = exp(-r * 4.6) * (0.22 + 1.5 * arms * (0.35 + 1.2 * grain));
      col *= 1.0 - 0.75 * exp(-r * 4.0);
      col += vec3(0.62, 0.74, 1.0) * disc * 1.2 + vec3(1.0, 0.86, 0.62) * exp(-r * 20.0) * 1.7;
    }
    float s = max(0.0, dot(d, normalize(vec3(-0.15, -0.20, 0.96))));
    float away = acos(min(s, 1.0));
    col += vec3(1.0, 0.92, 0.78) * (3.0 * (1.0 - smoothstep(0.024, 0.030 + foot, away)) + 0.5 * exp(-away * 15.0) + 0.16 * exp(-away * 4.0));
    return col;
  }

  float ringOn(vec3 m, float foot) {
    float w = max(0.011, foot * 0.8);
    vec3 a = abs(m);
    float line = 1.0 - smoothstep(w, w + max(foot, 0.004), min(a.x, min(a.y, a.z)));
    return line * (1.0 - smoothstep(0.02, 0.16, foot));
  }

  // A marker sphere towards c: rgb and coverage, lit so that its image shows which way up it is.
  vec4 marker(vec3 d, vec3 c, vec3 tint, float foot) {
    float size = 0.10;
    float z = dot(d, c);
    if (z < 0.8) return vec4(0.0);
    vec3 e1 = normalize(cross(vec3(0.0, 1.0, 0.0), c));
    vec3 e2 = cross(c, e1);
    vec2 p = vec2(dot(d, e1), dot(d, e2)) / size;
    float r = length(p);
    float f = foot / size;
    float cover = 1.0 - smoothstep(1.0 - f, 1.0 + f, r);
    vec3 n = vec3(p, sqrt(max(0.0, 1.0 - r * r)));
    float light = 0.32 + 0.85 * max(0.0, dot(n, normalize(vec3(-0.35, 0.85, 0.5))));
    // A pale cap on top and a dark belt: mirrored images give themselves away.
    vec3 skin = mix(tint, vec3(1.0), smoothstep(0.60, 0.66, n.y));
    skin = mix(skin, tint * 0.25, (1.0 - smoothstep(0.07, 0.10, abs(n.y))) * step(0.0, n.x));
    return vec4(skin * light * cover, cover);
  }

  vec4 eye(vec2 screen) {
    vec2 ndc = screen - uShift;
    vec3 dir = normalize(uFwd + ndc.x * uAspect * uTan * uRight + ndc.y * uTan * uUp);
    float up = dot(dir, uN);
    vec3 side = dir - up * uN;
    float sinT = length(side);
    vec3 T = sinT > 1e-6 ? side / sinT : uUp;
    float theta = atan(sinT, -up);

    float half1 = theta < uCritical ? 0.0 : 1.0;
    float span = half1 < 0.5 ? uCritical : 3.14159265359 - uCritical;
    float away = abs(theta - uCritical);
    float scale = log(1.0 + span / ${EPS}) / ${HALF - 1}.0;
    float u = min(log(1.0 + away / ${EPS}) / scale, ${HALF - 1}.0);
    float i = min(floor(u), ${HALF - 2}.0);
    float base = half1 * ${HALF}.0 + i;
    vec4 v0 = FETCH(base);
    vec4 v1 = FETCH(base + 1.0);
    vec4 angles = mix(v0, v1, u - i);
    // How fast the angles run, per radian on screen: the size of a pixel out there.
    vec4 rate = abs(v1 - v0) / (scale * (away + ${EPS}));
    vec4 foots = uPixel * max(rate, abs(sin(angles)) / max(sinT, 0.002));

    float fate = half1 < 0.5 ? uFates.x : uFates.y;
    vec2 meets = half1 < 0.5 ? uMeets.xy : uMeets.zw;
    vec3 d = cos(angles.x) * uN + sin(angles.x) * T;
    float foot = foots.x;

    vec3 col = vec3(0.0);
    if (fate < 0.5) col = ourSky(d, foot);
    else if (fate < 1.5) col = otherSky(d, foot);
    // Images squeezed thinner than a pixel become their average.
    vec3 mean = fate < 0.5 ? vec3(0.055, 0.080, 0.140) : fate < 1.5 ? vec3(0.30, 0.13, 0.075) : vec3(0.0);
    col = mix(col, mean, smoothstep(0.25, 1.1, foot));
    if (fate < 1.5) {
      vec3 gridC = fate < 0.5 ? vec3(0.30, 0.62, 0.86) : vec3(1.0, 0.72, 0.40);
      col += gridC * gridLines(d, foot) * uShow.x * 0.42;
      vec3 b = cos(angles.y) * uN + sin(angles.y) * T;
      vec4 ball = fate < 0.5
        ? marker(b, uBuoyOurs, vec3(1.0, 0.42, 0.08), foots.y)
        : marker(b, uBuoyOther, vec3(0.16, 0.52, 1.0), foots.y);
      ball *= uShow.z;
      col = col * (1.0 - ball.a) + ball.rgb;
    }
    // The rings on the two mouths, the further one first.
    bool fromOurs = uMeets.x > 0.5;
    float r1 = ringOn(cos(angles.z) * uN + sin(angles.z) * T, foots.z) * meets.x;
    float r2 = ringOn(cos(angles.w) * uN + sin(angles.w) * T, foots.w) * meets.y;
    vec3 c1 = vec3(0.36, 0.86, 1.0);
    vec3 c2 = vec3(1.0, 0.45, 0.78);
    float k = uShow.y * 0.9;
    if (fromOurs) col = mix(mix(col, c2, r2 * k), c1, r1 * k);
    else col = mix(mix(col, c1, r1 * k), c2, r2 * k);

    col = 1.0 - exp(-col * 1.35);
    // A little grain, or the dark gradients show steps.
    col += (hash13(vec3(ndc * 791.0, fract(uTime) * 61.0)) - 0.5) / 200.0;
    return vec4(col * uShow.w, 1.0);
  }
`;

export const eyeVertex = /* glsl */ `
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const eyeFragment = /* glsl */ `
  precision highp float;
  precision highp int;
  precision highp sampler2D;
  varying vec2 vNdc;
  uniform sampler2D uTable;
${EYE_UNIFORMS.map(([name, type]) => `  uniform ${type} ${name};`).join("\n")}
  #define FETCH(i) texelFetch(uTable, ivec2(int(i), 0), 0)
${EYE_BODY}
  void main() {
    gl_FragColor = eye(vNdc);
  }
`;
