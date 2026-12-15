/**
 * The black hole, drawn by tracing light backwards from every pixel.
 *
 * Units: r_s = 1, c = 1. The disk lies in the xz plane and turns
 * counter-clockwise seen from +y. Each ray starts at the camera and moves
 * under the photon "force" −(3/2)·h²·x/r⁵ (see physics.ts), which bends it
 * exactly as Schwarzschild spacetime does. On the way it may cross the disk
 * plane (several times, near the hole) and pick up its dots; it ends in the
 * hole (the shadow) or out among the stars.
 */

export const lensingVertex = /* glsl */ `
  varying vec2 vNdc;
  void main() {
    vNdc = position.xy;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const lensingFragment = /* glsl */ `
  precision highp float;
  varying vec2 vNdc;

  uniform vec2 uResolution;
  uniform vec3 uCam, uRight, uUp, uForward;
  uniform float uTanHalf, uAspect;
  uniform float uTime, uReveal;
  uniform float uLensing, uDoppler, uRedshift, uGuides, uSkyGrid;
  uniform float uDiskIn, uDiskOut;
  uniform float uLight;
  uniform vec3 uBg, uShadow, uDot, uBlue, uRed, uGlow, uStar, uGrid;
  uniform vec3 uHorizonLine, uPhotonLine, uIscoLine;

  #define TAU 6.28318530718
  #define MAX_STEPS 420

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * .1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  vec3 hash32(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
    p3 += dot(p3, p3.yxz + 33.33);
    return fract((p3.xxy + p3.yzz) * p3.zyx);
  }

  /* Disk ---------------------------------------------------------------- */

  // Rings spaced evenly in log r; each holds the same number of dot cells,
  // so the cells stay square and every ring turns at its own Kepler rate.
  const float RING = 0.06;
  const float CELLS = 104.0;

  // Doppler and gravitational shift of light from disk gas at radius r,
  // reaching us along -rayDir. Returns g = (observed / emitted frequency).
  float shift(vec3 hit, float r, vec3 rayDir) {
    float beta = sqrt(0.5 / max(r - 1.0, 0.5));
    float gamma = inversesqrt(1.0 - beta * beta);
    vec3 along = normalize(vec3(-hit.z, 0.0, hit.x));
    float cosT = dot(along, -rayDir);
    float gD = 1.0 / (gamma * (1.0 - beta * cosT));
    float gG = sqrt(1.0 - 1.0 / r);
    return mix(1.0, gD, uDoppler) * mix(1.0, gG, uRedshift);
  }

  vec3 shiftHue(float g) {
    vec3 hue = mix(uRed, uDot, smoothstep(0.5, 0.95, g));
    return mix(hue, uBlue, smoothstep(1.06, 1.55, g));
  }

  // Dots of the disk at a plane crossing. Returns intensity (x) and coverage (y).
  vec2 diskDots(vec3 hit, float r, float foot) {
    float q = log(r) / RING;
    float qi = floor(q);
    float rc = exp((qi + 0.5) * RING);
    float omega = sqrt(0.5 / (rc * rc * rc));
    float cell = TAU / CELLS;
    float phase = atan(hit.z, hit.x) - omega * uTime + hash12(vec2(qi, 7.1)) * TAU;
    float cf = phase / cell;
    float ci = mod(floor(cf), CELLS);
    vec3 rnd = hash32(vec2(qi, ci));
    float density = mix(0.78, 0.4, smoothstep(uDiskIn, uDiskOut, r));
    float present = step(rnd.x, density);
    vec2 jitter = (rnd.yz - 0.5) * 0.46;
    vec2 local = vec2(fract(q) - 0.5, fract(cf) - 0.5) - jitter;
    float d = length(local);
    float size = 0.13 + 0.1 * rnd.y;
    float core = smoothstep(size, size * 0.45, d);
    float halo = exp(-d * d * 14.0) * 0.22;
    float dots = present * (core + halo);
    // When a cell is smaller than a pixel or two, draw its average instead of a shimmer.
    float px = foot / (RING * rc);
    float mean = density * 0.16;
    float fade = smoothstep(0.18, 0.7, px);
    float lum = 0.75 + 0.5 * rnd.z;
    return vec2(mix(dots * lum, mean, fade), mix(present * core, mean, fade));
  }

  float ringLine(float r, float R, float foot) {
    float w = max(0.012 * R, foot * 1.1);
    return 1.0 - smoothstep(w * 0.5, w * 1.5, abs(r - R));
  }

  /* Sky ----------------------------------------------------------------- */

  float starLayer(vec3 d, float n, float chance, float footAngle, float seed) {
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
    if (rnd.x > chance) return 0.0;
    vec2 local = fract(g) - 0.5 - (rnd.yz - 0.5) * 0.6;
    float footCells = footAngle / m * n * 0.5;
    float radius = 0.07 + footCells * 0.9;
    float flux = pow(rnd.y, 5.0) * 0.9 + 0.12;
    float k = (0.07 * 0.07) / (radius * radius);
    return flux * k * smoothstep(radius, radius * 0.35, length(local));
  }

  float skyGrid(vec3 d, float footAngle) {
    float lat = asin(clamp(d.y, -1.0, 1.0));
    float lon = atan(d.z, d.x);
    float spacing = TAU / 18.0;
    float dLat = abs(fract(lat / spacing + 0.5) - 0.5) * spacing;
    float dLon = abs(fract(lon / spacing + 0.5) - 0.5) * spacing * cos(lat);
    float w = max(footAngle, 0.0008);
    float line = max(1.0 - smoothstep(w * 0.4, w * 1.4, dLat), 1.0 - smoothstep(w * 0.4, w * 1.4, dLon));
    // Fade near the poles where the meridians crowd together.
    return line * (1.0 - smoothstep(1.2, 1.5, abs(lat)));
  }

  void main() {
    vec3 dir = normalize(uForward + vNdc.x * uAspect * uTanHalf * uRight + vNdc.y * uTanHalf * uUp);
    float D = length(uCam);
    vec3 n = uCam / D;
    vec3 pos = uCam;
    vec3 vel = dir;
    if (uLensing > 0.5) {
      // The hovering camera sees directions squeezed towards the vertical; undo that.
      float dr = dot(dir, n);
      vel = normalize(dir + dr * (sqrt(1.0 - 1.0 / D) - 1.0) * n);
    }
    vec3 hv = cross(pos, vel);
    float h2 = dot(hv, hv) * uLensing;
    float pixelAngle = 2.0 * uTanHalf / uResolution.y;

    vec3 emit = vec3(0.0);
    float alpha = 0.0;
    vec3 ink = vec3(0.0);
    float inkA = 0.0;
    float glow = 0.0;
    float travelled = 0.0;
    float captured = 0.0;
    float rFar = max(D * 1.25, 45.0);

    float r = D;
    vec3 acc = -1.5 * h2 * pos / pow(r, 5.0);
    for (int i = 0; i < MAX_STEPS; i++) {
      r = length(pos);
      if (r < 1.0) { captured = 1.0; break; }
      if (r > rFar && dot(pos, vel) > 0.0) break;
      float dt = clamp(0.045 * r, 0.006, 5.0);
      vec3 prev = pos;
      pos += vel * dt + 0.5 * acc * dt * dt;
      float rn = length(pos);
      vec3 accN = -1.5 * h2 * pos / pow(rn, 5.0);
      vel += 0.5 * (acc + accN) * dt;
      acc = accN;
      float seg = length(pos - prev);
      travelled += seg;

      // Light skimming the photon sphere: the thin ring at the shadow's edge.
      float tangential = 1.0 - abs(dot(pos / rn, normalize(vel)));
      glow += exp(-pow((rn - 1.5) * 6.0, 2.0)) * pow(tangential, 6.0) * seg * uLensing;

      if ((prev.y > 0.0) != (pos.y > 0.0) && alpha < 0.985) {
        float t = prev.y / (prev.y - pos.y);
        vec3 hit = mix(prev, pos, t);
        float rr = length(hit.xz);
        float foot = (travelled - seg * (1.0 - t)) * pixelAngle
          * inversesqrt(max(abs(normalize(vel).y), 0.02));
        float T = 1.0 - alpha;
        if (rr > uDiskIn * 0.97 && rr < uDiskOut) {
          vec3 rd = normalize(vel);
          float g = shift(hit, rr, rd);
          float inner = smoothstep(uDiskIn * 0.97, uDiskIn + 0.4, rr);
          float outer = 1.0 - smoothstep(uDiskOut * 0.62, uDiskOut, rr);
          float profile = inner * outer * pow(uDiskIn / rr, 1.15);
          float boost = g * g * g;
          vec2 dots = diskDots(hit, rr, foot);
          vec3 hue = shiftHue(g);
          float haze = profile * 0.055;
          float I = (dots.x * profile + haze) * boost * 1.6;
          float cov = min(1.0, dots.y * profile * 1.4 + haze) * 0.9;
          emit += T * hue * I;
          ink += T * hue * clamp(I, 0.0, 1.0);
          inkA += T * clamp(I * 0.9, 0.0, 1.0);
          alpha += T * cov;
        }
        if (uGuides > 0.5) {
          float isco = ringLine(rr, 3.0, foot);
          float photon = ringLine(rr, 1.5, foot);
          vec3 c = uIscoLine * isco + uPhotonLine * photon;
          float a = max(isco, photon) * 0.85;
          emit += T * c * 0.9;
          ink += T * c * a;
          inkA += T * a;
        }
      }
    }

    // Where the light came from, past the disk: the hole or the sky.
    vec3 sd = normalize(vel);
    float footAngle = length(fwidth(sd));
    float stars = starLayer(sd, 34.0, 0.5, footAngle, 0.0) + 0.55 * starLayer(sd, 90.0, 0.45, footAngle, 17.0);
    float grid = skyGrid(sd, footAngle) * uSkyGrid;
    vec3 hn = normalize(pos);
    float hLat = asin(clamp(hn.y, -1.0, 1.0));
    float hLon = atan(hn.z, hn.x);
    float hStep = TAU / 24.0;
    float hd = min(abs(fract(hLat / hStep + 0.5) - 0.5), abs(fract(hLon / hStep + 0.5) - 0.5) * cos(hLat));
    float hw = max(length(fwidth(hn)) * 0.7, 0.004);
    float horizon = (1.0 - smoothstep(hw, hw * 2.5, hd * hStep)) * uGuides * captured;

    float sky = (1.0 - captured);
    float reveal = uReveal;
    vec3 col;
    if (uLight > 0.5) {
      vec3 base = captured > 0.5 ? uShadow : uBg;
      base = mix(base, uStar, clamp(stars * 1.4, 0.0, 0.85) * sky * reveal);
      base = mix(base, uGrid, grid * 0.32 * sky * reveal);
      base = mix(base, uHorizonLine, horizon * 0.8);
      vec3 hue = inkA > 1e-4 ? ink / inkA : uDot;
      // On the dark disc of the shadow, ink would vanish: draw paler there.
      hue = mix(hue, mix(uBg, hue, 0.3), captured);
      col = mix(base, hue, clamp(inkA * 1.15, 0.0, 1.0) * reveal);
      col = mix(col, uGlow, clamp(glow * 0.5, 0.0, 0.7) * reveal);
    } else {
      vec3 base = captured > 0.5 ? uShadow : uBg;
      vec3 light = emit + uGlow * glow * 0.9;
      light += (uStar * stars * 0.9 + uGrid * grid * 0.16) * sky * (1.0 - alpha);
      light += uHorizonLine * horizon * 0.55;
      light *= reveal;
      col = base * (1.0 - alpha * 0.6) + (1.0 - exp(-light * 1.15));
    }
    gl_FragColor = vec4(col, 1.0);
  }
`;
