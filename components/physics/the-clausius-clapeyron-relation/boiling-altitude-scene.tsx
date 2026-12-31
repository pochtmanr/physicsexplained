"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawFocusRing,
  drawLabel,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import {
  BOILING_SITES,
  P_ATM,
  boilingTemperatureAtElevation,
  pressureAtElevation,
} from "@/lib/physics/thermodynamics/clausius-clapeyron";
import { ChoiceRow } from "./choice-row";

const LOW_M = -430;
const HIGH_M = 8848;
/** Lower end of the axis, m: leaves room for the lowest name. */
const AXIS_LOW_M = -1200;
const T_MIN = 66;
const T_MAX = 104;
/** Places with a button. */
const BUTTONS = ["everest", "laPaz", "sea", "deadSea"] as const;
/** Which side of the curve a place's name stands on, and its vertical shift, px. */
const PLACE = {
  everest: { after: true, dy: 2 },
  baseCamp: { after: true, dy: 0 },
  laPaz: { after: false, dy: 0 },
  denver: { after: false, dy: 0 },
  sea: { after: false, dy: -5 },
  deadSea: { after: false, dy: 5 },
} as const;

const boilC = (h: number) => boilingTemperatureAtElevation(h) - 273.15;
const metres = (h: number) => `${h < 0 ? "−" : ""}${Math.abs(h).toFixed(0)} m`;

/**
 * FIG.25b — the boiling point of water against elevation: standard atmosphere
 * for the pressure, then the integrated Clausius–Clapeyron formula with a
 * constant latent heat. Nothing is tabulated.
 */
