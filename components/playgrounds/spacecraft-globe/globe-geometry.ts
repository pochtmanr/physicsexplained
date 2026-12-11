// Adapted from the "Particle Globe" component built in Forge (forge.ui8.ai),
// project "Dotted Globe". The city layer and flight arcs of the original are
// not used here. Coastlines: Natural Earth 110m land polygons (public domain).
import * as THREE from 'three'
import coastlines from './coastlines.json'

// Natural Earth 110m land polygons, public domain; coordinates retain four decimals.
export const rad = THREE.MathUtils.degToRad
export function random(n: number) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }
export function spherePoint(lat: number, lon: number, r = 1) {
  return new THREE.Vector3(Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat)), Math.cos(rad(lat)) * Math.cos(rad(lon))).multiplyScalar(r)
}
let mask: Uint8ClampedArray | null = null
const WIDTH = 1440, HEIGHT = 720
function land(lat: number, lon: number) {
  if (!mask) {
    const canvas = document.createElement('canvas')
    canvas.width = WIDTH; canvas.height = HEIGHT
    const context = canvas.getContext('2d', { willReadFrequently: true })!
    context.fillStyle = '#fff'
    for (const ring of coastlines) {
      context.beginPath()
      ring.forEach(([lng, latitude], index) => {
        const x = (lng + 180) / 360 * WIDTH, y = (90 - latitude) / 180 * HEIGHT
        if (index === 0) context.moveTo(x, y); else context.lineTo(x, y)
      })
      context.closePath(); context.fill()
    }
    mask = context.getImageData(0, 0, WIDTH, HEIGHT).data
  }
  const x = ((Math.floor((lon + 180) * 4) % WIDTH) + WIDTH) % WIDTH
  const y = Math.max(0, Math.min(HEIGHT - 1, Math.floor((90 - lat) * 4)))
  return mask[(y * WIDTH + x) * 4 + 3] > 100
}

export function terrainGeometry(pitch: number) {
  const positions: number[] = [], data: number[] = []
  const step = Math.max(.35, Math.min(2, pitch))
  let index = 0
  for (let lat = -60; lat < 85; lat += step) {
    const longitudeStep = step / Math.max(.15, Math.cos(rad(lat)))
    for (let lon = -180; lon < 180; lon += longitudeStep) {
      const seed = random(index++), ground = land(lat, lon)
      if (!ground && seed > .32) continue
      const edge = ground && (!land(lat + .4, lon) || !land(lat - .4, lon) || !land(lat, lon + .4) || !land(lat, lon - .4))
      const p = spherePoint(lat, lon, 1.002)
      positions.push(p.x, p.y, p.z)
      data.push(seed, ground ? 1 : 0, edge ? 1 : 0)
    }
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)).setAttribute('aData', new THREE.Float32BufferAttribute(data, 3))
}

export function coastGeometry() {
  const vertices: number[] = []
  for (const ring of coastlines) for (let i = 1; i < ring.length; i++) {
    const [lon0, lat0] = ring[i - 1], [lon1, lat1] = ring[i]
    const a = spherePoint(lat0, lon0, 1.006), b = spherePoint(lat1, lon1, 1.006)
    const segments = Math.max(1, Math.ceil(a.angleTo(b) / .008))
    for (let s = 0; s < segments; s++) {
      const start = a.clone().lerp(b, s / segments).normalize().multiplyScalar(1.006)
      const end = a.clone().lerp(b, (s + 1) / segments).normalize().multiplyScalar(1.006)
      vertices.push(...start.toArray(), ...end.toArray())
    }
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
}

export function shellGeometry(count: number) {
  const positions: number[] = [], data: number[] = []
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(1, count - 1)) * 2, radius = Math.sqrt(1 - y * y), angle = i * Math.PI * (3 - Math.sqrt(5))
    positions.push(Math.cos(angle) * radius, y, Math.sin(angle) * radius)
    data.push(random(i), random(i + 720), random(i + 1300))
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)).setAttribute('aData', new THREE.Float32BufferAttribute(data, 3))
}

export function ringGeometry(radius: number) {
  return new THREE.BufferGeometry().setFromPoints(Array.from({ length: 361 }, (_, i) => new THREE.Vector3(Math.cos(i * Math.PI / 180) * radius, Math.sin(i * Math.PI / 180) * radius, 0)))
}

export function arcGeometry(index: number) {
  const locations = [[40.7, -74], [51.5, -.12], [35.6, 139.7], [1.3, 103.8], [-33.8, 151.2], [-23.5, -46.6], [37.7, -122.4], [25.2, 55.3]]
  const from = locations[index % locations.length], to = locations[(index + 2) % locations.length]
  const a = spherePoint(from[0], from[1]), b = spherePoint(to[0], to[1]), angle = a.angleTo(b)
  const positions: number[] = [], progress: number[] = []
  for (let i = 0; i <= 100; i++) {
    const t = i / 100
    const p = a.clone().multiplyScalar(Math.sin((1 - t) * angle)).add(b.clone().multiplyScalar(Math.sin(t * angle))).divideScalar(Math.sin(angle)).normalize().multiplyScalar(1.01 + Math.sin(t * Math.PI) * .11)
    positions.push(...p.toArray()); progress.push(t)
  }
  return new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)).setAttribute('aProgress', new THREE.Float32BufferAttribute(progress, 1))
}
