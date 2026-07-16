"use client";

import { useEffect, useRef, useState } from "react";
import {
  FONT_HUD,
  FONT_HUD_SMALL,
  SCENE_CANVAS_CLASS,
  SCENE_HEIGHT_TALL,
  applyDpr,
  drawSectionTitle,
  hexToRgba,
  useSceneSize,
  useSceneTokens,
  type SceneTokens,
} from "@/components/physics/_shared/scene-tokens";
import {
  BOILING_SITES,
  P_ATM,
  boilingTemperatureAtElevation,
  pressureAtElevation,
} from "@/lib/physics/thermodynamics/clausius-clapeyron";

/**
 * FIG.22b — where water boils, as a function of where you stand.
 *
 * The terrain profile runs from Everest's summit down to the Dead Sea. Every
 * boiling point on it is computed live: elevation → ambient pressure (the
 * barometric formula) → boiling temperature (the integrated Clausius–Clapeyron
 * equation inverted). Nothing is tabulated. Drag the elevation slider and the
 * marker walks the curve.
 *
 * The teaching point is that 100 °C is not a property of water — it is a
 * property of water *at one atmosphere*. On Everest's summit, where the air
 * holds only a third of that pressure, water boils at about 70 °C: hot enough to
 * bubble furiously, too cool to cook an egg through. Boiling is not "hot enough",
 * it is "vapour pressure has caught up with the air above it".
 */

const PAD_L = 54;
const PAD_R = 16;
const PAD_T = 30;
const PAD_B = 40;

const ELEV_MIN = -430;
const ELEV_MAX = 8848;

export function BoilingAltitudeScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tokens = useSceneTokens();
  const [elevation, setElevation] = useState(0);

  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: SCENE_HEIGHT_TALL,
    minHeight: 320,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = applyDpr(canvas, width, height);
    if (!ctx) return;
    draw(ctx, tokens, elevation, width, height);
  }, [tokens, elevation, width, height]);

  const boilC = boilingTemperatureAtElevation(elevation) - 273.15;
  const pressure = pressureAtElevation(elevation);

  return (
    <div ref={containerRef} className="w-full pb-4">
      <canvas
        ref={canvasRef}
        style={{ width, height, display: "block" }}
        className={SCENE_CANVAS_CLASS}
        aria-label={`Boiling point of water against elevation. At ${elevation} metres the ambient pressure is ${(pressure / 1000).toFixed(1)} kilopascals and water boils at ${boilC.toFixed(1)} degrees Celsius.`}
      />
      <div className="mt-3 flex items-center gap-3 font-mono text-xs text-[var(--color-fg-2)]">
        <span className="w-64 shrink-0">
          h = {elevation.toFixed(0)} m · P = {(pressure / 1000).toFixed(1)} kPa ·
          T_boil = {boilC.toFixed(1)} °C
        </span>
        <input
          type="range"
          min={ELEV_MIN}
          max={ELEV_MAX}
          step={1}
          value={elevation}
          onChange={(e) => setElevation(parseFloat(e.target.value))}
          className="flex-1"
          style={{ accentColor: "var(--color-cyan)" }}
          aria-label="Elevation above sea level in metres"
        />
      </div>
    </div>
  );
}

