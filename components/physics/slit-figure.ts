import {
  drawArrow,
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  type SceneTokens,
} from "@/components/physics/_shared";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";

/**
 * The drawing shared by the slit figures. From top to bottom: light coming
 * down onto a wall with slits, the screen seen face on, and a graph under it.
 * The screen and the graph have the same horizontal axis, so a bright band
 * stands right above its peak.
 */

/** Pixels per millimetre of the wall, at scale 1. The screen has its own scale. */
const WALL_PX_PER_MM = 200;

/** Sizes for `useSceneSize`: one column that fits a phone and stretches. */
export const SLIT_FIGURE_SIZE = {
  ratio: 0.62,
  maxHeight: 440,
  minHeight: 390,
  initialWidth: 640,
  fullView: "fill",
} as const;

export interface SlitLayout {
  width: number;
  height: number;
  scale: number;
  /** Half of the screen that is shown, mm. */
  half: number;
  left: number;
  right: number;
  centre: number;
  wall: number;
  stripTop: number;
  stripBottom: number;
  plotTop: number;
  plotBottom: number;
  toX: (mm: number) => number;
  toMm: (x: number) => number;
}

export function slitLayout(
  width: number,
  height: number,
  scale: number,
  half: number,
  opts: { strip?: number; legend?: boolean } = {},
): SlitLayout {
  const u = (n: number) => n * scale;
  const left = u(36);
  const right = width - u(16);
  const centre = (left + right) / 2;
  const stripTop = Math.max(u(92), height * 0.24);
  const stripBottom = stripTop + Math.max(u(44), height * (opts.strip ?? 0.12));
  const pxPerMm = (right - left) / (2 * half);
  return {
    width,
    height,
    scale,
    half,
    left,
    right,
    centre,
    wall: Math.max(u(40), stripTop * 0.44),
    stripTop,
    stripBottom,
    plotTop: stripBottom + u(opts.legend ? 42 : 27),
    plotBottom: height - u(44),
    toX: (mm) => centre + mm * pxPerMm,
    toMm: (x) => (x - centre) / pxPerMm,
  };
}

/** CSS colour of light of wavelength nm, with an intensity from 0 to 1. */
export function lightColor(nm: number, intensity = 1): string {
  const { r, g, b } = wavelengthToRGB(nm);
  // A screen shows the number v as light in proportion to v^2.2.
  const v = Math.max(0, Math.min(1, intensity)) ** (1 / 2.2);
  return `rgb(${Math.round(r * v)},${Math.round(g * v)},${Math.round(b * v)})`;
}

