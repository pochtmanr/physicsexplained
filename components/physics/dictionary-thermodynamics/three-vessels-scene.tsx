"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  SCENE_CANVAS_CLASS,
  SceneControlGroup,
  ScenePanel,
  SceneReadout,
  SceneSlider,
  SceneStage,
  drawArrow,
  drawLabel,
  hexToRgba,
  syncCanvas,
  useSceneHover,
  useSceneSize,
  useSceneTokens,
} from "@/components/physics/_shared";
import { HOT_WATER, VESSELS, vesselAt, vesselFlow, vesselRun, type Vessel } from "@/lib/physics/thermodynamics/dictionary-m2-1";
import { hollowDot, strokeLine } from "./heat-kit";

const T_TOP = 100;
/** Hours after which the slider starts: one step of 5 minutes. */
const STEP_H = 1 / 12;

/**
 * Dictionary figure (thermodynamic system): the same hot water in an open cup,
 * a closed jar and a vacuum flask. Above, what crosses each boundary now;
 * below, the temperature against time.
 */
export function ThreeVesselsScene() {
  const t = useTranslations("scenes.threeVessels");
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tokens = useSceneTokens();
  const { width, height } = useSceneSize(containerRef, { ratio: 0.78, maxHeight: 460, minHeight: 360, initialWidth: 600, fullView: "fill" });
  const [hours, setHours] = useState(0.5);
  const runs = useMemo(() => ({ open: vesselRun("open"), closed: vesselRun("closed"), flask: vesselRun("flask") }), []);
  const now = (v: Vessel) => {
    const s = vesselAt(runs[v], hours);
    return { ...s, flow: vesselFlow(v, s.tempC) };
  };
  const color = { open: tokens.cyan, closed: tokens.amber, flask: tokens.magenta } as const;

  // ---- Layout: three vessels above, the graph below ----
  const u = (n: number) => n * tokens.scale;
  const lane = width / 3;
  const vesselH = Math.max(u(48), height * 0.16);
  const vesselTop = u(66);
  const vesselBottom = vesselTop + vesselH;
  const half = Math.min(lane * 0.2, vesselH * 0.42);
  const gx = u(36);
  const gy = vesselBottom + u(48);
  const gw = width - gx - u(16);
  const gh = height - gy - u(36);
  const xOf = (h: number) => gx + (h / HOT_WATER.hours) * gw;
  const yOf = (c: number) => gy + gh - (c / T_TOP) * gh;

  const { activeKey, pointer } = useSceneHover(canvasRef, (x, y) => {
    if (y < vesselBottom + u(24)) return VESSELS[Math.max(0, Math.min(2, Math.floor(x / lane)))];
    if (x < gx || x > gx + gw || y < gy || y > gy + gh) return null;
    const h = ((x - gx) / gw) * HOT_WATER.hours;
    const near = VESSELS.map((v) => ({ v, d: Math.abs(yOf(vesselAt(runs[v], h).tempC) - y) })).sort((a, b) => a.d - b.d)[0];
    if (near.d < u(9)) return near.v;
    return null;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = syncCanvas(canvas, width, height);
    if (!ctx) return;
    const small = { bounds: { width, height }, color: tokens.textLabel, font: tokens.fontHudSmall, scale: tokens.scale } as const;
    const focus = VESSELS.find((v) => v === activeKey);

    // ---- Vessels ----
    VESSELS.forEach((v, i) => {
      const cx = lane * (i + 0.5);
      const s = now(v);
      ctx.globalAlpha = focus && focus !== v ? 0.4 : 1;
      drawLabel(ctx, t(v), cx, u(11), { ...small, color: color[v], font: tokens.fontLabel, align: "center", direction: "inherit" });
      const surface = vesselTop + vesselH * (v === "open" ? 1 - (0.85 * s.massKg) / HOT_WATER.massKg : 0.15);
      ctx.fillStyle = hexToRgba(tokens.cyan, 0.2);
      ctx.fillRect(cx - half, surface, half * 2, vesselBottom - surface);
      // Boundary of the system: dashed round the water
      ctx.strokeStyle = tokens.mint;
      ctx.lineWidth = u(1.5);
      ctx.setLineDash([u(4), u(3)]);
      ctx.strokeRect(cx - half + u(3), surface + u(2), half * 2 - u(6), vesselBottom - surface - u(5));
      ctx.setLineDash([]);
      ctx.strokeStyle = tokens.textDim;
      ctx.lineWidth = u(2);
      const wall = (gap: number) => {
        ctx.beginPath();
        ctx.moveTo(cx - half - gap, vesselTop);
        ctx.lineTo(cx - half - gap, vesselBottom + gap);
        ctx.lineTo(cx + half + gap, vesselBottom + gap);
        ctx.lineTo(cx + half + gap, vesselTop);
        ctx.stroke();
      };
      wall(0);
      if (v === "flask") wall(u(6));
      if (v !== "open") {
        ctx.lineWidth = u(5);
        const over = v === "flask" ? u(7) : u(2);
        strokeLine(ctx, cx - half - over, vesselTop - u(2), cx + half + over, vesselTop - u(2));
      }
      drawLabel(ctx, `${s.tempC.toFixed(0)} °C`, cx, (surface + vesselBottom) / 2, { ...small, color: tokens.textBright, align: "center" });
      // Heat through the wall: one arrow on each side, longer for more watts
      const reach = Math.min(lane / 2 - half - u(11), u(30));
      const length = u(4) + (reach - u(4)) * Math.min(1, s.flow.heat / 30);
      const gap = v === "flask" ? u(10) : u(4);
      const y = vesselTop + vesselH * 0.55;
      if (s.flow.heat > 0.05) {
        for (const side of [-1, 1]) {
          const x0 = cx + side * (half + gap);
          drawArrow(ctx, x0, y, x0 + side * Math.max(u(5), length - (gap - u(4))), y, tokens.amber, u(2), Math.min(u(6), length));
        }
      }
      // Vapour: matter that leaves through the top
      if (s.flow.matter > 0) {
        const rise = u(8) + u(18) * Math.min(1, s.flow.vapour / 30);
        for (const dx of [-0.5, 0, 0.5]) {
          ctx.setLineDash([u(3), u(2)]);
          drawArrow(ctx, cx + dx * half, vesselTop - u(2), cx + dx * half, vesselTop - u(2) - rise, tokens.cyan, u(2), u(6));
          ctx.setLineDash([]);
        }
      }
      drawLabel(ctx, `${(s.flow.heat + s.flow.vapour).toFixed(1)} W`, cx, vesselBottom + u(18), { ...small, align: "center" });
      ctx.globalAlpha = 1;
    });

    // ---- Temperature against time ----
    ctx.lineWidth = 1;
    for (const c of [0, 25, 50, 75, 100]) {
      ctx.strokeStyle = c === 0 ? tokens.axes : tokens.grid;
      strokeLine(ctx, gx, yOf(c), gx + gw, yOf(c));
      drawLabel(ctx, String(c), gx - u(6), yOf(c), { ...small, align: "right" });
    }
    for (const h of [0, 1, 2, 3]) {
      ctx.strokeStyle = tokens.grid;
      strokeLine(ctx, xOf(h), gy, xOf(h), gy + gh);
      drawLabel(ctx, String(h), xOf(h), gy + gh + u(11), { ...small, align: "center" });
    }
    drawLabel(ctx, "T (°C)", u(6), gy - u(14), small);
    drawLabel(ctx, t("timeAxis"), gx + gw, gy + gh + u(26), { ...small, align: "right", direction: "inherit" });
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(1);
    ctx.setLineDash([u(2), u(4)]);
    strokeLine(ctx, gx, yOf(HOT_WATER.roomC), gx + gw, yOf(HOT_WATER.roomC));
    ctx.setLineDash([]);
    drawLabel(ctx, t("room"), gx + u(5), yOf(HOT_WATER.roomC) + u(10), { ...small, direction: "inherit", plate: tokens.bg });
    for (const v of VESSELS) {
      ctx.globalAlpha = focus && focus !== v ? 0.35 : 1;
      ctx.strokeStyle = color[v];
      ctx.lineWidth = u(focus === v ? 3 : 2);
      ctx.beginPath();
      runs[v].tempC.forEach((c, i) => {
        const x = xOf((i * runs[v].dt) / 3600);
        if (i === 0) ctx.moveTo(x, yOf(c));
        else ctx.lineTo(x, yOf(c));
      });
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = tokens.textDim;
    ctx.lineWidth = u(activeKey === "time" ? 2 : 1);
    strokeLine(ctx, xOf(hours), gy, xOf(hours), gy + gh);
    for (const v of VESSELS) hollowDot(ctx, xOf(hours), yOf(now(v).tempC), u(4.5), color[v], tokens.bg1, u(2));
    if (pointer && focus && pointer.x >= gx && pointer.x <= gx + gw && pointer.y > gy) {
      const h = ((pointer.x - gx) / gw) * HOT_WATER.hours;
      const c = vesselAt(runs[focus], h).tempC;
      ctx.strokeStyle = color[focus];
      ctx.lineWidth = 1;
      ctx.setLineDash([u(4), u(3)]);
      strokeLine(ctx, gx, yOf(c), xOf(h), yOf(c));
      strokeLine(ctx, xOf(h), yOf(c), xOf(h), gy + gh);
      ctx.setLineDash([]);
      hollowDot(ctx, xOf(h), yOf(c), u(4), color[focus], tokens.bg1, u(2));
      drawLabel(ctx, `${c.toFixed(0)} °C`, gx + u(4), yOf(c) - u(10), { ...small, color: color[focus], plate: tokens.bg1 });
    }
  });

  const open = now("open");
  const lost = (HOT_WATER.massKg - open.massKg) * 1000;
  const minutes = Math.round(hours * 60);
  return (
    <div ref={containerRef} className="scene-root w-full pb-4">
      <div className="mx-auto" style={{ width }}>
        <SceneStage>
          <canvas ref={canvasRef} role="img" aria-label={t("aria")} className={SCENE_CANVAS_CLASS} style={{ width, height }} />
        </SceneStage>
        <ScenePanel>
          <SceneReadout
            items={[
              { label: t("open"), value: `${open.tempC.toFixed(1)} °C`, color: "var(--color-cyan)", guideKey: "open" },
              { label: t("closed"), value: `${now("closed").tempC.toFixed(1)} °C`, color: "var(--color-amber)", guideKey: "closed" },
              { label: t("flask"), value: `${now("flask").tempC.toFixed(1)} °C`, color: "var(--color-magenta)", guideKey: "flask" },
              { label: t("lost"), value: `${lost.toFixed(1)} g`, guideKey: "lost" },
            ]}
          />
        </ScenePanel>
        <SceneControlGroup>
          <SceneSlider
            label={t("time")}
            guideKey="time"
            value={minutes}
            min={0}
            max={HOT_WATER.hours * 60}
            step={STEP_H * 60}
            onChange={(m) => setHours(m / 60)}
            display={`${minutes} min`}
          />
        </SceneControlGroup>
      </div>
    </div>
  );
}