function draw(
  ctx: CanvasRenderingContext2D,
  tokens: SceneTokens,
  elevation: number,
  W: number,
  H: number,
) {
  ctx.fillStyle = tokens.bg;
  ctx.fillRect(0, 0, W, H);

  const gx0 = PAD_L;
  const gx1 = W - PAD_R;
  const gy0 = PAD_T;
  const gy1 = H - PAD_B;

  // drawSectionTitle inherits the context's alignment, which the previous
  // frame left in an arbitrary state — pin it before drawing.
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  drawSectionTitle(
    ctx,
    gx0,
    8,
    "boiling point of H₂O vs elevation · live Clausius–Clapeyron",
    tokens.textMute,
  );

  // Temperature is the horizontal axis, elevation the vertical — so the plot
  // reads like a mountain: high and cold on top, deep and hot at the bottom.
  const tMin = 66;
  const tMax = 104;
  const xOf = (tC: number) => gx0 + ((tC - tMin) / (tMax - tMin)) * (gx1 - gx0);
  const yOf = (h: number) =>
    gy1 - ((h - ELEV_MIN) / (ELEV_MAX - ELEV_MIN)) * (gy1 - gy0);

  // ── Grid ─────────────────────────────────────────────────────────────────
  ctx.strokeStyle = tokens.grid;
  ctx.lineWidth = 1;
  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = tokens.textFaint;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let t = 70; t <= 100; t += 10) {
    const x = xOf(t);
    ctx.beginPath();
    ctx.moveTo(x, gy0);
    ctx.lineTo(x, gy1);
    ctx.stroke();
    ctx.fillText(`${t}`, x, gy1 + 6);
  }
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let h = 0; h <= 8000; h += 2000) {
    const y = yOf(h);
    ctx.beginPath();
    ctx.moveTo(gx0, y);
    ctx.lineTo(gx1, y);
    ctx.stroke();
    ctx.fillText(`${h / 1000}k`, gx0 - 6, y);
  }

  // sea level, emphasised
  const ySea = yOf(0);
  ctx.strokeStyle = hexToRgba(tokens.blue, 0.55);
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(gx0, ySea);
  ctx.lineTo(gx1, ySea);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = tokens.axes;
  ctx.beginPath();
  ctx.moveTo(gx0, gy0);
  ctx.lineTo(gx0, gy1);
  ctx.lineTo(gx1, gy1);
  ctx.stroke();

  ctx.fillStyle = tokens.textMute;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillText("boiling temperature (°C) →", (gx0 + gx1) / 2, gy1 + 21);
  ctx.save();
  ctx.translate(13, (gy0 + gy1) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textBaseline = "middle";
  ctx.fillText("elevation (m)", 0, 0);
  ctx.restore();

  // ── The curve ────────────────────────────────────────────────────────────
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i <= 200; i++) {
    const h = ELEV_MIN + ((ELEV_MAX - ELEV_MIN) * i) / 200;
    pts.push({ x: xOf(boilingTemperatureAtElevation(h) - 273.15), y: yOf(h) });
  }

  // shade the "cannot get hotter than this" side
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(gx0, pts[0].y);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.lineTo(gx0, pts[pts.length - 1].y);
  ctx.closePath();
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.09);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = tokens.cyan;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();

  ctx.font = FONT_HUD_SMALL;
  ctx.fillStyle = hexToRgba(tokens.cyan, 0.75);
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("liquid water", xOf(101.6), yOf(6200));
  ctx.fillStyle = hexToRgba(tokens.amber, 0.75);
  ctx.fillText("← steam", xOf(67.4), yOf(1200));

  // ── Landmark sites ───────────────────────────────────────────────────────
  ctx.textBaseline = "middle";
  for (const site of BOILING_SITES) {
    const tC = boilingTemperatureAtElevation(site.elevationM) - 273.15;
    const x = xOf(tC);
    const y = yOf(site.elevationM);
    ctx.fillStyle = tokens.textDim;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = hexToRgba(tokens.textFaint, 0.5);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 4, y);
    ctx.lineTo(x + 12, y);
    ctx.stroke();
    ctx.font = FONT_HUD_SMALL;
    ctx.fillStyle = tokens.textMute;
    ctx.textAlign = "left";
    ctx.fillText(`${site.name} · ${tC.toFixed(1)} °C`, x + 15, y);
  }

  // ── The live marker ──────────────────────────────────────────────────────
  const boilC = boilingTemperatureAtElevation(elevation) - 273.15;
  const mx = xOf(boilC);
  const my = yOf(elevation);
  ctx.strokeStyle = hexToRgba(tokens.magenta, 0.5);
  ctx.setLineDash([3, 3]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(gx0, my);
  ctx.lineTo(mx, my);
  ctx.lineTo(mx, gy1);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tokens.magenta;
  ctx.beginPath();
  ctx.arc(mx, my, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = tokens.bg;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // readout badge
  const badge = `${boilC.toFixed(1)} °C @ ${(pressureAtElevation(elevation) / P_ATM).toFixed(2)} atm`;
  ctx.font = FONT_HUD;
  const bw = ctx.measureText(badge).width + 12;
  const bx = Math.min(mx + 10, gx1 - bw);
  const by = Math.max(my - 26, gy0 + 2);
  ctx.fillStyle = hexToRgba(tokens.bg, 0.9);
  ctx.fillRect(bx, by, bw, 18);
  ctx.strokeStyle = hexToRgba(tokens.magenta, 0.7);
  ctx.lineWidth = 1;
  ctx.strokeRect(bx, by, bw, 18);
  ctx.fillStyle = tokens.magenta;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(badge, bx + 6, by + 9);
}
