/**
 * Canvas drawing for the three modes. Pure functions of the state: no React,
 * no clocks. Colours come from the scene tokens, light from
 * `wavelengthToRGB` (lines) and `blackbodyCss` (a glowing body), and
 * ultraviolet and infrared are drawn as labelled neutral bands
 * (docs/quantum/charter.md §5.3). Magenta marks the quantised things:
 * photons, energy levels and the jumps between them (§5.4).
 */

import {
  drawLabel,
  formatTick,
  hexToRgba,
  niceTicks,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import { wavelengthToRGB } from "@/lib/physics/electromagnetism/visible-color";
import { VISIBLE_NM } from "@/lib/physics/quantum/blackbody";
import { DRAPER_POINT_K, blackbodyCss } from "@/lib/physics/quantum/blackbody-color";
import { hydrogenEnergyEv } from "@/lib/physics/quantum/bohr";
import { LAMPS, type LampId } from "./lines";
import {
  H_LEVEL_MAX,
  LEVEL_BREAK_GAP,
  LEVEL_BREAK_LOW,
  PLOT_NM_MAX,
  PLOT_NM_MIN,
  STRIP_VISIBLE,
  STRIP_WIDE,
  V_MAX,
  V_MIN,
  currentAt,
  levelFraction,
  lineBrightness,
  planckPerMicron,
  plotFractionOf,
  plotNmAt,
  rayleighJeansPerMicron,
  reachOf,
  type GapElectron,
  type PhotocellReadings,
} from "./physics";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A spectroscope's field is dark whatever the page theme: this is the instrument, not UI chrome. */
const FIELD = "rgb(7, 8, 12)";

const rgb = (nm: number, alpha = 1) => {
  const c = wavelengthToRGB(nm);
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
};

const isVisible = (nm: number) => nm >= VISIBLE_NM[0] && nm <= VISIBLE_NM[1];

/** Colour of light of wavelength λ, or a neutral for ultraviolet and infrared. */
export function lightColor(nm: number, tokens: SceneTokens, alpha = 1): string {
  return isVisible(nm) ? rgb(nm, alpha) : hexToRgba(tokens.colors.fg1, alpha);
}

const SUPERSCRIPT: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻",
};
export const superscript = (n: number) =>
  String(Math.round(n))
    .split("")
    .map((ch) => SUPERSCRIPT[ch] ?? ch)
    .join("");

/** Faint diagonal hatching over a box: the mark for "invisible light here". */
function hatch(ctx: CanvasRenderingContext2D, box: Box, color: string, s: number) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.clip();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1 * s;
  const step = 7 * s;
  for (let x = box.x - box.h; x < box.x + box.w; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, box.y + box.h);
    ctx.lineTo(x + box.h, box.y);
    ctx.stroke();
  }
  ctx.restore();
}

function rainbow(ctx: CanvasRenderingContext2D, x0: number, x1: number, y: number, h: number, xOfNm: (nm: number) => number) {
  for (let nm = VISIBLE_NM[0]; nm < VISIBLE_NM[1]; nm += 2) {
    const a = xOfNm(nm);
    const b = xOfNm(nm + 2);
    if (b < x0 || a > x1) continue;
    ctx.fillStyle = rgb(nm + 1);
    ctx.fillRect(Math.max(a, x0), y, Math.min(b, x1) - Math.max(a, x0) + 0.6, h);
  }
}

/* ============================================================ black body */

export interface BlackbodyLabels {
  axisX: string;
  axisY: string;
  uv: string;
  visible: string;
  ir: string;
  planck: string;
  rayleighJeans: string;
  catastrophe: string;
  peak: string;
  glow: string;
  noGlow: string;
}

/** Ticks of the log wavelength axis, µm: decades always, 2 and 5 when wide enough. */
const BB_TICKS_MAJOR = [0.1, 1, 10, 100];
const BB_TICKS_MINOR = [0.2, 0.5, 2, 5, 20, 50];