function lightAlpha(nm: number, alpha: number): string {
  const { r, g, b } = wavelengthToRGB(nm);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** Which part of the wall lies at a point: a guide key, or null. */
export function wallHit(
  lay: SlitLayout,
  slits: { d: number; a: number },
  x: number,
  y: number,
): "spacing" | "width" | "wavelength" | null {
  const u = (n: number) => n * lay.scale;
  if (y >= lay.stripTop) return null;
  const px = u(WALL_PX_PER_MM);
  const off = Math.abs(x - lay.centre);
  if (Math.abs(y - lay.wall) <= u(22)) {
    if (Math.abs(off - (slits.d * px) / 2) <= (slits.a * px) / 2 + u(5)) return "width";
    if (off < (slits.d * px) / 2) return "spacing";
  }
  return "wavelength";
}

export function drawSlits(
  ctx: CanvasRenderingContext2D,
  lay: SlitLayout,
  tokens: SceneTokens,
  opts: {
    /** Centre to centre, mm; 0 for a single slit. */
    d: number;
    a: number;
    nm: number;
    /** The second slit is covered. */
    covered?: boolean;
    /** A marker at each slit that records the path. */
    watched?: boolean;
    /** Show the symbol a. */
    showWidth?: boolean;
    activeKey: string | null;
  },
): void {
  const { scale, centre, wall, stripTop } = lay;
  const u = (n: number) => n * scale;
  const { d, a, nm, activeKey } = opts;
  const px = u(WALL_PX_PER_MM);
  const gap = a * px;
  const slits = d > 0 ? [centre - (d * px) / 2, centre + (d * px) / 2] : [centre];
  const open = opts.covered ? slits.slice(0, 1) : slits;
  const bounds = { width: lay.width, height: lay.height };
  const symbol = {
    bounds,
    font: tokens.fontHudLarge,
    align: "center",
    plate: tokens.bg1,
    scale,
  } as const;

  const waveOn = activeKey === "wavelength";
  const crest = u(9) * (nm / 550);
  ctx.save();
  ctx.lineWidth = u(waveOn ? 2 : 1.3);
  // Flat wave crests arriving from above
  ctx.strokeStyle = lightAlpha(nm, waveOn ? 1 : 0.7);
  const reach = Math.min(u(90), (lay.right - lay.left) / 2);
  for (let y = wall - crest; y > u(4); y -= crest) {
    ctx.beginPath();
    ctx.moveTo(centre - reach, y);
    ctx.lineTo(centre + reach, y);
    ctx.stroke();
  }
  // Round crests leaving each open slit
  ctx.beginPath();
  ctx.rect(lay.left, wall, lay.right - lay.left, stripTop - wall);
  ctx.clip();
  const far = (stripTop - wall) * 1.5;
  for (const x of open) {
    for (let r = crest; r < far; r += crest) {
      ctx.strokeStyle = lightAlpha(nm, (waveOn ? 0.9 : 0.6) * (1 - r / far));
      ctx.beginPath();
      ctx.arc(x, wall, r, 0, Math.PI);
      ctx.stroke();
    }
  }
  ctx.restore();

  // The wall, with a gap at each open slit
  ctx.save();
  ctx.strokeStyle = tokens.textDim;
  ctx.lineWidth = u(4);
  let from = lay.left;
  for (const x of open) {
    ctx.beginPath();
    ctx.moveTo(from, wall);
    ctx.lineTo(x - gap / 2, wall);
    ctx.stroke();
    from = x + gap / 2;
  }
  ctx.beginPath();
  ctx.moveTo(from, wall);
  ctx.lineTo(lay.right, wall);
  ctx.stroke();

  const measure = (x0: number, x1: number, y: number, color: string, on: boolean) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = u(on ? 2.5 : 1.5);
    ctx.beginPath();
    ctx.moveTo(x0, y - u(3));
    ctx.lineTo(x0, y + u(3));
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.moveTo(x1, y - u(3));
    ctx.lineTo(x1, y + u(3));
    ctx.stroke();
  };
  const widthOn = activeKey === "width" || activeKey === "band";
  if (d > 0) {
    const on = activeKey === "spacing" || activeKey === "fringe";
    const color = opts.covered ? tokens.textDim : tokens.cyan;
    measure(slits[0], slits[1], wall - u(8), color, on);
    drawLabel(ctx, "d", centre, wall - u(20), { ...symbol, color });
    if (opts.showWidth) {
      const x = slits[0];
      measure(x - gap / 2, x + gap / 2, wall + u(8), tokens.amber, widthOn);
      drawLabel(ctx, "a", x - gap / 2 - u(11), wall + u(13), { ...symbol, color: tokens.amber });
    }
  } else {
    measure(centre - gap / 2, centre + gap / 2, wall - u(8), tokens.amber, widthOn);
    drawLabel(ctx, "a", centre, wall - u(20), { ...symbol, color: tokens.amber });
  }

  if (opts.watched) {
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = u(activeKey === "path" ? 3 : 2);
    for (const x of slits) {
      ctx.beginPath();
      ctx.arc(x, wall, u(7), 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Distance to the screen
  const lx = lay.left + u(9);
  const on = activeKey === "distance";
  const color = on ? tokens.textBright : tokens.textDim;
  const mid = (wall + stripTop) / 2;
  drawArrow(ctx, lx, mid, lx, stripTop - u(2), color, u(on ? 2 : 1), u(6));
  drawArrow(ctx, lx, mid, lx, wall + u(4), color, u(on ? 2 : 1), u(6));
  drawLabel(ctx, "L", lx + u(12), mid, { ...symbol, color });
  ctx.restore();
}

/** The lit screen, face on. `share` gives the brightness from 0 to 1 at y in mm. */
export function drawStrip(
  ctx: CanvasRenderingContext2D,
  lay: SlitLayout,
  nm: number,
  share: (mm: number) => number,
): void {
  for (let x = lay.left; x < lay.right; x += 1) {
    ctx.fillStyle = lightColor(nm, share(lay.toMm(x + 0.5)));
    ctx.fillRect(x, lay.stripTop, Math.min(1.5, lay.right - x), lay.stripBottom - lay.stripTop);
  }
}

/** Outline that marks the screen while its guide entry is pointed at. */
export function drawStripFrame(
  ctx: CanvasRenderingContext2D,
  lay: SlitLayout,
  tokens: SceneTokens,
  on: boolean,
): void {
  ctx.strokeStyle = on ? tokens.textBright : tokens.gridHeavy;
  ctx.lineWidth = on ? 2 * lay.scale : 1;
  ctx.strokeRect(lay.left, lay.stripTop, lay.right - lay.left, lay.stripBottom - lay.stripTop);
}

export function drawAxes(
  ctx: CanvasRenderingContext2D,
  lay: SlitLayout,
  tokens: SceneTokens,
  opts: { top: number; yTicks: readonly number[]; yTitle: string; xTitle: string },
): void {
  const u = (n: number) => n * lay.scale;
  const { left, right, plotTop, plotBottom } = lay;
  const bounds = { width: lay.width, height: lay.height };
  const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;
  const toY = (v: number) => plotBottom - (v / opts.top) * (plotBottom - plotTop);
  for (const v of opts.yTicks) {
    ctx.strokeStyle = v === 0 ? tokens.axes : hexToRgba(tokens.axes, 0.3);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, toY(v));
    ctx.lineTo(right, toY(v));
    ctx.stroke();
    drawLabel(ctx, String(v), left - u(6), toY(v), { ...small, align: "right" });
  }
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(left, plotTop);
  ctx.lineTo(left, plotBottom);
  ctx.stroke();
  const { ticks, step } = niceTicks(-lay.half, lay.half, 6);
  for (const mm of ticks) {
    const x = lay.toX(mm);
    ctx.beginPath();
    ctx.moveTo(x, plotBottom);
    ctx.lineTo(x, plotBottom + u(4));
    ctx.stroke();
    drawLabel(ctx, formatTick(mm, step), x, plotBottom + u(13), { ...small, align: "center" });
  }
  drawLabel(ctx, opts.yTitle, u(8), lay.stripBottom + u(14), {
    bounds,
    color: tokens.textDim,
    font: tokens.fontLabel,
    direction: "inherit",
  });
  drawLabel(ctx, opts.xTitle, (left + right) / 2, plotBottom + u(31), {
    ...small,
    align: "center",
    direction: "inherit",
  });
}

/** Trace `value(mm)` across the plot. The caller sets the stroke style. */
export function traceCurve(
  ctx: CanvasRenderingContext2D,
  lay: SlitLayout,
  top: number,
  value: (mm: number) => number,
): void {
  const { left, right, plotTop, plotBottom } = lay;
  ctx.beginPath();
  for (let x = left; x <= right; x += 1) {
    const y = plotBottom - (value(lay.toMm(x)) / top) * (plotBottom - plotTop);
    if (x === left) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

/** Dashed lines from the curve under the pointer to both axes, with the values. */
export function drawProbe(
  ctx: CanvasRenderingContext2D,
  lay: SlitLayout,
  tokens: SceneTokens,
  x: number,
  top: number,
  value: (mm: number) => number,
  color: string,
): void {
  const u = (n: number) => n * lay.scale;
  const mm = lay.toMm(x);
  const v = value(mm);
  const y = lay.plotBottom - (v / top) * (lay.plotBottom - lay.plotTop);
  ctx.strokeStyle = tokens.textBright;
  ctx.lineWidth = 1;
  ctx.setLineDash([u(4), u(3)]);
  ctx.beginPath();
  ctx.moveTo(lay.left, y);
  ctx.lineTo(x, y);
  ctx.lineTo(x, lay.plotBottom);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.bg1;
  ctx.strokeStyle = color;
  ctx.lineWidth = u(2);
  ctx.beginPath();
  ctx.arc(x, y, u(4), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const plate = {
    bounds: { width: lay.width, height: lay.height },
    font: tokens.fontHudSmall,
    plate: tokens.bg1,
    scale: lay.scale,
  } as const;
  drawLabel(ctx, v.toFixed(2), lay.left - u(2), y, { ...plate, color, align: "right" });
  drawLabel(ctx, mm.toFixed(1), x, lay.plotBottom + u(13), {
    ...plate,
    color: tokens.textBright,
    align: "center",
  });
}
