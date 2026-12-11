// Adapted from the "Particle Globe" component built in Forge (forge.ui8.ai),
// project "Dotted Globe". The city layer and flight arcs of the original are
// not used here. Coastlines: Natural Earth 110m land polygons (public domain).
export const MIN_ZOOM = .7
export const DEFAULT_MAX_ZOOM = 64

export function cameraDistance(globeSize: number, aspect: number, zoom: number) {
  const overview = 1 / Math.sin(Math.atan(Math.tan(Math.PI / 12) * Math.min(1, aspect) * Math.min(.82, Math.max(.1, globeSize))))
  // Approach the surface, never cross it. The floor also clears the displaced terrain.
  return 1.04 + (overview - 1.04) / Math.max(MIN_ZOOM, zoom)
}

export function wheelZoom(current: number, delta: number, max: number) {
  return Math.min(max, Math.max(MIN_ZOOM, current * Math.exp(-Math.max(-600, Math.min(600, delta)) * .0025)))
}

export function tooltipPosition(x: number, y: number, width: number, height: number, viewportWidth: number, viewportHeight: number) {
  const margin = 12, gap = 16
  let left = x + gap, top = y - height / 2
  if (left + width > viewportWidth - margin) {
    left = x - width - gap
    if (left < margin) {
      left = x - width / 2
      top = y + gap
      if (top + height > viewportHeight - margin) top = y - height - gap
    }
  }
  return { left: Math.max(margin, Math.min(left, viewportWidth - width - margin)), top: Math.max(margin, Math.min(top, viewportHeight - height - margin)) }
}
