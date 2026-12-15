/**
 * Marching-squares contour of a sampled scalar field at one level. Samples
 * are row-major, `cols` × `rows`; `toPx(i, j)` places sample (i, j) on the
 * canvas. Non-finite samples skip their cells. Strokes with the context's
 * current style, as one path.
 */
export function drawContour(
  ctx: CanvasRenderingContext2D,
  samples: ArrayLike<number>,
  cols: number,
  rows: number,
  level: number,
  toPx: (i: number, j: number) => { x: number; y: number },
): void {
  ctx.beginPath();
  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const a = samples[j * cols + i];
      const b = samples[j * cols + i + 1];
      const c = samples[(j + 1) * cols + i + 1];
      const d = samples[(j + 1) * cols + i];
      if (!Number.isFinite(a) || !Number.isFinite(b) || !Number.isFinite(c) || !Number.isFinite(d)) continue;
      const mask = (a > level ? 1 : 0) | (b > level ? 2 : 0) | (c > level ? 4 : 0) | (d > level ? 8 : 0);
      if (mask === 0 || mask === 15) continue;
      const lerp = (i1: number, j1: number, v1: number, i2: number, j2: number, v2: number) => {
        const t = (level - v1) / (v2 - v1 || 1);
        const p = toPx(i1, j1);
        const q = toPx(i2, j2);
        return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
      };
      const top = () => lerp(i, j, a, i + 1, j, b);
      const right = () => lerp(i + 1, j, b, i + 1, j + 1, c);
      const bottom = () => lerp(i, j + 1, d, i + 1, j + 1, c);
      const left = () => lerp(i, j, a, i, j + 1, d);
      const seg = (p: { x: number; y: number }, q: { x: number; y: number }) => {
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
      };
      switch (mask) {
        case 1: case 14: seg(left(), top()); break;
        case 2: case 13: seg(top(), right()); break;
        case 4: case 11: seg(right(), bottom()); break;
        case 8: case 7: seg(left(), bottom()); break;
        case 3: case 12: seg(left(), right()); break;
        case 6: case 9: seg(top(), bottom()); break;
        case 5: seg(left(), top()); seg(right(), bottom()); break;
        case 10: seg(top(), right()); seg(left(), bottom()); break;
      }
    }
  }
  ctx.stroke();
}

/** Mix two #rrggbb colours: t = 0 gives `from`, 1 gives `to`. */
export function mixHex(from: string, to: string, t: number, alpha = 1): string {
  const p = (h: string, k: number) => parseInt(h.slice(1 + 2 * k, 3 + 2 * k), 16);
  const m = (k: number) => Math.round(p(from, k) + (p(to, k) - p(from, k)) * t);
  return `rgba(${m(0)}, ${m(1)}, ${m(2)}, ${alpha})`;
}
