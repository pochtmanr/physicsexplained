/**
 * What the traveller sees. One look-up in the ray table per pixel says where
 * its light came from; the rest of this file draws what is there.
 *
 * `EYE_BODY` is written in the part of GLSL that also compiles as Metal once a
 * few names are defined (no `out` arguments, no arrays, globals only read).
 * scripts/playgrounds/render-wormhole.ts wraps it for Metal to draw stills,
 * and the iOS app can do the same. Keep it that way. The names it
 * reads (uTable through FETCH, uCritical, …) are listed in `EYE_UNIFORMS`, and
 * its images, read through TEX_…, in `EYE_IMAGES`. An image that has not come
 * yet, or never does, leaves the drawn version of what it shows.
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
  /** How far each image has faded in: our sky, the other sky, the planets. */
  ["uImages", "vec3"],
  /** Pixels of the sky maps in one radian. */
  ["uSkyTexels", "float"],
] as const;

/** Every image the body reads: its uniform, and its file under public/images/play/wormhole. */
export const EYE_IMAGES = [
  ["OURS", "uOurSky", "our-sky"],
  ["OTHER", "uOtherSky", "other-sky"],
  ["EARTH", "uEarth", "earth"],
  ["MARS", "uMars", "mars"],
  ["SATURN", "uSaturn", "saturn"],
  ["RINGS", "uRings", "saturn-rings"],
] as const;
export type EyeImage = (typeof EYE_IMAGES)[number][1];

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

  // What a picture shows, as light before the last tone curve.
  vec3 asLight(vec3 shown) {
    return -log(1.0 - min(shown, vec3(0.97))) / 1.35;
  }
  vec2 mapUv(float lon, float up) {
    return vec2(lon / 6.28318530718 + 0.5, acos(clamp(up, -1.0, 1.0)) / 3.14159265359);
  }
  // Which size of a picture to read, for a pixel that covers the angle foot of a map with so many texels a radian.
  float mapLod(float foot, float texels, float up) {
    return max(0.0, log2(foot * texels / max(0.2, sqrt(max(0.0, 1.0 - up * up)))));
  }

  // The ring round Saturn at a distance of r planet radii. The strip runs from
  // the C ring to the edge of the A ring: 1.144 + 1.197 u.
  vec4 ringAt(float r, float f) {
    float inside = smoothstep(1.20, 1.23, r) * (1.0 - smoothstep(2.27, 2.29, r));
    if (inside <= 0.0) return vec4(0.0);
    float groove = 0.62 + 0.38 * cloudNoise(vec3(r * 15.0, 2.0, 5.0));
    vec4 drawn = vec4(mix(vec3(0.66, 0.54, 0.42), vec3(0.95, 0.88, 0.76), groove), groove * 0.86);
    drawn.a *= mix(0.25, 1.0, smoothstep(1.50, 1.56, r)) * mix(0.1, 1.0, smoothstep(0.03, 0.045, abs(r - 1.99)));
    if (uImages.z > 0.001) {
      vec4 seen = TEX_RINGS(vec2((r - 1.144) / 1.197, 0.5), max(0.0, log2(f * 1711.0)));
      seen.rgb = asLight(min(seen.rgb * 1.12, vec3(0.93)));
      drawn = mix(drawn, seen, uImages.z);
    }
    return vec4(drawn.rgb, drawn.a * inside);
  }

  // Saturn towards c. rgb is light already multiplied by coverage, a is coverage.
  vec4 saturn(vec3 d, vec3 c, float size, float foot) {
    float z = dot(d, c);
    if (z < 0.5) return vec4(0.0);
    vec3 e1 = normalize(cross(c, vec3(0.0, 1.0, 0.0)));
    vec3 e2 = cross(e1, c);
    vec2 p = vec2(dot(d, e1), dot(d, e2)) / (z * size);
    float rr = dot(p, p);
    if (rr > 5.8) return vec4(0.0);
    float f = foot / size;
    vec3 sun = normalize(vec3(0.62, 0.42, 0.66));
    vec3 axis = normalize(vec3(-0.34, 0.86, 0.36));
    // The planet is a tenth flatter from pole to pole.
    float flat1 = 0.2346;
    float hp = p.x * axis.x + p.y * axis.y;
    float qa = 1.0 + flat1 * axis.z * axis.z;
    float qb = flat1 * hp * axis.z;
    float disc = (qb * qb - qa * (rr + flat1 * hp * hp - 1.0)) / qa;
    float body = 1.0 - smoothstep(1.0 - 1.5 * f, 1.0 + 1.5 * f, sqrt(max(0.0, 1.0 - disc)));
    vec3 q = vec3(p, (sqrt(max(0.0, disc * qa)) - qb) / qa);
    float h = dot(q, axis);
    vec3 n = normalize(q + flat1 * h * axis);
    float up = clamp(h / 0.9, -1.0, 1.0);

    float bands = 0.5 + 0.5 * sin(up * 15.0 + 1.4 * cloudNoise(vec3(up * 6.0, 1.0, 3.0)));
    vec3 skin = mix(vec3(0.80, 0.66, 0.48), vec3(0.95, 0.85, 0.66), bands);
    if (uImages.z > 0.001) {
      vec3 b1 = normalize(cross(vec3(0.0, 0.0, 1.0), axis));
      vec3 b2 = cross(axis, b1);
      vec2 uv = mapUv(atan(dot(n, b2), dot(n, b1)), up);
      vec3 seen = TEX_SATURN(uv, mapLod(f, 163.0, up)).rgb;
      skin = mix(skin, seen * seen * vec3(1.02, 0.94, 0.80), uImages.z);
    }
    float light = max(0.0, dot(n, sun));
    // The shadow of the rings on the planet, as dark as the ring that throws it.
    float t = -h / dot(sun, axis);
    if (t > 0.0) light *= 1.0 - 0.82 * ringAt(length(q + sun * t), f).a;
    // The edge of the disc is darker: its light crosses more haze.
    vec3 bodyC = skin * (0.006 + 1.45 * light * (0.42 + 0.58 * sqrt(max(0.0, n.z))));

    float ringZ = -hp / axis.z;
    vec3 rq = vec3(p, ringZ);
    vec4 ring = ringAt(length(rq), f / axis.z);
    float along = dot(rq, sun);
    float off = length(rq - sun * along);
    float lit = along < 0.0 ? smoothstep(0.90, 1.01, off) : 1.0;
    vec3 ringC = ring.rgb * (0.02 + 1.05 * lit);
    float ra = ring.a * (ringZ > q.z ? 1.0 : 1.0 - body);
    return vec4(bodyC * body * (1.0 - ra) + ringC * ra, body + ra * (1.0 - body));
  }

  // Our side: cold and clear, the Milky Way as a band, one ringed planet.
  vec3 ourSky(vec3 d, float foot) {
    vec3 col = vec3(0.0);
    float band = 0.0;
    float dust = 0.0;
    if (uImages.x < 0.999) {
      vec3 pole = normalize(vec3(0.42, 0.86, -0.30));
      float h = dot(d, pole);
      float wisps = fbm(d * 4.0 + 3.0, foot * 4.0);
      band = exp(-pow((h + (wisps - 0.5) * 0.22) * 4.6, 2.0));
      dust = smoothstep(0.42, 0.70, fbm(d * 7.0 + 11.0, foot * 7.0)) * exp(-h * h * 90.0);
      col = mix(vec3(0.010, 0.017, 0.038), vec3(0.022, 0.040, 0.085), wisps);
      col += band * mix(vec3(0.10, 0.17, 0.33), vec3(0.42, 0.42, 0.50), wisps * wisps * 1.7) * (0.35 + wisps);
      col *= 1.0 - 0.72 * dust;
      col = mix(col, vec3(0.055, 0.080, 0.140), smoothstep(0.25, 1.1, foot));
    }
    if (uImages.x > 0.001) {
      vec3 seen = TEX_OURS(mapUv(atan(d.z, d.x), d.y), mapLod(foot * 0.8, uSkyTexels, d.y)).rgb;
      col = mix(col, asLight(seen), uImages.x);
      band = mix(band, min(1.0, 2.5 * seen.b), uImages.x);
      dust *= 1.0 - uImages.x;
    }
    vec3 stars = starLayer(d, 26.0, 0.55, foot, 0.0) + 0.75 * starLayer(d, 64.0, 0.5, foot, 17.0)
      + (0.35 + 0.9 * band) * starLayer(d, 150.0, 0.42, foot, 41.0);
    col += stars * (1.0 - 0.6 * dust) * (1.0 - smoothstep(0.25, 1.1, foot));
    vec4 world = saturn(d, normalize(vec3(-0.98, 0.02, -0.72)), 0.088, foot) * (1.0 - smoothstep(0.25, 1.1, foot));
    return col * (1.0 - world.a) + world.rgb;
  }

  // The other side: a nebula all round, and a second sun.
  vec3 otherSky(vec3 d, float foot) {
    vec3 col = vec3(0.0);
    if (uImages.y < 0.999) {
      vec3 q = d * 1.55;
      float w1 = fbm(q + 7.0, foot * 2.1);
      float w2 = fbm(q * 1.3 + vec3(2.0, 9.0, 4.0) + w1 * 1.6, foot * 3.2);
      float gas = fbm(q * 1.5 + vec3(w1, w2, w1) * 2.4, foot * 4.6);
      float thick = smoothstep(0.26, 0.86, gas);
      col = mix(vec3(0.045, 0.012, 0.030), vec3(0.62, 0.17, 0.13), thick);
      col = mix(col, vec3(1.0, 0.62, 0.28), pow(thick, 3.0) * 0.9);
      col += vec3(0.05, 0.26, 0.30) * smoothstep(0.46, 0.74, w2) * (1.0 - thick * 0.6);
      float lanes = smoothstep(0.50, 0.66, fbm(q * 3.1 + w2 * 2.0 + 21.0, foot * 6.5));
      col *= 1.0 - 0.45 * lanes;
      col = mix(col, vec3(0.30, 0.13, 0.075), smoothstep(0.25, 1.1, foot));
    }
    if (uImages.y > 0.001) {
      vec3 seen = TEX_OTHER(mapUv(atan(d.z, d.x), d.y), mapLod(foot * 0.8, uSkyTexels, d.y)).rgb;
      col = mix(col, asLight(seen), uImages.y);
    }
    col += (starLayer(d, 30.0, 0.5, foot, 71.0) + 0.6 * starLayer(d, 84.0, 0.45, foot, 97.0)) * 0.7 * (1.0 - smoothstep(0.25, 1.1, foot));
    float s = max(0.0, dot(d, normalize(vec3(-0.15, -0.20, 0.96))));
    float away = acos(min(s, 1.0));
    col += vec3(1.0, 0.92, 0.78) * (3.0 * (1.0 - smoothstep(0.024, 0.030 + foot, away)) + 0.5 * exp(-away * 15.0) + 0.16 * exp(-away * 4.0)) * (1.0 - 0.94 * smoothstep(0.04, 0.5, foot));
    return col;
  }

  float ringOn(vec3 m, float foot) {
    float w = max(0.011, foot * 0.8);
    vec3 a = abs(m);
    float line = 1.0 - smoothstep(w, w + max(foot, 0.004), min(a.x, min(a.y, a.z)));
    return line * (1.0 - smoothstep(0.02, 0.16, foot));
  }

  // A marker planet towards c: rgb and coverage. The blue one is ours, the
  // orange one the other side's. Its poles and coasts show which way up an image is.
  vec4 marker(vec3 d, vec3 c, bool ours, float foot) {
    float size = 0.10;
    float z = dot(d, c);
    if (z < 0.8) return vec4(0.0);
    vec3 e1 = normalize(cross(c, vec3(0.0, 1.0, 0.0)));
    vec3 e2 = cross(e1, c);
    vec2 p = vec2(dot(d, e1), dot(d, e2)) / size;
    // Both sides share one set of directions, so the other side is seen as in a mirror.
    if (!ours) p.x = -p.x;
    float r = length(p);
    if (r > 1.25) return vec4(0.0);
    float f = foot / size;
    float cover = 1.0 - smoothstep(1.0 - f, 1.0 + f, r);
    vec3 n = vec3(p, sqrt(max(0.0, 1.0 - r * r)));
    vec3 axis = ours ? normalize(vec3(-0.30, 0.90, 0.28)) : normalize(vec3(0.34, 0.90, 0.10));
    vec3 b1 = normalize(cross(vec3(0.0, 0.0, 1.0), axis));
    vec3 b2 = cross(axis, b1);
    // Turned so that the Atlantic, and the volcanoes of Mars, face the viewer.
    float turn = ours ? -1.95 : 2.6;
    float up = dot(n, axis);
    float lon = atan(dot(n, b2), dot(n, b1)) + turn;

    vec3 skin = vec3(0.0);
    if (uImages.z < 0.999) {
      vec3 q = n * 2.3 + (ours ? 4.0 : 13.0);
      float land = fbm(q + fbm(q * 1.7, f) * 0.8, f * 2.0);
      if (ours) {
        skin = mix(vec3(0.05, 0.16, 0.42), vec3(0.22, 0.34, 0.14), smoothstep(0.53, 0.56, land));
        skin = mix(skin, vec3(0.92), smoothstep(0.54, 0.72, fbm(q * vec3(1.6, 3.2, 1.6) + 9.0, f * 4.0)));
      } else {
        skin = mix(vec3(0.42, 0.17, 0.08), vec3(0.88, 0.42, 0.18), smoothstep(0.32, 0.66, land));
      }
      skin = mix(skin, vec3(0.95), smoothstep(0.90, 0.94, abs(up)));
    }
    if (uImages.z > 0.001) {
      vec2 uv = mapUv(lon, up);
      float lod = mapLod(f, 326.0, up);
      vec3 seen = ours ? TEX_EARTH(uv, lod).rgb : TEX_MARS(uv, lod).rgb;
      seen = seen * seen * (ours ? 1.25 : 1.15);
      skin = mix(skin, seen, uImages.z);
    }
    vec3 sun = ours ? normalize(vec3(0.50, 0.42, 0.76)) : normalize(vec3(-0.52, 0.34, 0.78));
    float light = 0.025 + 1.5 * max(0.0, dot(n, sun));
    vec3 air = ours ? vec3(0.28, 0.55, 1.0) : vec3(1.0, 0.55, 0.32);
    float thin = ours ? 1.0 : 0.35;
    vec3 col = skin * light;
    if (ours) {
      // Sunlight off the sea.
      vec3 mirror = normalize(sun + vec3(0.0, 0.0, 1.0));
      float sea = smoothstep(0.02, 0.10, skin.b - skin.r);
      col += vec3(1.0, 0.93, 0.80) * sea * 0.35 * pow(max(0.0, dot(n, mirror)), 60.0);
    }
    col += air * thin * 0.75 * pow(1.0 - n.z, 2.6) * smoothstep(-0.15, 0.6, dot(n, sun));
    // The air past the edge glows on the day side. It adds light and hides nothing.
    float halo = exp(-max(0.0, r - 1.0) * 26.0) * (1.0 - cover) * (1.0 - smoothstep(1.12, 1.25, r)) * smoothstep(-0.2, 0.8, dot(p / max(r, 0.001), sun.xy));
    return vec4(col * cover + air * thin * 0.38 * halo, cover);
  }

  vec4 skyRay(vec3 dir, vec2 ndc) {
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
    if (fate < 1.5) {
      vec3 gridC = fate < 0.5 ? vec3(0.30, 0.62, 0.86) : vec3(1.0, 0.72, 0.40);
      col += gridC * gridLines(d, foot) * uShow.x * 0.42;
      vec3 b = cos(angles.y) * uN + sin(angles.y) * T;
      if (uShow.z > 0.001) {
        vec4 ball = marker(b, fate < 0.5 ? uBuoyOurs : uBuoyOther, fate < 0.5, foots.y) * uShow.z;
        col = col * (1.0 - ball.a) + ball.rgb;
      }
    }
    // The rings on the two mouths, the further one first.
    bool fromOurs = uMeets.x > 0.5;
    float r1 = ringOn(cos(angles.z) * uN + sin(angles.z) * T, foots.z) * meets.x;
    float r2 = ringOn(cos(angles.w) * uN + sin(angles.w) * T, foots.w) * meets.y;
    vec3 c1 = vec3(0.36, 0.86, 1.0);
    vec3 c2 = vec3(1.0, 0.64, 0.30);
    float k = uShow.y * 0.9;
    if (fromOurs) col = mix(mix(col, c2, r2 * k), c1, r1 * k);
    else col = mix(mix(col, c1, r1 * k), c2, r2 * k);

    // A soft photographic bloom along the unresolved, repeatedly imaged sky.
    // It labels the critical curve without painting a solid ring over the images.
    float distancePx = away / max(uPixel, 0.00001);
    float glint = exp(-distancePx * 0.68) * 0.34 + exp(-distancePx * 0.088) * 0.085;
    if (uFates.x < 1.5) col += glint * (vec3(0.52, 0.65, 0.91) + col);
    col = 1.0 - exp(-col * 1.35);
    // A little grain, or the dark gradients show steps.
    col += (hash13(vec3(ndc * 791.0, fract(uTime) * 61.0)) - 0.5) / 200.0;
    return vec4(col * uShow.w, 1.0);
  }

  vec4 eye(vec2 screen) {
    vec2 ndc = screen - uShift;
    vec3 dir = normalize(uFwd + ndc.x * uAspect * uTan * uRight + ndc.y * uTan * uUp);
    return skyRay(dir, ndc);
  }
`;

export const eyeVertex = /* glsl */ `
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const SKY = /* glsl */ `
  precision highp float;
  precision highp int;
  precision highp sampler2D;
  uniform sampler2D uTable;
${EYE_UNIFORMS.map(([name, type]) => `  uniform ${type} ${name};`).join("\n")}
${EYE_IMAGES.map(([, name]) => `  uniform sampler2D ${name};`).join("\n")}
  #define FETCH(i) texelFetch(uTable, ivec2(int(i), 0), 0)
${EYE_IMAGES.map(([id, name]) => `  #define TEX_${id}(uv, lod) textureLod(${name}, uv, lod)`).join("\n")}
${EYE_BODY}
`;

export const eyeFragment = /* glsl */ `
  ${SKY}
  varying vec2 vNdc;
  void main() {
    gl_FragColor = eye(vNdc);
  }
`;

// The same sky and bending law, clipped by the actual sphere in the city.
export const mouthVertex = /* glsl */ `
  varying vec3 vRay;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.);
    vRay = world.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const mouthFragment = /* glsl */ `
  ${SKY}
  varying vec3 vRay;
  void main() {
    gl_FragColor = skyRay(normalize(vRay), gl_FragCoord.xy / 791.);
  }
`;
