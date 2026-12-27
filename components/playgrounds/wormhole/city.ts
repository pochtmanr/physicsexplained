import * as THREE from "three";
import { atmosphere, cityAtlas, facades, river, streets } from "./city-materials";

export const MOUTH = new THREE.Vector3(0, 2.45, 0);
export const VIEWER = new THREE.Vector3(-6.48, 0.72, 0.72);
const SEA = -0.024;

function random(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const coast = (x: number, sign: number) => {
  const end = Math.sqrt(Math.max(0, 1 - ((x - 1) / 11) ** 4));
  return 0.35 * Math.sin(x * 0.42) + sign * end * (2.12 + 0.22 * Math.sin(x * 0.83 + sign) + 0.063 * Math.cos(3.2 * x));
};
const bank = (x: number, sign: number) => sign * (4.38 + 0.51 * Math.sin(0.39 * x + sign) + 0.14 * Math.sin(x * 2));
const inPark = (x: number, z: number) => x > -1.44 && x < 2.88 && Math.abs(z) < 0.72;
const bridges = [[-5.76, 1], [-2.4, -1], [1.92, 1], [4.8, -1]] as const;

/** A fictional city. Distances are in km for the reference throat. */
export function buildCity(scene: THREE.Scene, small: boolean) {
  const resources: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(item: T) => {
    resources.push(item);
    return item;
  };
  const rand = random(20151);
  const atlas = keep(cityAtlas(random(517)));
  const water = keep(river(atlas));
  const sky = new THREE.Mesh(keep(new THREE.SphereGeometry(1, 24, 16)), keep(atmosphere(atlas)));
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  scene.add(sky);
  scene.fog = new THREE.Fog("#839EBF", 13, 46);
  const sea = new THREE.Mesh(keep(new THREE.PlaneGeometry(230, 230)), water);
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = SEA;
  sea.renderOrder = -1;
  scene.add(sea);

  const stone = keep(streets(atlas));
  const plate = (outline: [number, number][]) => {
    const shape = new THREE.Shape(outline.map(([x, z]) => new THREE.Vector2(x, -z)));
    const mesh = new THREE.Mesh(keep(new THREE.ExtrudeGeometry(shape, { depth: -SEA, bevelEnabled: false })), stone);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = SEA;
    mesh.receiveShadow = true;
    scene.add(mesh);
  };
  const shore: [number, number][] = [];
  for (const sign of [-1, 1]) {
    const far: [number, number][] = [];
    for (let i = 0; i <= 220; i++) {
      const x = 1 - sign * (i * 0.1 - 11);
      shore.push([x, coast(x, sign)]);
      const u = i * 0.5 - 55;
      far.push([u, bank(u, sign)]);
    }
    far.push([55, sign * 55], [-55, sign * 55]);
    plate(far);
  }
  plate(shore);

  type Part = [x: number, y: number, z: number, w: number, h: number, d: number, color: number, tilt?: number];
  const buildings: Part[] = [], details: Part[] = [], lamps: Part[] = [], trees: Part[] = [], reflections: Part[] = [];
  const box = keep(new THREE.BoxGeometry());
  const batch = (parts: Part[], material: THREE.Material, geometry: THREE.BufferGeometry = box) => {
    const mesh = keep(new THREE.InstancedMesh(geometry, material, parts.length));
    const transform = new THREE.Matrix4(), scale = new THREE.Vector3(), tint = new THREE.Color();
    parts.forEach(([x, y, z, w, h, d, color, tilt], i) => {
      transform.makeRotationX(tilt ?? 0).scale(scale.set(w, h, d)).setPosition(x, y, z);
      mesh.setMatrixAt(i, transform);
      mesh.setColorAt(i, tint.setHex(color));
    });
    scene.add(mesh);
    return mesh;
  };

  const palette = [0x6a8191, 0x888684, 0x465b73, 0x7294a5, 0x62697c, 0x997d70, 0x999faa];
  const block = (x: number, z: number, island: boolean, nearWater: boolean) => {
    const core = Math.exp(-((x + 3.3) ** 2 / 2.1 + (z + 0.45) ** 2 / 1.6))
      + Math.exp(-((x + 7.6) ** 2 / 1.7 + z * z / 1.4))
      + 0.58 * Math.exp(-((x - 3.9) ** 2 / 2 + z * z / 1.2));
    const lots = island ? 2 : 1;
    for (let j = 0; j < lots; j++) {
      const bx = x + (j - (lots - 1) / 2) * 0.103;
      const w = (0.066 + 0.032 * rand()) * (island ? 1 : 1.8);
      const d = 0.072 + 0.048 * rand();
      const h = 0.021 + rand() ** 2 * 0.079 + rand() ** 3 * (island ? 0.08 + core * 0.61 : 0.12);
      const color = palette[Math.floor(rand() * palette.length)];
      const tall = h > 0.17;
      const base = tall ? h * 0.7 : h;
      buildings.push([bx, base / 2, z, w, base, d, color]);
      if (nearWater || tall) reflections.push([bx, h / 2, z, w, h, d, color]);
      if (tall) {
        buildings.push([bx, base + h * 0.15, z, w * 0.77, h * 0.3, d * 0.78, color]);
        lamps.push([bx, h, z, w * 0.79, 0.004, d * 0.8, rand() < 0.6 ? 0xffc782 : 0x91e7ff]);
        if (rand() > 0.45) {
          details.push([bx, h + 0.044, z, 0.006, 0.088, 0.006, 0xa2abb7]);
          lamps.push([bx, h + 0.091, z, 0.009, 0.008, 0.009, 0xff5642]);
        }
      }
      if (tall || (island && rand() > 0.66)) details.push([bx, h + 0.007, z, w * 0.44, 0.014, d * 0.48, 0x596676]);
    }
  };

  for (let i = -41; i < 50; i++) {
    const x = (i + 0.5) * 0.24;
    for (let k = -18; k < 18; k++) {
      const z = (k + 0.5) * 0.16;
      const edge = Math.min(z - coast(x, -1), coast(x, 1) - z);
      if (edge < 0.15 || inPark(x, z) || Math.hypot(x - VIEWER.x, z - VIEWER.z) < 0.26) continue;
      if (bridges.some(([u, sign]) => Math.abs(x - u) < 0.2 && z * sign > 1.15)) continue;
      block(x, z, true, edge < 0.42);
      if (i % 3 === 0 || k % 4 === 0) {
        const avenue = i % 3 === 0;
        lamps.push([x - (avenue ? 0.12 : 0), 0.003, z - (avenue ? 0 : 0.08), avenue ? 0.006 : 0.17, 0.003, avenue ? 0.12 : 0.006, rand() > 0.34 ? 0xf6af64 : 0xffdfae]);
      }
    }
  }
  for (const sign of [-1, 1]) {
    for (let i = -70; i < 70; i++) {
      const x = i * 0.28;
      for (let k = 0; k < (small ? 14 : 23); k++) {
        const z = bank(x, sign) + sign * (0.23 + k * 0.22);
        if (rand() < k * 0.024 || bridges.some(([u, s]) => s === sign && Math.abs(u - x) < 0.24 && k < 5)) continue;
        block(x, z, false, k < 2);
      }
    }
    for (let i = 0; i < 40; i++) {
      const x = -8.7 + rand() * 18;
      const z = coast(x, sign);
      details.push([x, -0.007, z + sign * 0.04, 0.042, 0.022, 0.23, 0x757880]);
      lamps.push([x, 0.007, z + sign * 0.15, 0.015, 0.009, 0.015, 0xffd69a]);
    }
  }

  // Ferries in the channels. Their cabins and running lights give a scale
  // reference even when only the water and one bank are in the frame.
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 13; i++) {
      const x = -8.5 + (i + rand()) * 1.42;
      const z = THREE.MathUtils.lerp(coast(x, sign), bank(x, sign), 0.32 + rand() * 0.36);
      const length = 0.058 + 0.085 * rand();
      details.push([x, SEA + 0.006, z, length, 0.013, 0.027, 0xd5d9d5]);
      details.push([x - length * 0.07, SEA + 0.018, z, length * 0.55, 0.012, 0.021, 0x637b8d]);
      lamps.push([x, SEA + 0.025, z, length * 0.46, 0.004, 0.022, 0xffdc9e]);
    }
  }

  // Park, walking paths, and tree canopies in clusters along the paths.
  details.push([0.72, 0.002, 0, 4.32, 0.004, 1.44, 0x2d594d]);
  for (const z of [-0.46, 0, 0.46]) details.push([0.72, 0.005, z, 4.32, 0.003, 0.026, 0xa69b85]);
  for (let i = 0; i < (small ? 650 : 1350); i++) {
    const x = rand() * 4.25 - 1.4, z = rand() * 1.38 - 0.69;
    if (Math.abs(z - Math.round(z / 0.46) * 0.46) < 0.04 || Math.sin(x * 6 + z * 9) > 0.62) continue;
    const r = 0.026 + rand() * 0.05;
    trees.push([x, 0.32 * r, z, r, r * 1.26, r, rand() < 0.5 ? 0x3e7357 : 0x255445]);
  }

  // Suspension spans, parabolic main cables and vertical hangers.
  for (const [x, sign] of bridges) {
    const start = coast(x, sign) - sign * 0.25, end = bank(x, sign) + sign * 0.32;
    const length = Math.abs(end - start);
    const at = (u: number) => start + (end - start) * u;
    details.push([x, 0.048, at(0.5), 0.09, 0.028, length, 0x9095a0]);
    for (const side of [-1, 1]) {
      const bx = x + side * 0.04;
      lamps.push([bx, 0.066, at(0.5), 0.006, 0.005, length, 0xffbd76]);
      for (const u of [0.24, 0.76]) {
        details.push([bx, 0.145, at(u), 0.023, 0.35, 0.038, 0xb9c7d1]);
        lamps.push([bx, 0.324, at(u), 0.017, 0.01, 0.017, 0xff5d3b]);
      }
      const cable = (u: number) => 0.093 + 0.21 * ((u - 0.5) / 0.26) ** 2;
      for (let i = 0; i < 26; i++) {
        const u = 0.24 + i * 0.02;
        const y = cable(u), dy = cable(u + 0.02) - y;
        const dz = at(u + 0.02) - at(u);
        details.push([bx, y + dy / 2, at(u + 0.01), 0.009, 0.009, Math.hypot(dy, dz), 0xc3cfda, -Math.atan(dy / dz)]);
        details.push([bx, (y + 0.06) / 2, at(u), 0.005, y - 0.06, 0.005, 0x97abb8]);
      }
    }
  }

  // The rays terminate at the illuminated observation deck on this tower.
  const { x, y, z } = VIEWER;
  buildings.push([x, 0.27, z, 0.17, 0.54, 0.15, 0x71899a], [x, 0.61, z, 0.1, 0.14, 0.1, 0xadb8ba]);
  details.push([x, 0.69, z, 0.19, 0.02, 0.18, 0x445667]);
  lamps.push([x, y - 0.015, z, 0.16, 0.01, 0.15, 0xffce88]);

  const walls = keep(facades(atlas));
  const towers = batch(buildings, walls);
  towers.castShadow = towers.receiveShadow = true;
  const mirror = batch(reflections, walls);
  mirror.scale.y = -1;
  mirror.position.y = 2 * SEA;
  const matte = keep(new THREE.MeshLambertMaterial());
  const structures = batch(details, matte);
  structures.receiveShadow = structures.castShadow = true;
  batch(trees, matte, keep(new THREE.IcosahedronGeometry(0.5)));
  batch(lamps, keep(new THREE.MeshBasicMaterial({ toneMapped: false })));

  scene.add(new THREE.HemisphereLight("#bcd9ff", "#67596e", 1.6));
  const sun = keep(new THREE.DirectionalLight("#ffbd87", 3.35));
  sun.position.set(-16, 8, -14);
  sun.castShadow = true;
  const resolution = small ? 1024 : 2048;
  sun.shadow.mapSize.set(resolution, resolution);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 8, bottom: -8, near: 1, far: 46 });
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.009;
  scene.add(sun);
  return {
    update(seconds: number) { water.uniforms.time.value = seconds; },
    dispose() { for (const item of resources) item.dispose(); },
  };
}