export function drawBlackbody(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  p: { T: number; rayleighJeans: boolean; peakNm: number; labels: BlackbodyLabels },
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const plot: Box = { x: u(58), y: u(30), w: W - u(58) - u(18), h: H - u(30) - u(58) };
  if (plot.w < 80 || plot.h < 80) return;
  const xOfNm = (nm: number) => plot.x + plotFractionOf(nm) * plot.w;
  const bottom = plot.y + plot.h;

  // Peak value sets the vertical scale; the axis carries the power of ten.
  const peak = planckPerMicron(p.peakNm, p.T);
  const power = Math.floor(Math.log10(peak * 1.12));
  const unit = 10 ** power;
  const yTop = (peak * 1.12) / unit;
  const yOf = (v: number) => bottom - (v / unit / yTop) * plot.h;

  // Bands: ultraviolet and infrared hatched, the visible band tinted.
  const uvEnd = xOfNm(VISIBLE_NM[0]);
  const irStart = xOfNm(VISIBLE_NM[1]);
  hatch(ctx, { x: plot.x, y: plot.y, w: uvEnd - plot.x, h: plot.h }, hexToRgba(tokens.colors.fg3, 0.35), s);
  hatch(ctx, { x: irStart, y: plot.y, w: plot.x + plot.w - irStart, h: plot.h }, hexToRgba(tokens.colors.fg3, 0.18), s);
  ctx.save();
  ctx.globalAlpha = 0.08;
  rainbow(ctx, uvEnd, irStart, plot.y, plot.h, xOfNm);
  ctx.restore();
  rainbow(ctx, uvEnd, irStart, bottom + u(1), u(7), xOfNm);

  // Grid and axes.
  const { ticks, step } = niceTicks(0, yTop, 4);
  ctx.lineWidth = 1 * s;
  for (const tv of ticks) {
    const y = yOf(tv * unit);
    ctx.strokeStyle = tokens.grid;
    ctx.beginPath();
    ctx.moveTo(plot.x, y);
    ctx.lineTo(plot.x + plot.w, y);
    ctx.stroke();
    drawLabel(ctx, formatTick(tv, step), plot.x - u(6), y, {
      bounds: { width: W, height: H }, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale: s,
    });
  }
  const minorRoom = plot.w > 360 * s;
  for (const um of [...BB_TICKS_MAJOR, ...(minorRoom ? BB_TICKS_MINOR : [])]) {
    const nm = um * 1000;
    if (nm < PLOT_NM_MIN || nm > PLOT_NM_MAX) continue;
    const x = xOfNm(nm);
    const major = BB_TICKS_MAJOR.includes(um);
    ctx.strokeStyle = major ? tokens.gridHeavy : tokens.grid;
    ctx.beginPath();
    ctx.moveTo(x, plot.y);
    ctx.lineTo(x, bottom);
    ctx.stroke();
    drawLabel(ctx, um >= 1 ? `${um}` : um.toFixed(1), x, bottom + u(18), {
      bounds: { width: W, height: H }, color: major ? tokens.textLabel : tokens.textMute, font: tokens.fontHudSmall, align: "center", scale: s,
    });
  }
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(plot.x, plot.y);
  ctx.lineTo(plot.x, bottom);
  ctx.lineTo(plot.x + plot.w, bottom);
  ctx.stroke();
  drawLabel(ctx, p.labels.axisX, plot.x + plot.w / 2, H - u(12), {
    bounds: { width: W, height: H }, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale: s,
  });
  drawLabel(ctx, `${power === 0 ? "" : `×10${superscript(power)} `}${p.labels.axisY}`, plot.x, u(12), {
    bounds: { width: W, height: H }, color: tokens.textLabel, font: tokens.fontHudSmall, align: "left", scale: s,
  });
  drawLabel(ctx, p.labels.uv, (plot.x + uvEnd) / 2, plot.y + u(12), {
    bounds: { width: W, height: H }, color: tokens.textMute, font: tokens.fontHudSmall, align: "center", scale: s,
  });
  drawLabel(ctx, p.labels.ir, (irStart + plot.x + plot.w) / 2, plot.y + u(12), {
    bounds: { width: W, height: H }, color: tokens.textMute, font: tokens.fontHudSmall, align: "center", scale: s,
  });

  // Curves, clipped to the plot.
  ctx.save();
  ctx.beginPath();
  ctx.rect(plot.x, plot.y, plot.w, plot.h);
  ctx.clip();
  const N = Math.max(200, Math.round(plot.w));
  const path = new Path2D();
  for (let i = 0; i <= N; i++) {
    const nm = plotNmAt(i / N);
    const x = plot.x + (i / N) * plot.w;
    const y = yOf(planckPerMicron(nm, p.T));
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  const fill = new Path2D(path);
  fill.lineTo(plot.x + plot.w, bottom);
  fill.lineTo(plot.x, bottom);
  fill.closePath();
  ctx.fillStyle = hexToRgba(tokens.colors.amber, 0.14);
  ctx.fill(fill);
  ctx.strokeStyle = tokens.amber;
  ctx.lineWidth = 2.2 * s;
  ctx.stroke(path);

  let rjLabelAt: { x: number; y: number } | null = null;
  if (p.rayleighJeans) {
    ctx.beginPath();
    let started = false;
    for (let i = 0; i <= N; i++) {
      const nm = plotNmAt(i / N);
      const v = rayleighJeansPerMicron(nm, p.T);
      const y = Math.max(plot.y - 10, yOf(v));
      const x = plot.x + (i / N) * plot.w;
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else ctx.lineTo(x, y);
      if (!rjLabelAt && y > plot.y + u(30)) rjLabelAt = { x, y };
    }
    ctx.strokeStyle = tokens.red;
    ctx.setLineDash([6 * s, 4 * s]);
    ctx.lineWidth = 1.8 * s;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Wien peak.
  const px = xOfNm(p.peakNm);
  if (px >= plot.x && px <= plot.x + plot.w) {
    ctx.strokeStyle = tokens.cyan;
    ctx.setLineDash([3 * s, 3 * s]);
    ctx.lineWidth = 1.2 * s;
    ctx.beginPath();
    ctx.moveTo(px, bottom);
    ctx.lineTo(px, yOf(peak));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = tokens.cyan;
    ctx.beginPath();
    ctx.arc(px, yOf(peak), 3.5 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  if (px >= plot.x && px <= plot.x + plot.w) {
    drawLabel(ctx, p.labels.peak, px + u(6), yOf(peak) - u(10), {
      bounds: { width: W, height: H }, color: tokens.cyan, font: tokens.fontHudSmall, scale: s, plate: hexToRgba(tokens.colors.bg0, 0.8),
    });
  }
  if (p.rayleighJeans && rjLabelAt) {
    drawLabel(ctx, p.labels.rayleighJeans, rjLabelAt.x + u(8), rjLabelAt.y, {
      bounds: { width: W, height: H }, color: tokens.red, font: tokens.fontHudSmall, scale: s, plate: hexToRgba(tokens.colors.bg0, 0.8),
    });
    drawLabel(ctx, p.labels.catastrophe, plot.x + u(6), plot.y + u(30), {
      bounds: { width: W, height: H }, color: tokens.red, font: tokens.fontHudSmall, scale: s, plate: hexToRgba(tokens.colors.bg0, 0.8),
    });
  }

  // The glowing body, on the side of the plot away from the peak.
  const r = u(24);
  const peakRight = plotFractionOf(p.peakNm) > 0.5;
  const gx = peakRight ? plot.x + r + u(46) : plot.x + plot.w - r - u(16);
  const gy = plot.y + r + u(30);
  ctx.save();
  if (p.T >= DRAPER_POINT_K) {
    const g = ctx.createRadialGradient(gx, gy, r * 0.2, gx, gy, r * 1.9);
    g.addColorStop(0, blackbodyCss(p.T));
    g.addColorStop(0.5, blackbodyCss(p.T, 0.85));
    g.addColorStop(1, blackbodyCss(p.T, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, r * 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = blackbodyCss(p.T);
    ctx.beginPath();
    ctx.arc(gx, gy, r, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "rgb(18, 16, 16)";
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.lineWidth = 1 * s;
    ctx.beginPath();
    ctx.arc(gx, gy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  drawLabel(ctx, p.T >= DRAPER_POINT_K ? p.labels.glow : p.labels.noGlow, gx, gy + r * 1.9 + u(6), {
    bounds: { width: W, height: H }, color: tokens.textDim, font: tokens.fontHudSmall, align: "center", baseline: "top", scale: s,
    plate: hexToRgba(tokens.colors.bg0, 0.75),
  });
}

/* ============================================================== photocell */

export interface Photon {
  /** Progress along the beam, 0 at the lamp, 1 at the cathode. */
  t: number;
  /** Where on the cathode it lands, 0–1 down the plate. */
  y: number;
}

export interface PhotocellLabels {
  cathode: string;
  collector: string;
  lamp: string;
  uv: string;
  ir: string;
  belowThreshold: string;
  reach: string;
  axisV: string;
  axisI: string;
  stopping: string;
  now: string;
}

export interface PhotocellLayout {
  /** Cathode face and collector face, x. */
  xC: number;
  xA: number;
  /** Top and height of the plates. */
  plateTop: number;
  plateH: number;
  lamp: { x: number; y: number };
  tube: Box;
  iv: Box;
}

export function photocellLayout(W: number, H: number, s: number): PhotocellLayout {
  const u = (n: number) => n * s;
  const benchH = Math.max(u(170), H * 0.52);
  const tube: Box = { x: Math.max(u(110), W * 0.24), y: u(26), w: 0, h: benchH - u(60) };
  tube.w = Math.min(W - tube.x - u(24), u(520));
  const xC = tube.x + tube.w * 0.16;
  const xA = tube.x + tube.w * 0.86;
  const plateH = tube.h * 0.62;
  const plateTop = tube.y + (tube.h - plateH) / 2;
  const lamp = { x: Math.max(u(36), tube.x - u(70)), y: tube.y - u(4) };
  const iv: Box = { x: u(64), y: benchH + u(18), w: W - u(64) - u(22), h: H - benchH - u(18) - u(52) };
  return { xC, xA, plateTop, plateH, lamp, tube, iv };
}

/** Where a photon at progress t is drawn: lamp → spot on the cathode face. */
export function photonPosition(L: PhotocellLayout, ph: Photon) {
  const tx = L.xC - 2;
  const ty = L.plateTop + ph.y * L.plateH;
  return { x: L.lamp.x + (tx - L.lamp.x) * ph.t, y: L.lamp.y + (ty - L.lamp.y) * ph.t };
}

export function drawPhotocell(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  p: {
    lambdaNm: number;
    intensity: number;
    metalSymbol: string;
    voltage: number;
    r: PhotocellReadings;
    photons: readonly Photon[];
    electrons: readonly GapElectron[];
    /** Seconds, for the photons' wiggle; 0 when still. */
    phase: number;
    flash: number;
    labels: PhotocellLabels;
  },
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const L = photocellLayout(W, H, s);
  if (L.tube.w < 120 || L.iv.h < 60) return;
  const bounds = { width: W, height: H };
  const plate = hexToRgba(tokens.colors.bg0, 0.8);

  // Glass envelope.
  ctx.strokeStyle = tokens.gridHeavy;
  ctx.lineWidth = 1.2 * s;
  ctx.beginPath();
  ctx.roundRect(L.tube.x, L.tube.y, L.tube.w, L.tube.h, L.tube.h / 2);
  ctx.stroke();

  // Beam: the light's colour, or hatching for ultraviolet and infrared.
  const spotTop = L.plateTop;
  const spotBottom = L.plateTop + L.plateH;
  const beamAlpha = 0.06 + 0.22 * (p.intensity / 100);
  if (p.intensity > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(L.lamp.x - u(5), L.lamp.y);
    ctx.lineTo(L.lamp.x + u(5), L.lamp.y);
    ctx.lineTo(L.xC, spotBottom);
    ctx.lineTo(L.xC, spotTop);
    ctx.closePath();
    ctx.fillStyle = lightColor(p.lambdaNm, tokens, beamAlpha);
    ctx.fill();
    if (!isVisible(p.lambdaNm)) {
      ctx.clip();
      hatch(ctx, { x: L.lamp.x - u(6), y: L.lamp.y, w: L.xC - L.lamp.x + u(6), h: spotBottom - L.lamp.y }, hexToRgba(tokens.colors.fg2, 0.35), s);
    }
    ctx.restore();
  }

  // Lamp.
  ctx.fillStyle = lightColor(p.lambdaNm, tokens, 1);
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1 * s;
  ctx.beginPath();
  ctx.arc(L.lamp.x, L.lamp.y, u(9), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  const band = p.lambdaNm < VISIBLE_NM[0] ? ` · ${p.labels.uv}` : p.lambdaNm > VISIBLE_NM[1] ? ` · ${p.labels.ir}` : "";
  drawLabel(ctx, `${p.labels.lamp} ${Math.round(p.lambdaNm)} nm${band}`, L.lamp.x, L.lamp.y - u(14), {
    bounds, color: tokens.textDim, font: tokens.fontHudSmall, align: "left", scale: s,
  });

  // Plates and their signs.
  ctx.fillStyle = tokens.textDim;
  ctx.fillRect(L.xC - u(6), L.plateTop, u(6), L.plateH);
  ctx.fillStyle = tokens.axes;
  ctx.fillRect(L.xA, L.plateTop, u(5), L.plateH);
  drawLabel(ctx, `${p.labels.cathode} (${p.metalSymbol})`, L.xC - u(3), spotBottom + u(14), {
    bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale: s,
  });
  drawLabel(ctx, p.labels.collector, L.xA + u(2), spotBottom + u(14), {
    bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale: s,
  });
  if (p.voltage !== 0) {
    const cathodeSign = p.voltage < 0 ? "+" : "−";
    const collectorSign = p.voltage < 0 ? "−" : "+";
    drawLabel(ctx, cathodeSign, L.xC - u(3), L.plateTop - u(10), {
      bounds, color: tokens.textBright, font: tokens.fontHudLarge, align: "center", scale: s,
    });
    drawLabel(ctx, collectorSign, L.xA + u(2), L.plateTop - u(10), {
      bounds, color: tokens.textBright, font: tokens.fontHudLarge, align: "center", scale: s,
    });
  }
  if (p.flash > 0) {
    ctx.fillStyle = hexToRgba(tokens.colors.cyan, 0.5 * p.flash);
    ctx.fillRect(L.xA - u(2), L.plateTop, u(9), L.plateH);
  }

  // How far the fastest electrons get.
  if (p.r.aboveThreshold) {
    const reach = reachOf(p.r.kMaxEv, p.voltage);
    const y = spotBottom + u(30);
    const x1 = L.xC + reach * (L.xA - L.xC);
    ctx.strokeStyle = hexToRgba(tokens.colors.cyan, 0.75);
    ctx.lineWidth = 1.2 * s;
    ctx.setLineDash([4 * s, 3 * s]);
    ctx.beginPath();
    ctx.moveTo(L.xC, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x1, y - u(5));
    ctx.lineTo(x1, y + u(5));
    ctx.stroke();
    if (y + u(10) < L.tube.y + L.tube.h + u(30)) {
      drawLabel(ctx, p.labels.reach, (L.xC + Math.max(x1, L.xC + u(60))) / 2, y + u(12), {
        bounds, color: tokens.cyan, font: tokens.fontHudSmall, align: "center", scale: s,
      });
    }
  } else if (p.intensity > 0) {
    drawLabel(ctx, p.labels.belowThreshold, (L.xC + L.xA) / 2, L.tube.y + L.tube.h / 2, {
      bounds, color: tokens.textBright, font: tokens.fontHud, align: "center", scale: s, plate,
    });
  }

  // Photons: magenta packets with a short wiggle along the beam.
  for (const ph of p.photons) {
    const { x, y } = photonPosition(L, ph);
    const dx = L.xC - L.lamp.x;
    const dy = L.plateTop + ph.y * L.plateH - L.lamp.y;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    ctx.strokeStyle = tokens.magenta;
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    for (let k = 0; k <= 12; k++) {
      const along = (k / 12 - 1) * u(16);
      const amp = Math.sin(k * 1.6 + p.phase * 18) * u(3) * Math.sin((Math.PI * k) / 12);
      const px = x + ux * along - uy * amp;
      const py = y + uy * along + ux * amp;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // Electrons.
  ctx.fillStyle = tokens.cyan;
  for (const e of p.electrons) {
    const x = L.xC + Math.max(0, e.x) * (L.xA - L.xC);
    const y = L.plateTop + e.y * L.plateH;
    ctx.beginPath();
    ctx.arc(x, y, u(2.8), 0, Math.PI * 2);
    ctx.fill();
  }

  drawIV(ctx, tokens, W, H, L.iv, p.voltage, p.r, p.labels);
}

function drawIV(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  box: Box,
  voltage: number,
  r: PhotocellReadings,
  labels: PhotocellLabels,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const bounds = { width: W, height: H };
  // The axis tops out at the current for this colour at full beam power, so
  // dimming the beam visibly lowers the plateau.
  const nA = 1e9;
  const yMax = r.fullSaturationA > 0 ? r.fullSaturationA * nA * 1.15 : 1;
  const xOf = (v: number) => box.x + ((v - V_MIN) / (V_MAX - V_MIN)) * box.w;
  const yOf = (iA: number) => box.y + box.h - ((iA * nA) / yMax) * box.h;

  const ticksV = niceTicks(V_MIN, V_MAX, Math.max(4, Math.round(box.w / (70 * s))));
  const ticksI = niceTicks(0, yMax, 3);
  ctx.lineWidth = 1 * s;
  for (const v of ticksV.ticks) {
    const x = xOf(v);
    ctx.strokeStyle = v === 0 ? tokens.gridHeavy : tokens.grid;
    ctx.beginPath();
    ctx.moveTo(x, box.y);
    ctx.lineTo(x, box.y + box.h);
    ctx.stroke();
    drawLabel(ctx, formatTick(v, ticksV.step).replace("-", "−"), x, box.y + box.h + u(14), {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale: s,
    });
  }
  for (const i of ticksI.ticks) {
    const y = box.y + box.h - (i / yMax) * box.h;
    ctx.strokeStyle = tokens.grid;
    ctx.beginPath();
    ctx.moveTo(box.x, y);
    ctx.lineTo(box.x + box.w, y);
    ctx.stroke();
    drawLabel(ctx, formatTick(i, ticksI.step), box.x - u(6), y, {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale: s,
    });
  }
  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(box.x, box.y);
  ctx.lineTo(box.x, box.y + box.h);
  ctx.lineTo(box.x + box.w, box.y + box.h);
  ctx.stroke();
  drawLabel(ctx, labels.axisV, box.x + box.w / 2, H - u(12), {
    bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale: s,
  });
  drawLabel(ctx, labels.axisI, box.x, box.y - u(8), {
    bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "left", scale: s,
  });

  // Curve.
  ctx.strokeStyle = tokens.cyan;
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  const N = 240;
  for (let k = 0; k <= N; k++) {
    const v = V_MIN + (k / N) * (V_MAX - V_MIN);
    const x = xOf(v);
    const y = yOf(currentAt(v, r));
    if (k === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  if (r.aboveThreshold && -r.stoppingV >= V_MIN) {
    const x = xOf(-r.stoppingV);
    ctx.strokeStyle = tokens.magenta;
    ctx.setLineDash([3 * s, 3 * s]);
    ctx.beginPath();
    ctx.moveTo(x, box.y + u(10));
    ctx.lineTo(x, box.y + box.h);
    ctx.stroke();
    ctx.setLineDash([]);
    drawLabel(ctx, labels.stopping, x, box.y + u(4), {
      bounds, color: tokens.magenta, font: tokens.fontHudSmall, align: "center", scale: s,
    });
  }

  // Where the bench is now.
  const x = xOf(voltage);
  const y = yOf(r.currentA);
  ctx.fillStyle = tokens.amber;
  ctx.strokeStyle = tokens.bg;
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.arc(x, y, u(5.5), 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  drawLabel(ctx, labels.now, x + u(9), y - u(10), {
    bounds, color: tokens.amber, font: tokens.fontHudSmall, align: "left", scale: s, plate: hexToRgba(tokens.colors.bg0, 0.8),
  });
}

/* =========================================================== spectrometer */

export interface SpectrumLabels {
  axis: string;
  uv: string;
  ir: string;
  intensityAxis: string;
  levels: string;
  broken: string;
  ionised: string;
}

export interface SpectrumLayout {
  strip: Box;
  lower: Box;
  range: readonly [number, number];
}

export function spectrumLayout(W: number, H: number, s: number, wide: boolean): SpectrumLayout {
  const u = (n: number) => n * s;
  const stripH = Math.min(u(96), Math.max(u(56), H * 0.2));
  const strip: Box = { x: u(24), y: u(28), w: W - u(48), h: stripH };
  const lowerTop = strip.y + strip.h + u(58);
  const lower: Box = { x: u(24), y: lowerTop, w: W - u(48), h: H - lowerTop - u(20) };
  return { strip, lower, range: wide ? STRIP_WIDE : STRIP_VISIBLE };
}

export const xOfNmOn = (L: SpectrumLayout) => (nm: number) =>
  L.strip.x + ((nm - L.range[0]) / (L.range[1] - L.range[0])) * L.strip.w;

/** x of each hydrogen transition arrow in the level diagram, in line order. */
export function hydrogenArrowXs(L: SpectrumLayout, lamp: LampId, s: number): number[] {
  const lines = LAMPS[lamp].lines;
  const labelRoom = 64 * s;
  const x0 = L.lower.x + labelRoom + 16 * s;
  const x1 = L.lower.x + L.lower.w - 8 * s;
  const n = lines.length;
  return lines.map((_, i) => (n === 1 ? (x0 + x1) / 2 : x0 + (i / (n - 1)) * (x1 - x0)));
}

/** Lines of the lamp inside the strip's range: their indices. */
export function linesInRange(lamp: LampId, range: readonly [number, number]): number[] {
  return LAMPS[lamp].lines.flatMap((line, i) => (line.nm >= range[0] && line.nm <= range[1] ? [i] : []));
}

export function drawSpectrum(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  p: { lamp: LampId; wide: boolean; selected: number; labels: SpectrumLabels },
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const L = spectrumLayout(W, H, s, p.wide);
  if (L.strip.w < 120) return;
  const bounds = { width: W, height: H };
  const xOfNm = xOfNmOn(L);
  const lamp = LAMPS[p.lamp];
  const strongest = Math.max(...lamp.lines.map((l) => l.intensity));
  const inRange = linesInRange(p.lamp, L.range);

  // The field and the invisible bands.
  ctx.fillStyle = FIELD;
  ctx.fillRect(L.strip.x, L.strip.y, L.strip.w, L.strip.h);
  if (p.wide) {
    const a = xOfNm(VISIBLE_NM[0]);
    const b = xOfNm(VISIBLE_NM[1]);
    hatch(ctx, { x: L.strip.x, y: L.strip.y, w: a - L.strip.x, h: L.strip.h }, "rgba(160, 170, 190, 0.16)", s);
    hatch(ctx, { x: b, y: L.strip.y, w: L.strip.x + L.strip.w - b, h: L.strip.h }, "rgba(160, 170, 190, 0.16)", s);
    drawLabel(ctx, p.labels.uv, (L.strip.x + a) / 2, L.strip.y - u(10), {
      bounds, color: tokens.textMute, font: tokens.fontHudSmall, align: "center", scale: s,
    });
    drawLabel(ctx, p.labels.ir, (b + L.strip.x + L.strip.w) / 2, L.strip.y - u(10), {
      bounds, color: tokens.textMute, font: tokens.fontHudSmall, align: "center", scale: s,
    });
  }
  // A reference rainbow under the field, so a position reads as a colour.
  rainbow(ctx, L.strip.x, L.strip.x + L.strip.w, L.strip.y + L.strip.h + u(2), u(5), xOfNm);

  // Lines, faintest first so bright ones sit on top.
  const order = [...inRange].sort((a, b) => lamp.lines[a].intensity - lamp.lines[b].intensity);
  for (const i of order) {
    const line = lamp.lines[i];
    const x = xOfNm(line.nm);
    const b = lineBrightness(line.intensity, strongest);
    ctx.save();
    const color = isVisible(line.nm) ? rgb(line.nm, b) : `rgba(225, 228, 238, ${b * 0.85})`;
    ctx.shadowColor = isVisible(line.nm) ? rgb(line.nm, 0.9) : "rgba(225, 228, 238, 0.6)";
    ctx.shadowBlur = 8 * s * b;
    ctx.fillStyle = color;
    ctx.fillRect(x - u(1.25), L.strip.y + u(2), u(2.5), L.strip.h - u(4));
    ctx.restore();
  }

  // Wavelength axis.
  const ticks = niceTicks(L.range[0], L.range[1], Math.max(4, Math.round(L.strip.w / (70 * s))));
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1 * s;
  const axisY = L.strip.y + L.strip.h + u(9);
  for (const nm of ticks.ticks) {
    const x = xOfNm(nm);
    ctx.beginPath();
    ctx.moveTo(x, axisY);
    ctx.lineTo(x, axisY + u(4));
    ctx.stroke();
    drawLabel(ctx, formatTick(nm, ticks.step), x, axisY + u(13), {
      bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "center", scale: s,
    });
  }
  drawLabel(ctx, p.labels.axis, L.strip.x + L.strip.w, axisY + u(30), {
    bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "right", scale: s,
  });

  // Selected line marker.
  const sel = lamp.lines[p.selected];
  if (sel && sel.nm >= L.range[0] && sel.nm <= L.range[1]) {
    const x = xOfNm(sel.nm);
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.moveTo(x, L.strip.y - u(2));
    ctx.lineTo(x - u(6), L.strip.y - u(11));
    ctx.lineTo(x + u(6), L.strip.y - u(11));
    ctx.closePath();
    ctx.fill();
    drawLabel(ctx, `${sel.name ? `${sel.name} ` : ""}${sel.nm.toFixed(2)} nm`, x, L.strip.y - u(20), {
      bounds, color: tokens.magenta, font: tokens.fontHudSmall, align: "center", scale: s,
    });
  }

  if (L.lower.h < 90) return;
  if (p.lamp === "h") drawHydrogenLevels(ctx, tokens, W, H, L, p.selected, p.labels);
  else drawSticks(ctx, tokens, W, H, L, p.lamp, p.selected, strongest, inRange, p.labels);
}

function drawSticks(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  L: SpectrumLayout,
  lampId: LampId,
  selected: number,
  strongest: number,
  inRange: number[],
  labels: SpectrumLabels,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const bounds = { width: W, height: H };
  const lamp = LAMPS[lampId];
  const xOfNm = xOfNmOn(L);
  const base = L.lower.y + L.lower.h;
  const top = L.lower.y + u(18);
  ctx.strokeStyle = tokens.axes;
  ctx.lineWidth = 1 * s;
  ctx.beginPath();
  ctx.moveTo(L.strip.x, base);
  ctx.lineTo(L.strip.x + L.strip.w, base);
  ctx.stroke();
  drawLabel(ctx, labels.intensityAxis, L.strip.x, L.lower.y, {
    bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "left", scale: s,
  });
  for (const i of inRange) {
    const line = lamp.lines[i];
    const x = xOfNm(line.nm);
    const h = lineBrightness(line.intensity, strongest) * (base - top);
    ctx.strokeStyle = i === selected ? tokens.magenta : lightColor(line.nm, tokens, 0.95);
    ctx.lineWidth = (i === selected ? 3 : 2) * s;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x, base - h);
    ctx.stroke();
  }
}

function drawHydrogenLevels(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  W: number,
  H: number,
  L: SpectrumLayout,
  selected: number,
  labels: SpectrumLabels,
) {
  const s = tokens.scale;
  const u = (n: number) => n * s;
  const bounds = { width: W, height: H };
  const box = { ...L.lower, y: L.lower.y + u(16), h: L.lower.h - u(16) };
  const yOfE = (e: number) => box.y + box.h - levelFraction(e) * box.h;
  const x0 = box.x + u(64);
  const x1 = box.x + box.w;
  const lines = LAMPS.h.lines;
  const xs = hydrogenArrowXs(L, "h", s);

  drawLabel(ctx, labels.levels, box.x, L.lower.y, {
    bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "left", scale: s,
  });

  // Levels n = 1 … 12 and the ionisation limit.
  ctx.lineWidth = 1 * s;
  for (let n = 1; n <= H_LEVEL_MAX; n++) {
    const e = hydrogenEnergyEv(n);
    const y = yOfE(e);
    ctx.strokeStyle = hexToRgba(tokens.colors.magenta, n <= 6 ? 0.75 : 0.3);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    if (n <= 5) {
      drawLabel(ctx, `n=${n}  ${e.toFixed(2).replace("-", "−")}`, box.x, y, {
        bounds, color: tokens.textLabel, font: tokens.fontHudSmall, align: "left", scale: s,
      });
    }
  }
  const yInf = yOfE(0);
  ctx.strokeStyle = tokens.gridHeavy;
  ctx.setLineDash([4 * s, 3 * s]);
  ctx.beginPath();
  ctx.moveTo(x0, yInf);
  ctx.lineTo(x1, yInf);
  ctx.stroke();
  ctx.setLineDash([]);
  drawLabel(ctx, `n=∞  0  ${labels.ionised}`, box.x, yInf - u(9), {
    bounds, color: tokens.textMute, font: tokens.fontHudSmall, align: "left", scale: s,
  });

  // Axis break between n = 1 and n = 2.
  const yBreakLow = box.y + box.h - LEVEL_BREAK_LOW * box.h - u(2);
  const yBreakHigh = box.y + box.h - (LEVEL_BREAK_LOW + LEVEL_BREAK_GAP) * box.h + u(2);
  const yb = (yBreakLow + yBreakHigh) / 2;
  ctx.strokeStyle = tokens.textMute;
  ctx.beginPath();
  for (let k = 0; k <= 8; k++) {
    const x = x0 - u(10) + k * u(5);
    const y = yb + (k % 2 === 0 ? -u(3) : u(3));
    if (k === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  drawLabel(ctx, labels.broken, x0 + u(40), yb, {
    bounds, color: tokens.textMute, font: tokens.fontHudSmall, align: "left", scale: s,
  });

  // Transitions: every line faint in its own colour, the selected one magenta.
  lines.forEach((line, i) => {
    if (!line.n) return;
    const x = xs[i];
    const yU = yOfE(hydrogenEnergyEv(line.n.upper));
    const yL = yOfE(hydrogenEnergyEv(line.n.lower));
    const chosen = i === selected;
    const color = chosen ? tokens.magenta : lightColor(line.nm, tokens, 0.7);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = (chosen ? 2.6 : 1.4) * s;
    ctx.beginPath();
    ctx.moveTo(x, yU);
    ctx.lineTo(x, yL - u(6));
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, yL);
    ctx.lineTo(x - u(chosen ? 5 : 3.5), yL - u(8));
    ctx.lineTo(x + u(chosen ? 5 : 3.5), yL - u(8));
    ctx.closePath();
    ctx.fill();
    if (chosen) {
      ctx.beginPath();
      ctx.arc(x, yU, u(3), 0, Math.PI * 2);
      ctx.fill();
    }
  });
}