export function BoilingAltitudeScene() {
  const t = useTranslations("scenes.boilingAltitude");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, {
    ratio: 0.6,
    maxHeight: 460,
    minHeight: 340,
    initialWidth: 600,
    fullView: "fill",
  });
  const [elevation, setElevation] = useState(0);
  const pressure = pressureAtElevation(elevation);
  const boils = boilC(elevation);

  const u = (n: number) => n * tokens.scale;
  const gx = u(48);
  const gy = u(28);
  const gw = width - gx - u(14);
  const gh = height - gy - u(42);
  const toPx = (tC: number, h: number) => ({
    x: gx + ((tC - T_MIN) / (T_MAX - T_MIN)) * gw,
    y: gy + gh - ((h - AXIS_LOW_M) / (HIGH_M - AXIS_LOW_M)) * gh,
  });
  const mark = toPx(boils, elevation);
  const inPlot = (x: number, y: number) => x >= gx && x <= gx + gw && y >= gy && y <= gy + gh;
  const elevationAt = (y: number) => Math.max(LOW_M, AXIS_LOW_M + ((gy + gh - y) / gh) * (HIGH_M - AXIS_LOW_M));

  const hover = useSceneHover(canvasRef, (x, y) => {
    if (!inPlot(x, y)) return null;
    if (Math.hypot(x - mark.x, y - mark.y) < u(12)) return "boils";
    if (Math.abs(y - mark.y) < u(7) && x < mark.x) return "elevation";
    if (Math.abs(toPx(boilC(elevationAt(y)), 0).x - x) < u(9)) return "boils";
    return null;
  });
  const key = hover.activeKey;
  const pointer = hover.pointer;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const bounds = { width, height };
    const small = { bounds, color: tokens.textLabel, font: tokens.fontHudSmall } as const;

    ctx.strokeStyle = tokens.grid;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let c = 70; c <= 100; c += 10) {
      const { x } = toPx(c, 0);
      ctx.moveTo(x, gy);
      ctx.lineTo(x, gy + gh);
    }
    for (let h = 0; h <= 8000; h += 2000) {
      const { y } = toPx(0, h);
      ctx.moveTo(gx, y);
      ctx.lineTo(gx + gw, y);
    }
    ctx.stroke();
    ctx.strokeStyle = tokens.gridHeavy;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx, gy + gh);
    ctx.lineTo(gx + gw, gy + gh);
    ctx.stroke();

    // The curve.
    ctx.strokeStyle = tokens.cyan;
    ctx.lineWidth = u(key === "boils" ? 3 : 2);
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const h = LOW_M + (i / 160) * (HIGH_M - LOW_M);
      const q = toPx(boilC(h), h);
      if (i === 0) ctx.moveTo(q.x, q.y);
      else ctx.lineTo(q.x, q.y);
    }
    ctx.stroke();

    // From the elevation across to the curve, and down to the temperature.
    ctx.strokeStyle = tokens.magenta;
    ctx.setLineDash([u(4), u(3)]);
    ctx.lineWidth = key === "elevation" || key === "pressure" ? u(2) : 1;
    ctx.beginPath();
    ctx.moveTo(gx, mark.y);
    ctx.lineTo(mark.x, mark.y);
    ctx.stroke();
    ctx.lineWidth = key === "boils" ? u(2) : 1;
    ctx.beginPath();
    ctx.moveTo(mark.x, mark.y);
    ctx.lineTo(mark.x, gy + gh);
    ctx.stroke();
    ctx.setLineDash([]);

    for (const site of BOILING_SITES) {
      const q = toPx(boilC(site.elevationM), site.elevationM);
      ctx.fillStyle = tokens.textDim;
      ctx.beginPath();
      ctx.arc(q.x, q.y, u(3), 0, Math.PI * 2);
      ctx.fill();
      const { after, dy } = PLACE[site.key];
      drawLabel(ctx, t(`sites.${site.key}`), q.x + (after ? u(10) : -u(10)), q.y + u(dy), {
        ...small,
        align: after ? "left" : "right",
        plate: tokens.bg,
        scale: tokens.scale,
        direction: "inherit",
      });
    }
    ctx.fillStyle = tokens.magenta;
    ctx.beginPath();
    ctx.arc(mark.x, mark.y, u(5.5), 0, Math.PI * 2);
    ctx.fill();
    if (key === "elevation" || key === "boils" || key === "place") drawFocusRing(ctx, mark.x, mark.y, u(11), tokens.magenta, tokens.scale);

    const word = (text: string, c: number, h: number) => {
      const q = toPx(c, h);
      drawLabel(ctx, text, q.x, q.y, { bounds, color: tokens.textDim, align: "center", font: tokens.fontLabel, direction: "inherit" });
    };
    word(t("liquid"), 73, 2700);
    word(t("vapour"), 97, 7000);

    for (let c = 70; c <= 100; c += 10) {
      drawLabel(ctx, String(c), toPx(c, 0).x, gy + gh + u(12), { ...small, align: "center" });
    }
    for (let h = 0; h <= 8000; h += 2000) {
      drawLabel(ctx, String(h), gx - u(6), toPx(0, h).y, { ...small, align: "right" });
    }
    drawLabel(ctx, t("elevationAxis"), u(6), gy - u(16), { ...small, direction: "inherit" });
    drawLabel(ctx, t("temperatureAxis"), gx + gw, gy + gh + u(29), { ...small, align: "right", direction: "inherit" });

    if (pointer && inPlot(pointer.x, pointer.y)) {
      const h = elevationAt(pointer.y);
      const q = toPx(boilC(h), h);
      ctx.strokeStyle = tokens.cyan;
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      ctx.beginPath();
      ctx.moveTo(gx, q.y);
      ctx.lineTo(q.x, q.y);
      ctx.lineTo(q.x, gy + gh);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineWidth = u(1.5);
      ctx.beginPath();
      ctx.arc(q.x, q.y, u(4), 0, Math.PI * 2);
      ctx.stroke();
      const read = { bounds, color: tokens.textBright, font: tokens.fontHudSmall, plate: tokens.bg1, scale: tokens.scale } as const;
      drawLabel(ctx, metres(h), gx + u(4), q.y - u(10), read);
      drawLabel(ctx, `${boilC(h).toFixed(1)} °C`, q.x, gy + gh - u(10), { ...read, align: "center" });
    }
  });

  const place = BUTTONS.find((k) => BOILING_SITES.find((s) => s.key === k)!.elevationM === elevation) ?? null;

  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("elevation"), value: metres(elevation), color: "var(--color-magenta)", guideKey: "elevation" },
              { label: t("pressure"), value: `${(pressure / 1000).toFixed(1)} kPa (${(pressure / P_ATM).toFixed(2)} atm)`, guideKey: "pressure" },
              { label: t("boils"), value: `${boils.toFixed(1)} °C`, color: "var(--color-cyan)", guideKey: "boils" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("elevation")}
            guideKey="elevation"
            value={elevation}
            min={LOW_M}
            max={HIGH_M}
            step={1}
            onChange={setElevation}
            display={metres(elevation)}
          />
          <ChoiceRow
            guideKey="place"
            value={place}
            options={BUTTONS.map((k) => ({ id: k, label: t(`sites.${k}`) }))}
            onChange={(k) => setElevation(BOILING_SITES.find((s) => s.key === k)!.elevationM)}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
